/* Tìm đường đi bộ: A* trên lưới, tránh nhà, đồ vật và người. Đích nằm trong vật cản thì tới chỗ trống gần đích nhất mà đi được. */
window.W3Walk = (() => {
  const clear = (B, ax, az, bx, bz) => { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / .14); for (let i = 1; i <= n; i++) if (B(ax + (bx - ax) * i / n, az + (bz - az) * i / n)) return false; return true; };
  function find(B, sx, sz, gx, gz, S, max) {
    if (!B(gx, gz) && clear(B, sx, sz, gx, gz)) return [[gx, gz]];
    const N = 512, key = (i, j) => (i + 256) * N + j + 256, X = i => sx + i * S, Z = j => sz + j * S, gi = (gx - sx) / S, gj = (gz - sz) / S, H = (i, j) => Math.hypot(i - gi, j - gj);
    const G = new Map([[key(0, 0), 0]]), from = new Map(), done = new Set(), bad = new Map(), heap = [[H(0, 0), 0, 0]];
    const isB = (i, j) => { const k = key(i, j); let v = bad.get(k); if (v === undefined) bad.set(k, v = B(X(i), Z(j))); return v; };
    const push = e => { let i = heap.push(e) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; };
    const pop = () => { const r = heap[0], e = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return r; };
    let best = [0, 0], bh = H(0, 0), n = 0;
    while (heap.length && n++ < (max || 45000)) {
      const [, i, j] = pop(), k = key(i, j); if (done.has(k)) continue; done.add(k); const h = H(i, j); if (h < bh) { bh = h; best = [i, j]; if (h < .75) break; }
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { if (!a && !b) continue; const I = i + a, J = j + b; if (Math.abs(I) > 250 || Math.abs(J) > 250 || isB(I, J) || a && b && (isB(I, j) || isB(i, J))) continue; const q = key(I, J), g = G.get(k) + Math.hypot(a, b); if (g < (G.has(q) ? G.get(q) : 1e9)) { G.set(q, g); from.set(q, [i, j]); push([g + H(I, J), I, J]); } }
    }
    const P = []; let c = best; while (c && (c[0] || c[1])) { P.push([X(c[0]), Z(c[1])]); c = from.get(key(c[0], c[1])); } P.reverse(); if (!P.length) return P;
    if (!B(gx, gz) && clear(B, P[P.length - 1][0], P[P.length - 1][1], gx, gz)) P.push([gx, gz]);
    /* kéo thẳng đường gấp khúc */
    const O = []; let x = sx, z = sz, i = 0; while (i < P.length) { let j = Math.min(P.length - 1, i + 40); while (j > i && !clear(B, x, z, P[j][0], P[j][1])) j--; O.push(P[j]); [x, z] = P[j]; i = j + 1; } return O;
  }
  return {find, clear};
})();
