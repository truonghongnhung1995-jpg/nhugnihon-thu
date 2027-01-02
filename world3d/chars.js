/* Nhugnihon 3D – nhân vật chibi (Character N5, phương án B, khoảng 3,7 đầu).
   Mỗi khớp là một Group cứng: chỉ xoay, không bao giờ co giãn, nên thân không thể bị kéo dài.
   Tóc, mặt, quần áo, phụ kiện là các phần tách rời, gộp theo khớp để ít lệnh vẽ. */
window.W3Chars = T => {
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const col = c => new T.Color(c);
  /* ----- Gom hình theo khớp ----- */
  class Bag {
    constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
    add(g, color, m) {
      if (m) g.applyMatrix4(m);
      const P = g.attributes.position, N = g.attributes.normal, base = this.p.length / 3, k = typeof color === "function" ? null : col(color), v = V(0, 0, 0);
      for (let i = 0; i < P.count; i++) {
        this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i));
        const q = k || col(color(v.fromBufferAttribute(P, i), i)); this.c.push(q.r, q.g, q.b);
      }
      if (g.index) for (let i = 0; i < g.index.count; i++) this.i.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.i.push(base + i);
      g.dispose(); return this;
    }
    mesh(mat) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
      const m = new T.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m;
    }
  }
  const mx = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) => new T.Matrix4().compose(V(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), V(sx, sy, sz));
  const ball = (b, c, x, y, z, rx, ry = rx, rz = rx, rot = [0, 0, 0], seg = 16) => b.add(new T.SphereGeometry(1, seg, Math.max(8, seg * .7 | 0)), c, mx(x, y, z, ...rot, rx, ry, rz));
  const cyl = (b, c, x, y, z, r1, r2, h, rot = [0, 0, 0], sz = 1, seg = 18) => b.add(new T.CylinderGeometry(r1, r2, h, seg), c, mx(x, y, z, ...rot, 1, 1, sz));
  const box = (b, c, x, y, z, w, h, d, rot = [0, 0, 0], r = .012) => b.add(rbox(w, h, d, r), c, mx(x, y, z, ...rot));
  function rbox(w, h, d, r) { r = Math.min(r, w * .49, h * .49, d * .49); const g = new T.BoxGeometry(w, h, d, 3, 3, 3), P = g.attributes.position, N = g.attributes.normal, H = [w / 2, h / 2, d / 2];
    for (let i = 0; i < P.count; i++) { const p = [P.getX(i), P.getY(i), P.getZ(i)].map((v, k) => Math.abs(v) < H[k] * .9 ? Math.sign(v) * (H[k] - r) : v), q = p.map((v, k) => Math.max(-(H[k] - r), Math.min(H[k] - r, v))), n = V(p[0] - q[0], p[1] - q[1], p[2] - q[2]).normalize(); P.setXYZ(i, q[0] + n.x * r, q[1] + n.y * r, q[2] + n.z * r); N.setXYZ(i, n.x, n.y, n.z); } return g; }
  const lathe = (b, c, pts, sz = 1, a0 = 0, aL = Math.PI * 2, m, seg = 28) => { const g = new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg, a0, aL); g.scale(1, 1, sz); g.computeVertexNormals(); return b.add(g, c, m); };
  /* Lọn tóc: ống thuôn theo đường cong */
  function lock(b, c, pts, r0, prof = t => Math.min(1, .35 + t * 3.2) * Math.sin(Math.PI * Math.min(1, .5 + t * .5)) ** .55, flat = .72) {
    const cv = new T.CatmullRomCurve3(pts.map(p => V(...p))), N = 12, K = 8, pos = [], idx = [], fr = cv.computeFrenetFrames(N, false);
    for (let i = 0; i <= N; i++) { const t = i / N, p = cv.getPoint(t), r = r0 * Math.max(.04, prof(t));
      const out = V(p.x, 0, p.z).normalize(), tan = fr.tangents[i], side = V(0, 0, 0).crossVectors(tan, out).normalize(), up = V(0, 0, 0).crossVectors(side, tan).normalize();
      for (let k = 0; k < K; k++) { const a = k / K * Math.PI * 2; pos.push(...p.clone().addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r * flat).toArray()); } }
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = i * K + k, d = i * K + (k + 1) % K; idx.push(a, d, a + K, d, d + K, a + K); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); b.add(g, c);
  }
  function sakura(b, x, y, z, s, c = "#8f79d6", ry = 0, rx = 0) {
    const M = mx(x, y, z, rx, ry, 0, s, s, s);
    for (let j = 0; j < 5; j++) { const a = j * Math.PI * .4, m = M.clone().multiply(mx(Math.sin(a) * .55, Math.cos(a) * .55, 0, 0, 0, -a, .42, .52, .16)); b.add(new T.SphereGeometry(1, s > .05 ? 10 : 6, s > .05 ? 6 : 4), c, m); }
    b.add(new T.SphereGeometry(1, 6, 4), "#f7dd7a", M.clone().multiply(mx(0, 0, .12, 0, 0, 0, .24, .24, .14)));
  }

  /* ----- Vật liệu ----- */
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: .82, metalness: 0, side: T.DoubleSide});
  /* Hộp sọ một khối: má đầy, cằm thon tròn, không ghép hai quả cầu nên không có đường gờ quanh cằm */
  const skull = d => { const f = Math.max(0, d.z + .15), lo = Math.max(0, -d.y - .12), ck = Math.exp(-(((d.y + .3) / .3) ** 2)); return V(d.x * (1 + .045 * ck * f - .2 * lo * lo * (.5 + f * .5)), d.y * (d.y < 0 ? .97 : 1), d.z * (1 + .02 * ck * f) + .05 * lo * lo); };
  const faceCache = {};
  /* Khuôn mặt vẽ trên một mảnh ôm sát đầu, nên nhìn nghiêng 45° hay 90° vẫn đúng. 3 khung: thường, chớp mắt, vui. */
  function faceTex(o) {
    const key = JSON.stringify(o); if (faceCache[key]) return faceCache[key];
    const cv = document.createElement("canvas"); cv.width = 1536; cv.height = 512; const g = cv.getContext("2d");
    for (let f = 0; f < 3; f++) {
      g.save(); g.translate(f * 512 + 256, 0); g.lineCap = "round"; g.lineJoin = "round";
      const ex = o.pig ? 118 : 102, ey = o.pig ? 236 : 274;
      if (!o.pig) for (const s of [-1, 1]) { g.save(); g.translate(s * 160, 346); g.scale(1, .66); const gr = g.createRadialGradient(0, 0, 4, 0, 0, 50); gr.addColorStop(0, "rgba(255,128,128,.55)"); gr.addColorStop(.55, "rgba(255,132,130,.34)"); gr.addColorStop(1, "rgba(255,140,135,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 50, 0, 7); g.fill(); g.restore(); }
      for (const s of [-1, 1]) {
        g.save(); g.translate(s * ex, ey);
        if (f === 0 && !o.calm) {
          if (!o.pig) { /* mắt to tròn, tròng nâu đậm, ba đốm sáng */
            const ink = "#3a2320"; g.fillStyle = "#fffdfa"; g.beginPath(); g.ellipse(0, 2, 45, 53, 0, 0, 7); g.fill();
            const ir = g.createLinearGradient(0, -46, 0, 52); ir.addColorStop(0, "#2e1a18"); ir.addColorStop(.5, o.eye); ir.addColorStop(1, o.eye2); g.fillStyle = ir; g.beginPath(); g.ellipse(-s * 3, 5, 38, 47, 0, 0, 7); g.fill();
            g.fillStyle = "#1f1213"; g.beginPath(); g.ellipse(-s * 3, 3, 20, 26, 0, 0, 7); g.fill(); g.fillStyle = "rgba(255,226,190,.42)"; g.beginPath(); g.ellipse(-s * 3, 34, 22, 11, 0, 0, 7); g.fill();
            g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-15, -16, 13, 16, .2, 0, 7); g.fill(); g.beginPath(); g.ellipse(13, 21, 7, 8, 0, 0, 7); g.fill(); g.beginPath(); g.arc(14, -17, 4, 0, 7); g.fill();
            g.strokeStyle = ink; g.lineWidth = 9; g.beginPath(); g.moveTo(-s * 43, -8); g.bezierCurveTo(-s * 36, -62, s * 30, -66, s * 46, -12); g.stroke();
            g.lineWidth = o.lash ? 8 : 6; g.beginPath(); g.moveTo(s * 45, -14); g.quadraticCurveTo(s * 54, -19, s * (o.lash ? 63 : 55), -30); g.stroke(); if (o.lash) { g.lineWidth = 6; g.beginPath(); g.moveTo(s * 36, -34); g.quadraticCurveTo(s * 43, -40, s * 49, -50); g.stroke(); }
          } else { const rw = 27, rh = 36, gr = g.createLinearGradient(0, -rh, 0, rh); gr.addColorStop(0, "#2d2140"); gr.addColorStop(.55, o.eye); gr.addColorStop(1, o.eye2); g.fillStyle = gr; g.beginPath(); g.ellipse(-s * 3, 5, rw, rh, 0, 0, 7); g.fill(); g.fillStyle = "#170e10"; g.beginPath(); g.ellipse(-s * 3, 4, rw * .5, rh * .52, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-12, -11, 10, 12, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(9, 20, 5, 6, 0, 0, 7); g.fill(); }
        } else { g.strokeStyle = o.pig ? "#2d2140" : "#33201c"; g.lineWidth = 9; g.beginPath(); if (f === 2 || o.calm) { g.moveTo(-30, 12); g.quadraticCurveTo(0, -26, 30, 12); } else { g.moveTo(-32, 4); g.quadraticCurveTo(0, 26, 32, 4); } g.stroke(); }
        if (!o.pig) { g.strokeStyle = o.brow; g.globalAlpha = .82; g.lineWidth = o.lash ? 9 : 13; g.beginPath(); g.moveTo(-s * 24, -84); g.quadraticCurveTo(s * 8, -100, s * 38, -82); g.stroke(); g.globalAlpha = 1; }
        g.restore();
        if (o.pig) { g.fillStyle = "rgba(240,110,140,.5)"; g.beginPath(); g.ellipse(s * 176, 312, 36, 24, 0, 0, 7); g.fill(); }
      }
      if (!o.pig) {
        if (f === 1 || o.calm) { g.strokeStyle = "#b0524c"; g.lineWidth = 7; g.beginPath(); g.moveTo(-24, 372); g.quadraticCurveTo(0, 394, 24, 372); g.stroke(); }
        else { /* miệng cười tròn, mềm, không góc nhọn */
          const w = f === 2 ? 36 : 28, h = f === 2 ? 42 : 31, m = () => { g.beginPath(); g.moveTo(-w, 368); g.quadraticCurveTo(0, 378, w, 368); g.bezierCurveTo(w * .95, 368 + h * 1.12, -w * .95, 368 + h * 1.12, -w, 368); g.closePath(); }; g.save(); m(); g.fillStyle = "#a63c44"; g.fill(); g.clip(); g.fillStyle = "#ff9a97"; g.beginPath(); g.ellipse(0, 372 + h, w * .66, h * .46, 0, 0, 7); g.fill(); g.fillStyle = "#fffaf6"; g.beginPath(); g.ellipse(0, 366, w * .72, 10, 0, 0, 7); g.fill(); g.restore(); m(); g.strokeStyle = "#a63c44"; g.lineWidth = 5; g.stroke(); }
        if (o.beard) { g.fillStyle = o.beard; g.beginPath(); g.moveTo(-56, 358); g.quadraticCurveTo(-24, 342, 0, 356); g.quadraticCurveTo(24, 342, 56, 358); g.quadraticCurveTo(28, 374, 0, 366); g.quadraticCurveTo(-28, 374, -56, 358); g.fill(); }
        if (o.glasses) { g.strokeStyle = "#7a5a4a"; g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * ex, ey + 4, 64, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(-38, ey); g.lineTo(38, ey); g.stroke(); }
      }
      g.restore();
    }
    const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(1 / 3, 1); return faceCache[key] = t;
  }
  function patch(R, az, e0, e1, k, shape) {
    const N = 22, pos = [], nor = [], uv = [], idx = [];
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const a = (i / N - .5) * 2 * az, e = e0 + (e1 - e0) * j / N, d = V(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
      const q = shape ? shape(d) : d; pos.push(q.x * R[0] * k, q.y * R[1] * k, q.z * R[2] * k); nor.push(...V(d.x / R[0], d.y / R[1], d.z / R[2]).normalize().toArray()); uv.push(i / N, j / N); }
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }
  /* đầu không nhận bóng đổ, nên mặt luôn sáng đều, không bị vệt cắt ngang */
  const face = (R, o, az, e0, e1, k) => { const map = faceTex(o).clone(); map.needsUpdate = true; const m = new T.Mesh(patch(R, az, e0, e1, k, o.pig ? null : skull), new T.MeshStandardMaterial({map, transparent: true, roughness: .75, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2})); m.renderOrder = 2; m.receiveShadow = false; return m; };

  /* ----- 8 kiểu tóc (ảnh tham chiếu 02) ----- */
  const HR = [.262, .272, .255], sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const LINE = { /* chân tóc: độ cao theo góc quanh đầu; phần dưới đường này chìm trong đầu nên không hở da */
    1: a => a > -.35 ? .78 - 1.0 * Math.abs(a + .35) ** 1.25 : .78 - 1.5 * Math.abs(a + .35),
    2: a => a > -.3 ? .8 - .95 * Math.abs(a + .3) ** 1.3 : .8 - 1.5 * Math.abs(a + .3),
    3: a => .5 + .18 * Math.cos(a * 5 + .5) - .75 * Math.max(0, Math.abs(a) - .75) * 2,
    4: a => .43 + .05 * Math.cos(a * 13) - .9 * Math.max(0, Math.abs(a) - .72) * 2,
    5: a => .52 + .12 * Math.sin(a * 7 + 1) - .7 * Math.max(0, Math.abs(a) - .85) * 1.6,
    6: a => .86 - .72 * Math.abs(a) ** .9,
    7: a => .56 + .13 * Math.sin(a * 6 - 1) - .7 * Math.max(0, Math.abs(a) - .85) * 1.6,
    8: a => .74 + .05 * Math.cos(a * 5) - .75 * Math.max(0, Math.abs(a) - .9) * 1.7
  };
  function hair(b, style, c) {
    const S = +style || 1, long = S <= 4, base = col(c), dark = base.clone().multiplyScalar(.8), lite = base.clone().lerp(col("#ffd9b0"), .075);
    const g = new T.SphereGeometry(1, 64, 36), P = g.attributes.position, cs = [], vol = {1: 1.13, 2: 1.12, 3: 1.09, 4: 1.1, 5: 1.14, 6: 1.12, 7: 1.13, 8: 1.12}[S];
    for (let i = 0; i < P.count; i++) {
      const d = V(P.getX(i), P.getY(i), P.getZ(i)), a = Math.atan2(d.x, d.z), e = Math.asin(Math.max(-1, Math.min(1, d.y))), aa = Math.abs(a);
      const low = long ? -.95 : aa > 2 ? -.62 : -.28, ln = aa > 1.32 ? low : LINE[S](a), l2 = aa > 1.12 && aa <= 1.32 ? LINE[S](Math.sign(a) * 1.12) * (1 - (aa - 1.12) / .2) + low * (aa - 1.12) / .2 : ln;
      const k = sm(l2 - .13, l2 + .05, e), pole = Math.cos(e), rid = Math.sin(a * (long ? 13 : 9) + e * 4 + (S === 5 || S === 7 ? Math.sin(e * 9) * 1.4 : 0));
      const r = .925 + (vol - .925 + (rid * .018 + (S === 8 ? .05 * sm(.4, 1.2, e) * Math.cos(a) : 0)) * pole + (e > .9 ? .015 : 0)) * k;
      P.setXYZ(i, d.x * HR[0] * r, d.y * HR[1] * r + .012 * k, d.z * HR[2] * r - .01 * k); cs.push(rid * pole > 0 ? base.clone().lerp(lite, rid * pole) : base.clone().lerp(dark, -rid * pole * .8));
    }
    g.computeVertexNormals(); b.add(g, (v, i) => cs[i]);
    const at = (a, e, r) => [Math.sin(a) * Math.cos(e) * HR[0] * r, Math.sin(e) * HR[1] * r, Math.cos(a) * Math.cos(e) * HR[2] * r - .01];
    const tone = i => i % 3 === 0 ? "#" + lite.getHexString() : i % 3 === 1 ? c : "#" + base.clone().lerp(dark, .45).getHexString();
    if (S === 1) for (let i = 0; i < 13; i++) { const a = 1.28 + i / 12 * (Math.PI * 2 - 2.56), w = i % 2 ? 1 : -1, L = .5 + .05 * Math.sin(i * 2.1); lock(b, tone(i), [at(a, .35, 1.02), at(a, -.35, 1.13), [Math.sin(a + w * .1) * .3, -.27, Math.cos(a + w * .1) * .27 - .02], [Math.sin(a - w * .16) * .32, -.27 - L * .22, Math.cos(a - w * .16) * .29 - .03], [Math.sin(a + w * .14) * .285, -.27 - L * .45, Math.cos(a + w * .14) * .25 - .03], [Math.sin(a - w * .1) * .345, -.27 - L * .62, Math.cos(a - w * .1) * .31 - .03], [Math.sin(a - w * .2) * .39, -.27 - L * .56, Math.cos(a - w * .2) * .35 - .03]], .086); }
    if (S === 2) for (let i = 0; i < 13; i++) { const a = 1.22 + i / 12 * (Math.PI * 2 - 2.44); lock(b, tone(i), [at(a, .3, 1.02), at(a, -.3, 1.12), [Math.sin(a) * .285, -.25, Math.cos(a) * .27], [Math.sin(a) * .235, -.345, Math.cos(a) * .22]], .078); }
    if (S === 4) for (let i = 0; i < 14; i++) { const a = 1.26 + i / 13 * (Math.PI * 2 - 2.52); lock(b, tone(i), [at(a, .3, 1.02), at(a, -.4, 1.1), [Math.sin(a) * .265, -.4, Math.cos(a) * .24 - .03], [Math.sin(a) * .25, -.72 - .03 * (i % 2), Math.cos(a) * .21 - .05]], .07, t => Math.min(1, 1.25 - t * .75)); }
    if (S <= 2) { [[.95, .74, .3], [.8, .56, .14], [1.0, .9, .46]].forEach(([e, m, f], i) => lock(b, tone(i + 1), [at(-.36, e, 1.06), at(.18, m + .12, 1.13), at(.72, f + .16, 1.14), at(1.12, f - .22, 1.12), at(1.3, f - .5, 1.1)], .062, t => Math.min(1, .5 + t * 2) * (1 - t * .45), .5)); lock(b, tone(2), [at(-.4, .92, 1.07), at(-.75, .6, 1.13), at(-1.08, .15, 1.13), at(-1.22, -.25, 1.12)], .058, t => Math.min(1, .5 + t * 2) * (1 - t * .5), .55); }
    if (S === 4) for (let i = 0; i < 7; i++) { const a = -.66 + i * .22; lock(b, tone(i), [at(a * .5, 1.05, 1.07), at(a * .85, .72, 1.12), at(a, .4, 1.11), at(a * 1.02, .2 - .04 * (i % 2), 1.07)], .046, t => Math.min(1, .5 + t * 2) * (1 - t * .6), .55); }
    if (S === 3) for (let i = 0; i < 6; i++) { const a = -.7 + i * .28; lock(b, tone(i), [at(a * .5, 1.0, 1.06), at(a * .8, .75, 1.1), at(a * 1.05, .45, 1.1), at(a * 1.2 + .06, .22, 1.06)], .05, t => Math.min(1, .5 + t * 2) * (1 - t * .75), .55); }
    if (S === 3) { for (const [q, z, w] of [[0, .02, .15], [-.05, -.02, .12], [.05, -.02, .12], [-.03, -.06, .1], [.035, -.06, .1]]) lock(b, tone(Math.round(Math.abs(q) * 100) % 3), [[q * .4, .24, -.15 + z], [q * 1.2, .33, -.29 + z], [q * 1.5, .14, -.4 + z], [q * 1.4, -.14, -.4 + z], [q, -.38, -.34 + z], [q * .5 + .01, -.54, -.37 + z]], w, t => Math.min(1, .5 + t * 3) * (1 - t * .55)); b.add(new T.TorusGeometry(.055, .022, 8, 16), "#8f79d6", mx(0, .27, -.2, .9)); for (const s of [-1, 1]) lock(b, c, [at(s * 1.05, .3, 1.06), at(s * 1.16, -.35, 1.12), [s * .235, -.3, .1], [s * .22, -.38, .1]], .032); }
    if (S >= 5) { /* tóc ngắn: các chỏm nhỏ tạo khối */
      const R = S === 5 ? [[-.7, .62], [-.25, .72], [.3, .66], [.8, .55], [1.5, .3], [-1.5, .3], [0, 1.15], [1.2, .95], [-1.2, .95], [2.3, .5], [-2.3, .5], [3.1, .6], [2.1, -.25], [-2.1, -.25], [3.1, -.35], [2.6, 1], [-2.6, 1]] : S === 7 ? [[-.8, .6], [-.3, .74], [.2, .62], [.75, .66], [1.45, .4], [-1.45, .4], [.4, 1.2], [-.9, 1.05], [2, .7], [-2, .7], [3, .8], [2.2, -.2], [-2.2, -.2], [3.1, -.3]] : S === 6 ? [[-.16, .9], [.16, .9], [-.62, .5], [.62, .5], [1.5, .1], [-1.5, .1], [2.2, -.25], [-2.2, -.25], [3.1, -.35]] : [[-.6, .85], [-.2, .92], [.22, .92], [.62, .84], [0, 1.25], [1.6, .2], [-1.6, .2], [2.3, -.2], [-2.3, -.2], [3.1, -.3]];
      R.forEach(([a, e], i) => { const q = Math.abs(a) > 1.3 && e < .6 ? 1.07 : 1.15, s = Math.sign(a || 1), up = S === 8 && e > .6, w = i % 2 ? 1 : -1; lock(b, tone(i), up ? [at(a, e - .2, 1.03), at(a + s * .1, e + .12, 1.2), at(a + s * .25, e + .45, 1.24), at(a + s * .3, e + .8, 1.12)] : [at(a - s * .2, e + .42, 1.06), at(a, e + .12, q), at(a + s * (S === 6 ? .28 : .12 * w), e - .16, q), at(a + s * (S === 6 ? .42 : .2 * w), e - .36, q - .06)], Math.abs(a) > 1.3 ? .05 : S === 6 ? .075 : .066); });
    }
    if (long && S !== 3) for (const s of [-1, 1]) lock(b, tone(s + 1), [at(s * .75, .62, 1.06), at(s * 1.06, .25, 1.13), at(s * 1.2, -.3, 1.15), [s * .25, -.3, .075]], .05);
  }

  /* ----- Trang phục: mỗi bộ có kiểu dáng riêng, không chỉ đổi màu ----- */
  const SETS = {
    starter: {name: "Học viên Sakura", kind: "cardi", c1: "#f3e4cb", c2: "#a983d2", c3: "#4f9a90", sk: "#b48bdb", pt: "#5b8576", shoe: "#a58ad4"},
    sakura: {name: "Lễ hội Sakura", kind: "yukata", f: ["#fbdfe4", "#f08fa8", "#9d2f55"], m: ["#364472", "#f2a9bb", "#4f9aa0"]},
    garden: {name: "Nhà thám hiểm", kind: "hood", c1: "#6f8350", c2: "#f0e3cc", c3: "#9a7bcb", sk: "#5d5263", pt: "#57505c", shoe: "#8a7a58"},
    lavender: {name: "Tím Ngôn Linh", kind: "cape", c1: "#a18acc", c2: "#f6eefc", c3: "#e8c76a", sk: "#7e67b4", pt: "#5f5190", shoe: "#6c5a9c"},
    n5_master: {name: "Học giả Sakura", kind: "haori", c1: "#fbf0e0", c2: "#4f4684", c3: "#e0b659", sk: "#4f4684", pt: "#443c72", shoe: "#2f2a3c"}
  };
  const NPCS = {
    mio: {body: "f", h: .86, hair: 3, hc: "#4a3340", skin: "#ffe0c8", set: "starter", tint: {c1: "#f8cf62", c2: "#fff3dc", sk: "#e88a9a", c3: "#d8607c"}, eye: ["#7a4a28", "#c98a4c"]},
    hanae: {body: "f", h: .93, hair: 6, hc: "#dcd9e0", bun: 1, skin: "#f8d8c0", set: "sakura", yu: ["#a98cd0", "#f3e4f8", "#e6a4bc"], calm: 1, eye: ["#6b4a3a", "#a47a5a"]},
    kenta: {body: "m", h: 1.05, hair: 6, hc: "#33303c", skin: "#ffdcc0", set: "uniform", c: "#3f5f8f", cap: "#3f5f8f", eye: ["#5a3a28", "#a0703c"]},
    daigo: {body: "m", h: 1.08, hair: 8, hc: "#2e2624", skin: "#eec09a", set: "apron", c: "#f7f3ea", ap: "#b8433e", band: "#fff", beardless: 1, eye: ["#4a3024", "#8a5a34"]},
    gen: {body: "m", h: 1, hair: 8, hc: "#c9c6cc", skin: "#f3cfb2", set: "sakura", yu: ["#6b5a8a", "#b9a6d4", "#e0c070"], calm: 1, beard: "#e6e3e8", eye: ["#5a4a3a", "#8a7a5a"]},
    libra: {body: "f", h: 1, hair: 2, hc: "#8a5f48", skin: "#ffe0ca", set: "n5_master", tint: {c1: "#f3ead8", c2: "#6f8f86", c3: "#d8b464"}, glasses: 1, eye: ["#4c3a6a", "#8a78b0"]},
    rin: {body: "f", h: 1.02, hair: 2, hc: "#5a4038", skin: "#fbdcc4", set: "coat", c: "#fbfdfb", ap: "#6fae92", glasses: 1, eye: ["#3f5a4a", "#7aa08a"]},
    linh: {body: "f", h: .98, hair: 1, hc: "#3a2a28", skin: "#f8d2b2", set: "garden", tint: {c1: "#5f8fb8", sk: "#4a5a78"}, eye: ["#5a3620", "#9a6a3c"]},
    sensei: {body: "f", h: 1.02, hair: 4, hc: "#2f2834", skin: "#ffe0ca", set: "starter", tint: {c1: "#f1e6d4", c2: "#fffaf2", sk: "#a487cf", c3: "#a487cf"}, glasses: 1, eye: ["#5a3a2a", "#a0744a"]},
    guide: {body: "f", h: .99, hair: 2, hc: "#6b4234", skin: "#ffe0ca", set: "sakura", yu: ["#f7e8dc", "#d8788c", "#b04a60"], eye: ["#6a3e24", "#b07a44"]}
  };
  const ACC = {clip: "Kẹp hoa sakura", beret: "Mũ beret", satchel: "Cặp sách", bell: "Chuông may mắn", bag: "Túi đeo vai", phones: "Tai nghe", umbrella: "Ô sakura", pin: "Ghim hoa vàng N5"};
  const HAIRC = ["#6b4031", "#3a2f45", "#2b2630", "#8c5a3a", "#b9783f", "#d9a05c", "#7d5aa6", "#c9748f"], SKIN = ["#ffd8bd", "#ffdcc4", "#f3c7a3", "#dca67d", "#b57c56"];

  function human(o) {
    const root = new T.Group(), f = o.body !== "m", J = {}, B = {};
    const joint = (n, par, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); par.add(g); J[n] = g; B[n] = new Bag(); return g; };
    const hips = joint("hips", root, 0, .84, 0), chest = joint("chest", hips, 0, .1, 0), head = joint("head", chest, 0, .622, .005); head.scale.setScalar(.83);
    const sh = f ? .148 : .168; for (const [s, k] of [["L", 1], ["R", -1]]) { const a = joint("arm" + s, chest, k * sh, .345, 0); joint("fore" + s, a, 0, -.2, 0); const t = joint("leg" + s, hips, k * .078, -.02, 0); const sn = joint("shin" + s, t, 0, -.38, 0); joint("foot" + s, sn, 0, -.37, 0); }
    const S = Object.assign({}, SETS[o.set] || {}, o.tint || {}), kind = S.kind || o.set, skin = o.skin || SKIN[0];
    /* đầu, cổ, tai, mũi */
    { const g = new T.SphereGeometry(1, 36, 28), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const d = skull(V(P.getX(i), P.getY(i), P.getZ(i))); P.setXYZ(i, d.x * HR[0], d.y * HR[1], d.z * HR[2]); } g.computeVertexNormals(); { const N = g.attributes.normal, w = 37; for (let j = 0; j <= 28; j++) { const a = j * w, b = a + 36, n = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, n.x, n.y, n.z); N.setXYZ(b, n.x, n.y, n.z); } } B.head.add(g, skin); } 
    for (const s of [-1, 1]) { ball(B.head, skin, s * .262, -.045, -.005, .036, .062, .045, [0, 0, s * .15], 12); ball(B.head, "#eeb79e", s * .285, -.045, .008, .012, .034, .024, [0, 0, 0], 8); }
    ball(B.head, skin, 0, -.07, .256, .014, .011, .012, [0, 0, 0], 10); cyl(B.chest, skin, 0, .4, 0, .058, .066, .16);
    hair(B.head, o.hair, o.hc);
    if (o.bun) { ball(B.head, o.hc, 0, .29, -.1, .115, .1, .11); b_pin(B.head); }
    function b_pin(b) { cyl(b, "#d9a441", 0, .3, -.1, .008, .008, .34, [0, 0, 1.2], 1, 6); }
    head.add(face(HR, {eye: (o.eye || ["#6e3f22", "#c08146"])[0], eye2: (o.eye || ["#6e3f22", "#c08146"])[1], brow: "#" + col(o.hc).lerp(col("#2a1c1c"), .35).getHexString(), lash: f && !o.calm, calm: !!o.calm, beard: o.beard || "", glasses: !!o.glasses}, .98, -.98, .82, 1.012));
    const w = f ? .122 : .138, c = f ? .148 : .172, hp = f ? .152 : .148;
    const torso = (k, color, a0 = 0, aL = Math.PI * 2, lo = -.1) => lathe(B.chest, color, [[hp * k, lo], [w * k * 1.03, .06], [c * k * .98, .2], [c * k, .285], [c * .86 * k, .355], [c * .5 * k, .402], [.068 * k, .425]], .78, a0, aL);
    const legs = (color, r, long, cuff) => { for (const s of ["L", "R"]) { cyl(B["leg" + s], color, 0, -.18, 0, r * 1.13, r, .42); ball(B["leg" + s], color, 0, -.38, 0, r, r, r, [0, 0, 0], 12); if (long) { cyl(B["shin" + s], color, 0, -.155, 0, r, r * .96, .33); if (cuff) cyl(B["shin" + s], cuff, 0, -.295, 0, r * 1.06, r * 1.06, .06); } } };
    const bare = () => { for (const s of ["L", "R"]) { cyl(B["leg" + s], skin, 0, -.18, 0, .07, .056, .42); ball(B["leg" + s], skin, 0, -.38, 0, .056, .056, .056, [0, 0, 0], 12); cyl(B["shin" + s], skin, 0, -.17, 0, .055, .043, .34); } };
    const shoes = (k, color) => { for (const s of ["L", "R"]) { const b = B["foot" + s];
      if (k === "geta") { ball(b, "#fffaf2", 0, .0, .03, .045, .045, .085); box(b, "#9a6a3e", 0, -.045, .03, .1, .022, .22); for (const z of [-.03, .085]) box(b, "#7d5230", 0, -.065, z, .09, .03, .025); cyl(b, "#c0405a", 0, -.015, .085, .006, .006, .1, [0, 0, 1.57], 1, 6); }
      else if (k === "loafer") { ball(b, color, 0, -.028, .045, .058, .045, .115); box(b, "#1d1924", 0, -.068, .04, .108, .022, .22, [0, 0, 0], .01); cyl(b, "#fffaf2", 0, .06, 0, .046, .046, .12); box(b, "#5b5370", 0, .002, .085, .06, .015, .03); }
      else { ball(b, color, 0, -.018, .035, .066, .056, .115); ball(b, "#fffaf2", 0, -.035, .118, .056, .036, .05); box(b, "#fffaf2", 0, -.063, .042, .128, .034, .25, [0, 0, 0], .015); for (let i = 0; i < 3; i++) cyl(b, "#fff", 0, .028 - i * .012, .055 + i * .024, .007, .007, .062, [0, 0, 1.57], 1, 6); if (k === "boot") cyl(b, color, 0, .05, -.005, .066, .066, .1); else cyl(b, "#fffaf2", 0, .055, -.004, .05, .049, .1); } } };
    const sleeve = (color, r, puff, cuff, bands) => { for (const s of ["L", "R"]) { const a = B["arm" + s], g = B["fore" + s]; ball(a, color, 0, 0, 0, r * 1.06, r * 1.06, r * 1.06, [0, 0, 0], 14); cyl(a, color, 0, -.1, 0, r * 1.02, r, .2); ball(a, color, 0, -.2, 0, r, r, r, [0, 0, 0], 12); if (bands) for (const y of [-.08, -.125]) cyl(a, bands, 0, y, 0, r * 1.05, r * 1.05, .024); cyl(g, color, 0, -.07, 0, r, r * puff, .15); ball(g, color, 0, -.14, 0, r * puff, r * puff * .7, r * puff, [0, 0, 0], 12); cyl(g, cuff || color, 0, -.178, 0, r * .8, r * .78, .035); } };
    const hands = () => { for (const [s, k] of [["L", 1], ["R", -1]]) { const g = B["fore" + s]; ball(g, skin, 0, -.225, .004, .04, .05, .034, [0, 0, 0], 12); ball(g, skin, -k * .03, -.212, .02, .014, .026, .014, [0, 0, -k * .5], 8); } };
    const wideSleeve = (color, trim) => { for (const s of ["L", "R"]) { const a = B["arm" + s], g = B["fore" + s]; ball(a, color, 0, -.01, 0, .075, .08, .075); cyl(a, color, 0, -.11, 0, .07, .088, .22); cyl(g, color, 0, -.055, -.012, .085, .108, .17, [0, 0, 0], 1.25); cyl(g, trim, 0, -.14, -.012, .111, .111, .022, [0, 0, 0], 1.25); cyl(g, skin, 0, -.17, 0, .036, .034, .1); } };
    const pleats = (color, r0, r1, len, n = 18) => { const g = new T.CylinderGeometry(r0, r1, len, n * 4, 4, true), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = P.getY(i), a = Math.atan2(x, z), t = .5 - y / len, k = 1 + .075 * t * (2 * Math.abs((a * n / Math.PI / 2 % 1 + 1) % 1 - .5) * 2 - 1); P.setX(i, x * k); P.setZ(i, z * k * .86); } g.computeVertexNormals(); const d = col(color).multiplyScalar(.82); B.hips.add(g, v => { const a = Math.atan2(v.x, v.z); return Math.abs((a * n / Math.PI / 2 % 1 + 1) % 1 - .5) < .2 ? d : col(color); }, mx(0, .06 - len / 2, 0)); };
    const collar = (color, dy = 0) => { for (const k of [-1, 1]) box(B.chest, color, k * .052, .285 + dy, f ? .118 : .134, .036, .25, .022, [-.17, k * .1, k * .36], .01); };
    const flowers = (color, n, y0, y1, r0, r1, b = B.hips) => { for (let i = 0; i < n; i++) { const a = i * 2.4 + .4, t = (i * .618) % 1, y = y0 + (y1 - y0) * t, r = r0 + (r1 - r0) * t; sakura(b, Math.sin(a) * r, y, Math.cos(a) * r * .8, .028 + .012 * (i % 3), color, a); } };
    lathe(B.hips, kind === "yukata" ? "#fff" : S.pt || o.c || "#5b5266", [[.06, -.09], [hp * .92, -.05], [hp, .02], [w * 1.02, .1]], .8);
    let stride = .52;
    if (kind === "cardi") {
      torso(1, S.c2); if (f) { bare(); pleats(S.sk, .15, .25, .28); } else legs(S.pt, .074, true, "#4b7164");
      torso(1.14, S.c1, .34, Math.PI * 2 - .68, -.12); sleeve(S.c1, .066, 1.12, "#e8d4b4", S.c3); cyl(B.chest, "#e8d4b4", 0, -.115, 0, hp * 1.16, hp * 1.13, .035, [0, 0, 0], .78);
      for (const k of [-1, 1]) { box(B.chest, S.c2, k * .1, -.01, .128, .07, .07, .022, [0, k * .5, 0]); box(B.chest, "#e8d4b4", k * .058, .1, .132, .022, .4, .018, [0, k * .3, k * .03]); }
      for (let i = 0; i < 3; i++) ball(B.chest, "#8a63b8", .058, .03 + i * .085, .147, .011, .011, .008, [0, 0, 0], 8); shoes("sneaker", S.shoe);
    } else if (kind === "yukata") {
      const Y = o.yu || (f ? S.f : S.m); stride = .24; torso(1.1, Y[0]); lathe(B.hips, Y[0], [[.178, -.735], [.182, -.6], [.176, -.3], [.172, -.05], [.15, .08]], .84); box(B.hips, "#" + col(Y[0]).multiplyScalar(.9).getHexString(), .045, -.36, .147, .012, .72, .012, [0, .12, .02]);
      wideSleeve(Y[0], Y[1]); collar("#fffaf4"); collar(Y[1], -.012); cyl(B.chest, Y[2], 0, .055, 0, w * 1.2, w * 1.24, .135, [0, 0, 0], .86, 24); cyl(B.chest, "#e8c76a", 0, .055, 0, w * 1.235, w * 1.255, .018, [0, 0, 0], .86, 24);
      if (f) { for (const k of [-1, 1]) ball(B.chest, Y[2], k * .085, .08, -.15, .085, .058, .045, [0, 0, k * .35]); ball(B.chest, "#e8c76a", 0, .075, -.17, .03, .034, .03); } flowers(Y[1], 11, -.66, -.06, .184, .178); for (const s of ["L", "R"]) { cyl(B["shin" + s], skin, 0, -.2, 0, .05, .042, .3); sakura(B["fore" + s], 0, -.07, .13, .03, Y[1]); } shoes("geta");
    } else if (kind === "hood") {
      torso(1, S.c3); if (f) { legs("#4c4552", .062, true); pleats(S.sk, .155, .235, .24, 14); } else { legs(S.pt, .086, true, "#443e4a"); for (const [s, k] of [["L", 1], ["R", -1]]) box(B["leg" + s], "#4b4551", k * .078, -.25, 0, .03, .12, .1); }
      torso(1.2, v => v.y > .2 ? S.c1 : S.c2, .3, Math.PI * 2 - .6, -.08); for (const s of ["L", "R"]) { ball(B["arm" + s], S.c1, 0, 0, 0, .078, .078, .078); cyl(B["arm" + s], S.c1, 0, -.1, 0, .076, .074, .2); ball(B["arm" + s], S.c2, 0, -.2, 0, .073, .073, .073, [0, 0, 0], 12); cyl(B["fore" + s], S.c2, 0, -.075, 0, .073, .076, .15); cyl(B["fore" + s], S.c1, 0, -.165, 0, .058, .056, .05); }
      b_hood(); for (const k of [-1, 1]) cyl(B.chest, "#fff6e2", k * .045, .22, .16, .005, .005, .13, [.1, 0, 0], 1, 6); box(B.chest, "#b98d5c", -.0, .13, .155, .036, .52, .012, [0, 0, .62]); box(B.hips, "#d9b98a", .17, .02, .07, .15, .13, .06, [0, .5, 0], .02); box(B.hips, "#c29d6c", .178, .055, .09, .15, .06, .045, [0, .5, 0], .015); shoes("boot", S.shoe);
    } else if (kind === "cape") {
      torso(1.04, S.c2); if (f) { bare(); pleats(S.sk, .15, .3, .36, 12); } else legs(S.pt, .078, true); sleeve(S.c2, .062, 1.15, S.c3); torso(1.5, S.c1, .55, Math.PI * 2 - 1.1, .12); lathe(B.chest, S.c1, [[.31, .1], [.3, .18], [.2, .34], [.085, .43]], .82, .5, Math.PI * 2 - 1); lathe(B.chest, S.c3, [[.314, .088], [.316, .112]], .82, .5, Math.PI * 2 - 1); sakura(B.chest, 0, .375, .125, .045, S.c3); collar(S.c2, .02); shoes("boot", S.shoe);
    } else if (kind === "haori") {
      torso(1.02, "#c9b4e6"); collar("#fffaf4"); if (f) { stride = .36; pleats(S.c2, .155, .275, .56, 14); lathe(B.hips, S.c3, [[.262, -.455], [.267, -.475]], .86); bare(); } else legs(S.pt, .098, true);
      torso(1.2, S.c1, .3, Math.PI * 2 - .6, -.2); wideSleeve(S.c1, S.c2); for (const k of [-1, 1]) box(B.chest, S.c2, k * .058, .1, .155, .034, .5, .016, [0, k * .25, k * .05]); ball(B.chest, S.c3, 0, .12, .175, .026, .026, .018); for (const k of [-1, 1]) { ball(B.chest, S.c3, k * .034, .128, .17, .026, .018, .01, [0, 0, k * .4], 8); cyl(B.chest, S.c3, k * .014, .06, .17, .006, .006, .11, [0, 0, k * .1], 1, 6); } for (const s of ["L", "R"]) sakura(B["fore" + s], 0, -.09, .13, .032, "#a98cd8"); shoes("loafer", S.shoe);
    } else if (kind === "uniform") {
      torso(1.1, o.c); legs("#33425f", .08, true); sleeve(o.c, .064, 1, "#e8c76a"); collar("#fff", .06); box(B.chest, "#c0504e", 0, .25, .155, .03, .13, .012); for (let i = 0; i < 3; i++) ball(B.chest, "#f0d070", .05, .02 + i * .07, .155, .011, .011, .008, [0, 0, 0], 8); shoes("loafer", "#2a2630");
    } else if (kind === "apron") {
      torso(1.1, o.c); legs("#5b5266", .082, true); sleeve(o.c, .07, 1, o.c); lathe(B.chest, o.ap, [[c * 1.3, -.1], [c * 1.22, .08], [c * 1.2, .24]], .82, -.62, 1.24); lathe(B.hips, o.ap, [[.2, -.34], [.19, -.1], [.18, .1]], .86, -1.25, 2.5);  sakura(B.chest, 0, .15, .158, .035, "#fff3dc"); shoes("sneaker", "#7d6a5a");
    } else if (kind === "coat") {
      torso(1, o.ap); bare(); pleats("#6d7f8c", .15, .2, .3, 10); torso(1.17, o.c, .3, Math.PI * 2 - .6, -.1); lathe(B.hips, o.c, [[.225, -.38], [.2, -.1], [.178, .02]], .86, .34, Math.PI * 2 - .68); sleeve(o.c, .066, 1.02, "#e6eee9"); box(B.chest, "#e6eee9", .1, .16, .135, .06, .06, .014, [0, .5, 0]); cyl(B.chest, "#5b9f82", .1, .2, .142, .006, .006, .06, [0, 0, 0], 1, 6); shoes("loafer", "#6b5a50");
    }
    function b_hood() { lathe(B.chest, S.c1, [[.09, .33], [.17, .37], [.18, .43], [.12, .46]], .95, .5, Math.PI * 2 - 1); ball(B.chest, S.c1, 0, .36, -.12, .14, .1, .085); ball(B.chest, S.c2, 0, .4, -.1, .1, .05, .06); }
    if (kind !== "yukata" && kind !== "haori") hands(); else for (const s of ["L", "R"]) ball(B["fore" + s], skin, 0, -.225, .004, .038, .048, .034, [0, 0, 0], 12);
    /* phụ kiện */
    const A = o.acc || [];
    if (o.cap) { cyl(B.head, o.cap, 0, .235, -.01, .29, .285, .1, [-.08, 0, 0], .97, 28); ball(B.head, o.cap, 0, .28, -.015, .292, .05, .284); box(B.head, "#26313f", 0, .19, .245, .3, .02, .15, [.25, 0, 0], .01); sakura(B.head, 0, .24, .272, .035, "#f0d070"); }
    if (o.band) cyl(B.head, o.band, 0, .1, -.01, .302, .302, .045, [-.12, 0, 0], .97, 28);
    if (A.includes("clip")) sakura(B.head, .225, .13, .19, .062, "#8f79d6", .85, -.2);
    if (A.includes("beret")) { ball(B.head, "#efdcc0", .03, .285, -.03, .33, .1, .32, [-.1, 0, -.14], 24); ball(B.head, "#efdcc0", .04, .385, -.04, .02, .035, .02); sakura(B.head, .19, .3, .235, .05, "#8f79d6", .6, -.2); }
    if (A.includes("phones")) { b_t(B.head, "#efe2cc", .325, .02, [0, 0, 0]); for (const s of [-1, 1]) { cyl(B.head, "#8f79d6", s * .325, -.04, 0, .085, .085, .06, [0, 0, 1.57]); cyl(B.head, "#efe2cc", s * .36, -.04, 0, .07, .07, .035, [0, 0, 1.57]); } }
    function b_t(b, c2, r, t) { b.add(new T.TorusGeometry(r, t, 8, 28, Math.PI), c2, mx(0, -.02, 0)); }
    if (A.includes("satchel")) { box(B.chest, "#7fae98", 0, .13, -.225, .32, .32, .13, [0, 0, 0], .03); box(B.chest, "#f3e4cb", 0, .21, -.297, .325, .16, .02, [0, 0, 0], .01); for (const k of [-1, 1]) { box(B.chest, "#b98d5c", k * .08, .12, -.3, .03, .1, .02); for (const y of [.36]) b_strap(k); } sakura(B.chest, 0, .21, -.315, .05, "#fff", Math.PI); }
    function b_strap(k) { lock(B.chest, "#6a9682", [[k * .11, .02, -.16], [k * .135, .3, -.13], [k * .12, .385, .0], [k * .12, .28, .15], [k * .14, .08, .15], [k * .155, .0, -.05]], .022, () => 1, .5); }
    if (A.includes("bag") && kind !== "hood") { box(B.hips, "#ef9fb0", -.2, .0, .05, .06, .15, .19, [0, .15, 0], .025); box(B.hips, "#d97f94", -.235, .035, .05, .02, .08, .19, [0, .15, 0], .008); ball(B.hips, "#f0d070", -.248, .0, .05, .012, .018, .018, [0, 0, 0], 8); box(B.chest, "#d97f94", .0, .15, f ? .165 : .18, .026, .5, .014, [0, 0, -.68]); }
    if (A.includes("bell")) { ball(B.hips, "#eac04e", .13, -.06, .155, .034, .034, .034); cyl(B.hips, "#8f79d6", .13, .0, .15, .008, .008, .1, [0, 0, 0], 1, 6); cyl(B.hips, "#8f79d6", .16, -.09, .15, .016, .022, .08, [0, 0, 0], 1, 8); }
    if (A.includes("pin")) sakura(B.chest, -.085, .27, .165, .034, "#f2c14e", -.3);
    if (A.includes("umbrella")) { const g = B.foreR; cyl(g, "#8f79d6", 0, .4, .06, .009, .009, 1.36, [0, 0, 0], 1, 8); lathe(g, v => Math.sin(Math.atan2(v.x, v.z - .06) * 4) > 0 ? "#a78fe0" : "#c3b0ec", [[.5, .7], [.42, .84], [.24, .94], [.01, .98]], 1, 0, Math.PI * 2, mx(0, .16, .06), 32); }
    for (const n in J) if (B[n].p.length) { const m = B[n].mesh(mat); if (n === "head") m.receiveShadow = false; J[n].add(m); }
    if (A.includes("umbrella")) root.userData.hold = true;
    root.scale.setScalar(o.h || 1); root.userData.J = J; root.userData.stride = stride; root.userData.face = head.children.find(m => m.material.map); root.userData.kind = "human"; root.userData.male = o.body === "m"; root.userData.top = 1.95 * (o.h || 1);
    return root;
  }

  /* ----- Mochi: thân tròn hồng, mõm hồng, hoa tím 5 cánh nhụy vàng, đuôi xoăn ----- */
  function mochi(o = {}) {
    const root = new T.Group(), J = {}, B = {}, joint = (n, par, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); par.add(g); J[n] = g; B[n] = new Bag(); return g; };
    const R = [.43, .43, .39], p = "#f9b9c8", p2 = "#f08fa8", body = joint("hips", root, 0, .56, 0); joint("chest", body, 0, 0, 0); joint("head", body, 0, 0, 0);
    ball(B.head, p, 0, 0, 0, ...R, [0, 0, 0], 40); ball(B.head, "#fcd0da", 0, -.17, .1, .3, .24, .285, [0, 0, 0], 24);
    const ear = (w, h, d, c, x, y, z, rz) => { const g = new T.SphereGeometry(1, 20, 14), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const q = (P.getY(i) + 1) / 2; P.setX(i, P.getX(i) * (1.15 - .85 * q)); } g.computeVertexNormals(); B.head.add(g, c, mx(x, y, z, -.12, 0, rz, w, h, d)); };
    for (const s of [-1, 1]) { ear(.135, .17, .07, p, s * .255, .405, -.02, -s * .5); ear(.082, .115, .04, p2, s * .258, .4, .035, -s * .5); }
    ball(B.head, "#f7a3b8", 0, -.015, .385, .135, .098, .07, [0, 0, 0], 24); for (const s of [-1, 1]) ball(B.head, "#c4506e", s * .046, -.012, .448, .017, .028, .012, [0, 0, 0], 10);
    ball(B.head, "#9c3350", 0, -.155, .345, .062, .04, .026, [.35, 0, 0], 14); ball(B.head, "#ee8595", 0, -.17, .355, .036, .018, .02, [.35, 0, 0], 10);
    sakura(B.head, .23, .31, .245, .105, "#7f6ad6", .5, -.55); body.add(face(R, {pig: 1, eye: "#3b2a5a", eye2: "#6a55a8"}, .85, -.62, .88, 1.008)); root.userData.face = body.children[body.children.length - 1];
    lock(B.hips, p2, [[0, -.12, -.37], [.05, -.06, -.45], [.0, .02, -.47], [-.05, -.03, -.5], [.0, -.09, -.53], [.05, -.03, -.56]], .022, () => 1, 1);
    for (const [s, k] of [["L", 1], ["R", -1]]) { joint("arm" + s, body, k * .39, .0, .08); ball(B["arm" + s], p, k * .02, -.1, .02, .075, .14, .075, [0, 0, k * .22]); ball(B["arm" + s], p2, k * .045, -.205, .03, .05, .04, .05, [0, 0, 0], 10); joint("leg" + s, body, k * .17, -.33, .02); ball(B["leg" + s], p, 0, -.1, .01, .105, .13, .115); ball(B["leg" + s], p2, 0, -.192, .03, .085, .038, .1); }
    const A = o.acc || []; if (A.includes("beret")) ball(B.head, "#efdcc0", -.04, .42, -.02, .27, .085, .26, [0, 0, .12], 20); if (A.includes("bell") || o.set === "sakura") { cyl(B.head, "#8f79d6", 0, -.29, .02, .33, .3, .045, [0, 0, 0], .92, 28); ball(B.head, "#eac04e", 0, -.31, .32, .045, .045, .045); }
    if (A.includes("satchel") || A.includes("bag") || o.set === "garden") { box(B.head, "#b98d5c", .0, -.05, .0, .03, 1.0, .82, [0, 0, .8], .01); box(B.head, "#d9a566", .43, -.2, .05, .1, .2, .24, [0, 0, .1], .03); }
    if (o.set === "lavender" || o.set === "n5_master") { lathe(B.head, o.set === "lavender" ? "#a18acc" : "#4f4684", [[.47, -.3], [.47, -.1], [.42, .08]], .93, .75, Math.PI * 2 - 1.5); if (o.set === "n5_master") { box(B.head, "#3b3560", 0, .47, -.02, .4, .025, .4, [0, .78, 0]); cyl(B.head, "#e0b659", .24, .4, .12, .008, .008, .13, [0, 0, 0], 1, 6); } }
    if (A.includes("pin")) sakura(B.head, -.2, -.24, .33, .045, "#f2c14e", -.4);
    for (const n in J) if (B[n].p.length) { const m = B[n].mesh(mat); if (n === "head") m.receiveShadow = false; J[n].add(m); }
    root.userData.J = J; root.userData.kind = "mochi"; root.userData.stride = .6; root.userData.top = 1.2; root.scale.setScalar(o.h || 1); return root;
  }

  /* ----- Cáo kitsune: kem và mật ong, khăn xanh lá (ảnh tham chiếu 04) ----- */
  function fox() {
    const root = new T.Group(), J = {}, B = {}, joint = (n, par, x, y, z) => { const g = new T.Group(); g.position.set(x, y, z); par.add(g); J[n] = g; B[n] = new Bag(); return g; }, o = "#f0ac5a", w = "#fff3dc", dk = "#7a4a34";
    const body = joint("hips", root, 0, .56, 0); joint("chest", body, 0, 0, 0); joint("head", body, 0, 0, 0); const b = B.head;
    ball(b, o, 0, -.24, -.02, .23, .27, .22, [0, 0, 0], 22); ball(b, w, 0, -.2, .1, .15, .2, .13, [0, 0, 0], 16); ball(b, o, 0, .24, .02, .31, .27, .27, [0, 0, 0], 28); ball(b, w, 0, .14, .13, .22, .15, .18, [0, 0, 0], 20); ball(b, w, 0, .14, .28, .09, .065, .08, [0, 0, 0], 14); ball(b, "#4a2c26", 0, .175, .355, .028, .02, .018, [0, 0, 0], 10);
    for (const s of [-1, 1]) { const g = new T.ConeGeometry(.12, .34, 18); b.add(g, v => v.y > .2 ? dk : o, mx(s * .19, .55, -.02, -.08, 0, -s * .22, 1, 1, .55)); b.add(new T.ConeGeometry(.07, .22, 14), w, mx(s * .19, .53, .045, -.08, 0, -s * .22, 1, 1, .3)); ball(b, "#4a2c26", s * .125, .25, .255, .036, .05, .022, [0, 0, 0], 14); ball(b, "#fff", s * .115, .27, .275, .012, .014, .008, [0, 0, 0], 8); ball(b, "#f29a8a", s * .2, .17, .215, .036, .022, .016, [0, 0, 0], 10); }
    cyl(b, "#6fb08c", 0, .0, .0, .2, .22, .07, [0, 0, 0], 1, 22); ball(b, "#5b9f7a", 0, -.05, .2, .05, .06, .03, [0, 0, 0], 10); lock(B.hips, o, [[0, -.38, -.18], [.08, -.36, -.42], [.16, -.12, -.52], [.14, .12, -.46]], .13, t => .45 + Math.sin(t * Math.PI) * .7, 1); ball(B.hips, w, .14, .13, -.46, .085, .13, .085, [0, 0, 0], 12);
    for (const [s, k] of [["L", 1], ["R", -1]]) { joint("arm" + s, body, k * .17, -.12, .1); ball(B["arm" + s], o, 0, -.09, .01, .055, .12, .055); ball(B["arm" + s], dk, 0, -.19, .02, .05, .045, .055, [0, 0, 0], 10); joint("leg" + s, body, k * .12, -.4, .02); ball(B["leg" + s], o, 0, -.07, 0, .08, .1, .09); ball(B["leg" + s], dk, 0, -.12, .04, .07, .04, .1, [0, 0, 0], 12); }
    for (const n in J) if (B[n].p.length) { const m = B[n].mesh(mat); if (n === "head") m.receiveShadow = false; J[n].add(m); } root.userData.J = J; root.userData.kind = "mochi"; root.userData.stride = .6; root.userData.top = 1.3; return root;
  }
  /* ----- Chuyển động ----- */
  const L1 = .38, L2 = .37, FOOT = .08;
  function animate(ch, dt, t, st) { /* st: {speed 0..1, act: null|"wave"|"cheer"|"talk"|"sit"} */
    const d = ch.userData, J = d.J; d.w = (d.w || 0) + ((st.speed > .05 ? 1 : 0) - (d.w || 0)) * Math.min(1, dt * 10); d.ph = (d.ph || 0) + dt * (d.kind === "mochi" ? 13 : 8.6) * Math.max(.55, st.speed) * (1 + .38 * (st.run || 0));
    const w = d.w, s = Math.sin(d.ph), c = Math.cos(d.ph), br = Math.sin(t * 1.9 + (d.off || 0)), act = st.act; d.at = act ? Math.min(1, (d.at || 0) + dt * 6) : Math.max(0, (d.at || 0) - dt * 6); if (act) d.act = act; const k = d.at, A = d.act;
    if (d.kind === "mochi") {
      const hop = A === "cheer" ? Math.abs(Math.sin(t * 7)) * .16 * k : 0; J.hips.position.y = .56 + Math.abs(s) * .045 * w + hop; J.hips.rotation.set(.05 * w, 0, s * .07 * w + br * .012);
      J.legL.rotation.x = s * .6 * w; J.legR.rotation.x = -s * .6 * w; J.armL.rotation.set(-s * .5 * w, 0, .1 + k * (A === "wave" || A === "cheer" ? 2.1 + Math.sin(t * 11) * .3 : 0)); J.armR.rotation.set(s * .5 * w, 0, -.1 - k * (A === "cheer" ? 2.1 : 0));
    } else {
      const rn = (st.run || 0) * w, am = d.stride * w * (1 + .42 * rn), lL = s * am, lR = -s * am, kL = Math.max(0, -c) * (1 + .75 * rn) * am + .04, kR = Math.max(0, c) * (1 + .75 * rn) * am + .04;
      J.legL.rotation.x = -lL; J.shinL.rotation.x = kL; J.footL.rotation.x = lL - kL; J.legR.rotation.x = -lR; J.shinR.rotation.x = kR; J.footR.rotation.x = lR - kR;
      const reach = (a, b) => L1 * Math.cos(a) + L2 * Math.cos(-a + b); J.hips.position.y = Math.max(reach(lL, kL), reach(lR, kR)) + FOOT + .02 + (A === "cheer" ? Math.abs(Math.sin(t * 6)) * .1 * k : 0) + rn * .055 * (1 - Math.cos(d.ph * 2)) * .5; /* bàn chân trụ luôn chạm đất */
      J.hips.rotation.y = s * .07 * w; J.chest.rotation.set(.05 * w + .17 * rn + br * .008, -s * .13 * w, 0); J.head.rotation.set(-.03 * w - .12 * rn + (A === "talk" ? Math.sin(t * 5) * .05 * k : 0) + br * .012, s * .05 * w, Math.sin(t * .7 + (d.off || 0)) * .025 * (1 - w));
      J.armL.rotation.set(s * .62 * w, 0, .13 + br * .01); J.armR.rotation.set(-s * .62 * w, 0, -.13 - br * .01); J.foreL.rotation.set(-.18 - .35 * w - .95 * rn, 0, 0); J.foreR.rotation.set(-.18 - .35 * w - .95 * rn, 0, 0);
      if (d.hold) { J.armR.rotation.set(-.5, 0, -.12); J.foreR.rotation.set(.5, 0, .12); }
      if (k > 0 && A === "wave") { J.armL.rotation.set(0, 0, .13 + 2.35 * k); J.foreL.rotation.set(-.1, 0, k * (.35 + Math.sin(t * 9) * .35)); }
      if (k > 0 && A === "cheer") for (const [q, m] of d.hold ? [["L", 1]] : [["L", 1], ["R", -1]]) { J["arm" + q].rotation.set(0, 0, m * (.13 + 2.2 * k)); J["fore" + q].rotation.set(-.3 * k, 0, m * .3 * k); }
      if (k > 0 && A === "talk") { J.foreL.rotation.x = -.18 - k * (.95 + Math.sin(t * 4) * .2); J.armL.rotation.x = -.15 * k; }
    }
    const m = d.face && d.face.material.map; if (m) m.offset.x = A === "cheer" && k > .3 ? 2 / 3 : ((t + (d.off || 0)) % 4.3) < .13 ? 1 / 3 : 0;
  }
  const make = o => o.kind === "mochi" ? mochi(o) : human(Object.assign({body: o.kind === "sora" ? "m" : "f", hair: o.kind === "sora" ? 6 : 1, hc: o.kind === "sora" ? "#3a2f45" : "#6b4031", skin: SKIN[0], set: "starter"}, o));
  const npc = id => { const g = id === "fox" ? fox() : human(NPCS[id]); g.userData.off = id.length * 1.7; return g; };
  const free = g => g.traverse(m => { if (m.isMesh) { m.geometry.dispose(); if (m.material !== mat) { m.material.map && m.material.map.dispose(); m.material.dispose(); } } });
  const tris = g => { let n = 0; g.traverse(m => { if (m.isMesh) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; }); return n; };
  return {make, npc, human, animate, free, tris, SETS, ACC, HAIRC, SKIN, NPCS, Bag, mx, ball, cyl, box, lathe, lock, sakura, col, V};
};
