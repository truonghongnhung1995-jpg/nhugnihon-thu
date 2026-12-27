/* Piggy Café: nghe hoặc đọc đơn, tự lấy món lên khay, bưng ra, tính tiền. Thao tác trên khay không phải câu trắc nghiệm;
   chỉ lần bưng đầu tiên của mỗi đơn được ghi làm bằng chứng nghĩa từ (nhận diện). */
JP.cafe = (() => {
  const u = JP.u, C = JP.C, S = JP.S, P = JP.piggy, D = JP.data.piggy;
  const LEVELS = [{id: "C1", name: "Quán mới mở", desc: "Mỗi khách một món.", lines: 1, counts: false, pay: false},
    {id: "C2", name: "Giờ trưa", desc: "Hai món, có số lượng.", lines: 2, counts: true, pay: false},
    {id: "C3", name: "Thu ngân", desc: "Nhận đơn, bưng món rồi tính tiền.", lines: 2, counts: true, pay: true},
    {id: "C4", name: "Nóng hay lạnh", desc: "Đồ uống có loại nóng và loại lạnh.", lines: 1, counts: true, pay: false, temp: true, guests: 4},
    {id: "C5", name: "Nghe cho hết câu", desc: "Khách đổi ý, hoặc nói món không cần.", lines: 2, counts: false, pay: false, twist: true, guests: 4},
    {id: "C6", name: "Trả tiền thừa", desc: "Khách đưa tiền chẵn, bạn thối lại cho đúng.", lines: 2, counts: true, pay: true, change: true},
    {id: "C7", name: "Khách quen", desc: "Khách quay lại gọi “như mọi khi”. Bạn nhớ được không?", lines: 2, counts: false, pay: false, usual: true, guests: 4},
    {id: "C8", name: "Ngày đông khách", desc: "Sáu khách, đủ mọi kiểu gọi món.", lines: 2, counts: true, pay: true, change: true, temp: true, twist: true, mixed: true, guests: 6}];
  /* Mã món trên khay: "w-ocha", hoặc "w-ocha:h" (nóng), "w-ocha:c" (lạnh) */
  const base = k => String(k).split(":")[0], heat = k => String(k).split(":")[1] || "";
  const HOT = {h: ["あつい", "nóng", "n5-atsui"], c: ["つめたい", "lạnh", "n5x-186"]}, DRINKS = ["w-ocha", "w-koohii", "w-gyuunyuu"];
  const price = k => D.menu.find(m => m[0] === base(k))[1];
  const say = k => (HOT[heat(k)] ? HOT[heat(k)][0] + " " : "") + C.vocab[base(k)].reading;
  const vi = k => C.vocab[base(k)].vi.split(/[,;(]/)[0].trim() + (HOT[heat(k)] ? " " + HOT[heat(k)][1] : "");
  const countIds = () => D.counts.map(r => C.vocabList.find(w => w.reading === r).id);

  function make(levelId, o = {}) {
    const L = LEVELS.find(l => l.id === levelId), mode = o.ja || P.ja(), ids = D.menu.map(m => m[0]), N = L.guests || 3;
    const pool = o.pool || P.choose(ids, Math.max(3, L.lines + 2), mode, Math.random, "cafe"); if (!pool) return null;
    let nums = [1, 2, 3];
    if (L.counts && mode === "learned") { nums = countIds().map((id, i) => JP.srs.card(id) ? i + 1 : 0).filter(Boolean); if (!nums.length) return null; }
    const hot = mode === "learned" ? DRINKS.filter(d => JP.srs.card(d)) : DRINKS; if (L.temp && !hot.length) return null;
    const n1 = () => L.counts ? u.sample(nums, 1)[0] : 1, plain = k => u.sample(pool, k).map(id => ({id, n: n1()}));
    const orders = Array.from({length: N}, (_, k) => {
      const g = {guest: D.guests[k % 2], lines: null}, kind = L.mixed ? ["plain", "temp", "swap", "no"][k % 4] : L.temp ? "temp" : L.twist ? ["swap", "no"][k % 2] : "plain";
      if (kind === "temp") g.lines = [{id: u.sample(hot, 1)[0] + ":" + u.sample(["h", "c"], 1)[0], n: n1()}];
      else if (kind === "swap") { const [x, y] = u.sample(pool, 2); g.from = x; g.lines = [{id: y, n: 1}]; }
      else if (kind === "no") { const [x, y] = u.sample(pool, 2); g.no = y; g.lines = [{id: x, n: 1}]; }
      else g.lines = plain(L.lines);
      return g;
    });
    /* Khách quen: hai lượt sau gọi lại đúng món của hai lượt đầu */
    if (L.usual) { while (JSON.stringify(orders[0].lines) === JSON.stringify(orders[1].lines)) orders[1].lines = plain(L.lines); orders[2] = {guest: orders[1].guest, lines: orders[1].lines, usual: true}; orders[3] = {guest: orders[0].guest, lines: orders[0].lines, usual: true}; }
    if (L.change) orders.forEach(g => { const t = g.lines.reduce((a, l) => a + price(l.id) * l.n, 0); g.cash = [500, 1000, 2000, 5000, 10000].find(v => v > t); });
    const need = u.uniq(orders.flatMap(g => g.lines.map(l => l.id).concat(g.from || [], g.no || [])));
    const extra = L.temp ? DRINKS.flatMap(d => [d + ":h", d + ":c"]) : [], cold = L.temp ? ids.filter(i => !DRINKS.includes(i)) : ids;
    const shelf = u.shuffle(u.uniq(need.concat(extra, pool, u.shuffle(cold))).filter(k => !L.temp || heat(k) || !DRINKS.includes(k) || need.includes(k)).slice(0, Math.max(L.temp ? 12 : 8, need.length)));
    return {level: levelId, run: Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36), orders, shelf, i: 0, tray: {}, stage: "order", tried: false, wrong: 0, hint: false, coins: 0, paid: 0, done: false};
  }
  const level = st => LEVELS.find(l => l.id === st.level);
  function text(st) {
    const o = st.orders[st.i], withN = level(st).counts && !o.from && !o.no, J = id => C.vocab[id].reading;
    if (o.usual) return {ja: "いつものを ください。", vi: "Cho tôi như mọi khi. (" + o.lines.map(l => vi(l.id)).join(" và ") + ")"};
    if (o.from) return {ja: `${J(o.from)}を ください。あ、すみません。${J(o.from)}じゃなくて、${say(o.lines[0].id)}を ください。`, vi: `Cho tôi ${vi(o.from)}. À xin lỗi, không phải ${vi(o.from)} mà là ${vi(o.lines[0].id)}.`};
    if (o.no) return {ja: `${J(o.no)}は いりません。${say(o.lines[0].id)}を ください。`, vi: `Tôi không cần ${vi(o.no)}. Cho tôi ${vi(o.lines[0].id)}.`};
    if (!withN) return {ja: o.lines.map(l => say(l.id)).join("と ") + "を ください。", vi: "Cho tôi " + o.lines.map(l => vi(l.id)).join(" và ") + "."};
    return {ja: o.lines.map((l, i) => say(l.id) + "を " + (withN ? D.counts[l.n - 1] : "") + (i < o.lines.length - 1 ? "と、" : " ")).join("").replace(/\s+/g, " ") + "ください。",
      vi: "Cho tôi " + o.lines.map(l => (withN ? l.n + " " : "") + vi(l.id)).join(" và ") + "."};
  }
  const add = (st, id) => { if (st.stage === "order" && (st.tray[id] || 0) < 5) st.tray[id] = (st.tray[id] || 0) + 1; };
  const remove = (st, id) => { if (st.tray[id]) { st.tray[id]--; if (!st.tray[id]) delete st.tray[id]; } };
  function serve(st) {
    const o = st.orders[st.i], want = Object.fromEntries(o.lines.map(l => [l.id, l.n]));
    const ok = Object.keys(st.tray).length === o.lines.length && o.lines.every(l => st.tray[l.id] === l.n);
    if (!st.tried) {
      st.tried = true;
      const t = text(st), m = {ask: "Khách gọi: " + t.ja, show: t.ja, picked: Object.entries(st.tray).map(([id, n]) => say(id) + "×" + n).join(", ") || "khay trống", correct: t.vi, why: "", kind: "mc"};
      /* Gọi “như mọi khi” là thử trí nhớ, không có tên món nên không ghi bằng chứng từ vựng */
      if (!o.usual) o.lines.forEach(l => {
        const b = base(l.id), got = Object.keys(st.tray).filter(k => base(k) === b);
        P.record("cafe", b, got.length > 0, "meaning", st.hint, m);
        if (heat(l.id) && got.length) P.record("cafe", HOT[heat(l.id)][2], got.length === 1 && got[0] === l.id, "meaning", st.hint, m);
        if (level(st).counts && st.tray[l.id] && !o.from && !o.no) P.record("cafe", countIds()[l.n - 1], st.tray[l.id] === want[l.id], "meaning", st.hint, m);
      });
      if (ok) st.coins += 2;
    }
    if (!ok) { st.wrong++; return {ok: false}; }
    st.coins += 1;
    if (level(st).pay) { st.stage = "pay"; st.paid = 0; } else next(st);
    return {ok: true};
  }
  const total = st => st.orders[st.i].lines.reduce((n, l) => n + price(l.id) * l.n, 0);
  /* Số tiền người chơi phải xếp ra: đúng giá, hoặc tiền thừa nếu khách đưa dư */
  const due = st => level(st).change ? st.orders[st.i].cash - total(st) : total(st);
  function pay(st) { if (st.paid !== due(st)) { st.wrong++; return false; } next(st); return true; }
  function next(st) { st.tray = {}; st.tried = false; st.stage = "order"; st.paid = 0; if (st.i + 1 >= st.orders.length) st.done = true; else st.i++; }

  /* ----- Giao diện ----- */
  const owned = () => P.wallet.owned(), coins = () => P.wallet.balance();
  function buy(key) {
    const d = D.decor.find(x => x[0] === key); if (!d || !d[3]) return false;
    return P.wallet.spend(key, d[3]);
  }
  const mark = k => heat(k) ? `<span class="pg-heat ${heat(k)}">${heat(k) === "h" ? "♨" : "❄"}</span>` : "";
  let timer = null;
  const stop = () => { clearInterval(timer); timer = null; };
  window.addEventListener("hashchange", stop);

  function play(root, st) {
    stop(); JP.timer.set("practice");
    const L = level(st), mode = P.play("cafe"), voice = JP.speech.status().ok;
    let names = mode === "relax", shownText = !(mode === "hard" && voice), left = mode === "relax" ? 0 : mode === "hard" ? 35 : 60;
    const msg = t => { const el = u.$("#cfMsg", root); if (el) el.textContent = t; };
    const draw = (say = "") => {
      if (st.done) {
        P.save("cafe", null); stop();
        P.wallet.add("cafe-" + (st.run || (st.run = Date.now().toString(36) + Math.floor(Math.random() * 1e6))), st.coins, "cafe"); const cur = coins();
        return P.result(root, {game: "cafe", level: L.id, route: "cafe", stars: P.stars(st.wrong, st.hint), text: `Phục vụ đủ ${st.orders.length} khách, được ${st.coins} xu (đang có ${cur}).`, again: () => start(root, L.id)});
      }
      P.save("cafe", st);
      const o = st.orders[st.i], t = text(st);
      root.innerHTML = `<div class="adv-wrap pg-cafe">${P.head("cafe", L.name, `Khách ${st.i + 1}/${st.orders.length} · ${st.coins} xu`)}
        <div class="pg-counter"><div class="pg-decor">${owned().map(k => P.emoji(D.decor.find(d => d[0] === k)[2], 34)).join("")}</div>
          <div class="pg-bubble">${st.stage === "order" ? `<p class="jp pg-ja" lang="ja">${shownText ? u.esc(t.ja) : "（きいて ください）"}</p>` : `<p class="jp pg-ja" lang="ja">${L.change ? `はい、${o.cash}えんです。おつりを ください。` : "いくらですか。"}</p>`}<p class="muted small" ${st.hint ? "" : "hidden"}>${u.esc(st.stage === "order" ? t.vi : L.change ? `Đây là ${o.cash} yên. Cho tôi xin tiền thừa.` : "Bao nhiêu tiền?")}</p>
            <div class="row wrap">${JP.ui.spk(st.stage === "order" ? t.ja : L.change ? "おつりを ください。" : "いくらですか。", "Nghe khách nói")}${shownText || st.stage !== "order" ? "" : `<button class="btn small ghost" id="cfText">Xem chữ</button>`}${st.hint ? "" : `<button class="btn small ghost" id="cfHint">Xem nghĩa</button>`}</div></div>
          <div class="pg-guest">${P.pic(o.guest[1], 64)}<span class="jp small">${o.guest[0]}</span></div></div>
        ${mode === "relax" || st.stage !== "order" ? "" : `<div class="pg-patience" role="img" aria-label="Khách đang chờ"><i style="width:100%"></i></div>`}
        ${st.stage === "order" ? `<div class="pg-shelf">${st.shelf.map(id => `<button class="pg-item" data-add="${id}" aria-label="${names ? u.esc(say(id)) : "Món " + (st.shelf.indexOf(id) + 1)}">${P.pic(base(id), 40)}${mark(id)}${names ? `<span class="jp">${u.esc(say(id))}</span>` : ""}<small class="num">${price(id)}えん</small></button>`).join("")}</div>
          <div class="pg-tray" aria-label="Khay">${Object.entries(st.tray).map(([id, n]) => `<button class="pg-chip" data-del="${id}" aria-label="Bỏ bớt một món">${P.pic(base(id), 28)}${mark(id)}×${n}</button>`).join("") || `<span class="muted small">Khay trống. Chạm món để lấy, chạm trên khay để bỏ.</span>`}</div>
          <div class="row center wrap">${names ? "" : `<button class="btn small ghost" id="cfNames">Xem tên món</button>`}<button class="btn primary" id="cfServe">Bưng ra</button></div>`
        : `<div class="card"><p class="small">${o.lines.map(l => `<span class="jp">${u.esc(say(l.id))}</span> ${price(l.id)}えん × ${l.n}`).join("<br>")}</p>${L.change ? `<p>Khách đưa <b class="num">${o.cash}</b> えん. Xếp đủ tiền thừa:</p>` : ""}<p class="jp">${L.change ? "おつり" : "ぜんぶで"} <b class="num">${st.paid}</b> えん</p>
            <div class="row center wrap">${[100, 500, 1000].map(v => `<button class="pg-coin" data-coin="${v}">${v}えん</button>`).join("")}<button class="btn small ghost" id="cfClear">Làm lại</button></div></div>
          <div class="row center"><button class="btn primary" id="cfPay">${L.change ? "Đưa tiền thừa" : "Thu tiền"}</button></div>`}
        <p class="adv-msg small" id="cfMsg" aria-live="polite">${u.esc(say)}</p></div>`;
      u.$$("[data-add]", root).forEach(b => b.onclick = () => { add(st, b.dataset.add); draw(); });
      u.$$("[data-del]", root).forEach(b => b.onclick = () => { remove(st, b.dataset.del); draw(); });
      u.$$("[data-coin]", root).forEach(b => b.onclick = () => { st.paid += +b.dataset.coin; draw(); });
      const on = (sel, fn) => { const b = u.$(sel, root); if (b) b.onclick = fn; };
      on("#cfHint", () => { st.hint = true; draw(); });
      on("#cfText", () => { st.hint = true; shownText = true; draw(); });
      on("#cfNames", () => { st.hint = true; names = true; draw(); });
      on("#cfClear", () => { st.paid = 0; draw(); });
      on("#cfServe", () => {
        const first = !st.tried, r = serve(st);
        if (r.ok) { if (first && left > 0) st.coins++; left = mode === "relax" ? 0 : mode === "hard" ? 35 : 60; if (mode === "hard" && voice) shownText = false; draw(level(st).pay && st.stage === "pay" ? "おまたせしました。 Giờ tính tiền." : "おまたせしました！ Khách nhận đúng món."); if (!st.done && st.stage === "order") JP.speech.canSay("いらっしゃいませ") && JP.speech.speak(text(st).ja); }
        else draw("ちがいます。 Chưa đúng món hoặc số lượng, sửa khay rồi bưng lại.");
      });
      on("#cfPay", () => { if (pay(st)) draw("ありがとうございました！"); else msg(L.change ? "Tiền thừa chưa đúng. Lấy tiền khách đưa trừ tổng giá món." : "Số tiền chưa đúng. Cộng lại giá từng món nhé."); });
    };
    draw("いらっしゃいませ！");
    if (left) timer = setInterval(() => { if (document.visibilityState !== "visible" || st.done) return; left = Math.max(0, left - 1); const bar = u.$(".pg-patience i", root); if (bar) bar.style.width = left / (mode === "hard" ? 35 : 60) * 100 + "%"; }, 1000);
  }
  function start(root, id) { const st = make(id); if (!st) return P.needLearned(root, "cafe"); play(root, st); }
  const valid = st => LEVELS.some(l => l.id === st.level) && Array.isArray(st.orders) && st.orders.every(o => o.lines.every(l => C.vocab[base(l.id)])) && st.tray;
  JP.views.cafe = (root, id) => {
    stop();
    const s = P.load("cafe", valid);
    if (LEVELS.some(l => l.id === id)) return s && s.level === id && !s.done ? play(root, s) : start(root, id);
    P.menu(root, {game: "cafe", route: "cafe", title: "Piggy Café", intro: "Nhận đơn, lấy món lên khay, bưng cho khách. Chế độ thư giãn không đếm giờ.", levels: LEVELS, resume: s && !s.done ? () => play(root, s) : null,
      extra: `<section class="card"><p class="eyebrow">Trang trí quán · ${coins()} xu</p><div class="row wrap">${D.decor.filter(d => d[3] || owned().includes(d[0])).map(d => owned().includes(d[0]) ? `<span class="badge ok">${P.emoji(d[2], 20)} ${d[1]} đã có</span>` : `<button class="btn small" data-buy="${d[0]}" ${coins() < d[3] ? "disabled" : ""}>${P.emoji(d[2], 20)} ${d[1]} · ${d[3]} xu</button>`).join("")}</div><p class="muted small">Xu chỉ kiếm trong trò chơi, không mua bằng tiền thật.</p></section>`});
    u.$$("[data-buy]", root).forEach(b => b.onclick = () => { if (buy(b.dataset.buy)) JP.views.cafe(root); });
  };
  return {LEVELS, make, text, add, remove, serve, pay, total, due, buy, coins, stop};
})();
