/* Adaptive Game Engine: một nơi duy nhất trả lời ba câu hỏi cho giáo trình, thế giới 3D và mọi trò chơi.
   1) Người học đang vững đến đâu với từng mục (state), cần hỗ trợ bao nhiêu (support).
   2) Lấy mục nào trước, và mục đã học nên gặp lại ở đâu cho mới (order, mix).
   3) Độ khó CHƠI nên ở mức nào (play). Độ khó chơi tính từ sao của trò đó, độ khó TIẾNG NHẬT tính từ câu trả lời;
      hai bên không đọc dữ liệu của nhau, nên chơi giỏi không bị tính là giỏi tiếng Nhật và ngược lại.
   Không lưu gì riêng: mọi thứ tính lại từ lịch sử trả lời (JP.S.events). Không gọi mạng, chạy offline. */
JP.adapt = (() => {
  const u = JP.u, C = JP.C, S = JP.S, GC = JP.GC;
  const STATE = {fresh: "Chưa gặp", shaky: "Chưa chắc", ok: "Đang nhớ", firm: "Vững"};
  const PLAY = ["relax", "normal", "hard"];
  /* Nơi gặp: mỗi trò là một ngữ cảnh; bài học, ôn tập… gộp theo loại */
  const place = src => { const p = String(src || "").split(":"); return p[0] === "game" ? "game:" + p[1] : p[0] || "khac"; };
  let memo = null;
  function data() {
    const E = S.events, last = E[E.length - 1] || null;
    if (memo && memo.n === E.length && memo.last === last && memo.list === E) return memo;
    const items = {};
    E.forEach(e => {
      if (e.act !== "answer" || !e.item) return;
      const x = items[e.item] || (items[e.item] = {n: 0, own: 0, helped: 0, wrong: 0, run: 0, days: new Set(), places: new Set(), lastOk: true});
      x.n++; x.lastOk = !!e.ok;
      if (!e.ok) { x.wrong++; x.run = 0; return; }
      if (e.hint) { x.helped++; return; }
      x.own++; x.run++; x.days.add(e.day); x.places.add(place(e.src));
    });
    return memo = {n: E.length, last, list: E, items};
  }
  const info = id => data().items[id] || null;
  /* Vững: lần gần nhất đúng, tự trả lời đúng ít nhất 3 lần, ở 2 ngày khác nhau và 2 nơi khác nhau */
  function state(id) {
    const x = info(id); if (!x) return "fresh";
    if (!x.lastOk || x.run < 1) return "shaky";
    if (x.own >= 3 && x.days.size >= 2 && x.places.size >= 2) return "firm";
    return x.own >= 2 ? "ok" : "shaky";
  }
  const support = id => ({fresh: 2, shaky: 2, ok: 1, firm: 0})[state(id)];
  const seenIn = (id, game) => { const x = info(id); return !!x && x.places.has(place("game:" + game)); };
  /* Tự trả lời đúng bao nhiêu trong 60 câu gần nhất; dùng gợi ý không tính là tự trả lời */
  function accuracy() {
    const a = S.events.filter(e => e.act === "answer").slice(-60);
    return a.length < 20 ? null : a.filter(e => e.ok && !e.hint).length / a.length;
  }
  /* Tỷ lệ đã vững / đang yếu / mới trong một lượt chơi */
  function mix() { const a = accuracy(); return a === null ? [0.6, 0.3, 0.1] : a < 0.6 ? [0.55, 0.42, 0.03] : a > 0.85 ? [0.5, 0.25, 0.25] : [0.6, 0.3, 0.1]; }
  /* Trong cùng một nhóm, ưu tiên mục chưa từng trả lời đúng ở trò này: kiến thức cũ gặp ngữ cảnh mới */
  const order = (ids, game) => u.shuffle(ids).sort((a, b) => seenIn(a, game) - seenIn(b, game));
  /* Độ khó chơi: chỉ nhìn sao 4 lượt gần nhất của chính trò đó */
  function play(game) {
    const a = S.events.filter(e => e.act === "play" && String(e.item).startsWith(game + ":")).slice(-4).map(e => e.score || 0);
    if (a.length < 2) return "normal";
    const avg = a.reduce((x, y) => x + y, 0) / a.length;
    return a.length >= 3 && avg >= 2.75 ? "hard" : avg <= 1.34 ? "relax" : "normal";
  }
  function report() {
    const c = {fresh: 0, shaky: 0, ok: 0, firm: 0}, once = [];
    const ids = C.vocabList.concat(C.kanjiList, C.grammarList).map(x => x.id);
    ids.forEach(id => { const s = state(id); c[s]++; if (s === "ok" && info(id).places.size < 2) once.push(id); });
    const sk = {}; S.events.filter(e => e.act === "answer").slice(-300).forEach(e => { const k = GC.SKILLS[{kanji: "recog", vocab: "meaning", grammar: "use"}[e.skill] || e.skill] || null; if (!k) return; const x = sk[k] || (sk[k] = {n: 0, own: 0, helped: 0}); x.n++; if (e.ok) e.hint ? x.helped++ : x.own++; });
    return {count: c, total: ids.length, once, skills: sk, acc: accuracy(), mix: mix()};
  }

  JP.views.adapt = root => {
    JP.timer.set(null); const r = report(), pc = x => Math.round(x * 100), G = {cafe: "Piggy Café", detective: "Piggy Detective", bubble: "Kana Bubble"};
    const lv = {relax: "Thư giãn", normal: "Bình thường", hard: "Thử thách"}, bars = Object.entries(r.skills).sort((a, b) => a[1].own / a[1].n - b[1].own / b[1].n);
    root.innerHTML = `<nav class="crumb"><a href="#coach">Kế hoạch hôm nay</a> › Bộ điều chỉnh</nav><header class="page-head">${JP.mascot.side("think")}<h1>App đang điều chỉnh thế nào</h1></header>
      <section class="card"><h2>Mức vững của bạn</h2><p class="muted small">Tính từ câu bạn tự trả lời. Có dùng gợi ý thì không tính là tự nhớ. Đi dạo và chạm đồ vật không làm tăng các số này.</p>
        <ul class="bullets">${Object.keys(STATE).reverse().map(k => `<li><b class="num">${r.count[k]}</b> ${STATE[k].toLowerCase()}</li>`).join("")}</ul>
        <p class="muted small">Vững: tự trả lời đúng từ 3 lần, ở 2 ngày và 2 nơi khác nhau.</p></section>
      <section class="card"><h2>Lượt chơi tiếp theo</h2><p>Khoảng ${pc(r.mix[0])}% mục đã nhớ, ${pc(r.mix[1])}% mục yếu hoặc đến hạn, ${pc(r.mix[2])}% mục mới.</p><p class="muted small">${r.acc === null ? "Chưa đủ 20 câu trả lời để điều chỉnh, đang dùng mức chung." : `Gần đây bạn tự trả lời đúng ${pc(r.acc)}%.`}</p>
        ${r.once.length ? `<p>${r.once.length} mục bạn mới đúng ở một nơi. App sẽ đưa chúng sang trò khác để nhớ chắc hơn.</p>` : ""}</section>
      <section class="card"><h2>Độ khó chơi</h2><p class="muted small">Tính riêng cho từng trò, theo sao của 4 lượt gần nhất. Không ảnh hưởng đến độ khó tiếng Nhật.</p><ul class="bullets">${Object.entries(G).map(([k, n]) => `<li>${n}: <b>${lv[play(k)]}</b></li>`).join("")}</ul></section>
      ${bars.length ? `<section class="card"><h2>Từng kỹ năng, 300 câu gần nhất</h2><ul class="bullets">${bars.map(([k, x]) => `<li>${k}: tự đúng ${x.own}/${x.n}${x.helped ? `, ${x.helped} câu đúng nhờ gợi ý` : ""}</li>`).join("")}</ul></section>` : ""}`;
  };
  return {STATE, PLAY, state, support, info, seenIn, order, mix, accuracy, play, report, place};
})();
