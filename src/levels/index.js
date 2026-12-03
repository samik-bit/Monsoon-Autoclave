(function (root) {
  const MA = (root.MonsoonAutoclave = root.MonsoonAutoclave || {});

  MA.getLevelList = function () {
    return [
      MA.Levels.level1,
      MA.Levels.level2,
      MA.Levels.level3,
      MA.Levels.level4,
      MA.Levels.level5
    ];
  };

  MA.getLevelByIndex = function (idx) {
    const list = MA.getLevelList();
    const safeIdx = Math.max(0, Math.min(list.length - 1, idx));
    return list[safeIdx];
  };
})(window);
