"""Integrity verification for Monsoon Autoclave HTML5 Canvas project."""

from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parent.parent


def check_html_scripts() -> list[str]:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    srcs = re.findall(r'<script[^>]+src="([^"]+)"', html)
    assert srcs, "No scripts found in index.html"
    missing = [s for s in srcs if not (ROOT / s).is_file()]
    assert not missing, f"Missing script files referenced in index.html: {missing}"
    css_refs = re.findall(r'<link[^>]+href="([^"]+)"', html)
    for css in css_refs:
        assert (ROOT / css).is_file(), f"Missing stylesheet: {css}"
    return srcs


def check_js_delimiters(paths: list[str]) -> None:
    pairs = {"(": ")", "{": "}", "[": "]"}
    closing = {v: k for k, v in pairs.items()}
    for rel in paths:
        src = (ROOT / rel).read_text(encoding="utf-8")
        stack = []
        i = 0
        n = len(src)
        in_str = None
        in_line_comment = False
        in_block_comment = False

        while i < n:
            ch = src[i]
            nxt = src[i + 1] if i + 1 < n else ""

            if in_line_comment:
                if ch == "\n":
                    in_line_comment = False
                i += 1
                continue
            if in_block_comment:
                if ch == "*" and nxt == "/":
                    in_block_comment = False
                    i += 2
                    continue
                i += 1
                continue
            if in_str:
                if ch == "\\":
                    i += 2
                    continue
                if ch == in_str:
                    in_str = None
                i += 1
                continue

            if ch == "/" and nxt == "/":
                in_line_comment = True
                i += 2
                continue
            if ch == "/" and nxt == "*":
                in_block_comment = True
                i += 2
                continue
            if ch in ("'", '"', "`"):
                in_str = ch
                i += 1
                continue
            if ch in pairs:
                stack.append(ch)
            elif ch in closing:
                assert stack and stack[-1] == closing[ch], (
                    f"Unbalanced delimiter '{ch}' in {rel} at index {i}"
                )
                stack.pop()
            i += 1

        assert not in_str, f"Unterminated string literal in {rel}"
        assert not in_block_comment, f"Unterminated block comment in {rel}"
        assert not stack, f"Unclosed delimiters {stack} in {rel}"


def check_levels_present() -> None:
    for lvl_num in range(1, 6):
        path = ROOT / "src" / "levels" / f"level{lvl_num}.js"
        assert path.is_file(), f"Missing level file: {path}"
        content = path.read_text(encoding="utf-8")
        assert f"number: {lvl_num}" in content, f"Level {lvl_num} missing number field"
        assert "autoclaves:" in content, f"Level {lvl_num} missing autoclaves"
        assert "valves:" in content, f"Level {lvl_num} missing valves"
        assert "levers:" in content, f"Level {lvl_num} missing levers"


def check_state_reset() -> None:
    state_js = (ROOT / "src" / "core" / "state.js").read_text(encoding="utf-8")
    assert 'state.activeHint = ""' in state_js, "buildLevelRuntime must reset activeHint"


def main() -> int:
    scripts = check_html_scripts()
    check_js_delimiters(scripts)
    check_levels_present()
    check_state_reset()
    print(f"Verified {len(scripts)} JS modules and 5 level definitions successfully.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
