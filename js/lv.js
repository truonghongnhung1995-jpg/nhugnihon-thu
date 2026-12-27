/* Cấp đang học (N5, N4…): dùng chung cho mọi trang danh sách và luyện tập. Người học chọn bằng thẻ cấp;
   chưa chọn thì tự lấy cấp cao nhất đã bắt đầu. Chỉ hiện các giai đoạn đã có nội dung ("ready"). */
JP.lv = (() => {
  const C = JP.C, S = JP.S, u = JP.u, KEY = "jp-level";
  const list = C.stages.filter(s => /^N[1-5]$/.test(s.level) && s.status === "ready" && s.chapters.length).map(s => ({id: s.level, key: s.level.toLowerCase(), stage: s.id}));
  const ids = list.map(x => x.id), is = k => ids.includes(String(k).toUpperCase());
  const lessons = lv => { const x = list.find(y => y.id === String(lv).toUpperCase()); return x ? C.lessonOrder.map(id => C.lessons[id]).filter(L => L && L.stage === x.stage) : []; };
  const read = () => { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } };
  function auto() {
    for (let i = ids.length - 1; i > 0; i--) if (lessons(ids[i]).some(L => S.lesson(L.id)) || lessons(ids[i - 1]).every(L => S.isDone(L.id))) return ids[i];
    return ids[0] || "N5";
  }
  const cur = () => { const v = read(); return ids.includes(v) ? v : auto(); };
  const set = v => { try { localStorage.setItem(KEY, ids.includes(v) ? v : ""); } catch (e) {} };
  const of = C.lv, words = lv => u.uniq(lessons(lv).flatMap(C.lessonWords)).map(id => C.vocab[id]).filter(Boolean);
  const kanji = lv => C.kanjiList.filter(k => of(k) === lv), grammar = lv => C.grammarList.filter(g => of(g) === lv);
  const vocab = lv => C.vocabList.filter(w => of(w) === lv);
  /* Cấp của một mục có bài liên quan (bài đọc, nghe, tình huống) */
  const ofLesson = id => { const L = C.lessons[id], s = L && C.stageOf(L.stage); return s && ids.includes(s.level) ? s.level : ids[0] || "N5"; };
  const tabs = () => list.length < 2 ? "" : `<div class="seg lvseg" role="group" aria-label="Cấp độ">${list.map(x => `<button data-lv="${x.id}" aria-pressed="${x.id === cur()}">${x.id}</button>`).join("")}</div>`;
  const bind = (root, redraw) => u.$$(".lvseg [data-lv]", root).forEach(b => b.onclick = () => { set(b.dataset.lv); redraw(); });
  return {list, ids, is, cur, set, of, lessons, words, kanji, grammar, vocab, ofLesson, tabs, bind};
})();

/* Ba chế độ, dùng chung cho app và thế giới 3D:
   path = đi theo việc học thật (cấp, tầng, cây); free = mở hết, tự chọn cấp; max = khám phá tối đa để xem và kiểm tra.
   Chỉ "path" ghi kết quả học; "free" và "max" là chơi thử, kết quả bỏ đi khi đổi chế độ hoặc mở lại app (S.syncMode). */
JP.mode = (() => {
  const S = JP.S, NAME = {path: "Theo việc học của mình", free: "Tự do", max: "Khám phá tối đa"};
  const NOTE = {path: "Cấp độ, tầng trong tiệm và Cây Ngôn đi theo những gì bạn đã học. Bài sau mở khi xong bài trước. Kết quả học được lưu.", free: "Mở mọi bài và mọi nơi, tự chọn cấp. Đây là chơi thử: kết quả không được lưu.", max: "Để xem và kiểm tra: cây nở rộ, mọi tầng, trang phục, tập truyện và cấp đã có đều mở. Đây là chơi thử: kết quả không được lưu."};
  const get = () => S.settings.maxView ? "max" : S.settings.mode === "path" ? "path" : "free";
  const set = m => { S.setSetting("maxView", m === "max"); S.setSetting("mode", m === "path" ? "path" : "free"); S.syncMode(); if (m === "path") JP.lv.set(""); };
  return {get, set, NAME, NOTE};
})();
