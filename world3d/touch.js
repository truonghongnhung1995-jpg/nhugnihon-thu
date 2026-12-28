/* Chạm vào vật bất kỳ trong thế giới 3D → hiện từ tiếng Nhật, phiên âm, nghĩa và đọc lên. Không cần đứng gần, không tính điểm hay thưởng.
   Ngoài phố: city.js ghi sẵn khung bao của từng loại vật (D.tap). Trong nhà: món đồ gần chỗ chạm nhất. Quảng trường: nhận theo vị trí và màu vật liệu. */
window.W3Touch = (() => {
  /* Từ của cảnh vật chưa có trong kho giáo trình */
  const EX = {"さくら": "hoa anh đào", "もみじ": "lá phong đỏ", "たけ": "cây tre", "ちょうちん": "đèn lồng giấy", "とうろう": "đèn lồng đá", "はた": "lá cờ", "こいのぼり": "cờ cá chép", "のれん": "rèm vải trước cửa tiệm", "ベンチ": "ghế băng dài", "じどうはんばいき": "máy bán hàng tự động", "とりい": "cổng đền", "たいこ": "trống lớn", "たき": "thác nước", "えま": "bảng gỗ ghi điều ước", "すいしゃ": "guồng nước", "ふうりん": "chuông gió", "だんご": "bánh viên xiên que", "たこやき": "bánh bạch tuộc", "たいやき": "bánh cá nhân đậu", "ラーメン": "mì ramen", "はちみつ": "mật ong", "ゆか": "sàn nhà", "かわら": "ngói lợp mái", "やたい": "quầy hàng rong", "おゆ": "nước nóng", "うえき": "cây cảnh trong chậu", "ごみばこ": "thùng rác", "べんとう": "cơm hộp", "りんごあめ": "táo kẹo", "おめん": "mặt nạ", "やきそば": "mì xào", "きんぎょ": "cá vàng", "かきごおり": "đá bào", "ふじ": "hoa tử đằng", "おみくじ": "quẻ xin ở đền", "すだれ": "mành tre che nắng", "せんたくもの": "đồ giặt đang phơi", "たぬき": "lửng Nhật, tượng cầu may trước quán", "エアコン": "máy lạnh", "カウンター": "quầy, bàn quầy", "カート": "xe đẩy siêu thị", "ひきだし": "ngăn kéo", "だるま": "búp bê Daruma cầu may", "こづつみ": "bưu kiện", "こたつ": "bàn sưởi có chăn", "いろり": "bếp lửa giữa sàn nhà cổ", "スーツケース": "va li", "しょどう": "thư pháp", "ソファー": "ghế sofa", "おもちゃ": "đồ chơi", "せんたくき": "máy giặt", "ばんごう": "số thứ tự", "かいさつぐち": "cửa soát vé", "つぼ": "bình gốm, hũ", "ほね": "xương", "ぶんぼうぐ": "văn phòng phẩm", "カレンダー": "tờ lịch", "ピアノ": "đàn piano"};
  /* Chữ trên biển hiệu, rèm, cờ ngoài phố. Từ có trong giáo trình thì lấy nghĩa ở kho từ, còn lại tra ở đây. */
  const SIGN = {"のりば": "chỗ lên xe", "おまもり": "bùa hộ mệnh", "みせ": "cửa tiệm", "てがみや": "tiệm thư", "うち": "nhà", "はな": "hoa", "ゆ": "nước nóng, dấu hiệu nhà tắm", "さくらそう": "chung cư Hoa Anh Đào", "もえる": "cháy được (rác cháy được)", "びん": "chai lọ (rác thủy tinh)", "かぐや": "tiệm đồ gỗ", "パンや": "tiệm bánh mì", "コンビニ さくら": "cửa hàng tiện lợi Sakura", "おにぎり 120えん": "cơm nắm 120 yên", "にくまん あたたかい": "bánh bao thịt nóng hổi", "しんはつばい": "hàng mới ra", "さかなや": "hàng cá", "カフェ モチ": "quán cà phê Mochi", "ぎゅうにくや": "hàng thịt bò", "すし": "sushi", "そば": "mì soba", "いらっしゃい": "mời vào", "スーパー さくら": "siêu thị Sakura", "たこやき": "bánh bạch tuộc nướng", "たいやき": "bánh cá nướng", "ごちゅうもん": "gọi món", "にくや": "hàng thịt", "ふじえき まえ": "trước ga Hoa Tím", "さくら駅": "ga Sakura", "べんとう": "cơm hộp", "バスのりば": "bến xe buýt", "にほんご がっこう": "trường tiếng Nhật", "ぶんぼうぐ": "văn phòng phẩm", "たんてい じむしょ": "văn phòng thám tử", "ほんや": "hiệu sách", "べんきょう": "học bài", "がんばろう": "cùng cố gắng nào", "くすりや": "hiệu thuốc", "おすすめ": "món nên thử", "はーぶ": "thảo mộc", "はちみつ": "mật ong", "おんせん": "suối nước nóng", "クリニック": "phòng khám", "ふるほん": "sách cũ", "しょどう": "thư pháp", "ことばの もん": "cổng Ngôn Từ", "せきひ": "bia đá", "さくらじんじゃ": "đền Sakura", "りんごあめ": "táo bọc đường", "おめん": "mặt nạ", "やきそば": "mì xào", "きんぎょ": "cá vàng", "かきごおり": "đá bào", "だんご": "bánh viên", "ひらがな": "chữ Hiragana", "カタカナ": "chữ Katakana", "ふで": "bút lông"};
  Object.values(window.W3D.A).forEach(a => { SIGN[a.jp] = a.name; });
  let K, card, tm, last = {}, inv = null;
  /* điểm chạm P có nằm trên mặt một tấm biển không */
  function sign(P, D) { let best = null, bv = 9; for (const r of D.signs || []) { if ([...r.t].length < 2 && r.t !== "ゆ") continue; const q = P.clone().applyMatrix4(r.i || (r.i = r.m.clone().invert())); if (Math.abs(q.z) > .16 || Math.abs(q.x) > r.w / 2 + .03 || Math.abs(q.y) > r.h / 2 + .03) continue; const v = r.w * r.h; if (v < bv) { bv = v; best = r.t.replace(/\n/g, " "); } } if (!best) return null; const y = /^(\d+)円$/.exec(best); if (y) { const k = window.W3D.NUM(+y[1]) + "えん"; EX[k] = y[1] + " yên"; return k; } if (!K.voc(best) && SIGN[best]) EX[best] = SIGN[best]; return K.voc(best) || SIGN[best] ? best : null; }
  function show(a, x, y) {
    const [r, sub] = Array.isArray(a) ? a : [a], {JP, say, esc} = K, w = K.voc(r), vi = w ? w.vi : EX[r] || (sub && !/[一-龯]/.test(r) ? sub : ""); if (!vi) return false;
    hide(); card = document.createElement("div"); card.id = "tw"; card.className = "card"; card.setAttribute("role", "status");
    const kana = w ? w.reading : r;
    card.innerHTML = `<b lang="ja" class="k">${esc(kana)}</b>${w && w.jp !== w.reading ? `<span class="kj" lang="ja">${esc(w.jp)}</span>` : ""}<p>${esc(vi)}</p><div class="row"><button data-s>Nghe</button>${w ? `<button class="p" data-m>Câu ví dụ</button>` : ""}<button data-c aria-label="Đóng">✕</button></div>`;
    K.ui.append(card); const b = card.getBoundingClientRect(), W = innerWidth, H = innerHeight; card.style.left = Math.max(8, Math.min(W - b.width - 8, x - b.width / 2)) + "px"; card.style.top = Math.max(H > 500 ? 142 : 70, Math.min(H - b.height - 10, y - b.height - 22)) + "px";
    const q = s => card.querySelector(s); q("[data-s]").onclick = () => { say(kana); arm(); }; q("[data-c]").onclick = hide; if (w) q("[data-m]").onclick = () => { hide(); K.word(w.id); };
    say(kana); arm(); return true;
  }
  const hide = () => { clearTimeout(tm); if (card) card.remove(); card = null; }, arm = () => { clearTimeout(tm); tm = setTimeout(hide, 7000); };
  const under = (o, g) => { for (; o; o = o.parent) if (o === g) return true; return false; };
  /* Trả về danh sách từ có thể, đúng nhất đứng trước */
  function what(px, py) {
    const T = K.T, cv = K.canvas.getBoundingClientRect(), rc = new T.Raycaster(); rc.setFromCamera(new T.Vector2((px - cv.left) / cv.width * 2 - 1, 1 - (py - cv.top) / cv.height * 2), K.cam());
    const G = K.get(), L = []; G.scene.traverseVisible(m => { if (m.isMesh && !m.userData.blob && !under(m, G.me) && !(m.material && m.material.depthWrite === false && G.area !== "plaza")) L.push(m); });
    const hits = rc.intersectObjects(L, false), up = rc.ray.direction.y; last = {sky: true};
    const dv = rc.ray.direction, fuji = dv.z < 0 && up < .36 - 1.3 * Math.abs(dv.x / dv.z), far = G.area === "plaza" || !fuji && up > .1 ? ["そら"] : ["やま"]; let h = hits.find(x => !(x.object.material && x.object.material.transparent && x.object.material.opacity < .3)); if (!h) return up > 0 ? far : ["みち"];
    const P = h.point; last = {P: P.clone(), d: h.distance, sky: false, who: G.people.find(g => under(h.object, g))}; const top = (() => { let o = h.object; while (o.parent && o.parent !== G.scene) o = o.parent; return o; })();
    if (G.pet && under(h.object, G.pet)) return ["ぶた"]; if (G.people.some(g => under(h.object, g))) return ["ひと"];
    if (G.room) { const D = G.D, O = [], add = (d, r) => O.push([d, r]); D.spots.forEach(([id, x, z]) => { const d = Math.hypot(P.x - x, P.z - z); if (d < 1.15 && P.y > .1) add(d, "#" + id); }); const n = (x, z, r, w) => { const d = Math.hypot(P.x - x, P.z - z); if (d < r) add(d + .2, w); }; if (P.y > .15 && D.midw) n(D.midw[1], D.midw[2], D.midw[3], D.midw[0]); if (P.y > .15 && D.board) n(D.board[0], D.board[1], 1, "こくばん"); (D.stairs || []).forEach(([x, z]) => n(x, z, 1.5, "かいだん")); n(D.exit[0], D.exit[1], 1, "でぐち"); O.sort((a, b) => a[0] - b[0]); return O.map(x => x[1]).concat(P.y < .1 ? "ゆか" : P.y > .6 ? "かべ" : "ゆか"); }
    if (G.area === "plaza") return plaza(P, h, G, up);
    if (h.distance > 75 || top !== G.D.group && P.y > .3) last.sky = true; if (h.distance > 75 || top !== G.D.group) return P.y < .1 ? ["くさ"] : far;
    const sg = sign(P, G.D); if (sg) return [sg];
    const e = .08, V = G.D.tap.filter(t => P.x > t.a[0] - e && P.x < t.b[0] + e && P.y > t.a[1] - e && P.y < t.b[1] + e && P.z > t.a[2] - e && P.z < t.b[2] + e).sort((a, b) => a.v - b.v).map(t => [t.w, t.vi]);
    return V.concat(P.y < .14 ? (Math.abs(P.x) < G.D.W + 1.5 ? "みち" : "くさ") : []);
  }
  function plaza(P, h, G, up) {
    const m = h.object, c = m.material && m.material.color ? m.material.color.getHexString() : "", y = P.y - G.ground, r = Math.hypot(P.x, P.z); if (h.distance > 95) last.sky = true; if (h.distance > 95) return up > -.12 ? ["そら"] : ["くさ"];
    if (/^(5aa3b0|6fcdf0)$/.test(c)) return ["いけ", "みず"]; if (/^(ff8a4a|fff3e6|ff6f6a|ffb15a)$/.test(c) && y < .4 && r < 16) return ["さかな"];
    if (/^(e0463a|bd875a)$/.test(c) && r < 22 && y < 2.8 && Math.abs(P.x) > 5) return ["はし"]; if (/^(b98a5e|f2b04a)$/.test(c) && m.geometry.attributes.position.count < 120) return ["とり"];
    if (/^(fff6f0|ffb3c6)$/.test(c) && y < 2.6 && r > 20) return ["ねこ"]; if (/^(a9a1b8|ffe2a0)$/.test(c)) return ["とうろう"]; if (c === "e8483a") return ["ちょうちん"]; if (/^(d9402f|2a2428)$/.test(c) && r > 38) return ["とりい"]; if (/^(bfe6ff|ff9fbd)$/.test(c) && y > 3) return ["ふうりん"];
    if (/^(ff9fbd|ffe27a|9be0b0|b9a6ff|ffffff)$/.test(c) && m.geometry.attributes.position.count === 900 && r > 24) return ["だんご"];
    if (r < 13 && y > 6.5) return ["さくら", "はな"]; if (r < 7 && y > .5) return ["き"];
    if (m.isInstancedMesh) return /^(ec8fb3)$/.test(c) ? ["はな"] : y > 2.4 ? ["き"] : /5fae78/.test(c) ? ["くさ"] : /e3d5c6/.test(c) ? ["いし"] : r > 40 ? ["き"] : ["はな"];
    if (/^(525f83|907fc0|c58295|798ac6)$/.test(c)) return ["かわら"]; if (y < .22) return r < 48 ? ["みち"] : ["くさ"]; if (/^(b3aca8|e3d5c6|cfc3de)$/.test(c)) return ["いし"];
    if (r > 19 && r < 36 && y > .3) return ["みせ"]; return y > 3 ? ["き"] : r < 12 ? ["いし"] : [];
  }
  /* Mặt đất: chỉ hiện nhãn nhỏ, không đọc, để không làm phiền khi đi lại */
  const FLOOR = new Set(["みち", "くさ", "ゆか"]);
  function mini(r, x, y) { hide(); const w = K.voc(r), vi = w ? w.vi : EX[r]; if (!vi) return; card = document.createElement("div"); card.id = "tw"; card.className = "card mini"; card.innerHTML = `<b lang="ja" class="k">${K.esc(w ? w.reading : r)}</b><p>${K.esc(vi)}</p>`; K.ui.append(card); const b = card.getBoundingClientRect(); card.style.left = Math.max(8, Math.min(innerWidth - b.width - 8, x - b.width / 2)) + "px"; card.style.top = Math.max(70, y - b.height - 26) + "px"; tm = setTimeout(hide, 2000); }
  function tap(x, y) {
    const L = what(x, y), go = K.go ? K.go(x, y, last) : ""; if (go === "act") { hide(); return "act"; }
    for (const r of L) { const k = Array.isArray(r) ? r[0] : r; if (go && FLOOR.has(k)) { mini(k, x, y); return r; } if (show(r, x, y)) return r; } hide(); return null;
  }
  function init(k) {
    K = k; let s = null; const c = K.canvas;
    c.addEventListener("pointerdown", e => { s = s ? null : {x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId}; });
    c.addEventListener("pointercancel", () => { s = null; });
    c.addEventListener("pointerup", e => { const a = s; s = null; if (!a || a.id !== e.pointerId || Math.hypot(e.clientX - a.x, e.clientY - a.y) > 9 || performance.now() - a.t > 450 || !K.ok()) return; tap(e.clientX, e.clientY); });
  }
  return {init, tap, what, hide, EX};
})();
