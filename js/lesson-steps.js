/* Học bài theo từng bước: mỗi màn một ý, có câu hỏi nhanh ngay sau mỗi mẫu ngữ pháp. Bọc ngoài màn bài học sẵn có, dùng lại đúng nội dung cũ;
   nút "Cả bài" trở về cách xem một trang dài. Câu hỏi nhanh không tính vào điểm hay lịch ôn. */
(() => {
  const u = JP.u, C = JP.C, KEY = "nhug-lesson-view", pos = {}, base = JP.views.lesson;
  const get = () => { try { return localStorage.getItem(KEY) || "step"; } catch (e) { return "step"; } }, put = v => { try { localStorage.setItem(KEY, v); } catch (e) { } };
  function quick(q) {
    const d = document.createElement("section"); d.className = "card ls-q"; const L = u.shuffle(q.opts.map((t, i) => ({t, ok: i === q.a})));
    d.innerHTML = `<p class="eyebrow">Hỏi nhanh</p><h2>${u.ruby(q.q)}</h2>${q.show ? `<p class="jp ls-show" lang="ja">${u.ruby(q.show)}</p>` : ""}<div class="ls-o">${L.map((o, i) => `<button class="opt" data-i="${i}">${u.ruby(o.t)}</button>`).join("")}</div><p class="ls-f" aria-live="polite"></p>`;
    d.onclick = e => { const b = e.target.closest("[data-i]"); if (!b || d.dataset.done) return; const o = L[+b.dataset.i], f = d.querySelector(".ls-f"); b.classList.add(o.ok ? "right" : "wrong"); if (o.ok) { d.dataset.done = 1; f.innerHTML = `<b class="ok-text">Đúng rồi.</b> ${u.ruby(q.why || "")}`; d.dispatchEvent(new CustomEvent("ls-ok", {bubbles: true})); } else { b.disabled = true; f.innerHTML = `Chưa đúng. Thử lại nhé.`; } };
    return d;
  }
  /* cắt phần Kiến thức thành từng màn: mục tiêu, từng khối bài, từng mẫu ngữ pháp rồi câu hỏi của mẫu đó */
  function cut(body, L) {
    const S = [], goals = body.querySelector(".card"), art = body.querySelector("article.prose"), G = C.lessonGrammar(L), cards = [...body.querySelectorAll(".grammar-list > *")];
    if (goals) S.push([goals]);
    if (art) { let cur = null, len = 0; const flush = () => { if (cur && cur.childNodes.length) S.push([cur]); cur = null; len = 0; }; [...art.children].forEach(e => { const n = (e.textContent || "").trim().length, head = /^H[1-4]$/.test(e.tagName); if (!cur || head && len > 60 || len + n > 420) { flush(); cur = document.createElement("article"); cur.className = "card prose"; } cur.append(e); len += n; }); flush(); art.remove(); }
    if (JP.kanaSay) { const ch = C.lessonChars(L).filter(c => C.kana[c]); if (ch.length && ch.length < 24) { const a = JP.kanaSay.screen(ch); if (a) S.push([a], [JP.kanaSay.beatScreen(ch)]); } }
    cards.forEach((c, i) => { if (c.tagName === "DETAILS") c.open = true; S.push([c]); const q = G[i] && G[i].quiz || []; q.slice(0, 2).forEach(x => { if (x && x.opts && x.q) S.push([quick(x)]); }); });
    return S;
  }
  JP.views.lesson = (root, id, tab, ...rest) => {
    document.body.classList.remove("ls-on", "ls-in"); base(root, id, tab, ...rest); const body = root.querySelector("#lessonBody"), L = C.lessons[id]; if (!body || !L || tab && tab !== "learn" || L.kind === "test") return;
    const last = body.querySelector(":scope > .row a.btn.primary"); if (!last) return; const mode = get();
    const sw = document.createElement("div"); sw.className = "seg ls-sw"; sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Cách xem bài"); sw.innerHTML = `<button data-m="step" aria-pressed="${mode === "step"}">Từng bước</button><button data-m="all" aria-pressed="${mode !== "step"}">Cả bài</button>`; sw.onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; put(b.dataset.m); JP.views.lesson(root, id, tab); }; body.before(sw); if (mode !== "step") return;
    const href = last.getAttribute("href"), nextName = last.textContent.replace(/^Tiếp:\s*/, ""), S = cut(body, L); if (S.length < 2) return; const bar = document.createElement("div"); body.innerHTML = `<div class="ls-p" role="progressbar" aria-valuemin="1" aria-valuemax="${S.length}"></div><div class="ls-b"></div>`; bar.className = "ls-bar"; bar.innerHTML = `<button class="btn" data-p>Quay lại</button><button class="btn primary" data-n>Tiếp</button>`; body.append(bar); document.body.classList.add("ls-on");
    const P = body.querySelector(".ls-p"), box = body.querySelector(".ls-b"), pb = bar.querySelector("[data-p]"), nb = bar.querySelector("[data-n]"); let i = Math.min(pos[id] || 0, S.length - 1);
    const show = (move) => { pos[id] = i; document.body.classList.toggle("ls-in", i > 0); P.innerHTML = S.map((_, k) => `<i class="${k <= i ? "on" : ""}"></i>`).join("") + `<span>${i + 1}/${S.length}</span>`; P.setAttribute("aria-valuenow", i + 1); box.replaceChildren(...S[i]); pb.disabled = !i; const q = S[i][0], wait = q.classList.contains("ls-q") && !q.dataset.done; nb.textContent = i === S.length - 1 ? nextName : wait ? "Bỏ qua câu này" : "Tiếp"; nb.classList.toggle("primary", !wait); if (move) window.scrollTo({top: Math.max(0, body.getBoundingClientRect().top + scrollY - 12)}); };
    box.addEventListener("ls-ok", () => { nb.classList.add("primary"); nb.textContent = i === S.length - 1 ? nextName : "Tiếp"; });
    pb.onclick = () => { if (i) { i--; show(1); } }; nb.onclick = () => { if (i < S.length - 1) { i++; show(1); } else { pos[id] = 0; location.hash = href; } }; show();
  };
  window.addEventListener("hashchange", () => { if (!/^#lesson\//.test(location.hash)) document.body.classList.remove("ls-on", "ls-in"); });
})();
