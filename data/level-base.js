/* Khung dùng chung cho các cấp N4 → N1. Tệp data/<cấp>-*.js (dựng từ tools/level) chỉ gọi các hàm này;
   mọi cấp chung một kho từ, Kanji, ngữ pháp, bài học với N5, không tạo app riêng. */
JP.level = (() => {
  const D = JP.data;
  D.vocabLevels = D.vocabLevels || []; D.kanjiLevels = D.kanjiLevels || [];
  return {
    vocab: (lv, text) => D.vocabLevels.push([lv, text]),
    kanji: (lv, text, radicals) => { D.kanjiLevels.push([lv, text]); D.radicalsExtra = Object.assign(D.radicalsExtra || {}, radicals); },
    gram: g => D.grammarN5.push(g),
    lesson: L => D.lessons.push(L),
    open: ({id, stage, chapters}) => { Object.assign(D.stages.find(s => s.id === stage), {status: "ready", chapters}); }
  };
})();
