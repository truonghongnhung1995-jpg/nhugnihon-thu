/* Bản đồ: cả thị trấn là một cảnh 3D sống (W3City, cảnh "town") có nét viền mực, kéo và phóng được.
   Tệp này giữ vị trí khu, phép chiếu để đặt biểu tượng nhỏ đúng chỗ, và bảng ngày. Máy không có 3D dùng ảnh map.webp chụp từ chính cảnh đó. */
(() => {
  const W = window.W3D, C = W.mapCam = {fov: 26, pitch: .37}, t2 = Math.tan(C.fov * Math.PI / 360);
  /* a: chỗ đặt biểu tượng (x, cao, z); m: chỗ của bạn; g: chữ trong biểu tượng */
  const Z = {plaza: {a: [0, 0, 9], m: [6.2, 0, 12.5], g: "木"}, maingoi: {a: [-37, 0, 5.5], m: [-45, 0, 6], g: "家"}, doiden: {a: [-20, 0, -13.5], m: [-27, 0, -13], g: "宮"}, thapchu: {a: [20, 0, -17], m: [14, 0, -17], g: "字"}, congso: {a: [40, 0, -5.6], m: [49, 0, -4], g: "学"}, thaoduoc: {a: [43, 0, 19.5], m: [36, 0, 19], g: "薬"}, huongvi: {a: [20, 0, 31.6], m: [28, 0, 34], g: "食"}, ga: {a: [-24, 0, 32.5], m: [-31, 0, 33], g: "駅"}};
  W.mapAt = k => [Z[k].a[0], Z[k].a[2]];
  W.mapWho = {plaza: [], maingoi: ["mio", "linh"], doiden: ["gen"], thapchu: ["libra"], congso: ["sensei"], thaoduoc: ["rin"], huongvi: ["daigo", "hanae"], ga: ["kenta"]};
  W.mapPx = (d, h) => 2 * d * t2 / h;
  /* khoảng cách để thấy trọn thị trấn; màn dọc thì ưu tiên chiều cao và kéo ngang */
  W.mapFit = (w, h) => { const land = w / h, hw = 61, d = land > 1 ? Math.max(hw / (t2 * land), 122) : Math.max(118, Math.min(195, hw / (t2 * land))); return {d, w: hw, px: Math.max(0, hw - d * t2 * land), z: land > 1 ? -9 : -10}; };
  const sp = Math.sin(C.pitch), cp = Math.cos(C.pitch);
const proj = (v, w, h) => { const F = h / 2 / t2; return p => { const x = p[0] - v.x, z = p[2] - v.z, dep = v.d - z * cp, up = -z * sp; return [w / 2 + x / dep * F, h / 2 - up / dep * F]; }; };
  W.mapShot = {x: 0, z: -9, d: 149};
  W.mapShow = (v, w, h) => { const pr = proj(v, w, h); return {at: k => pr(Z[k].a), me: k => pr(Z[k].m)}; };
  /* bản ảnh cho máy không có 3D: cùng góc máy, chỉ dời và phóng ảnh */
  W.mapFlat = (v, f, w, h) => { const iw = Math.max(w, h * 16 / 9) * f.d / v.d, ih = iw * 9 / 16, lx = (w - iw) / 2 * (1 + Math.max(-1, Math.min(1, v.x / f.w))), ly = (h - ih) / 2 * (1 + Math.max(-1, Math.min(1, (v.z - f.z) / 40))), pr = proj(W.mapShot, 1600, 900), at = p => { const q = pr(p); return [lx + q[0] / 1600 * iw, ly + q[1] / 900 * ih]; }; return {at: k => at(Z[k].a), me: k => at(Z[k].m), img: () => [lx, ly, iw]}; };
  W.mapLabels = (names, av) => Object.keys(Z).map(k => `<button class="tp" data-a="${k}" style="--c:${W.A[k].c}"><i lang="ja" aria-hidden="true">${Z[k].g}</i><b>${names[k].replace("Quảng trường ", "")}</b></button>`).join("") + `<div class="tme" data-me><img src="face/${av}.webp" alt="Bạn đang ở đây"></div>`;
  /* Bảng ngày: tranh nhỏ theo buổi, ngày tiếng Nhật, mặt trời hoặc trăng quay theo giờ */
  const WD = [["にちようび", "Chủ nhật"], ["げつようび", "Thứ hai"], ["かようび", "Thứ ba"], ["すいようび", "Thứ tư"], ["もくようび", "Thứ năm"], ["きんようび", "Thứ sáu"], ["どようび", "Thứ bảy"]];
  W.calHtml = petals => { const d = new Date(), h = d.getHours() + d.getMinutes() / 60, m = d.getMonth(), ss = m < 2 || m > 10 ? ["ふゆ", "Mùa đông"] : m < 5 ? ["はる", "Mùa xuân"] : m < 8 ? ["なつ", "Mùa hè"] : ["あき", "Mùa thu"], day = h >= 6 && h < 18, w = WD[d.getDay()]; return `<svg viewBox="0 0 76 76" width="68" height="68" aria-hidden="true"><circle cx="38" cy="38" r="34" fill="${day ? "#bfe6f2" : "#4a4f86"}" stroke="#4a2c22" stroke-width="3.5"/>${Array.from({length: 12}, (_, i) => `<path d="M38 8v5" stroke="${day ? "#4a2c22" : "#fff1d2"}" stroke-width="2" transform="rotate(${i * 30} 38 38)"/>`).join("")}<g transform="rotate(${h * 15 - 180} 38 38)"><circle cx="38" cy="22" r="8" fill="${day ? "#ffc94a" : "#fff1b8"}" stroke="#4a2c22" stroke-width="2.5"/><path d="M38 40V31" stroke="${day ? "#4a2c22" : "#fff1d2"}" stroke-width="3" stroke-linecap="round"/></g><circle cx="38" cy="38" r="3.5" fill="#4a2c22"/></svg><button data-cal="${w[0]}" title="Nghe"><b lang="ja">${w[0]}</b><span>${w[1]}, ${d.getDate()} tháng ${m + 1} · ${ss[1]}</span><span>${petals} cánh hoa</span></button>`; };
})();
