/* VectorSpace — khung mô phỏng 3D dùng chung cho bài giảng (dựa trên VS.GL3D + VS.M3).
   Mỗi lab: function (canvas) -> { set(key, val), result() }.
   Mọi lab tự vẽ trong view.scene, dùng tiện ích từ VS.LAB3D. */
(function () {
  const VS = (window.VS = window.VS || {});
  const L = (VS.LAB3D = VS.LAB3D || {});

  const V = (x, y, z) => [x || 0, y || 0, z || 0];
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (k, a) => [k * a[0], k * a[1], k * a[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const norm = (a) => Math.sqrt(dot(a, a));
  const unit = (a) => {
    const n = norm(a) || 1;
    return mul(1 / n, a);
  };
  const mv = (M, p) => [
    M[0][0] * p[0] + M[0][1] * p[1] + M[0][2] * p[2],
    M[1][0] * p[0] + M[1][1] * p[1] + M[1][2] * p[2],
    M[2][0] * p[0] + M[2][1] * p[1] + M[2][2] * p[2],
  ];
  const fmt = (n) =>
    (Math.abs(n) < 1e-9 ? 0 : Math.round(n * 100) / 100).toString();

  Object.assign(L, { V, add, sub, mul, dot, cross, norm, unit, mv, fmt });

  L.create = function (canvas, opts = {}) {
    if (!canvas) return null;
    const view = VS.GL3D.create(canvas, {
      yaw: opts.yaw ?? 0.66,
      pitch: opts.pitch ?? 0.4,
      dist: opts.dist ?? 8.4,
    });
    view.setAuto(false);
    return view;
  };
  L.bg = function (view, fit = 3) {
    const c = view.colors();
    for (let t = -fit; t <= fit; t += 1) {
      if (t === 0) continue;
      const v = t;
      view.drawLine([-fit, 0, v], [fit, 0, v], { color: c.line, width: 1 });
      view.drawLine([v, 0, -fit], [v, 0, fit], { color: c.line, width: 1 });
    }
    view.drawAxes({ size: 2.6 });
  };
  L.line = (view, a, b, color, width = 1.5, dash = []) =>
    view.drawLine(a, b, { color, width, dash });
  L.arrow = (view, a, b, color, width = 2.5, label = "") =>
    view.drawArrow(a, b, { color, width, label });
  L.label = (view, p, text, color) =>
    view.drawLabel(p, text, {
      color: color || view.colors().ink,
      dx: 8,
      dy: -10,
      size: 12,
    });
  L.poly = (view, pts, fill, stroke) =>
    view.fillPoly(pts, { fill, stroke, width: 1.2 });
  L.ring = (pts, axis, r1, r2) => {
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      if (axis === 0) pts.push([0, r1 * Math.cos(a), r2 * Math.sin(a)]);
      if (axis === 1) pts.push([r1 * Math.cos(a), 0, r2 * Math.sin(a)]);
      if (axis === 2) pts.push([r1 * Math.cos(a), r2 * Math.sin(a), 0]);
    }
    return pts;
  };
  L.ellipsoid = (view, s, colors) => {
    L.poly(view, L.ring([], 0, s[1], s[2]), null, colors[0]);
    L.poly(view, L.ring([], 1, s[0], s[2]), null, colors[1]);
    L.poly(view, L.ring([], 2, s[0], s[1]), null, colors[2]);
  };
  L.drawQuad = (view, f, { R = 2.2, N = 14, maxH = 3.2 } = {}) => {
    for (let i = 0; i < N; i++) {
      const x0 = -R + (i / N) * 2 * R,
        x1 = -R + ((i + 1) / N) * 2 * R;
      for (let j = 0; j < N; j++) {
        const z0 = -R + (j / N) * 2 * R,
          z1 = -R + ((j + 1) / N) * 2 * R;
        const z00 = Math.max(-maxH, Math.min(maxH, f(x0, z0)));
        const z10 = Math.max(-maxH, Math.min(maxH, f(x1, z0)));
        const z11 = Math.max(-maxH, Math.min(maxH, f(x1, z1)));
        const z01 = Math.max(-maxH, Math.min(maxH, f(x0, z1)));
        const h = (z00 + z10 + z11 + z01) / 4;
        const col =
          h > 0.6
            ? "rgba(14,159,138," + Math.min(0.5, 0.1 + h * 0.13) + ")"
            : h < -0.6
              ? "rgba(217,45,32," + Math.min(0.5, 0.1 + -h * 0.13) + ")"
              : "rgba(79,70,229,.10)";
        L.poly(
          view,
          [
            [x0, z00, z0],
            [x1, z10, z0],
            [x1, z11, z1],
            [x0, z01, z1],
          ],
          col,
          "rgba(14,159,138,.25)",
        );
      }
    }
  };
  L.screenDot = (view, p, color, r = 4) => {
    const P = view.project(p);
    if (!P) return;
    const ctx = view.__ctx;
    if (!ctx) return;
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(P.x, P.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  L.scene = function (view, draw) {
    view.scene = function (ctx, v) {
      view.__ctx = ctx;
      draw(ctx, v);
    };
  };
  L.frame = function (canvas, draw, opts = {}) {
    const view = L.create(canvas, opts);
    if (!view)
      return {
        set() {},
        result() {
          return {};
        },
        view: null,
      };
    L.scene(view, draw);
    view.invalidate();
    return {
      view,
      set() {},
      result() {
        return {};
      },
    };
  };

  /* ================= 14 MÔ PHỎNG ================= */

  /* 1. Tích vô hướng: góc, độ dài & bóng chiếu */
  L.dot = function (canvas) {
    const st = { u: [2, 1, 0.5], v: [-1, 2, 1.5] };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const u = st.u,
        w = st.v;
      const cos = dot(u, w) / (norm(u) * norm(w) || 1);
      const ang = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
      L.poly(
        v,
        [[0, 0, 0], u, add(u, w), w],
        "rgba(79,70,229,.12)",
        "rgba(79,70,229,.5)",
      );
      const t = dot(w, u) / (dot(u, u) || 1);
      const proj = mul(t, u);
      L.line(v, w, proj, c.muted, 1.2, [4, 4]);
      L.arrow(v, [0, 0, 0], [0, 0, 0], c.brand);
      L.arrow(v, [0, 0, 0], u, c.brand, 2.8, "u");
      L.arrow(v, [0, 0, 0], w, c.accent, 2.8, "v");
      L.arrow(v, [0, 0, 0], proj, c.warn, 2.4, "proj_u(v)");
      L.label(
        v,
        mul(0.5, add(unit(u), unit(w))),
        "θ = " + ang.toFixed(1) + "°",
        c.ink,
      );
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const cos = dot(st.u, st.v) / (norm(st.u) * norm(st.v) || 1);
        return {
          dot: dot(st.u, st.v),
          nu: norm(st.u),
          nv: norm(st.v),
          cos,
          ang: (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI,
          cauchy: Math.abs(dot(st.u, st.v)) <= norm(st.u) * norm(st.v) + 1e-9,
        };
      },
      setVec(name, i, val) {
        st[name][i] = val;
        view.invalidate();
      },
    };
  };

  /* 2. Trực giao: toạ độ theo 3 trục e₁, e₂, e₃ */
  L.ortho = function (canvas) {
    const st = { v: [2, 1.2, 1], k: [1, 1, 1] };
    const view = L.create(canvas, { dist: 7.8 });
    const base = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const p = st.v,
        k = st.k;
      const steps = [
        { u: base[0], col: c.brand, label: "⟨v,e₁⟩e₁" },
        { u: base[1], col: c.accent, label: "⟨v,e₂⟩e₂" },
        { u: base[2], col: c.warn, label: "⟨v,e₃⟩e₃" },
      ];
      let acc = [0, 0, 0];
      steps.forEach((s, i) => {
        const part = mul(dot(p, s.u) * k[i], s.u);
        L.arrow(v, acc, add(acc, part), s.col, 3, i === 0 ? s.label : "");
        acc = add(acc, part);
        L.arrow(v, [0, 0, 0], mul(2.2 * k[i], s.u), s.col, 1.6, "e" + "₁₂₃"[i]);
      });
      L.arrow(v, [0, 0, 0], p, c.ink, 3.6, "v");
      L.label(v, add(acc, [0, 0.2, 0]), "‖v‖² = " + fmt(dot(p, p)), c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return {
          coords: base.map((b) => dot(st.v, b)),
          norm2: dot(st.v, st.v),
        };
      },
    };
  };

  /* 3. Hình chiếu lên mặt phẳng */
  L.proj = function (canvas) {
    const st = { v: [2, 2, 1.6], nx: 0, ny: 1, nz: 0 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const p = st.v,
        n = unit([st.nx, st.ny, st.nz]);
      const a = Math.abs(n[0]) > 0.6 ? [0, 1, 0] : [1, 0, 0];
      const u = unit(cross(n, a)),
        w = cross(n, u);
      const S = 3;
      const q = (i, j) => add(mul(i, u), mul(j, w));
      L.poly(
        v,
        [q(-S, -S), q(S, S), q(-S, S)],
        "rgba(14,159,138,.10)",
        "rgba(14,159,138,.45)",
      );
      const d = dot(p, n);
      const foot = sub(p, mul(d, n));
      L.arrow(v, [0, 0, 0], p, c.ink, 3.2, "v");
      L.arrow(v, [0, 0, 0], foot, c.accent, 3, "proj");
      L.line(v, p, foot, c.danger, 2.2, [5, 4]);
      L.label(
        v,
        mul(0.5, add(p, foot)),
        "‖v⊥‖ = " + fmt(Math.abs(d)),
        c.danger,
      );
      L.arrow(v, [0, 0, 0], mul(1.6, minusN(n, d)), c.warn, 2, "n");
      L.label(v, foot, "chân chiếu", c.accent);
    });
    function minusN(n, d) {
      return mul(d < 0 ? -1 : 1, n);
    }
    return {
      view,
      set(k, val) {
        if (k === "n") {
          st.nx = val[0];
          st.ny = val[1];
          st.nz = val[2];
        } else st[k] = val;
        view.invalidate();
      },
      result() {
        const n = unit([st.nx, st.ny, st.nz]);
        const d = dot(st.v, n);
        return { dist: Math.abs(d), foot: sub(st.v, mul(d, n)) };
      },
    };
  };

  /* 4. Gram–Schmidt */
  L.gs = function (canvas) {
    const st = { v1: [1, 0.5, 0], v2: [1.2, 1.6, 0.3], v3: [0.6, 0.8, 2] };
    const view = L.create(canvas, { dist: 9.5 });
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const v1 = st.v1,
        v2 = st.v2,
        v3 = st.v3;
      const u1 = unit(v1);
      const raw2 = sub(v2, mul(dot(v2, u1), u1));
      const n2 = norm(raw2),
        u2 = n2 > 1e-9 ? mul(1 / n2, raw2) : [0, 0, 0];
      const raw3 = sub(sub(v3, mul(dot(v3, u1), u1)), mul(dot(v3, u2), u2));
      const n3 = norm(raw3),
        u3 = n3 > 1e-9 ? mul(1 / n3, raw3) : [0, 0, 0];
      [v1, v2, v3].forEach((q) =>
        L.line(v, [0, 0, 0], q, c.muted, 1.2, [4, 4]),
      );
      L.arrow(v, [0, 0, 0], mul(norm(v1), u1), c.brand, 3, "u₁");
      if (n2 > 1e-9)
        L.arrow(v, [0, 0, 0], mul(norm(v2), u2), c.accent, 3, "u₂");
      if (n3 > 1e-9) L.arrow(v, [0, 0, 0], mul(norm(v3), u3), c.warn, 3, "u₃");
      L.line(v, [0, 0, 0], mul(dot(v2, u1), u1), c.brand, 1.5, [3, 3]);
      L.line(v, mul(dot(v2, u1), u1), v2, c.accent, 1.5, [3, 3]);
      L.label(v, [0.1, 0.1, 0], "u₁ ⟂ u₂ ⟂ u₃", c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const u1 = unit(st.v1);
        const raw2 = sub(st.v2, mul(dot(st.v2, u1), u1));
        const n2 = norm(raw2),
          u2 = n2 > 1e-9 ? mul(1 / n2, raw2) : [0, 0, 0];
        const raw3 = sub(
          sub(st.v3, mul(dot(st.v3, u1), u1)),
          mul(dot(st.v3, u2), u2),
        );
        return { n2, n3: norm(raw3), dependent: n2 < 1e-9 };
      },
    };
  };

  /* 5. Bình phương tối thiểu */
  L.lsq = function (canvas) {
    const st = { b: [1.2, 2.2, 0.6], tilt: 0.6 };
    const view = L.create(canvas);
    const solve = () => {
      const a1 = [2, 0, 0],
        a2 = [0, 1.6, st.tilt];
      const g11 = dot(a1, a1),
        g12 = dot(a1, a2),
        g22 = dot(a2, a2);
      const h1 = dot(a1, st.b),
        h2 = dot(a2, st.b);
      const det = g11 * g22 - g12 * g12;
      const x1 = det ? (h1 * g22 - h2 * g12) / det : 0,
        x2 = det ? (g11 * h2 - g12 * h1) / det : 0;
      return { a1, a2, x: [x1, x2], proj: add(mul(x1, a1), mul(x2, a2)) };
    };
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const S = solve();
      L.poly(
        v,
        [[0, 0, 0], S.a1, add(S.a1, S.a2), S.a2],
        "rgba(14,159,138,.12)",
        "rgba(14,159,138,.5)",
      );
      L.arrow(v, [0, 0, 0], S.a1, c.brand, 2, "a₁");
      L.arrow(v, [0, 0, 0], S.a2, c.brand, 2, "a₂");
      L.arrow(v, [0, 0, 0], st.b, c.ink, 3, "b");
      L.arrow(v, [0, 0, 0], S.proj, c.accent, 3, "Ax̂");
      L.line(v, st.b, S.proj, c.danger, 2.2, [5, 4]);
      L.label(v, mul(0.5, add(st.b, S.proj)), "r = b − Ax̂", c.danger);
      L.label(v, mul(0.5, add(S.a1, S.a2)), "C(A)", c.brand);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const S = solve();
        return { x: S.x, residual: norm(sub(st.b, S.proj)) };
      },
    };
  };

  /* 6. SVD: ellipsoid theo bán trục kỳ dị */
  L.svd = function (canvas) {
    const st = { s1: 2.2, s2: 1.1, s3: 0.55, rank: 3 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const s = [st.s1, st.s2, st.s3].map((x, i) => (i < st.rank ? x : 1e-6));
      L.ellipsoid(v, s, [c.accent, c.brand, c.warn]);
      L.arrow(v, [0, 0, 0], [s[0], 0, 0], c.brand, 2.4, "σ₁=" + fmt(st.s1));
      L.arrow(v, [0, 0, 0], [0, s[1], 0], c.accent, 2.4, "σ₂=" + fmt(st.s2));
      L.arrow(v, [0, 0, 0], [0, 0, s[2]], c.warn, 2.4, "σ₃=" + fmt(st.s3));
      L.label(v, [0, 0, 0], "rank = " + st.rank, c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { rank: st.rank, sv: [st.s1, st.s2, st.s3] };
      },
    };
  };

  /* 7. Dạng toàn phương */
  L.quad = function (canvas) {
    const st = { l1: 1.6, l2: 0.8, l3: 0.4 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      L.drawQuad(
        v,
        (x, z) => st.l1 * x * x + st.l2 * z * z + 0.001 * st.l3 * x * z,
      );
      L.label(
        v,
        [0, 0, 0.1],
        "q(x) = " + fmt(st.l1) + "x₁² + " + fmt(st.l2) + "x₂²",
        c.ink,
      );
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const l = [st.l1, st.l2, st.l3];
        const pos = l.filter((x) => x > 1e-9).length,
          neg = l.filter((x) => x < -1e-9).length;
        return {
          type:
            pos === 3
              ? "xác định dương"
              : neg === 3
                ? "xác định âm"
                : pos && neg
                  ? "không xác định"
                  : "nửa xác định",
          eigs: l,
        };
      },
    };
  };

  /* 8. Fourier: các sóng trên 3 mặt phẳng */
  L.fourier = function (canvas) {
    const st = { a1: 1, a2: 0.6, a3: 0.4, n: 3 };
    const view = L.create(canvas, { dist: 10 });
    L.scene(view, (ctx, v) => {
      L.bg(v, 3.2);
      const c = v.colors();
      const a = [st.a1, st.a2, st.a3];
      const cols = [c.brand, c.accent, c.warn];
      for (let k = 0; k < 3; k++) {
        const z = (k - 1) * 1.2;
        const pts = [];
        for (let i = 0; i <= 120; i++) {
          const x = -3 + (i / 120) * 6;
          const t = x;
          pts.push([x, a[k] * Math.sin((k + 1) * t), z]);
        }
        L.poly(v, pts, null, cols[k]);
        L.label(
          v,
          [-3, 0, z],
          ["a₁ sin t", "a₂ cos 2t", "a₃ sin 3t"][k] + " · " + fmt(a[k]),
          cols[k],
        );
      }
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { a: [st.a1, st.a2, st.a3] };
      },
    };
  };

  /* 9. PCA: đám mây + trục chính */
  L.cov = function (canvas) {
    const st = { spread: 1, n: 2 };
    const view = L.create(canvas);
    const cloud = [];
    let s = 7;
    const rnd = () => {
      s = (s * 48271) % 2147483647;
      return (s / 2147483647) * 2 - 1;
    };
    for (let i = 0; i < 90; i++) {
      const t = rnd(),
        u = rnd(),
        w = rnd();
      cloud.push([
        2.1 * t + 0.6 * u,
        1.2 * t + 0.5 * u + 0.4 * w,
        0.7 * t + 0.6 * w,
      ]);
    }
    const pc1 = unit([2.1, 1.2, 0.7]);
    const pc2raw = sub([0.6, 0.5, 0], mul(dot([0.6, 0.5, 0], pc1), pc1));
    const pc2 = unit(pc2raw),
      pc3 = unit(cross(pc1, pc2));
    const lam = [pc1, pc2, pc3].map(
      (u) =>
        cloud.reduce((s2, p) => s2 + dot(p, u) ** 2, 0) / (cloud.length - 1),
    );
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const sp = st.spread;
      cloud.forEach((p) =>
        L.screenDot(v, mul(sp, p), "rgba(79,70,229,.55)", 2.8),
      );
      L.arrow(
        v,
        [0, 0, 0],
        mul(2.2 * sp, pc1),
        c.brand,
        3,
        "PC₁ λ=" + fmt(lam[0]),
      );
      if (st.n >= 2)
        L.arrow(v, [0, 0, 0], mul(1.5 * sp, pc2), c.accent, 2.4, "PC₂");
      if (st.n >= 3)
        L.arrow(v, [0, 0, 0], mul(1.2 * sp, pc3), c.warn, 2.2, "PC₃");
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const tot = lam[0] + lam[1] + lam[2];
        return { lam, pct: lam.map((x) => (tot ? (100 * x) / tot : 0)) };
      },
    };
  };

  /* 10. Hồi quy / Ridge */
  L.reg = function (canvas) {
    const st = { w1: 1.2, w2: 0.6, b: 0.4, lam: 0, ridge: false };
    const view = L.create(canvas);
    const data = [];
    let s = 11;
    const rnd = () => {
      s = (s * 48271) % 2147483647;
      return (s / 2147483647) * 2 - 1;
    };
    for (let i = 0; i < 24; i++) {
      const x1 = rnd() * 2.4,
        x2 = rnd() * 2.4;
      data.push([x1, x2, 1.2 * x1 + 0.6 * x2 + 0.4 + rnd() * 0.5]);
    }
    const f = (x1, x2) => st.w1 * x1 + st.w2 * x2 + st.b;
    const loss = () => {
      let L2 = 0;
      data.forEach((p) => {
        const e = f(p[0], p[1]) - p[2];
        L2 += e * e;
      });
      L2 /= data.length;
      return st.ridge ? L2 + st.lam * (st.w1 * st.w1 + st.w2 * st.w2) : L2;
    };
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const S = 2.4;
      L.poly(
        v,
        [
          [-S, f(-S, 0), 0],
          [S, f(S, 0), 0],
          [S, f(S, S), S],
          [-S, f(-S, S), S],
        ],
        "rgba(14,159,138,.10)",
        "rgba(14,159,138,.5)",
      );
      data.forEach((p) => {
        L.line(
          v,
          [p[0], f(p[0], p[2]), p[2]],
          [p[0], p[1], p[2]],
          c.danger,
          1.3,
          [4, 4],
        );
        L.screenDot(v, [p[0], p[1], p[2]], c.accent, 3.6);
      });
      L.label(
        v,
        [0, f(0, 0), 0],
        "ŷ = " + fmt(st.w1) + "x₁ + " + fmt(st.w2) + "x₂ + " + fmt(st.b),
        c.ink,
      );
      L.label(v, [-S, 0, S], "MSE = " + fmt(loss()), c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { loss: loss(), w: [st.w1, st.w2, st.b] };
      },
    };
  };

  /* 11. Neural: đường phân cách */
  L.neural = function (canvas) {
    const st = { w1: 1.2, w2: 0.8, bias: -0.6 };
    const view = L.create(canvas);
    const pts = [];
    let s = 21;
    const rnd = () => {
      s = (s * 48271) % 2147483647;
      return (s / 2147483647) * 2 - 1;
    };
    for (let i = 0; i < 60; i++) {
      const x = rnd() * 2.6,
        z = rnd() * 2.6;
      pts.push([x, rnd() * 0.5, z, x * 1.2 + z * 0.8 - 0.6 > 0 ? 1 : 0]);
    }
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const w1 = st.w1,
        w2 = st.w2,
        b = st.bias;
      const den = w1 * w1 + w2 * w2 || 1;
      const p0 = [(-w1 * b) / den, 0, (-w2 * b) / den];
      const dir = unit([-w2, 0, w1]);
      L.line(v, sub(p0, mul(3, dir)), add(p0, mul(3, dir)), c.brand, 3);
      L.arrow(v, [0, 0, 0], [w1, 0, w2], c.warn, 2.2, "w");
      pts.forEach((p) =>
        L.screenDot(v, [p[0], p[1], p[2]], p[3] ? c.brand : c.danger, 4),
      );
      L.label(v, p0, "w·x + b = 0", c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        let ok = 0;
        pts.forEach((p) => {
          if ((st.w1 * p[0] + st.w2 * p[2] + st.bias > 0 ? 1 : 0) === p[3])
            ok++;
        });
        return { acc: ok / pts.length };
      },
    };
  };

  /* 12. Động lực học lặp Aᵏv */
  L.dyn = function (canvas) {
    const st = { k: 2, lambda: 1.35, angle: 0.3, v0: [1.6, 0.9, 0.5] };
    const view = L.create(canvas);
    const mat = () => {
      const l = st.lambda,
        a = st.angle,
        cs = Math.cos(a),
        sn = Math.sin(a),
        e = 0.6 / Math.sqrt(Math.abs(l) || 1);
      return [
        [l, 0, 0],
        [0, cs * e, -sn * e],
        [0, sn * e, cs * e],
      ];
    };
    const run = () => {
      const M = mat();
      let p = st.v0.slice();
      for (let i = 0; i < Math.max(0, Math.min(30, st.k)); i++) p = mv(M, p);
      return p;
    };
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const M = mat();
      let p = st.v0.slice();
      for (let i = 0; i < Math.min(12, st.k); i++) {
        const q = mv(M, p);
        L.line(v, p, q, c.muted, 1, [3, 3]);
        p = q;
      }
      L.arrow(v, [0, 0, 0], st.v0, c.accent, 2.4, "v₀");
      L.arrow(v, [0, 0, 0], p, c.brand, 3.2, "Aᵏv");
      L.arrow(v, [0, 0, 0], [2.4, 0, 0], c.warn, 2, "λ = " + fmt(st.lambda));
      L.label(v, mul(0.5, p), "‖Aᵏv‖ = " + fmt(norm(p)), c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const p = run();
        return { p, norm: norm(p), growth: norm(p) / norm(st.v0) };
      },
    };
  };

  /* 13. Markov */
  L.markov = function (canvas) {
    const st = {
      p: [0.7, 0.2, 0.1],
      n: 3,
      t: [
        [0.7, 0.2, 0.1],
        [0.2, 0.6, 0.2],
        [0.1, 0.2, 0.7],
      ],
    };
    const view = L.create(canvas);
    const names = ["A", "B", "C"];
    const pos = [
      [-1.6, 0, 1.2],
      [0, 0, 1.2],
      [1.6, 0, 1.2],
    ];
    const step = (p) =>
      [0, 1, 2].map(
        (i) => st.t[0][i] * p[0] + st.t[1][i] * p[1] + st.t[2][i] * p[2],
      );
    const run = () => {
      let p = st.p.slice();
      for (let i = 0; i < st.n; i++) p = step(p);
      return p;
    };
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const pN = run();
      for (let i = 0; i < 3; i++) {
        L.arrow(
          v,
          pos[i],
          add(pos[i], [0, 2.6 * st.p[i], 0]),
          c.muted,
          2,
          names[i] + " " + fmt(st.p[i]),
        );
        L.arrow(
          v,
          pos[i],
          add(pos[i], [0, 2.6 * pN[i], 0]),
          c.brand,
          3.2,
          fmt(pN[i]),
        );
      }
      L.label(
        v,
        [-1.6, 3, 1.2],
        "sau " + st.n + " bước: " + pN.map(fmt).join(", "),
        c.ink,
      );
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const pN = run();
        return { pN, stable: Math.max(...pN) - Math.min(...pN) < 0.03 };
      },
    };
  };

  /* 14. Mạng lưới */
  L.net = function (canvas) {
    const st = { x: 1.2, s1: 2, s2: 1 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const N = [
        [0, 0, 0],
        [2, 0, 1],
        [2, 0, -1],
        [0, 0, -2],
      ];
      const names = ["A", "B", "C", "D"];
      const edges = [
        [0, 1, st.x],
        [0, 2, st.s2],
        [1, 3, st.s1],
        [2, 3, st.s2],
      ];
      edges.forEach(([i, j, flow]) => {
        const P = N[i],
          Q = N[j];
        L.line(v, P, Q, c.muted, 1.5);
        const mid = mul(0.5, add(P, Q));
        L.arrow(
          v,
          sub(mid, mul(0.1, sub(Q, P))),
          add(mid, mul(0.1, sub(Q, P))),
          c.brand,
          3,
          fmt(flow),
        );
      });
      N.forEach((P, i) => {
        L.screenDot(v, P, c.accent, 6);
        L.label(v, P, names[i], c.ink);
      });
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return {
          flow: [st.x, st.s2, st.s1, st.s2],
          balanceB: st.x + st.s2 - st.s1,
        };
      },
    };
  };

  /* 15. Biến đổi tuyến tính & hộp bình hành */
  const makeMatrixLab = (key, init) =>
    function (canvas) {
      const st = { M: init };
      const view = L.create(canvas);
      L.scene(view, (ctx, v) => {
        L.bg(v);
        const c = v.colors();
        const cols = VS.M3.columns(st.M);
        v.drawParallelepiped(cols[0], cols[1], cols[2], {
          color: key === "det" ? "14,159,138" : "79,70,229",
          opacity: 0.16,
        });
        if (key !== "matrix")
          v.drawCube(st.M, { color: c.accent, faceOpacity: 0.06 });
        cols.forEach((col, i) =>
          L.arrow(
            v,
            [0, 0, 0],
            col,
            [c.brand, c.warn, c.accent][i],
            2.8,
            "c₁₂₃"[i],
          ),
        );
        const d = VS.M3.det(st.M);
        L.label(
          v,
          [0, 0, 0],
          "det = " + fmt(d) + " · rank = " + VS.M3.rank(st.M),
          c.ink,
        );
      });
      return {
        view,
        set(k, val) {
          if (k === "M") {
            st.M = val;
            view.invalidate();
          }
        },
        result() {
          const d = VS.M3.det(st.M);
          return {
            det: d,
            volume: Math.abs(d),
            rank: VS.M3.rank(st.M),
            invertible: Math.abs(d) > 1e-9,
          };
        },
      };
    };
  L.linear = makeMatrixLab("linear", [
    [1, 0.45, 0],
    [0, 0.8, 0.25],
    [0.3, 0, 1],
  ]);
  L.matrix = makeMatrixLab("matrix", [
    [1, 0.5, 0],
    [0.2, 1, 0.3],
    [0, 0.4, 1],
  ]);
  L.det = makeMatrixLab("det", [
    [1, 0.4, 0],
    [0, 0.9, 0.3],
    [0.2, 0, 1.1],
  ]);

  /* 16. Span */
  L.span = function (canvas) {
    const st = { u: [2, 0.6, 0.4], v: [0.4, 1.8, 1.4], a: 0.8, b: 0.8 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const u = st.u,
        w = st.v;
      const dep = norm(cross(u, w)) < 1e-9;
      if (!dep) {
        const nu = unit(u);
        const nw0 = sub(w, mul(dot(w, nu), nu));
        const nw = unit(nw0);
        const S = 3;
        L.poly(
          v,
          [
            [-S, -S],
            [S, -S],
            [S, S],
            [-S, S],
          ].map(([i, j]) => add(mul(i, nu), mul(j, nw))),
          "rgba(14,159,138,.10)",
          "rgba(14,159,138,.4)",
        );
      }
      const comb = add(mul(st.a, u), mul(st.b, w));
      L.arrow(v, [0, 0, 0], u, c.brand, 2.6, "u");
      L.arrow(v, [0, 0, 0], w, c.accent, 2.6, "v");
      L.arrow(v, [0, 0, 0], comb, c.warn, 3, "αu + βv");
      L.label(v, comb, dep ? "span = đường thẳng" : "span = mặt phẳng", c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const d = cross(st.u, st.v);
        return {
          dependent: norm(d) < 1e-9,
          comb: add(mul(st.a, st.u), mul(st.b, st.v)),
        };
      },
    };
  };

  /* 17. Cơ sở: rank + hộp bình hành */
  L.basis = function (canvas) {
    const st = {
      v1: [1.6, 0.4, 0.2],
      v2: [0.3, 1.5, 0.4],
      v3: [0.9, 1.9, 0.6],
    };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const M = [st.v1, st.v2, st.v3];
      const r = VS.M3.rank(M);
      v.drawParallelepiped(st.v1, st.v2, st.v3, {
        color: r === 3 ? "14,159,138" : "217,45,32",
        opacity: 0.14,
      });
      L.arrow(v, [0, 0, 0], st.v1, c.brand, 2.6, "v₁");
      L.arrow(v, [0, 0, 0], st.v2, c.accent, 2.6, "v₂");
      L.arrow(v, [0, 0, 0], st.v3, c.warn, 2.6, "v₃");
      L.label(
        v,
        [0, 0, 0],
        "rank = " +
          r +
          (r === 3
            ? " · cơ sở của ℝ³"
            : r === 2
              ? " · phụ thuộc: chỉ sinh mặt phẳng"
              : " · phụ thuộc mạnh"),
        c.ink,
      );
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        const r = VS.M3.rank([st.v1, st.v2, st.v3]);
        return { rank: r, independent: r === 3 };
      },
    };
  };

  /* 18. Trị riêng: ellipsoid từ trị riêng */
  L.eigen = function (canvas) {
    const st = { l1: 2, l2: 1, l3: 0.5 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const s = [st.l1, st.l2, st.l3];
      L.ellipsoid(v, s.map(Math.abs), [c.accent, c.brand, c.warn]);
      L.arrow(
        v,
        [0, 0, 0],
        [s[0], 0, 0],
        c.brand,
        2.8,
        "λ₁=" + fmt(s[0]) + " · v₁",
      );
      L.arrow(
        v,
        [0, 0, 0],
        [0, s[1], 0],
        c.accent,
        2.8,
        "λ₂=" + fmt(s[1]) + " · v₂",
      );
      L.arrow(
        v,
        [0, 0, 0],
        [0, 0, s[2]],
        c.warn,
        2.8,
        "λ₃=" + fmt(s[2]) + " · v₃",
      );
      L.label(v, [0, 0, 0], "Av = λv", c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { eigs: [st.l1, st.l2, st.l3] };
      },
    };
  };

  /* 19. Chéo hoá = 3 trục riêng */
  L.diag = function (canvas) {
    const st = { l1: 2, l2: 1, l3: 0.5 };
    const view = L.create(canvas);
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      v.drawParallelepiped([st.l1, 0, 0], [0, st.l2, 0], [0, 0, st.l3], {
        color: "14,159,138",
        opacity: 0.2,
      });
      L.arrow(v, [0, 0, 0], [st.l1, 0, 0], c.brand, 2.8, "λ₁=" + fmt(st.l1));
      L.arrow(v, [0, 0, 0], [0, st.l2, 0], c.accent, 2.8, "λ₂=" + fmt(st.l2));
      L.arrow(v, [0, 0, 0], [0, 0, st.l3], c.warn, 2.8, "λ₃=" + fmt(st.l3));
      L.label(v, [0, 0, 0], "A = P D P⁻¹", c.ink);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { eigs: [st.l1, st.l2, st.l3] };
      },
    };
  };

  /* 20. Khử Gauss: 3 mặt phẳng cắt nhau */
  L.ev = function (canvas) {
    const st = { step: 3 };
    const view = L.create(canvas);
    const planes = [
      { n: [1, 1, 1], d: 6 },
      { n: [2, -1, 1], d: 3 },
      { n: [1, 2, -1], d: 2 },
    ];
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      planes.forEach((pl, i) => {
        const n = unit(pl.n);
        const p0 = mul(pl.d / dot(pl.n, pl.n), pl.n);
        const a = Math.abs(n[0]) > 0.6 ? [0, 1, 0] : [1, 0, 0];
        const u = unit(cross(n, a)),
          w = cross(n, u);
        const S = 2.6;
        const q = (i1, j1) => add(p0, add(mul(i1, u), mul(j1, w)));
        const active = i < st.step;
        L.poly(
          v,
          [q(-S, -S), q(S, -S), q(S, S), q(-S, S)],
          active ? "rgba(14,159,138,.10)" : "rgba(14,159,138,.02)",
          active ? "rgba(14,159,138,.5)" : "rgba(14,159,138,.15)",
        );
        L.label(v, p0, "mp" + (i + 1), active ? c.brand : c.muted);
      });
      L.screenDot(v, [1, 2, 3], c.danger, 6);
      L.label(v, [1, 2, 3], "nghiệm (1, 2, 3)", c.danger);
    });
    return {
      view,
      set(k, val) {
        st[k] = val;
        view.invalidate();
      },
      result() {
        return { step: st.step, solution: [1, 2, 3] };
      },
    };
  };

  /* 21. Liên hợp gradient: đường đẳng trị + bước lặp */
  L.cg = function (canvas) {
    const st = { kap: 4, steps: 5 }; // số điều kiện ≈ kap -> ma trận A = diag(kap, 1)
    const view = L.create(canvas);
    // Giải Ax = b với A = diag(κ, 1), b = (1, 1) bằng CG (2D, đúng sau ≤ 2 bước)
    const solveCG = (kappa, steps) => {
      const A = [[kappa, 0], [0, 1]], b = [1, 1];
      let x = [0, 0], rr = [b[0], b[1]], p = [rr[0], rr[1]];
      const pts = [[0, 0]];
      for (let i = 0; i < Math.min(steps, 2); i++) {
        const Ap = [A[0][0] * p[0], A[1][1] * p[1]];
        const alpha = (rr[0] * rr[0] + rr[1] * rr[1]) / (p[0] * Ap[0] + p[1] * Ap[1] || 1e-12);
        x = [x[0] + alpha * p[0], x[1] + alpha * p[1]];
        const rNew = [rr[0] - alpha * Ap[0], rr[1] - alpha * Ap[1]];
        const beta = (rNew[0] * rNew[0] + rNew[1] * rNew[1]) / (rr[0] * rr[0] + rr[1] * rr[1] || 1e-12);
        p = [rNew[0] + beta * p[0], rNew[1] + beta * p[1]];
        rr = rNew;
        pts.push(x.slice());
        if (Math.hypot(rr[0], rr[1]) < 1e-10) break;
      }
      return { pts, x, r: rr };
    };
    L.scene(view, (ctx, v) => {
      L.bg(v);
      const c = v.colors();
      const res = solveCG(st.kap, st.steps);
      // đường đẳng trị của xᵀAx đi qua các điểm (vẽ như “bát” tần số cao theo κ)
      const f = (x, y) => st.kap * x * x + y * y;
      for (let i = 0; i < res.pts.length - 1; i++) {
        const x1 = res.pts[i], x2 = res.pts[i + 1];
        L.line(v, [x1[0], f(x1[0], x1[1]), x1[1]], [x2[0], f(x2[0], x2[1]), x2[1]], c.warn, 2.4);
      }
      res.pts.forEach((p, i) => L.screenDot(v, [p[0], f(p[0], p[1]), p[1]], i === res.pts.length - 1 ? c.brand : c.accent, 4));
      // đường đẳng trị của bề mặt tại điểm cuối (contour trên z = 0)
      const R = Math.max(...res.pts.map(p => Math.hypot(p[0], p[1])), 0.5);
      const ring = [];
      for (let i = 0; i <= 60; i++) {
        const t = (i / 60) * Math.PI * 2;
        ring.push([R * Math.cos(t), 0.02, R * Math.sin(t)]);
      }
      L.poly(v, ring, null, c.muted);
      L.label(v, [0, 0, 0], "κ = " + st.kap + " · bước = " + Math.min(st.steps, 2) + " · ‖r‖ = " + norm(res.r).toFixed(3), c.ink);
    });
    view.invalidate();
    return {
      view,
      set(k, val) { st[k] = val; view.invalidate(); },
      result() { const res = solveCG(st.kap, st.steps); return { x: res.x, residual: Math.hypot(res.r[0], res.r[1]), kappa: st.kap }; },
    };
  };

  L.make = (key, canvas) => (L[key] || L.linear)(canvas);
})();
