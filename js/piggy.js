/* Khung dùng chung cho các trò Piggy World: độ khó, chọn kiến thức, ghi bằng chứng, tiến độ, lưu dở, hình. */
JP.piggy = (() => {
  const u = JP.u, C = JP.C, S = JP.S;
  const A = JP.adapt, JA = {auto: "Tự động", learned: "Chỉ từ đã học", new: "Thử thách từ mới"}, PLAY = {relax: "Thư giãn", normal: "Bình thường", hard: "Thử thách"};
  const ja = () => S.settings.advJa || "auto", 
    auto = () => S.settings.advAuto !== undefined ? !!S.settings.advAuto : !S.settings.advPlay, play = game => auto() && game ? A.play(game) : S.settings.advPlay || "normal";
  const word = id => C.vocab[id];
  const pic = (id, size = 44) => { const c = (JP.data.vocabImages || {})[id]; return c ? `<img src="images/tw/${c}.svg" alt="" width="${size}" height="${size}" draggable="false">` : `<span class="pg-noimg" aria-hidden="true">${u.esc((word(id) || {}).jp || "?")}</span>`; };
  const emoji = (code, size = 36) => `<img src="images/tw/${code}.svg" alt="" width="${size}" height="${size}">`;

  /* Chọn n mã trong danh sách theo độ khó: tự động lấy theo tỷ lệ của Adaptive Game Engine (mặc định 60% đã học, 30% yếu, 10% mới).
     "Chỉ từ đã học" không bao giờ đưa từ mới; không đủ thì trả về null. */
  function choose(ids, n, mode = ja(), rnd = Math.random, game = "") {
    const have = ids.filter(id => JP.srs.card(id)), fresh = ids.filter(id => !JP.srs.card(id));
    if (mode === "learned") return have.length >= n ? A.order(have, game).slice(0, n) : null;
    const idx = JP.GC.skillIndex(), weak = have.filter(id => JP.GC.tier(id, idx) <= 1), known = have.filter(id => !weak.includes(id)), out = [];
    if (mode === "new") return u.shuffle(fresh).concat(u.shuffle(have)).slice(0, n);
    while (out.length < n) {
      const r = rnd(), [k, w] = A.mix(), order = r < k ? [known, weak, fresh] : r < k + w ? [weak, known, fresh] : [fresh, known, weak];
      const list = order.map(l => l.filter(id => !out.includes(id))).find(l => l.length);
      if (!list) break;
      out.push(A.order(list, game)[0]);
    }
    return out.length === n ? out : null;
  }
  const record = (game, id, ok, skill, hint, m) => { if (id) JP.GC.record(id, ok, skill, game, "recog", hint, ok ? null : m); };
  const stars = (wrong, hint) => wrong === 0 && !hint ? 3 : wrong <= 1 ? 2 : 1;
  const done = (game, level, n) => S.log({act: "play", item: game + ":" + level, score: n, total: 3});
  const best = (game, level) => S.events.filter(e => e.act === "play" && e.item === game + ":" + level).reduce((a, e) => Math.max(a, e.score || 0), 0);
  const save = (game, st) => { try { if (st) localStorage.setItem("jp-pg-" + game, JSON.stringify(st)); else localStorage.removeItem("jp-pg-" + game); } catch (e) {} };
  const load = (game, valid) => { try { const o = JSON.parse(localStorage.getItem("jp-pg-" + game)); return o && valid(o) ? o : null; } catch (e) { return null; } };

  const starRow = n => `<span class="adv-stars" aria-label="${n} trên 3 sao">${"★".repeat(n)}${"☆".repeat(3 - n)}</span>`;
  const seg = (key, opts, cur) => `<div class="row wrap" role="group">${Object.entries(opts).map(([k, l]) => `<button class="chip" data-set="${key}" data-v="${k}" aria-pressed="${k === cur}">${l}</button>`).join("")}</div>`;
  /* Trang chọn màn */
  function menu(root, o) {
    JP.timer.set(null);
    root.innerHTML = `<nav class="crumb"><a href="#games">Trò chơi</a> › ${o.title}</nav><header class="page-head">${JP.mascot.side("cheer")}<h1>${o.title}</h1></header><p class="muted small">${o.intro}</p>
      ${o.resume ? `<button class="btn primary" id="pgResume">Chơi tiếp</button>` : ""}
      <div class="adv-map">${o.levels.map((l, i) => `<a class="adv-node" href="#${o.route}/${l.id}"><span class="adv-num">${i + 1}</span><span><b>${u.esc(l.name)}</b><small>${u.esc(l.desc || "")}</small></span>${starRow(best(o.game, l.id))}</a>`).join("")}</div>
      <section class="card"><p class="eyebrow">Độ khó tiếng Nhật</p>${seg("advJa", JA, ja())}${o.noPlay ? "" : `<p class="eyebrow">Độ khó chơi</p>${seg("advPlay", Object.assign({auto: "Tự động"}, PLAY), auto() ? "auto" : play())}${auto() ? `<p class="muted small">Lần tới: ${PLAY[play(o.game)].toLowerCase()}, theo kết quả các lượt trước của trò này.</p>` : ""}`}<p class="muted small">Nội dung chưa được người bản ngữ rà soát. Sao là thành tích trò chơi.</p></section>${o.extra || ""}`;
    u.$$("[data-set]", root).forEach(b => b.onclick = () => { if (b.dataset.set === "advPlay") { S.setSetting("advAuto", b.dataset.v === "auto"); if (b.dataset.v !== "auto") S.setSetting("advPlay", b.dataset.v); } else S.setSetting(b.dataset.set, b.dataset.v); u.$$(`[data-set="${b.dataset.set}"]`, root).forEach(x => x.setAttribute("aria-pressed", x === b)); });
    const r = u.$("#pgResume", root); if (r) r.onclick = o.resume;
  }
  const head = (route, title, right) => `<div class="adv-head"><a class="btn small" href="#${route}" aria-label="Tạm dừng, về danh sách màn">❚❚</a><b>${u.esc(title)}</b><span class="badge">${right}</span></div>`;
  function result(root, o) {
    done(o.game, o.level, o.stars);
    root.innerHTML = `<div class="card quiz-result"><div class="result-pig">${JP.mascot.svg(o.stars === 3 ? "award" : "done", {size: 120})}</div><h2>${starRow(o.stars)}</h2><p>${o.text}</p><p class="muted small">Sao là thành tích trò chơi, không phải mức thành thạo tiếng Nhật.</p>
      <div class="row center wrap"><button class="btn" id="pgAgain">Chơi lại</button><a class="btn primary" href="#${o.route}">Chọn màn</a></div></div>`;
    u.$("#pgAgain", root).onclick = o.again;
  }
  const needLearned = (root, route) => { root.innerHTML = JP.mascot.empty("think", `Chưa có đủ từ đã học cho màn này. <a href="#vocab/learn">Học vài từ</a> hoặc đổi sang “Tự động” ở <a href="#${route}">danh sách màn</a>.`); };
  /* Ví xu Piggy chung cho mọi trò. Số dư = số cũ trong cài đặt (giữ nguyên, không ghi đè nữa) + các giao dịch
     trong lịch sử. Mỗi giao dịch mang mã cố định nên tải lại, nhập tệp hay đồng bộ không cộng hai lần. */
  const wallet = {
    base: () => (S.settings.cafe || {}).coins || 0,
    moves: () => S.events.filter(e => e.act === "coin"),
    balance: () => Math.max(0, wallet.base() + wallet.moves().reduce((a, e) => a + (e.amount || 0), 0)),
    owned: () => u.uniq(((S.settings.cafe || {}).own || []).concat(wallet.moves().filter(e => e.key).map(e => e.key))),
    has: eid => S.events.some(e => e.eid === eid),
    add(eid, amount, src, key) {
      if (wallet.has(eid)) return false;
      S.log({act: "coin", eid, amount, src, key: key || undefined});
      if (key) S.setSetting("cafe", {coins: wallet.base(), own: wallet.owned()});
      return true;
    },
    spend: (key, price) => !wallet.owned().includes(key) && wallet.balance() >= price && wallet.add("buy-" + key, -price, "cafe", key),
    grant: (key, src) => !wallet.owned().includes(key) && wallet.add("gift-" + key, 0, src, key)
  };
  return {JA, PLAY, ja, play, auto, word, pic, emoji, choose, record, stars, done, best, save, load, menu, head, result, needLearned, starRow, wallet};
})();
