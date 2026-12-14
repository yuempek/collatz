(function () {
  "use strict";

  // =========================================================
  // 1. COLOR PALETTE & LIQUID GLASS CANVAS TOKENS
  // =========================================================
  const THEMES = {
    dark: {
      bgCanvas: "rgba(12, 18, 27, 0.0)", // transparent so CSS glass-card & orbs shine through
      glassPanel: "rgba(18, 26, 38, 0.80)",
      glassBorder: "rgba(255, 255, 255, 0.16)",
      gridLine: "rgba(164, 178, 196, 0.11)",
      gridLineStrong: "rgba(164, 178, 196, 0.24)",
      boxFill: "rgba(22, 31, 46, 0.86)",
      boxBorder: "rgba(255, 255, 255, 0.16)",
      boxHover: "#e5ad5b",
      boxHoverText: "#101620",
      textPrimary: "#eaf0f6",
      textSecondary: "#a4b2c4",
      textMuted: "#768599",
      accent: "#e5ad5b",
      danger: "#e06c75",
      dimmedAlpha: 0.2,
      groups: [
        "#e07a6f", // G1: 6n+1 (Odd)
        "#5fb38e", // G2: 6n+2 (Even)
        "#6ba3d6", // G3: 6n+3 (Odd)
        "#e5ad5b", // G4: 6n+4 (Central Hub)
        "#b084cc", // G5: 6n+5 (Odd)
        "#5cb8bd"  // G6: 6n+6 (Transient Even)
      ]
    },
    light: {
      bgCanvas: "rgba(238, 241, 245, 0.0)",
      glassPanel: "rgba(255, 255, 255, 0.84)",
      glassBorder: "rgba(15, 23, 42, 0.14)",
      gridLine: "rgba(71, 85, 105, 0.12)",
      gridLineStrong: "rgba(71, 85, 105, 0.25)",
      boxFill: "rgba(255, 255, 255, 0.92)",
      boxBorder: "rgba(15, 23, 42, 0.16)",
      boxHover: "#c47d1e",
      boxHoverText: "#ffffff",
      textPrimary: "#1a2332",
      textSecondary: "#475569",
      textMuted: "#64748b",
      accent: "#c47d1e",
      danger: "#c94a4a",
      dimmedAlpha: 0.22,
      groups: [
        "#c9564b", // G1
        "#2f8b66", // G2
        "#3b79b5", // G3
        "#c47d1e", // G4
        "#8a56ac", // G5
        "#2c8f96"  // G6
      ]
    }
  };

  const GROUP_LABELS = [
    "G₁ (6n+1)",
    "G₂ (6n+2)",
    "G₃ (6n+3)",
    "G₄ (6n+4)",
    "G₅ (6n+5)",
    "G₆ (6n+6)"
  ];

  // =========================================================
  // 2. MULTI-LANGUAGE DICTIONARY (EN DEFAULT / TR)
  // =========================================================
  const I18N = {
    en: {
      docTitle: "The Collatz Conjecture — Mod 6 Concentric Ring Proof & Automaton",
      brandTitle: "The Collatz Conjecture — Mod 6 Proof",
      brandSub: "Concentric Ring Decomposition & Closed State Automaton",
      stepBadge: (i, n) => `Step ${i} / ${n}`,
      autoPlay: "Auto Play",
      pause: "Pause",
      replay: "Replay",
      themeToLight: "Frosted Light",
      themeToDark: "Twilight Dark",
      prev: "Previous",
      next: "Next",
      camHint: "Drag: Pan · Scroll: Zoom · Hover: Trace Trajectory",
      sbTitle: "Concentric Ring Explorer",
      sbReset: "Reset View",
      sbRingsLbl: "Ring Count",
      sbRingsUnit: "rings",
      sbNumsUnit: "integers",
      sbFiltersLbl: "Residue Class Filters",
      sbTraceLbl: "Trace Starting Integer (x ≥ 1)",
      sbTraceGo: "Trace",
      sbTraceClear: "Clear",
      sbIdle: "Hover over any node or enter an integer to trace.",
      sbReadout: (x, gLbl, nRing, steps, peak) =>
        `<strong>x = ${x}</strong> · ${gLbl} · ring <strong>n = ${nRing}</strong><br/>Steps: <strong>${steps}</strong> · Peak: <strong>${peak}</strong>`,
      // Canvas strings
      s1Header: (x0, steps, peak) => `Trajectory of x₀ = ${x0} (${steps} steps · Peak: ${peak})`,
      s1Cycle: "Terminal Cycle: 4 → 2 → 1 → 4",
      s2Title: "Inverse Collatz Tree (n ← E = 2n   |   n ← O = (n − 1) / 3)",
      s2EvenLbl: "4 (Even!)",
      s2InvalidLbl: "INVALID",
      s3Title: "Modulo 6 Predecessor Classification of Positive Integers (1..36)",
      s3SubBad: "(n−1)/3 = Even (×)",
      s3SubGood: "(n−1)/3 = Odd (T)",
      s3ColBad: "× (even)",
      s3Footer: "The 6n + 4 class bijectively generates every odd positive integer (1, 3, 5, 7, 9, 11, …).",
      s6CardTitle: "Disjoint Even → Odd Exit Gates",
      s8Title: "G₆ ∪ G₃: Transient Region (Zero In-Degree)",
      s8Sub: "The core {G₄, G₂, G₁, G₅} is strictly closed.",
      s9HubTitle: "G₄ : 6n + 4  (CENTRAL JUNCTION)",
      s9HubOut: "Out:  2n → G₂   |   2n+1 → G₅",
      s9HubIn: "In k:  3n (G₁) · 3n+1 (G₃) · 3n+2 (G₅)",
      s9G2Sub: "2n → G₁   |   2n+1 → G₄",
      s9G1Sub: "3x+1 → G₄(3n)",
      s9G3Title: "G₃ : 6n + 3 (Transient)",
      s9G3Sub: "3x+1 → G₄(3n+1)",
      s9G5Sub: "3x+1 → G₄(3n+2)",
      s9G6Title: "G₆ : 6n + 6 (Transient)",
      s9G6Sub: "2n → G₃   |   2n+1 → G₆",
      s9SelfLoop: "n = 2k+1 (G₆ ↺)",
      s9HudStep: (step, val, gLbl, nRing) => `Step ${step}: x = ${val}  (${gLbl}, n = ${nRing})`,
      s9HudCycle: "Reached fundamental cycle 4 → 2 → 1 → 4!",
      s9HudFlow: (x0) => `Initial x₀ = ${x0} · Converging toward 1…`,
      s11Title: (k0, x0) => `First-Return Trajectory Φ(k) for G₄ Index k₀ = ${k0} (x₀ = ${x0})`,
      s11Sub: "Green: k≡2 (×1/4) · Blue: k≡0 (×3/4) · Coral: k odd (×3/2) · Geometric Mean: (27/64)^¼ ≈ 0.806 < 1"
    },
    tr: {
      docTitle: "Collatz Sanısı — Mod 6 Eşmerkezli Halka Kanıtı ve Otomat",
      brandTitle: "Collatz Sanısı — Mod 6 Kanıtı",
      brandSub: "Eşmerkezli Halka Parçalanışı ve Kapalı Durum Otomatı",
      stepBadge: (i, n) => `Adım ${i} / ${n}`,
      autoPlay: "Otomatik Oynat",
      pause: "Duraklat",
      replay: "Tekrarla",
      themeToLight: "Buzlu Kağıt",
      themeToDark: "Gece Camı",
      prev: "Önceki",
      next: "Sonraki",
      camHint: "Sürükle: Kaydır · Tekerlek: Yakınlaştır · Üzerine Gel: Yörünge İzle",
      sbTitle: "Eşmerkezli Halka Keşif Aracı",
      sbReset: "Görünümü Sıfırla",
      sbRingsLbl: "Halka Sayısı",
      sbRingsUnit: "halka",
      sbNumsUnit: "sayı",
      sbFiltersLbl: "Kalan Sınıfı Filtreleri",
      sbTraceLbl: "Başlangıç Sayısı İzle (x ≥ 1)",
      sbTraceGo: "İzle",
      sbTraceClear: "Temizle",
      sbIdle: "Herhangi bir düğümün üzerine gelin veya bir sayı girin.",
      sbReadout: (x, gLbl, nRing, steps, peak) =>
        `<strong>x = ${x}</strong> · ${gLbl} · halka <strong>n = ${nRing}</strong><br/>Adım: <strong>${steps}</strong> · Tepe: <strong>${peak}</strong>`,
      s1Header: (x0, steps, peak) => `x₀ = ${x0} Yörüngesi (${steps} adım · Tepe değer: ${peak})`,
      s1Cycle: "Temel Döngü: 4 → 2 → 1 → 4",
      s2Title: "Ters Collatz Ağacı (n ← Ç = 2n   |   n ← T = (n − 1) / 3)",
      s2EvenLbl: "4 (Çift!)",
      s2InvalidLbl: "GEÇERSİZ",
      s3Title: "Pozitif Tam Sayıların (1..36) Mod 6 Öncül Sınıflandırması",
      s3SubBad: "(n−1)/3 = Çift (×)",
      s3SubGood: "(n−1)/3 = Tek (T)",
      s3ColBad: "× (çift)",
      s3Footer: "6n + 4 sınıfı tüm tek pozitif tam sayıları (1, 3, 5, 7, 9, 11, …) birebir üretir.",
      s6CardTitle: "Çift → Tek Ayrık Çıkış Kapıları",
      s8Title: "G₆ ∪ G₃: Geçici Bölge (Dış Giriş Yok)",
      s8Sub: "Çekirdek {G₄, G₂, G₁, G₅} kendi içine kapalıdır.",
      s9HubTitle: "G₄ : 6n + 4  (MERKEZ KAVŞAK)",
      s9HubOut: "Çıkan:  2n → G₂   |   2n+1 → G₅",
      s9HubIn: "Gelen k:  3n (G₁) · 3n+1 (G₃) · 3n+2 (G₅)",
      s9G2Sub: "2n → G₁   |   2n+1 → G₄",
      s9G1Sub: "3x+1 → G₄(3n)",
      s9G3Title: "G₃ : 6n + 3 (Geçici)",
      s9G3Sub: "3x+1 → G₄(3n+1)",
      s9G5Sub: "3x+1 → G₄(3n+2)",
      s9G6Title: "G₆ : 6n + 6 (Geçici)",
      s9G6Sub: "2n → G₃   |   2n+1 → G₆",
      s9SelfLoop: "n = 2k+1 (G₆ ↺)",
      s9HudStep: (step, val, gLbl, nRing) => `Adım ${step}: x = ${val}  (${gLbl}, n = ${nRing})`,
      s9HudCycle: "4 → 2 → 1 → 4 temel döngüsüne ulaşıldı!",
      s9HudFlow: (x0) => `Başlangıç x₀ = ${x0} · 1'e doğru yakınsıyor…`,
      s11Title: (k0, x0) => `G₄ İndeksi k₀ = ${k0} (x₀ = ${x0}) için Φ(k) İlk-Dönüş Yörüngesi`,
      s11Sub: "Yeşil: k≡2 (×1/4) · Mavi: k≡0 (×3/4) · Mercan: k tek (×3/2) · Geometrik Ort: (27/64)^¼ ≈ 0.806 < 1"
    }
  };

  let currentTheme = "dark";
  function pal() {
    return THEMES[currentTheme];
  }

  // =========================================================
  // 3. MATHEMATICAL HELPERS
  // =========================================================
  function collatzNext(x) {
    return x % 2 === 0 ? x / 2 : 3 * x + 1;
  }

  function collatzTrajectory(start, maxSteps = 500) {
    const seq = [start];
    let curr = start;
    let guard = 0;
    while (curr !== 1 && guard < maxSteps) {
      curr = collatzNext(curr);
      seq.push(curr);
      guard++;
    }
    return seq;
  }

  function groupIndexOf(x) {
    return ((x - 1) % 6 + 6) % 6;
  }

  function ringIndexOf(x) {
    return Math.floor((x - 1) / 6);
  }

  function phiNext(k) {
    if (k % 4 === 0) return (3 * k) / 4;
    if (k % 4 === 2) return (k - 2) / 4;
    return (3 * k + 1) / 2;
  }

  function phiTrajectory(kStart, maxSteps = 200) {
    const seq = [kStart];
    let k = kStart;
    let steps = 0;
    while (k !== 0 && steps < maxSteps) {
      k = phiNext(k);
      seq.push(k);
      steps++;
    }
    return seq;
  }

  // =========================================================
  // 4. EASING, POLAR GEOMETRY & BEZIER PRIMITIVES
  // =========================================================
  function clamp01(t) {
    return Math.max(0, Math.min(1, t));
  }

  function easeOutCubic(t) {
    t = clamp01(t);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutCubic(t) {
    t = clamp01(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  const BASE_RING_RADIUS = 72;
  const BOX_SIZE = 34;

  function getNumberPos(x, baseRadius = BASE_RING_RADIUS) {
    const circleIdx = Math.floor((x - 1) / 6);
    const internalIdx = (x - 1) % 6;
    const radius = baseRadius * (circleIdx + 1);
    const step = (Math.PI * 2) / 6;
    const angle = -Math.PI / 2 + internalIdx * step;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      ring: circleIdx,
      group: internalIdx,
      radius,
      angle
    };
  }

  function perp(A, B) {
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const mid = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    const mag = Math.hypot(dx, dy);
    if (mag < 1e-6) {
      return { mid, u: { x: 0, y: -1 }, dist: 0 };
    }
    return {
      mid,
      u: { x: -dy / mag, y: dx / mag },
      dist: mag
    };
  }

  function trimEndpoint(origin, target, margin) {
    const dx = target.x - origin.x;
    const dy = target.y - origin.y;
    const d = Math.hypot(dx, dy);
    if (d <= margin) return { x: target.x, y: target.y };
    const ratio = (d - margin) / d;
    return { x: origin.x + dx * ratio, y: origin.y + dy * ratio };
  }

  function evalQuadBezier(p0, p1, p2, t) {
    const mt = 1 - t;
    return {
      x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
      y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
    };
  }

  function quadBezierTangent(p0, p1, p2, t) {
    const mt = 1 - t;
    return {
      x: 2 * mt * (p1.x - p0.x) + 2 * t * (p2.x - p1.x),
      y: 2 * mt * (p1.y - p0.y) + 2 * t * (p2.y - p1.y)
    };
  }

  function drawAnimatedBezierArrow(ctx, posA, posB, dir, progress, color, opts = {}) {
    if (progress <= 0.005) return;
    const p = clamp01(progress);
    const v = perp(posA, posB);
    const curveFactor = opts.curveFactor !== undefined ? opts.curveFactor : 0.24;
    const offset = Math.min(180, Math.max(24, v.dist * curveFactor));
    const cpRaw = {
      x: v.mid.x + v.u.x * offset * dir,
      y: v.mid.y + v.u.y * offset * dir
    };

    const startMargin = opts.startMargin !== undefined ? opts.startMargin : 20;
    const endMargin = opts.endMargin !== undefined ? opts.endMargin : 21;
    const A = trimEndpoint(cpRaw, posA, startMargin);
    const B = trimEndpoint(cpRaw, posB, endMargin);

    const q0 = { x: lerp(A.x, cpRaw.x, p), y: lerp(A.y, cpRaw.y, p) };
    const endPt = evalQuadBezier(A, cpRaw, B, p);

    ctx.save();
    ctx.strokeStyle = hexToRgba(color, opts.alpha !== undefined ? opts.alpha : 0.9);
    ctx.lineWidth = opts.lineWidth || 2.1;
    ctx.lineCap = "round";
    if (opts.dashed) {
      ctx.setLineDash([6, 5]);
    }
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.quadraticCurveTo(q0.x, q0.y, endPt.x, endPt.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const tan = quadBezierTangent(A, cpRaw, B, p);
    const angle = Math.atan2(tan.y, tan.x);
    const headSize = opts.headSize || 9;
    ctx.fillStyle = hexToRgba(color, opts.alpha !== undefined ? opts.alpha : 0.95);
    ctx.translate(endPt.x, endPt.y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-headSize, -headSize * 0.48);
    ctx.lineTo(-headSize * 0.8, 0);
    ctx.lineTo(-headSize, headSize * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (opts.pulseT !== undefined && p >= 0.98) {
      const pt = evalQuadBezier(A, cpRaw, B, opts.pulseT % 1);
      ctx.save();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, opts.pulseRadius || 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function getPolarArrowDir(x, nextX) {
    const l = (x - 1) % 6;
    const cl = (nextX - 1) % 6;
    const flip = [-1, 1, -1, -1, 1, -1];
    let dir = ((cl % 2) * 2 - 1) * flip[cl];
    if (l === 5 || l === 1) dir *= -1;
    return dir;
  }

  // =========================================================
  // 5. CANVAS, CAMERA & INTERACTION STATE
  // =========================================================
  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d");

  let viewW = 800;
  let viewH = 600;
  let dpr = window.devicePixelRatio || 1;

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    viewW = Math.max(300, Math.floor(rect.width));
    viewH = Math.max(300, Math.floor(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(viewW * dpr);
    canvas.height = Math.floor(viewH * dpr);
    canvas.style.width = viewW + "px";
    canvas.style.height = viewH + "px";
  }

  const cam = {
    x: 0,
    y: 0,
    scale: 1,
    targetX: 0,
    targetY: 0,
    targetScale: 1,
    manual: false,
    dragging: false,
    lastMouseX: 0,
    lastMouseY: 0
  };

  let mouseScreen = { x: -9999, y: -9999, inside: false };
  let hoveredPolarNumber = null;

  function screenToWorld(sx, sy) {
    return {
      x: (sx - (viewW / 2 + cam.x)) / cam.scale,
      y: (sy - (viewH / 2 + cam.y)) / cam.scale
    };
  }

  function isPolarInteractiveScene(idx) {
    return [3, 4, 5, 6, 7, 9, 11].includes(idx);
  }

  function computeFitScale(ringCount, paddingFactor = 0.84) {
    const maxR = BASE_RING_RADIUS * ringCount + 48;
    const minDim = Math.min(viewW, viewH) / 2;
    return Math.max(0.12, Math.min(2.2, (minDim * paddingFactor) / maxR));
  }

  const state = {
    lang: "en", // Default English
    sceneIdx: 0,
    sceneElapsed: 0,
    globalTime: 0,
    autoPlay: false,
    speed: 1,
    s1Start: 7,
    s5Filter: "all",
    s7Filter: "all",
    s9Start: 15,
    s9Seq: collatzTrajectory(15),
    s9Timer: 0,
    s11K: 13,
    sbRings: 12,
    sbChecks: [true, true, true, true, true, true],
    sbTraceNum: 27,
    sbLockedTrace: null
  };

  function tr() {
    return I18N[state.lang];
  }

  // =========================================================
  // 6. CONCENTRIC RING RENDERING HELPERS
  // =========================================================
  function drawPolarGridAndBoxes(ringCount, opts = {}) {
    const P = pal();
    const fadeGroups = opts.fadeGroups || [];
    const activeGroups = opts.activeGroups || null;
    const staggerMs = opts.staggerMs || 0;
    const elapsedMs = state.sceneElapsed * 1000;
    const customBoxColorFn = opts.customBoxColorFn || null;
    const highlightNumbers = opts.highlightNumbers || null;
    const showRingGuides = opts.showRingGuides !== false;

    const wm = mouseScreen.inside ? screenToWorld(mouseScreen.x, mouseScreen.y) : { x: 1e9, y: 1e9 };
    hoveredPolarNumber = null;

    if (showRingGuides) {
      const maxR = BASE_RING_RADIUS * ringCount + 34;
      ctx.save();
      for (let c = 0; c < ringCount; c++) {
        const r = BASE_RING_RADIUS * (c + 1);
        ctx.strokeStyle = c === 0 ? P.gridLineStrong : P.gridLine;
        ctx.lineWidth = c === 0 ? 1.4 : 1;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let g = 0; g < 6; g++) {
        const ang = -Math.PI / 2 + g * (Math.PI / 3);
        const isFaded = fadeGroups.includes(g);
        ctx.strokeStyle = hexToRgba(P.groups[g], isFaded ? 0.12 : 0.25);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * maxR, Math.sin(ang) * maxR);
        ctx.stroke();

        const lx = Math.cos(ang) * (maxR + 24);
        const ly = Math.sin(ang) * (maxR + 24);
        ctx.font = "600 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = hexToRgba(P.groups[g], isFaded ? 0.32 : 0.95);
        ctx.fillText(GROUP_LABELS[g], lx, ly);
      }
      ctx.restore();
    }

    const half = BOX_SIZE / 2;
    let currentDelay = 120;
    let accTime = 0;

    for (let c = 0; c < ringCount; c++) {
      for (let g = 0; g < 6; g++) {
        const num = c * 6 + g + 1;
        let appearAlpha = 1;
        let appearScale = 1;

        if (staggerMs > 0) {
          const tAppear = accTime;
          accTime += currentDelay;
          currentDelay = Math.max(18, currentDelay * 0.9);
          const local = clamp01((elapsedMs - tAppear) / 260);
          if (local <= 0) continue;
          appearAlpha = easeOutCubic(local);
          appearScale = lerp(0.55, 1, appearAlpha);
        }

        const pos = getNumberPos(num);
        const isHover =
          Math.abs(wm.x - pos.x) <= half && Math.abs(wm.y - pos.y) <= half;
        if (isHover) {
          hoveredPolarNumber = num;
        }

        const isFaded = fadeGroups.includes(g) || (activeGroups && !activeGroups.includes(g));
        const baseAlpha = isFaded ? P.dimmedAlpha : 1;
        const finalAlpha = baseAlpha * appearAlpha;

        let borderColor = P.groups[g];
        if (customBoxColorFn) {
          const override = customBoxColorFn(num, c, g);
          if (override) borderColor = override;
        }

        const isHighlighted = highlightNumbers && highlightNumbers.has(num);

        ctx.save();
        ctx.globalAlpha = finalAlpha;
        ctx.translate(pos.x, pos.y);
        ctx.scale(appearScale, appearScale);

        drawRoundedRect(ctx, -half, -half, BOX_SIZE, BOX_SIZE, 7);
        if (isHover) {
          ctx.fillStyle = P.boxHover;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = P.boxHover;
          ctx.stroke();
        } else {
          ctx.fillStyle = isHighlighted ? hexToRgba(borderColor, 0.22) : P.boxFill;
          ctx.fill();
          ctx.lineWidth = isHighlighted ? 2.2 : 1.4;
          ctx.strokeStyle = hexToRgba(borderColor, isHighlighted ? 1 : 0.74);
          ctx.stroke();
        }

        ctx.font = `${isHover || isHighlighted ? "700" : "600"} 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isHover ? P.boxHoverText : P.textPrimary;
        const label = isHover ? `n=${c}` : String(num);
        ctx.fillText(label, 0, 1);
        ctx.restore();
      }
    }
  }

  function drawPolarHoverTrace(startNum) {
    const P = pal();
    const seq = collatzTrajectory(startNum, 250);
    for (let idx = 0; idx < seq.length - 1; idx++) {
      const a = seq[idx];
      const b = seq[idx + 1];
      const posA = getNumberPos(a);
      const posB = getNumberPos(b);
      const gA = groupIndexOf(a);
      const dir = getPolarArrowDir(a, b);
      const pulse = (state.globalTime * 0.9 - idx * 0.15 + 10) % 1;

      drawAnimatedBezierArrow(ctx, posA, posB, dir, 1, P.groups[gA], {
        lineWidth: 2.6,
        alpha: 0.95,
        headSize: 10,
        pulseT: pulse,
        pulseRadius: 3.6
      });
    }

    for (let idx = 0; idx < seq.length; idx++) {
      const num = seq[idx];
      const pos = getNumberPos(num);
      const g = groupIndexOf(num);
      ctx.save();
      drawRoundedRect(ctx, pos.x - 17, pos.y - 17, 34, 34, 7);
      ctx.fillStyle = idx === 0 ? P.accent : P.glassPanel;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = idx === 0 ? P.accent : P.groups[g];
      ctx.stroke();

      ctx.font = "700 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = idx === 0 ? P.boxHoverText : P.textPrimary;
      ctx.fillText(String(num), pos.x, pos.y + 1);
      ctx.restore();
    }
  }

  // =========================================================
  // 7. 12-SCENE INSTITUTIONAL PROOF ARCHITECTURE (EN & TR)
  // =========================================================
  const SCENES = [
    // -------------------------------------------------------
    // SCENE 1: Foundations of the Collatz Conjecture
    // -------------------------------------------------------
    {
      id: 1,
      tag: { en: "FOUNDATIONS", tr: "TEMEL ÇERÇEVE" },
      ref: { en: "Section I · Definition 1.1", tr: "Bölüm I · Tanım 1.1" },
      title: {
        en: "Foundations of the Collatz Conjecture",
        tr: "Collatz Sanısının Temel Dinamiği"
      },
      body: {
        en: `
          <p>Consider any positive integer <strong>x ∈ ℤ⁺</strong> under the iteration of two elementary arithmetic rules:</p>
          <p>• If <strong>x is odd</strong>, apply <strong>3x + 1</strong>.<br/>
             • If <strong>x is even</strong>, divide by two: <strong>x / 2</strong>.</p>
          <p><strong>Conjecture:</strong> Regardless of the initial value x₀ ∈ ℤ⁺, every trajectory enters the terminal cycle <strong>4 → 2 → 1</strong> in finitely many steps.</p>
        `,
        tr: `
          <p>Herhangi bir pozitif tam sayı <strong>x ∈ ℤ⁺</strong> üzerinde iki temel aritmetik kuralın ardışık uygulamasını ele alalım:</p>
          <p>• <strong>x tek</strong> ise <strong>3x + 1</strong> dönüşümü uygulanır.<br/>
             • <strong>x çift</strong> ise ikiye bölünür: <strong>x / 2</strong>.</p>
          <p><strong>Sanı:</strong> Başlangıç değeri x₀ ∈ ℤ⁺ ne olursa olsun, her yörünge sonlu adımda <strong>4 → 2 → 1</strong> temel döngüsüne ulaşır.</p>
        `
      },
      formulas: [
        {
          label: { en: "Definition 1.1 — Collatz Map C(x)", tr: "Tanım 1.1 — Collatz Dönüşümü C(x)" },
          html: {
            en: `<div class="math-row">C(x) = { 3x + 1 &nbsp;(x odd), &nbsp; <span class="frac"><span class="num">x</span><span class="den">2</span></span> &nbsp;(x even) }</div>`,
            tr: `<div class="math-row">C(x) = { 3x + 1 &nbsp;(x tek), &nbsp; <span class="frac"><span class="num">x</span><span class="den">2</span></span> &nbsp;(x çift) }</div>`
          }
        }
      ],
      callout: {
        title: { en: "Central Analytical Question", tr: "Temel Analitik Soru" },
        text: {
          en: "While 3x + 1 expands integers and x / 2 contracts them, how can we establish a rigid modular structure that governs all orbits without exception?",
          tr: "3x + 1 adımı sayıyı büyütürken x / 2 küçültür. Tüm yörüngeleri istisnasız biçimde yöneten katı modüler yapı nasıl kurulabilir?"
        }
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = state.lang === "en" ? "Select Sample Orbit (x₀):" : "Örnek Yörünge Seç (x₀):";
        container.appendChild(lbl);

        const row = document.createElement("div");
        row.className = "pill-row";
        [7, 6, 11, 27].forEach((val) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pill-btn" + (state.s1Start === val ? " active" : "");
          btn.textContent = `x₀ = ${val}`;
          btn.onclick = () => {
            state.s1Start = val;
            state.sceneElapsed = 0;
            renderSceneSidebar();
          };
          row.appendChild(btn);
        });
        container.appendChild(row);
      },
      draw() {
        const P = pal();
        const T = tr();
        const seq = collatzTrajectory(state.s1Start);
        const maxVal = Math.max(...seq);
        const padL = 72, padR = 54, padT = 84, padB = 76;
        const plotW = viewW - padL - padR;
        const plotH = viewH - padT - padB;

        ctx.save();
        ctx.font = "700 16.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "left";
        ctx.fillText(T.s1Header(state.s1Start, seq.length - 1, maxVal), padL, 38);

        for (let i = 0; i <= 4; i++) {
          const y = padT + (plotH * i) / 4;
          const v = Math.round(maxVal * (1 - i / 4));
          ctx.strokeStyle = P.gridLine;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(viewW - padR, y);
          ctx.stroke();

          ctx.font = "500 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textMuted;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(String(v), padL - 10, y);
        }

        const totalTime = Math.max(2.6, Math.min(7.0, seq.length * 0.22));
        const prog = clamp01(state.sceneElapsed / totalTime);
        const floatIdx = prog * (seq.length - 1);

        const pts = seq.map((val, idx) => ({
          x: padL + (plotW * idx) / Math.max(1, seq.length - 1),
          y: padT + plotH * (1 - val / maxVal),
          val
        }));

        for (let i = 0; i < pts.length - 1; i++) {
          const segP = clamp01(floatIdx - i);
          if (segP <= 0) break;
          const a = pts[i], b = pts[i + 1];
          ctx.strokeStyle = b.val > a.val ? P.groups[0] : P.groups[1];
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(lerp(a.x, b.x, segP), lerp(a.y, b.y, segP));
          ctx.stroke();
        }

        for (let i = 0; i < pts.length; i++) {
          const nodeP = clamp01((floatIdx - i + 0.5) * 1.4);
          if (nodeP <= 0) break;
          const pt = pts[i];
          const isOdd = pt.val % 2 === 1;
          const isTerminal = i >= pts.length - 3;

          ctx.save();
          ctx.globalAlpha = nodeP;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isTerminal ? 6.5 : 5, 0, Math.PI * 2);
          ctx.fillStyle = isTerminal ? P.accent : isOdd ? P.groups[0] : P.groups[1];
          ctx.fill();

          if (seq.length <= 28 || i === 0 || pt.val === maxVal || isTerminal || i % 4 === 0) {
            const prevV = i > 0 ? pts[i - 1].val : pt.val;
            const nextV = i < pts.length - 1 ? pts[i + 1].val : pt.val;
            const isTrough = i > 0 && i < pts.length - 1 && pt.val < prevV && pt.val < nextV;
            ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "center";
            ctx.fillText(String(pt.val), pt.x, isTrough ? pt.y + 17 : pt.y - 13);
          }
          ctx.restore();
        }

        if (prog > 0.92) {
          const a = clamp01((prog - 0.92) / 0.08);
          ctx.save();
          ctx.globalAlpha = a;
          const bx = viewW - padR - 225;
          const by = padT + 14;
          drawRoundedRect(ctx, bx, by, 215, 44, 11);
          ctx.fillStyle = P.glassPanel;
          ctx.fill();
          ctx.strokeStyle = P.accent;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.font = "700 12.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.accent;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(T.s1Cycle, bx + 107.5, by + 22);
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 2: Inverse Tree & Sterile 3k Branches
    // -------------------------------------------------------
    {
      id: 2,
      tag: { en: "INVERSE TREE ANALYSIS", tr: "TERS AĞAÇ ANALİZİ" },
      ref: { en: "Section II · Lemma 1.3 & Corollary 1.4", tr: "Bölüm II · Lemma 1.3 & Sonuç 1.4" },
      title: {
        en: "Inverse Predecessor Constraints & Sterile 3k Branches",
        tr: "Ters Öncül Kısıtları ve Kısır 3k Dalları"
      },
      body: {
        en: `
          <p>Reversing the dynamics from <strong>1</strong> reveals two candidate predecessors for any integer <strong>n ∈ ℤ⁺</strong>:</p>
          <p>• <strong>Even Predecessor:</strong> E(n) = 2n (always valid for every n).<br/>
             • <strong>Odd Predecessor:</strong> O(n) = (n − 1) / 3 (valid if and only if integer <strong>and odd</strong>).</p>
          <p><strong>Critical Observation:</strong> For n = 13, (13 − 1) / 3 = <strong>4</strong> is an integer, yet <em>even</em> — therefore invalid as an odd predecessor. Moreover, <strong>3k</strong> chains (3–6–12…, 21–42–84…) never spawn new odd branches.</p>
        `,
        tr: `
          <p>Dinamiği <strong>1</strong>'den geriye doğru inşa ettiğimizde herhangi bir <strong>n ∈ ℤ⁺</strong> sayısı için iki aday öncül ortaya çıkar:</p>
          <p>• <strong>Çift Öncül:</strong> Ç(n) = 2n (her n için daima geçerlidir).<br/>
             • <strong>Tek Öncül:</strong> T(n) = (n − 1) / 3 (yalnızca tam sayı <strong>ve tek</strong> ise geçerlidir).</p>
          <p><strong>Kritik Bulgu:</strong> Örneğin n = 13 için (13 − 1) / 3 = <strong>4</strong> tam sayıdır fakat <em>çifttir</em>; dolayısıyla geçersizdir. Ayrıca <strong>3k</strong> zincirleri (3–6–12…, 21–42–84…) asla yeni tek dal üretemez.</p>
        `
      },
      formulas: [
        {
          label: { en: "Odd Predecessor Criterion", tr: "Geçerli Tek Öncül Koşulu" },
          html: {
            en: `<div class="math-row">O(n) = <span class="frac"><span class="num">n − 1</span><span class="den">3</span></span> ∈ 𝕋 &nbsp;⟺&nbsp; n ≡ 4 (mod 6)</div>`,
            tr: `<div class="math-row">T(n) = <span class="frac"><span class="num">n − 1</span><span class="den">3</span></span> ∈ 𝕋 &nbsp;⟺&nbsp; n ≡ 4 (mod 6)</div>`
          }
        },
        {
          label: { en: "Corollary 1.4 — Sterility of 3k Chains", tr: "Sonuç 1.4 — 3k Dallarının Kısırlığı" },
          html: {
            en: `<div class="math-row">2ʲ · 3s − 1 ≡ 2 (mod 3) &nbsp;⇒&nbsp; No odd predecessor</div>`,
            tr: `<div class="math-row">2ʲ · 3s − 1 ≡ 2 (mod 3) &nbsp;⇒&nbsp; Tek öncül yok</div>`
          }
        }
      ],
      callout: {
        title: { en: "Structural Pruning", tr: "Yapısal Budama" },
        text: {
          en: "Branches such as 10 → 3 → 6 → 12…(3k) and 64 → 21 → 42 → 84…(3k) are multiples of 3; they grow exclusively via doubling and remain sterile.",
          tr: "10 → 3 → 6 → 12…(3k) ve 64 → 21 → 42 → 84…(3k) kolları 3'ün katı olduğu için yalnızca ikiyle çarpılarak büyür ve hiçbir tek dal doğuramaz."
        }
      },
      draw() {
        const P = pal();
        const T = tr();
        ctx.save();
        const scale = Math.min(viewW / 860, viewH / 540);
        ctx.translate(viewW / 2, viewH / 2 + 18);
        ctx.scale(scale, scale);

        const nodes = [
          { id: "1b", x: -330, y: 120, lbl: "1", col: P.accent, t: 0.0 },
          { id: "2", x: -245, y: 120, lbl: "2", col: P.groups[1], t: 0.06 },
          { id: "4", x: -160, y: 120, lbl: "4", col: P.groups[3], t: 0.12 },
          { id: "1t", x: -160, y: 25, lbl: "1", col: P.groups[0], t: 0.18 },
          { id: "8", x: -75, y: 120, lbl: "8", col: P.groups[1], t: 0.22 },
          { id: "16", x: 10, y: 120, lbl: "16", col: P.groups[3], t: 0.28 },
          { id: "32", x: 105, y: 120, lbl: "32", col: P.groups[1], t: 0.34 },
          { id: "64", x: 200, y: 120, lbl: "64", col: P.groups[3], t: 0.40 },
          { id: "128", x: 295, y: 120, lbl: "128", col: P.groups[1], t: 0.46 },
          { id: "5", x: 10, y: 15, lbl: "5", col: P.groups[4], t: 0.38 },
          { id: "10", x: 95, y: 15, lbl: "10", col: P.groups[3], t: 0.44 },
          { id: "20", x: 185, y: 15, lbl: "20", col: P.groups[1], t: 0.50 },
          { id: "40", x: 275, y: 15, lbl: "40", col: P.groups[3], t: 0.56 },
          { id: "3", x: 95, y: -75, lbl: "3", col: P.groups[2], t: 0.52 },
          { id: "3k1", x: 205, y: -75, lbl: "6 - 12 ... (3k)", w: 120, col: P.textMuted, t: 0.60 },
          { id: "13", x: 275, y: -75, lbl: "13", col: P.groups[0], t: 0.64 },
          { id: "26", x: 350, y: -75, lbl: "26", col: P.groups[1], t: 0.70 },
          { id: "52", x: 420, y: -75, lbl: "52", col: P.groups[3], t: 0.76 },
          { id: "bad4", x: 275, y: -165, lbl: T.s2EvenLbl, w: 88, col: P.danger, t: 0.80, invalid: true },
          { id: "21", x: 200, y: 210, lbl: "21", col: P.groups[2], t: 0.55 },
          { id: "3k2", x: 325, y: 210, lbl: "42 - 84 ... (3k)", w: 126, col: P.textMuted, t: 0.64 }
        ];

        const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
        const edges = [
          { a: "2", b: "1b", lbl: "÷2", t: 0.08 },
          { a: "4", b: "2", lbl: "÷2", t: 0.14 },
          { a: "1t", b: "4", lbl: "3n+1", t: 0.20 },
          { a: "8", b: "4", lbl: "÷2", t: 0.24 },
          { a: "16", b: "8", lbl: "÷2", t: 0.30 },
          { a: "32", b: "16", lbl: "÷2", t: 0.36 },
          { a: "64", b: "32", lbl: "÷2", t: 0.42 },
          { a: "128", b: "64", lbl: "÷2", t: 0.48 },
          { a: "5", b: "16", lbl: "3n+1", t: 0.40 },
          { a: "10", b: "5", lbl: "÷2", t: 0.46 },
          { a: "20", b: "10", lbl: "÷2", t: 0.52 },
          { a: "40", b: "20", lbl: "÷2", t: 0.58 },
          { a: "3", b: "10", lbl: "3n+1", t: 0.54 },
          { a: "3k1", b: "3", lbl: "÷2", t: 0.62 },
          { a: "13", b: "40", lbl: "3n+1", t: 0.66 },
          { a: "26", b: "13", lbl: "÷2", t: 0.72 },
          { a: "52", b: "26", lbl: "÷2", t: 0.78 },
          { a: "21", b: "64", lbl: "3n+1", t: 0.58 },
          { a: "3k2", b: "21", lbl: "÷2", t: 0.66 },
          { a: "bad4", b: "13", lbl: T.s2InvalidLbl, t: 0.82, invalid: true }
        ];

        const pGlobal = state.sceneElapsed / 4.8;
        ctx.font = "700 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textSecondary;
        ctx.textAlign = "left";
        ctx.fillText(T.s2Title, -350, -210);

        for (const e of edges) {
          const ep = clamp01((pGlobal - e.t) / 0.1);
          if (ep <= 0) continue;
          const A = byId[e.a], B = byId[e.b];
          drawAnimatedBezierArrow(
            ctx, A, B, 0.01, ep,
            e.invalid ? P.danger : P.textSecondary,
            {
              curveFactor: 0.02,
              startMargin: (A.w || 46) / 2 + 2,
              endMargin: (B.w || 46) / 2 + 4,
              dashed: e.invalid,
              lineWidth: e.invalid ? 2 : 1.9,
              alpha: e.invalid ? 0.9 : 0.75
            }
          );
          if (ep > 0.7 && e.lbl) {
            ctx.save();
            ctx.font = "600 10.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = e.invalid ? P.danger : P.textMuted;
            ctx.textAlign = "center";
            ctx.fillText(e.lbl, (A.x + B.x) / 2 + (e.invalid ? 42 : 0), (A.y + B.y) / 2 - 10);
            ctx.restore();
          }
        }

        for (const n of nodes) {
          const np = easeOutCubic((pGlobal - n.t) / 0.1);
          if (np <= 0) continue;
          const w = n.w || 44, h = 34;
          ctx.save();
          ctx.globalAlpha = np;
          ctx.translate(n.x, n.y);
          ctx.scale(lerp(0.7, 1, np), lerp(0.7, 1, np));
          drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 8);
          ctx.fillStyle = n.invalid ? hexToRgba(P.danger, 0.18) : P.boxFill;
          ctx.fill();
          ctx.lineWidth = n.invalid ? 2 : 1.6;
          ctx.strokeStyle = n.col;
          ctx.stroke();

          ctx.font = "700 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = n.invalid ? P.danger : P.textPrimary;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.lbl, 0, 1);
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 3: Modulo 6 Predecessor Sieve
    // -------------------------------------------------------
    {
      id: 3,
      tag: { en: "MODULO 6 SIEVE", tr: "MOD 6 ELEMESİ" },
      ref: { en: "Section II · Lemma 1.3", tr: "Bölüm II · Lemma 1.3" },
      title: {
        en: "Modulo 6 Predecessor Sieve on Integers 1–36",
        tr: "1–36 Tablosunda Mod 6 Tek Öncül Elemesi"
      },
      body: {
        en: `
          <p>Arranging all positive integers into six residue columns modulo 6 reveals that <strong>(m − 1) mod 3 = 0</strong> holds exclusively in the <strong>6n + 1</strong> and <strong>6n + 4</strong> columns.</p>
          <p>• <strong>6n + 1 column:</strong> The quotient <em>2k</em> is always even, eliminating every entry with <strong>×</strong>.<br/>
             • <strong>6n + 4 column:</strong> The quotient <em>2k + 1</em> is always odd, producing <strong>1, 3, 5, 7, 9, 11…</strong> bijectively.</p>
        `,
        tr: `
          <p>Pozitif tam sayıları mod 6'ya göre altı sütuna dizdiğimizde <strong>(m − 1) mod 3 = 0</strong> koşulunu yalnızca <strong>6n + 1</strong> ve <strong>6n + 4</strong> sütunlarının sağladığı görülür.</p>
          <p>• <strong>6n + 1 sütunu:</strong> Bölüm <em>2k</em> daima çift olduğu için <strong>×</strong> ile elenir.<br/>
             • <strong>6n + 4 sütunu:</strong> Bölüm <em>2k + 1</em> daima tek olduğu için <strong>1, 3, 5, 7, 9, 11…</strong> tek sayılarını birebir üretir.</p>
        `
      },
      formulas: [
        {
          label: { en: "Case A (m = 6k + 1) — Eliminated", tr: "Durum A (m = 6k + 1) — Elendi" },
          html: {
            en: `<div class="math-row"><span class="frac"><span class="num">(6k+1) − 1</span><span class="den">3</span></span> = 2k &nbsp;(even ⇒ no odd predecessor)</div>`,
            tr: `<div class="math-row"><span class="frac"><span class="num">(6k+1) − 1</span><span class="den">3</span></span> = 2k &nbsp;(çift ⇒ tek öncül yok)</div>`
          }
        },
        {
          label: { en: "Case B (m = 6k + 4) — Exact Bijection", tr: "Durum B (m = 6k + 4) — Tam Bijeksiyon" },
          html: {
            en: `<div class="math-row">O(6k+4) = <span class="frac"><span class="num">(6k+4) − 1</span><span class="den">3</span></span> = 2k + 1 ∈ 𝕋</div>`,
            tr: `<div class="math-row">T(6k+4) = <span class="frac"><span class="num">(6k+4) − 1</span><span class="den">3</span></span> = 2k + 1 ∈ 𝕋</div>`
          }
        }
      ],
      callout: {
        title: { en: "Lemma 1.3", tr: "Lemma 1.3 Sonucu" },
        text: {
          en: "Only the residue class G₄ (6k + 4) admits valid odd predecessors, establishing a strict bijection between G₄ and all odd positive integers 𝕋.",
          tr: "Yalnızca G₄ (6k + 4) kalan sınıfı geçerli tek öncüllere sahiptir ve tüm tek pozitif tam sayılar kümesi 𝕋 ile birebir-örten eşlenir."
        }
      },
      draw() {
        const P = pal();
        const T = tr();
        const t = state.sceneElapsed;
        const pTable = easeOutCubic(t / 1.1);
        const pMod3 = easeInOutCubic((t - 1.2) / 0.9);
        const pSplit = easeInOutCubic((t - 2.3) / 1.0);

        const cols = 6, rows = 6;
        const cellW = Math.min(112, (viewW - 120) / 6);
        const cellH = Math.min(54, (viewH - 190) / 6);
        const startX = (viewW - cols * cellW) / 2;
        const startY = 108;

        ctx.save();
        ctx.font = "700 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "center";
        ctx.fillText(T.s3Title, viewW / 2, 42);

        for (let c = 0; c < 6; c++) {
          const cx = startX + c * cellW + cellW / 2;
          const isMod3 = c === 0 || c === 3;
          ctx.font = "700 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[c];
          ctx.fillText(`6n + ${c + 1}`, cx, startY - 22);

          if (pMod3 > 0 && isMod3) {
            ctx.save();
            ctx.globalAlpha = pMod3;
            ctx.font = "600 10.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = c === 0 && pSplit > 0.5 ? P.danger : P.groups[c];
            const sub = c === 0 ? (pSplit > 0.4 ? T.s3SubBad : "(n−1) mod 3 = 0") : T.s3SubGood;
            ctx.fillText(sub, cx, startY - 7);
            ctx.restore();
          }
        }

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const num = r * 6 + c + 1;
            const idx = r * 6 + c;
            const localP = clamp01(pTable * 1.4 - idx * 0.015);
            if (localP <= 0) continue;

            const x = startX + c * cellW + 5;
            const y = startY + r * cellH + 5;
            const w = cellW - 10, h = cellH - 10;

            let alpha = localP;
            let border = P.groups[c];
            let bg = P.boxFill;
            let badge = c % 2 === 1 ? (state.lang === "en" ? "E" : "Ç") : (state.lang === "en" ? "O" : "T");
            let badgeCol = P.textMuted;

            if (pMod3 > 0 && c !== 0 && c !== 3) {
              alpha *= lerp(1, 0.32, pMod3);
            }
            if (c === 0 && pSplit > 0) {
              border = P.danger;
              bg = hexToRgba(P.danger, 0.1 * pSplit);
              badge = T.s3ColBad;
              badgeCol = P.danger;
            } else if (c === 3 && pSplit > 0) {
              border = P.groups[3];
              bg = hexToRgba(P.groups[3], 0.16 * pSplit);
              badge = `T = ${2 * r + 1}`;
              badgeCol = P.groups[3];
            }

            ctx.save();
            ctx.globalAlpha = alpha;
            drawRoundedRect(ctx, x, y, w, h, 9);
            ctx.fillStyle = bg;
            ctx.fill();
            ctx.lineWidth = c === 3 && pSplit > 0 ? 2.2 : 1.3;
            ctx.strokeStyle = hexToRgba(border, 0.85);
            ctx.stroke();

            ctx.font = "700 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(String(num), x + 10, y + h / 2);

            ctx.font = "700 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = badgeCol;
            ctx.textAlign = "right";
            ctx.fillText(badge, x + w - 9, y + h / 2);
            ctx.restore();
          }
        }

        if (pSplit > 0.5) {
          ctx.save();
          ctx.globalAlpha = clamp01((pSplit - 0.5) * 2);
          ctx.font = "600 13px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[3];
          ctx.textAlign = "center";
          ctx.fillText(T.s3Footer, viewW / 2, startY + rows * cellH + 30);
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 4: Concentric Ring Coordinate System
    // -------------------------------------------------------
    {
      id: 4,
      tag: { en: "COORDINATE SYSTEM", tr: "KOORDİNAT SİSTEMİ" },
      ref: { en: "Section III · Definition 2.1", tr: "Bölüm III · Tanım 2.1" },
      title: {
        en: "Mod 6 Concentric Ring Geometry",
        tr: "Mod 6 Eşmerkezli Halkalar Geometrisi"
      },
      body: {
        en: `
          <p>Because the forward map depends on parity <strong>(mod 2)</strong> while the inverse odd map depends on <strong>(mod 3)</strong>, the natural structural modulus is <strong>lcm(2, 3) = 6</strong>.</p>
          <p>Every integer <strong>x ∈ ℤ⁺</strong> is uniquely indexed by a <strong>ring index n ∈ ℕ₀</strong> and a <strong>ray index r ∈ {1..6}</strong>:</p>
          <p><strong>n = 0</strong> forms the innermost hexagon (1..6). Moving inward toward the origin corresponds strictly to contracting the ring index <strong>n</strong>.</p>
        `,
        tr: `
          <p>İleri dönüşüm <strong>mod 2</strong> paritesine, ters tek öncül kuralı ise <strong>mod 3</strong> bölünebilirliğine bağlı olduğundan doğal yapısal modül <strong>EKOK(2, 3) = 6</strong>'dır.</p>
          <p>Her <strong>x ∈ ℤ⁺</strong> tam sayısı tek türlü bir <strong>halka indeksi n ∈ ℕ₀</strong> ve <strong>ışın indeksi r ∈ {1..6}</strong> ile kutupsal koordinatlara yerleşir:</p>
          <p><strong>n = 0</strong> en iç altıgeni (1..6) oluşturur. Merkeze doğru yaklaşmak doğrudan halka indeksi <strong>n</strong>'nin küçülmesi demektir.</p>
        `
      },
      formulas: [
        {
          label: { en: "Definition 2.1 — Ring-Ray Decomposition", tr: "Tanım 2.1 — Halka-Işın Parçalanışı" },
          html: {
            en: `<div class="math-row">x = 6n + r, &nbsp;&nbsp; ℤ⁺ = ⊔<sub>r=1..6</sub> G<sub>r</sub></div>`,
            tr: `<div class="math-row">x = 6n + r, &nbsp;&nbsp; ℤ⁺ = ⊔<sub>r=1..6</sub> G<sub>r</sub></div>`
          }
        }
      ],
      callout: {
        title: { en: "Interactive Inspection", tr: "Etkileşimli İnceleme" },
        text: {
          en: "Hover over any node on the plane to reveal its ring index n and animate its full Collatz trajectory back to 1.",
          tr: "Düzlemdeki herhangi bir kutunun üzerine gelerek halka indeksini (n) görebilir ve 1'e inen tam yörüngesini izleyebilirsiniz."
        }
      },
      draw() {
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);
        drawPolarGridAndBoxes(6, { staggerMs: 1 });
        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 5: Even Classes I — G2 (6n+2) and G4 (6n+4)
    // -------------------------------------------------------
    {
      id: 5,
      tag: { en: "EVEN CONTRACTION I", tr: "ÇİFT İNDİRGEME I" },
      ref: { en: "Section IV · Theorem 3.1", tr: "Bölüm IV · Teorem 3.1" },
      title: {
        en: "Even Residue Classes: G₂ (6n+2) & G₄ (6n+4)",
        tr: "Çift Sınıflar: G₂ (6n+2) ve G₄ (6n+4)"
      },
      body: {
        en: `
          <p>Under halving (x / 2), every even residue class contracts its ring index via <strong>n ↦ ⌊n/2⌋</strong>. The destination ray is uniquely determined by the <strong>parity of n</strong>:</p>
          <p>• <strong>G₂ (6n + 2) → 3n + 1:</strong> maps to <strong>G₁ (6k+1)</strong> if n = 2k, or <strong>G₄ (6k+4)</strong> if n = 2k+1.<br/>
             • <strong>G₄ (6n + 4) → 3n + 2:</strong> maps to <strong>G₂ (6k+2)</strong> if n = 2k, or <strong>G₅ (6k+5)</strong> if n = 2k+1.</p>
        `,
        tr: `
          <p>İkiye bölme (x / 2) altında tüm çift sınıflar halka indeksini <strong>n ↦ ⌊n/2⌋</strong> olarak daraltır. Hedef ışın ise <strong>n'nin paritesine</strong> göre tek türlü belirlenir:</p>
          <p>• <strong>G₂ (6n + 2) → 3n + 1:</strong> n = 2k ise <strong>G₁ (6k+1)</strong>, n = 2k+1 ise <strong>G₄ (6k+4)</strong>.<br/>
             • <strong>G₄ (6n + 4) → 3n + 2:</strong> n = 2k ise <strong>G₂ (6k+2)</strong>, n = 2k+1 ise <strong>G₅ (6k+5)</strong>.</p>
        `
      },
      formulas: [
        {
          label: { en: "G₂ (6n+2) / 2 = 3n + 1", tr: "G₂ (6n+2) / 2 = 3n + 1" },
          cls: "g2",
          html: {
            en: `<div class="math-row">n = 2k ⇒ 6k + 1 (G₁) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 4 (G₄)</div>`,
            tr: `<div class="math-row">n = 2k ⇒ 6k + 1 (G₁) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 4 (G₄)</div>`
          }
        },
        {
          label: { en: "G₄ (6n+4) / 2 = 3n + 2", tr: "G₄ (6n+4) / 2 = 3n + 2" },
          cls: "g4",
          html: {
            en: `<div class="math-row">n = 2k ⇒ 6k + 2 (G₂) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 5 (G₅)</div>`,
            tr: `<div class="math-row">n = 2k ⇒ 6k + 2 (G₂) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 5 (G₅)</div>`
          }
        }
      ],
      callout: {
        title: { en: "Inward Ring Contraction", tr: "Merkeze Doğru Daralma" },
        text: {
          en: "For every n ≥ 1, ⌊n/2⌋ < n holds strictly: every even step pulls the trajectory inward toward the central ring.",
          tr: "Her n ≥ 1 için ⌊n/2⌋ < n kesin olarak sağlanır; yani her çift adım yörüngeyi merkeze doğru çeker."
        }
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = state.lang === "en" ? "Filter Even Transitions:" : "Gösterilen Çift Geçişler:";
        container.appendChild(lbl);

        const row = document.createElement("div");
        row.className = "pill-row";
        const opts = state.lang === "en"
          ? [
              { k: "all", txt: "All (G₂ + G₄)" },
              { k: "g2", txt: "Only 6n+2" },
              { k: "g4", txt: "Only 6n+4" }
            ]
          : [
              { k: "all", txt: "Tümü (G₂ + G₄)" },
              { k: "g2", txt: "Yalnızca 6n+2" },
              { k: "g4", txt: "Yalnızca 6n+4" }
            ];
        opts.forEach((opt) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s5Filter === opt.k ? " active" : "");
          b.textContent = opt.txt;
          b.onclick = () => {
            state.s5Filter = opt.k;
            state.sceneElapsed = 0;
            renderSceneSidebar();
          };
          row.appendChild(b);
        });
        container.appendChild(row);
      },
      draw() {
        const P = pal();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        const activeG =
          state.s5Filter === "g2" ? [1, 0, 3] : state.s5Filter === "g4" ? [3, 1, 4] : [0, 1, 3, 4];
        drawPolarGridAndBoxes(6, { activeGroups: activeG });

        const arrows = [];
        if (state.s5Filter === "all" || state.s5Filter === "g2") {
          arrows.push(
            { a: 2, b: 1, g: 1, dir: -1, t: 0.0 },
            { a: 14, b: 7, g: 1, dir: -1, t: 0.2 },
            { a: 26, b: 13, g: 1, dir: -1, t: 0.4 },
            { a: 8, b: 4, g: 1, dir: 1, t: 0.6 },
            { a: 20, b: 10, g: 1, dir: 1, t: 0.8 },
            { a: 32, b: 16, g: 1, dir: 1, t: 1.0 }
          );
        }
        if (state.s5Filter === "all" || state.s5Filter === "g4") {
          arrows.push(
            { a: 4, b: 2, g: 3, dir: 1, t: 0.1 },
            { a: 16, b: 8, g: 3, dir: 1, t: 0.3 },
            { a: 28, b: 14, g: 3, dir: 1, t: 0.5 },
            { a: 10, b: 5, g: 3, dir: -1, t: 0.7 },
            { a: 22, b: 11, g: 3, dir: -1, t: 0.9 },
            { a: 34, b: 17, g: 3, dir: -1, t: 1.1 }
          );
        }

        for (const ar of arrows) {
          const p = easeInOutCubic((state.sceneElapsed - ar.t) / 0.8);
          if (p <= 0) continue;
          drawAnimatedBezierArrow(
            ctx, getNumberPos(ar.a), getNumberPos(ar.b), ar.dir, p, P.groups[ar.g],
            { lineWidth: 2.3, pulseT: (state.globalTime * 0.7) % 1 }
          );
        }
        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 6: Even Classes II — G6 (6n+6) & Even Subgraph
    // -------------------------------------------------------
    {
      id: 6,
      tag: { en: "EVEN CONTRACTION II", tr: "ÇİFT İNDİRGEME II" },
      ref: { en: "Section V · Proposition 3.2", tr: "Bölüm V · Önerme 3.2" },
      title: {
        en: "G₆ (6n+6) Self-Contraction & Even Subgraph",
        tr: "G₆ (6n+6) İçe Büzülmesi ve Çift Alt-Grafı"
      },
      body: {
        en: `
          <p>The class <strong>G₆ (6n + 6)</strong> is completely decoupled from G₂ and G₄ within the even subgraph:</p>
          <p>• <strong>n = 2k + 1 (odd ring):</strong> contracts inward within G₆ (24 → 12 → 6).<br/>
             • <strong>n = 2k (even ring):</strong> exits to the odd class <strong>G₃ (6k + 3)</strong> (6 → 3, 18 → 9, 30 → 15).</p>
          <p>The three even classes exit to the three odd classes via <strong>disjoint one-to-one gates</strong>: G₂→G₁, G₄→G₅, G₆→G₃.</p>
        `,
        tr: `
          <p><strong>G₆ (6n + 6)</strong> sınıfı çift alt-graf içinde G₂ ve G₄ ile hiçbir yönde bağlantılı değildir:</p>
          <p>• <strong>n = 2k + 1 (tek halka):</strong> G₆ içinde merkeze büzülür (24 → 12 → 6).<br/>
             • <strong>n = 2k (çift halka):</strong> G₃ (6k + 3) tek sınıfına çıkış yapar (6 → 3, 18 → 9, 30 → 15).</p>
          <p>Her çift sınıfın tek sınıflara çıkışı <strong>ayrık ve birebir</strong> kapılardan gerçekleşir: G₂→G₁, G₄→G₅, G₆→G₃.</p>
        `
      },
      formulas: [
        {
          label: { en: "G₆ (6n+6) / 2 = 3n + 3", tr: "G₆ (6n+6) / 2 = 3n + 3" },
          cls: "g6",
          html: {
            en: `<div class="math-row">n = 2k ⇒ 6k + 3 (G₃) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 6 (G₆)</div>`,
            tr: `<div class="math-row">n = 2k ⇒ 6k + 3 (G₃) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 6 (G₆)</div>`
          }
        }
      ],
      callout: {
        title: { en: "Proposition 3.2 — Finite Exit Guarantee", tr: "Önerme 3.2 — Sonlu Çıkış Garantisi" },
        text: {
          en: "Writing n₀ + 1 = 2ʳ·u (u odd), any orbit starting in G₆ exits into G₃ in exactly r steps and can never remain inside G₆.",
          tr: "n₀ + 1 = 2ʳ·u (u tek) yazıldığında, G₆ içindeki herhangi bir yörünge tam r adımda mutlaka G₃'e çıkar; G₆ içinde sonsuza dek kalamaz."
        }
      },
      draw() {
        const P = pal();
        const T = tr();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(6, { activeGroups: [5, 2, 1, 3] });

        const g6Arrows = [
          { a: 36, b: 18, dir: 1, t: 0.0 },
          { a: 24, b: 12, dir: 1, t: 0.25 },
          { a: 12, b: 6, dir: 1, t: 0.5 },
          { a: 6, b: 3, dir: -1, t: 0.75 },
          { a: 18, b: 9, dir: -1, t: 0.95 },
          { a: 30, b: 15, dir: -1, t: 1.15 }
        ];
        for (const ar of g6Arrows) {
          const p = easeInOutCubic((state.sceneElapsed - ar.t) / 0.8);
          if (p <= 0) continue;
          drawAnimatedBezierArrow(
            ctx, getNumberPos(ar.a), getNumberPos(ar.b), ar.dir, p, P.groups[5],
            { lineWidth: 2.4, pulseT: (state.globalTime * 0.7) % 1 }
          );
        }

        const refArrows = [
          [4, 2, 1], [16, 8, 1], [28, 14, 1], [8, 4, 1], [20, 10, 1], [32, 16, 1]
        ];
        for (const [a, b, dir] of refArrows) {
          drawAnimatedBezierArrow(
            ctx, getNumberPos(a), getNumberPos(b), dir, 1, P.groups[1],
            { lineWidth: 1.4, alpha: 0.28 }
          );
        }
        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();

        const cardW = 248, cardH = 152;
        const cx = viewW - cardW - 18, cy = viewH - cardH - 16;
        const pCard = easeOutCubic((state.sceneElapsed - 1.2) / 0.7);
        if (pCard > 0) {
          ctx.save();
          ctx.globalAlpha = pCard;
          drawRoundedRect(ctx, cx, cy, cardW, cardH, 12);
          ctx.fillStyle = P.glassPanel;
          ctx.fill();
          ctx.strokeStyle = P.glassBorder;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.font = "700 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textSecondary;
          ctx.textAlign = "left";
          ctx.fillText(T.s6CardTitle, cx + 12, cy + 18);

          const miniNodes = [
            { lbl: "6n+4", x: cx + 44, y: cy + 52, col: P.groups[3] },
            { lbl: "6n+2", x: cx + 126, y: cy + 52, col: P.groups[1] },
            { lbl: "6n+6", x: cx + 204, y: cy + 52, col: P.groups[5] },
            { lbl: "6n+5", x: cx + 44, y: cy + 118, col: P.groups[4] },
            { lbl: "6n+1", x: cx + 126, y: cy + 118, col: P.groups[0] },
            { lbl: "6n+3", x: cx + 204, y: cy + 118, col: P.groups[2] }
          ];
          drawAnimatedBezierArrow(ctx, miniNodes[0], miniNodes[1], -0.8, 1, P.groups[3], { lineWidth: 1.4, startMargin: 22, endMargin: 22, headSize: 6 });
          drawAnimatedBezierArrow(ctx, miniNodes[1], miniNodes[0], -0.8, 1, P.groups[1], { lineWidth: 1.4, startMargin: 22, endMargin: 22, headSize: 6 });
          drawAnimatedBezierArrow(ctx, miniNodes[0], miniNodes[3], 0.01, 1, P.groups[3], { lineWidth: 1.6, startMargin: 16, endMargin: 16, headSize: 7 });
          drawAnimatedBezierArrow(ctx, miniNodes[1], miniNodes[4], 0.01, 1, P.groups[1], { lineWidth: 1.6, startMargin: 16, endMargin: 16, headSize: 7 });
          drawAnimatedBezierArrow(ctx, miniNodes[2], miniNodes[5], 0.01, 1, P.groups[5], { lineWidth: 1.6, startMargin: 16, endMargin: 16, headSize: 7 });

          for (const mn of miniNodes) {
            drawRoundedRect(ctx, mn.x - 24, mn.y - 13, 48, 26, 6);
            ctx.fillStyle = P.boxFill;
            ctx.fill();
            ctx.strokeStyle = mn.col;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.font = "700 10.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(mn.lbl, mn.x, mn.y);
          }
          ctx.restore();
        }
      }
    },

    // -------------------------------------------------------
    // SCENE 7: Universal Funneling of All Odd Classes into G4
    // -------------------------------------------------------
    {
      id: 7,
      tag: { en: "UNIVERSAL FUNNELING", tr: "EVRENSEL HUNİLEME" },
      ref: { en: "Section VI · Theorem 4.1", tr: "Bölüm VI · Teorem 4.1" },
      title: {
        en: "Universal Funneling of Odd Classes into G₄ (6k+4)",
        tr: "Tüm Tek Sınıfların G₄ (6k+4) Kapısına Akışı"
      },
      body: {
        en: `
          <p>Evaluating <strong>3x + 1</strong> across all three odd residue classes (<strong>G₁, G₃, G₅</strong>) reveals a unifying structural law: <strong>all three map exclusively into G₄ (6k + 4)</strong>.</p>
          <p>Furthermore, their image ring indices <strong>k</strong> partition ℕ₀ modulo 3 without gaps or collisions:</p>
          <p>• <strong>G₁ (6n+1)</strong> → k = 3n (k ≡ 0 mod 3)<br/>
             • <strong>G₃ (6n+3)</strong> → k = 3n+1 (k ≡ 1 mod 3)<br/>
             • <strong>G₅ (6n+5)</strong> → k = 3n+2 (k ≡ 2 mod 3)</p>
        `,
        tr: `
          <p>Üç tek kalan sınıfının (<strong>G₁, G₃, G₅</strong>) tamamına <strong>3x + 1</strong> uygulandığında çarpıcı bir birleşim ortaya çıkar: <strong>üçü de istisnasız G₄ (6k + 4) sınıfına akar.</strong></p>
          <p>Dahası, hedef katman indeksi <strong>k</strong>'nın mod 3 değerlerine göre G₄'ü boşluksuz ve çakışmasız biçimde örterler:</p>
          <p>• <strong>G₁ (6n+1)</strong> → k = 3n (k ≡ 0 mod 3)<br/>
             • <strong>G₃ (6n+3)</strong> → k = 3n+1 (k ≡ 1 mod 3)<br/>
             • <strong>G₅ (6n+5)</strong> → k = 3n+2 (k ≡ 2 mod 3)</p>
        `
      },
      formulas: [
        { label: { en: "G₁ → G₄ (k = 3n)", tr: "G₁ → G₄ (k = 3n)" }, cls: "g1", html: { en: `<div class="math-row">3(6n+1) + 1 = 18n + 4 = 6(3n) + 4</div>`, tr: `<div class="math-row">3(6n+1) + 1 = 18n + 4 = 6(3n) + 4</div>` } },
        { label: { en: "G₃ → G₄ (k = 3n+1)", tr: "G₃ → G₄ (k = 3n+1)" }, cls: "g3", html: { en: `<div class="math-row">3(6n+3) + 1 = 18n + 10 = 6(3n+1) + 4</div>`, tr: `<div class="math-row">3(6n+3) + 1 = 18n + 10 = 6(3n+1) + 4</div>` } },
        { label: { en: "G₅ → G₄ (k = 3n+2)", tr: "G₅ → G₄ (k = 3n+2)" }, cls: "g5", html: { en: `<div class="math-row">3(6n+5) + 1 = 18n + 16 = 6(3n+2) + 4</div>`, tr: `<div class="math-row">3(6n+5) + 1 = 18n + 16 = 6(3n+2) + 4</div>` } }
      ],
      callout: {
        title: { en: "Theorem 4.1 — Exact Bijection", tr: "Teorem 4.1 — Tam Bijeksiyon" },
        text: {
          en: "No odd integer ever maps to G₂ or G₆. The restriction C|_𝕋 : G₁ ⊔ G₃ ⊔ G₅ → G₄ is a strict bijection.",
          tr: "Hiçbir tek sayı G₂ veya G₆ sınıfına geçemez. C|_𝕋 : G₁ ⊔ G₃ ⊔ G₅ → G₄ eşlemesi tam bir bijeksiyondur."
        }
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = state.lang === "en" ? "Filter Odd Source Class:" : "Tek Sınıf Filtresi:";
        container.appendChild(lbl);
        const row = document.createElement("div");
        row.className = "pill-row";
        [
          { k: "all", txt: state.lang === "en" ? "All Three" : "Üçü Birden" },
          { k: "g1", txt: "6n+1 (k=3n)" },
          { k: "g3", txt: "6n+3 (k=3n+1)" },
          { k: "g5", txt: "6n+5 (k=3n+2)" }
        ].forEach((opt) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s7Filter === opt.k ? " active" : "");
          b.textContent = opt.txt;
          b.onclick = () => {
            state.s7Filter = opt.k;
            state.sceneElapsed = 0;
            renderSceneSidebar();
          };
          row.appendChild(b);
        });
        container.appendChild(row);
      },
      draw() {
        const P = pal();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        const activeG =
          state.s7Filter === "g1" ? [0, 3]
            : state.s7Filter === "g3" ? [2, 3]
            : state.s7Filter === "g5" ? [4, 3]
            : [0, 2, 4, 3];

        drawPolarGridAndBoxes(9, {
          activeGroups: activeG,
          customBoxColorFn: (num, c, g) => {
            if (g !== 3) return null;
            if (c % 3 === 0) return P.groups[0];
            if (c % 3 === 1) return P.groups[2];
            return P.groups[4];
          }
        });

        const flows = [];
        if (state.s7Filter === "all" || state.s7Filter === "g1") {
          flows.push({ a: 1, b: 4, g: 0, dir: 1, t: 0.0 }, { a: 7, b: 22, g: 0, dir: 1, t: 0.25 }, { a: 13, b: 40, g: 0, dir: 1, t: 0.5 });
        }
        if (state.s7Filter === "all" || state.s7Filter === "g3") {
          flows.push({ a: 3, b: 10, g: 2, dir: 1, t: 0.15 }, { a: 9, b: 28, g: 2, dir: 1, t: 0.4 }, { a: 15, b: 46, g: 2, dir: 1, t: 0.65 });
        }
        if (state.s7Filter === "all" || state.s7Filter === "g5") {
          flows.push({ a: 5, b: 16, g: 4, dir: -1, t: 0.3 }, { a: 11, b: 34, g: 4, dir: -1, t: 0.55 }, { a: 17, b: 52, g: 4, dir: -1, t: 0.8 });
        }

        for (const f of flows) {
          const p = easeInOutCubic((state.sceneElapsed - f.t) / 0.85);
          if (p <= 0) continue;
          drawAnimatedBezierArrow(
            ctx, getNumberPos(f.a), getNumberPos(f.b), f.dir, p, P.groups[f.g],
            { lineWidth: 2.5, pulseT: (state.globalTime * 0.75) % 1 }
          );
        }
        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 8: Permanent Elimination of Multiples of 3
    // -------------------------------------------------------
    {
      id: 8,
      tag: { en: "TRANSIENT ELIMINATION", tr: "GEÇİCİ BÖLGE ELEMESİ" },
      ref: { en: "Section VII · Theorem 5.1 (1)", tr: "Bölüm VII · Teorem 5.1 (1)" },
      title: {
        en: "Permanent Exit from Multiples of 3 (G₆ ∪ G₃)",
        tr: "3'ün Katlarının (G₆ ∪ G₃) Kalıcı Olarak Terki"
      },
      body: {
        en: `
          <p>Combining the even and odd transitions exposes a fundamental structural asymmetry:</p>
          <p>• <strong>G₆ (6n+6)</strong> receives <em>zero</em> incoming arrows from outside.<br/>
             • <strong>G₃ (6n+3)</strong> receives incoming arrows exclusively from G₆.</p>
          <p>Consequently, any orbit starting in a multiple of 3 drains through <strong>G₆ → G₃ → G₄</strong> in finitely many steps and can <strong>never</strong> return to G₆ ∪ G₃.</p>
        `,
        tr: `
          <p>Çift ve tek geçişler birleştirildiğinde kritik bir yapısal asimetri ortaya çıkar:</p>
          <p>• <strong>G₆ (6n+6)</strong> sınıfına dışarıdan <em>hiçbir</em> ok gelmez.<br/>
             • <strong>G₃ (6n+3)</strong> sınıfına yalnızca G₆'dan ok gelir.</p>
          <p>Bu nedenle 3'ün katı bir sayıdan başlayan her yörünge sonlu adımda <strong>G₆ → G₃ → G₄</strong> üzerinden merkez kapıya akar ve bir daha <strong>asla</strong> G₆ ∪ G₃'e dönemez.</p>
        `
      },
      formulas: [
        {
          label: { en: "Closed Recurrent Core", tr: "Kapalı Çekirdek Alt-Sistemi" },
          html: {
            en: `<div class="math-row">C({ G₁, G₂, G₄, G₅ }) ⊆ { G₁, G₂, G₄, G₅ }</div>`,
            tr: `<div class="math-row">C({ G₁, G₂, G₄, G₅ }) ⊆ { G₁, G₂, G₄, G₅ }</div>`
          }
        },
        {
          label: { en: "2-Adic Exit Time", tr: "2-Adik Çıkış Süresi" },
          html: {
            en: `<div class="math-row">n₀ + 1 = 2ʳ·u &nbsp;⇒&nbsp; enters G₄ in r+1 steps</div>`,
            tr: `<div class="math-row">n₀ + 1 = 2ʳ·u &nbsp;⇒&nbsp; r+1 adımda G₄'e giriş</div>`
          }
        }
      ],
      callout: {
        title: { en: "Theorem 5.1 (1)", tr: "Teorem 5.1 (1)" },
        text: {
          en: "One-third of all positive integers (G₃ ∪ G₆) form a strictly transient region incapable of supporting any cycle.",
          tr: "Tüm tam sayıların üçte birini oluşturan G₃ ∪ G₆ bölgesi geçicidir (transient); burada hiçbir döngü var olamaz."
        }
      },
      draw() {
        const P = pal();
        const T = tr();
        const drainPhase = easeInOutCubic((state.sceneElapsed - 1.6) / 1.4);

        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(8, { fadeGroups: drainPhase > 0.4 ? [2, 5] : [] });

        for (let x = 1; x <= 36; x++) {
          const g = groupIndexOf(x);
          if (g === 2 || g === 5) continue;
          const nx = collatzNext(x);
          if (nx > 48) continue;
          drawAnimatedBezierArrow(
            ctx, getNumberPos(x), getNumberPos(nx), getPolarArrowDir(x, nx),
            clamp01(state.sceneElapsed / 1.2), P.groups[g],
            { lineWidth: 1.7, alpha: lerp(0.5, 0.82, drainPhase) }
          );
        }

        const transientArrows = [
          [36, 18], [24, 12], [12, 6], [6, 3], [18, 9], [30, 15], [3, 10], [9, 28], [15, 46]
        ];
        for (const [a, b] of transientArrows) {
          const g = groupIndexOf(a);
          drawAnimatedBezierArrow(
            ctx, getNumberPos(a), getNumberPos(b), getPolarArrowDir(a, b),
            clamp01(state.sceneElapsed / 1.0), P.groups[g],
            {
              lineWidth: 2.3,
              alpha: lerp(0.95, 0.25, drainPhase),
              pulseT: drainPhase < 0.9 ? (state.globalTime * 1.1) % 1 : undefined
            }
          );
        }
        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();

        if (drainPhase > 0.35) {
          ctx.save();
          ctx.globalAlpha = clamp01((drainPhase - 0.35) / 0.45);
          const bx = 18, by = 18;
          drawRoundedRect(ctx, bx, by, 280, 54, 11);
          ctx.fillStyle = P.glassPanel;
          ctx.fill();
          ctx.strokeStyle = P.groups[5];
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.font = "700 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[5];
          ctx.textAlign = "left";
          ctx.fillText(T.s8Title, bx + 12, by + 21);
          ctx.font = "500 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textSecondary;
          ctx.fillText(T.s8Sub, bx + 12, by + 40);
          ctx.restore();
        }
      }
    },

    // -------------------------------------------------------
    // SCENE 9: Closed Finite-State Automaton
    // -------------------------------------------------------
    {
      id: 9,
      tag: { en: "STATE AUTOMATON", tr: "DURUM OTOMATI" },
      ref: { en: "Section VIII · Theorem 5.1 (2)", tr: "Bölüm VIII · Teorem 5.1 (2)" },
      title: {
        en: "Closed State Automaton Centered at G₄",
        tr: "G₄ Merkez Kavşaklı Kapalı Durum Otomatı"
      },
      body: {
        en: `
          <p>The entire Collatz system collapses onto a 6-state directed automaton anchored by the central junction <strong>G₄ (6n + 4)</strong>.</p>
          <p>Select a starting integer below to watch the live <strong>trajectory token</strong> traverse the residue classes and settle into the <strong>4 → 2 → 1 → 4</strong> cycle.</p>
          <p><strong>Theorem 5.1 (2):</strong> Removing G₄ leaves {G₁, G₂, G₅} acyclic (only G₂ → G₁ remains); hence <em>every cycle must pass through G₄</em>.</p>
        `,
        tr: `
          <p>Tüm Collatz dinamik sistemi, merkezinde <strong>G₄ (6n + 4)</strong> kavşağının yer aldığı 6 durumlu kapalı bir yönlü otomata indirgenir.</p>
          <p>Aşağıdan bir başlangıç sayısı seçerek <strong>canlı akış jetonunun</strong> kalan sınıfları arasındaki yolculuğunu ve <strong>4 → 2 → 1 → 4</strong> döngüsüne inişini izleyin.</p>
          <p><strong>Teorem 5.1 (2):</strong> G₄ düğümü çıkarıldığında {G₁, G₂, G₅} alt-grafı çevrimsizdir (yalnızca G₂ → G₁ kalır); yani <em>her döngü G₄'ten geçmek zorundadır</em>.</p>
        `
      },
      formulas: [
        {
          label: { en: "Dominator Vertex Property", tr: "Baskın Düğüm (Dominator) Özelliği" },
          html: {
            en: `<div class="math-row">{G₁, G₂, G₅} induces only G₂ → G₁ (DAG — no cycles)</div>`,
            tr: `<div class="math-row">{G₁, G₂, G₅} üzerinde yalnızca G₂ → G₁ kenarı kalır (çevrim yok)</div>`
          }
        }
      ],
      callout: {
        title: { en: "Live Token Tracer", tr: "Canlı Jeton İzleyici" },
        text: {
          en: "The token tracks x, its residue class Gᵣ, and ring index n in real time at each transition.",
          tr: "Jeton her geçişte mevcut değer x, kalan sınıfı Gᵣ ve halka indeksi n bilgisini canlı olarak günceller."
        }
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = state.lang === "en" ? "Launch Token from x₀:" : "Otomatta Jeton Yürüt (x₀):";
        container.appendChild(lbl);

        const row = document.createElement("div");
        row.className = "pill-row";
        [12, 7, 15, 27].forEach((val) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s9Start === val ? " active" : "");
          b.textContent = `x₀ = ${val}`;
          b.onclick = () => {
            state.s9Start = val;
            state.s9Seq = collatzTrajectory(val);
            state.s9Timer = 0;
            renderSceneSidebar();
          };
          row.appendChild(b);
        });
        container.appendChild(row);
      },
      draw(dt) {
        const P = pal();
        const T = tr();
        state.s9Timer += dt * state.speed;

        const w = viewW, h = viewH;
        const cx = w / 2, cy = h / 2;

        const G4 = { id: 3, x: cx, y: cy - 135, w: 264, h: 100, col: P.groups[3] };
        const G2 = { id: 1, x: cx - 254, y: cy - 125, w: 160, h: 72, col: P.groups[1] };
        const G1 = { id: 0, x: cx - 194, y: cy + 52, w: 154, h: 66, col: P.groups[0] };
        const G3 = { id: 2, x: cx, y: cy + 52, w: 158, h: 66, col: P.groups[2] };
        const G5 = { id: 4, x: cx + 214, y: cy + 52, w: 154, h: 66, col: P.groups[4] };
        const G6 = { id: 5, x: cx, y: cy + 196, w: 174, h: 72, col: P.groups[5] };

        const nodesByGroup = [G1, G2, G3, G4, G5, G6];
        const pIntro = clamp01(state.sceneElapsed / 0.9);
        const edges = [
          { from: G4, to: G2, dir: -0.7, col: P.groups[3] },
          { from: G2, to: G4, dir: -0.7, col: P.groups[1] },
          { from: G2, to: G1, dir: 0.4, col: P.groups[1] },
          { from: G1, to: G4, dir: -0.3, col: P.groups[0] },
          { from: G3, to: G4, dir: 0.01, col: P.groups[2] },
          { from: G4, to: G5, dir: -0.6, col: P.groups[3] },
          { from: G5, to: G4, dir: -0.6, col: P.groups[4] },
          { from: G6, to: G3, dir: 0.01, col: P.groups[5] }
        ];

        for (const e of edges) {
          drawAnimatedBezierArrow(ctx, e.from, e.to, e.dir, pIntro, e.col, {
            startMargin: 46,
            endMargin: 48,
            lineWidth: 2.1,
            alpha: 0.72
          });
        }

        ctx.save();
        ctx.strokeStyle = hexToRgba(P.groups[5], 0.78);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(G6.x + G6.w / 2 + 12, G6.y, 24, -Math.PI * 0.7, Math.PI * 0.7);
        ctx.stroke();
        ctx.font = "600 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.groups[5];
        ctx.textAlign = "left";
        ctx.fillText(T.s9SelfLoop, G6.x + G6.w / 2 + 40, G6.y + 4);
        ctx.restore();

        function drawStateBox(node, title, sub1, sub2) {
          ctx.save();
          drawRoundedRect(ctx, node.x - node.w / 2, node.y - node.h / 2, node.w, node.h, 12);
          ctx.fillStyle = P.glassPanel;
          ctx.fill();
          ctx.lineWidth = node === G4 ? 2.4 : 1.7;
          ctx.strokeStyle = node.col;
          ctx.stroke();

          ctx.font = "700 14.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = node.col;
          ctx.textAlign = "center";
          ctx.fillText(title, node.x, node.y - node.h / 2 + 22);

          if (sub1) {
            ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textSecondary;
            ctx.fillText(sub1, node.x, node.y + 4);
          }
          if (sub2) {
            ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textMuted;
            ctx.fillText(sub2, node.x, node.y + 24);
          }
          ctx.restore();
        }

        drawStateBox(G4, T.s9HubTitle, T.s9HubOut, T.s9HubIn);
        drawStateBox(G2, "G₂ : 6n + 2", T.s9G2Sub);
        drawStateBox(G1, "G₁ : 6n + 1", T.s9G1Sub);
        drawStateBox(G3, T.s9G3Title, T.s9G3Sub);
        drawStateBox(G5, "G₅ : 6n + 5", T.s9G5Sub);
        drawStateBox(G6, T.s9G6Title, T.s9G6Sub);

        const anchorPt = (node) => ({ x: node.x, y: node.y - node.h / 2 - 2 });
        const seq = state.s9Seq;
        const stepDur = 0.85;
        const totalSeq = seq.length;
        const rawStep = state.s9Timer / stepDur;
        let idxA, frac;
        if (rawStep < totalSeq - 1) {
          idxA = Math.floor(rawStep);
          frac = easeInOutCubic(rawStep - idxA);
        } else {
          const cyc = [1, 4, 2, 1];
          const cStep = (rawStep - (totalSeq - 1)) % 3;
          const ci = Math.floor(cStep);
          const cf = easeInOutCubic(cStep - ci);
          const valA = cyc[ci], valB = cyc[ci + 1];
          const pA = anchorPt(nodesByGroup[groupIndexOf(valA)]);
          const pB = anchorPt(nodesByGroup[groupIndexOf(valB)]);
          const pos = { x: lerp(pA.x, pB.x, cf), y: lerp(pA.y, pB.y, cf) - Math.sin(cf * Math.PI) * 26 };
          drawToken(pos, valA, valB, cf);
          drawTokenHUD(valA, ringIndexOf(valA), groupIndexOf(valA), totalSeq - 1, true);
          return;
        }

        const valA = seq[idxA], valB = seq[idxA + 1];
        const pA = anchorPt(nodesByGroup[groupIndexOf(valA)]);
        const pB = anchorPt(nodesByGroup[groupIndexOf(valB)]);
        const pos = { x: lerp(pA.x, pB.x, frac), y: lerp(pA.y, pB.y, frac) - Math.sin(frac * Math.PI) * 26 };
        drawToken(pos, valA, valB, frac);
        drawTokenHUD(valA, ringIndexOf(valA), groupIndexOf(valA), idxA, false);

        function drawToken(p, vA, vB, f) {
          const gCol = P.groups[groupIndexOf(vA)];
          ctx.save();
          ctx.fillStyle = gCol;
          ctx.shadowColor = gCol;
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.font = "800 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = "#11161d";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(f < 0.5 ? vA : vB), p.x, p.y + 1);
          ctx.restore();
        }

        function drawTokenHUD(val, nRing, gIdx, stepIdx, inCycle) {
          const bx = 18, by = viewH - 72;
          drawRoundedRect(ctx, bx, by, 315, 56, 11);
          ctx.fillStyle = P.glassPanel;
          ctx.fill();
          ctx.strokeStyle = P.groups[gIdx];
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.font = "700 12.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textPrimary;
          ctx.textAlign = "left";
          ctx.fillText(T.s9HudStep(stepIdx, val, GROUP_LABELS[gIdx], nRing), bx + 12, by + 22);
          ctx.font = "500 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = inCycle ? P.accent : P.textSecondary;
          ctx.fillText(inCycle ? T.s9HudCycle : T.s9HudFlow(state.s9Start), bx + 12, by + 42);
        }
      }
    },

    // -------------------------------------------------------
    // SCENE 10: Fundamental Ring (n = 0) & Quotient Cycle
    // -------------------------------------------------------
    {
      id: 10,
      tag: { en: "FUNDAMENTAL RING", tr: "TEMEL HALKA" },
      ref: { en: "Section IX · Proposition 5.2", tr: "Bölüm IX · Önerme 5.2" },
      title: {
        en: "Fundamental Ring (n = 0) & Unique Fixed-Ring Cycle",
        tr: "Temel Halka (n = 0) ve Tek Sabit-Halka Döngüsü"
      },
      body: {
        en: `
          <p>Zooming into the innermost ring <strong>n = 0</strong> ({1, 2, 3, 4, 5, 6}) and the modulo 6 quotient graph:</p>
          <p>• Both <strong>6 → 3 → 4</strong> and <strong>5 → 4</strong> merge directly into vertex 4.<br/>
             • Along the cycle <strong>G₄(k) → G₂(k/2) → G₁(k/4) → G₄(3k/4)</strong>, preserving the ring index requires <strong>3k/4 = k ⇔ k = 0</strong>.</p>
        `,
        tr: `
          <p>En içteki <strong>n = 0</strong> temel halkasına ({1, 2, 3, 4, 5, 6} altıgeni) ve mod 6 bölüm grafına yakından baktığımızda:</p>
          <p>• <strong>6 → 3 → 4</strong> ve <strong>5 → 4</strong> yolları doğrudan 4 numaralı köşede birleşir.<br/>
             • <strong>G₄(k) → G₂(k/2) → G₁(k/4) → G₄(3k/4)</strong> çevriminde halka indeksini koruyan tek çözüm <strong>3k/4 = k ⇔ k = 0</strong>'dır.</p>
        `
      },
      formulas: [
        {
          label: { en: "Proposition 5.2 — Fixed-Ring Equation", tr: "Önerme 5.2 — Sabit Halka Denklemi" },
          html: {
            en: `<div class="math-row"><span class="frac"><span class="num">3k</span><span class="den">4</span></span> = k &nbsp;⟺&nbsp; k = 0 &nbsp;⇒&nbsp; 4 → 2 → 1 → 4</div>`,
            tr: `<div class="math-row"><span class="frac"><span class="num">3k</span><span class="den">4</span></span> = k &nbsp;⟺&nbsp; k = 0 &nbsp;⇒&nbsp; 4 → 2 → 1 → 4</div>`
          }
        }
      ],
      callout: {
        title: { en: "Quotient Graph Convergence", tr: "Bölüm Grafı Yakınsaması" },
        text: {
          en: "Within the fundamental ring n = 0, the sole closed orbit is the trivial Collatz cycle 4 → 2 → 1 → 4.",
          tr: "n = 0 temel katmanında kapalı kalan tek yörünge 4 → 2 → 1 → 4 temel Collatz döngüsüdür."
        }
      },
      draw() {
        const P = pal();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(1, { highlightNumbers: new Set([1, 2, 4]) });

        const p1 = easeInOutCubic(state.sceneElapsed / 0.8);
        const p2 = easeInOutCubic((state.sceneElapsed - 0.6) / 0.8);
        const p3 = easeInOutCubic((state.sceneElapsed - 1.2) / 0.9);
        const pulse = (state.globalTime * 0.85) % 1;

        drawAnimatedBezierArrow(ctx, getNumberPos(6), getNumberPos(3), 0.15, p1, P.groups[5], { lineWidth: 2.2 });
        drawAnimatedBezierArrow(ctx, getNumberPos(3), getNumberPos(4), 0.25, p2, P.groups[2], { lineWidth: 2.2 });
        drawAnimatedBezierArrow(ctx, getNumberPos(5), getNumberPos(4), -0.25, p2, P.groups[4], { lineWidth: 2.2 });

        drawAnimatedBezierArrow(ctx, getNumberPos(1), getNumberPos(4), 0.08, p3, P.groups[0], { lineWidth: 3.1, pulseT: pulse, pulseRadius: 3.8 });
        drawAnimatedBezierArrow(ctx, getNumberPos(4), getNumberPos(2), 0.28, p3, P.groups[3], { lineWidth: 3.1, pulseT: (pulse + 0.33) % 1, pulseRadius: 3.8 });
        drawAnimatedBezierArrow(ctx, getNumberPos(2), getNumberPos(1), 0.28, p3, P.groups[1], { lineWidth: 3.1, pulseT: (pulse + 0.66) % 1, pulseRadius: 3.8 });

        if (hoveredPolarNumber) drawPolarHoverTrace(hoveredPolarNumber);
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 11: G4 First-Return Operator Phi(k)
    // -------------------------------------------------------
    {
      id: 11,
      tag: { en: "FIRST-RETURN OPERATOR", tr: "İLK-DÖNÜŞ OPERATÖRÜ" },
      ref: { en: "Section X · Φ(k) Analysis", tr: "Bölüm X · Φ(k) Analizi" },
      title: {
        en: "G₄ First-Return Map Φ(k) & Analytical Scope",
        tr: "G₄ İlk-Dönüş Operatörü Φ(k) ve Analitik Kapsam"
      },
      body: {
        en: `
          <p>Since every orbit must visit <strong>G₄(k)</strong> infinitely often, composing all transitions between consecutive visits to G₄ yields a single reduced map <strong>Φ : ℕ₀ → ℕ₀</strong> on the ring index k:</p>
          <p>• <strong>k = 4j:</strong> Φ(4j) = 3j (<strong>×3/4</strong>, contraction)<br/>
             • <strong>k = 4j+2:</strong> Φ(4j+2) = j (<strong>×1/4</strong>, strong contraction)<br/>
             • <strong>k = 2m+1:</strong> Φ(2m+1) = 3m+2 (<strong>×3/2</strong>, expansion)</p>
          <p>Across the four residue branches mod 4, the geometric mean scaling factor is <strong>(27/64)¹/⁴ ≈ 0.8059 &lt; 1</strong>.</p>
        `,
        tr: `
          <p>Her yörünge <strong>G₄(k)</strong> kavşağından sonsuz kez geçmek zorunda olduğundan, G₄'ten ayrılıp G₄'e ilk dönüş adımlarını birleştirerek halka indeksi k üzerinde tek bir operatör (<strong>Φ : ℕ₀ → ℕ₀</strong>) elde ederiz:</p>
          <p>• <strong>k = 4j:</strong> Φ(4j) = 3j (<strong>×3/4</strong>, büzülme)<br/>
             • <strong>k = 4j+2:</strong> Φ(4j+2) = j (<strong>×1/4</strong>, güçlü büzülme)<br/>
             • <strong>k = 2m+1:</strong> Φ(2m+1) = 3m+2 (<strong>×3/2</strong>, genişleme)</p>
          <p>Dört mod 4 kolunun geometrik ortalama çarpanı <strong>(27/64)¹/⁴ ≈ 0.8059 &lt; 1</strong> olduğundan yörüngeler ortalama olarak k = 0'a çekilir.</p>
        `
      },
      formulas: [
        {
          label: { en: "Reduced Dynamics Φ(k)", tr: "İndirgenmiş Φ(k) Dinamiği" },
          html: {
            en: `<div class="math-row">Φ(k) = { 3k/4 (k≡0), &nbsp; (k−2)/4 (k≡2), &nbsp; (3k+1)/2 (k odd) }</div>`,
            tr: `<div class="math-row">Φ(k) = { 3k/4 (k≡0), &nbsp; (k−2)/4 (k≡2), &nbsp; (3k+1)/2 (k tek) }</div>`
          }
        }
      ],
      callout: {
        title: { en: "Rigorous Scope & Open Condition", tr: "Kanıtlananlar ve Açık Koşul" },
        text: {
          en: "This framework proves exact closure of the mod 6 quotient graph, elimination of G₃ ∪ G₆, and uniqueness of k = 0 for the 1-return cycle. Full deterministic convergence on ℤ⁺ reduces to proving that arbitrary compositions of Φ never cycle or diverge for k ≥ 1.",
          tr: "Bu yapı mod 6 bölüm grafının kapanışını, G₃ ∪ G₆ bölgesinin elenişini ve 1-dönüş çevriminin tekliğini kesinler. Tam ℤ⁺ uzayında deterministik yakınsama, Φ bileşkelerinin k ≥ 1 için döngü veya kaçış üretmediğinin gösterilmesine indirgenir."
        }
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = state.lang === "en" ? "Select G₄ Ring Index k₀:" : "G₄ İndeksi k₀ Seç:";
        container.appendChild(lbl);
        const row = document.createElement("div");
        row.className = "pill-row";
        [13, 4, 21, 9].forEach((kv) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s11K === kv ? " active" : "");
          b.textContent = `k₀ = ${kv} (x=${6 * kv + 4})`;
          b.onclick = () => {
            state.s11K = kv;
            state.sceneElapsed = 0;
            renderSceneSidebar();
          };
          row.appendChild(b);
        });
        container.appendChild(row);
      },
      draw() {
        const P = pal();
        const T = tr();
        const seq = phiTrajectory(state.s11K);
        const maxK = Math.max(4, ...seq);
        const padL = 72, padR = 54, padT = 92, padB = 82;
        const plotW = viewW - padL - padR;
        const plotH = viewH - padT - padB;

        ctx.save();
        ctx.font = "700 16.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "left";
        ctx.fillText(T.s11Title(state.s11K, 6 * state.s11K + 4), padL, 40);

        ctx.font = "500 12.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textSecondary;
        ctx.fillText(T.s11Sub, padL, 62);

        for (let i = 0; i <= 4; i++) {
          const y = padT + (plotH * i) / 4;
          const v = Math.round(maxK * (1 - i / 4));
          ctx.strokeStyle = P.gridLine;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(viewW - padR, y);
          ctx.stroke();

          ctx.font = "500 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textMuted;
          ctx.textAlign = "right";
          ctx.textBaseline = "middle";
          ctx.fillText(`k=${v}`, padL - 10, y);
        }

        const totalTime = Math.max(2.5, seq.length * 0.28);
        const floatIdx = clamp01(state.sceneElapsed / totalTime) * (seq.length - 1);

        const pts = seq.map((kVal, idx) => ({
          x: padL + (plotW * idx) / Math.max(1, seq.length - 1),
          y: padT + plotH * (1 - kVal / maxK),
          kVal
        }));

        for (let i = 0; i < pts.length - 1; i++) {
          const sp = clamp01(floatIdx - i);
          if (sp <= 0) break;
          const a = pts[i], b = pts[i + 1];
          const col = a.kVal % 4 === 2 ? P.groups[1] : a.kVal % 4 === 0 ? P.groups[2] : P.groups[0];
          ctx.strokeStyle = col;
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(lerp(a.x, b.x, sp), lerp(a.y, b.y, sp));
          ctx.stroke();
        }

        for (let i = 0; i < pts.length; i++) {
          const np = clamp01((floatIdx - i + 0.5) * 1.4);
          if (np <= 0) break;
          const pt = pts[i];
          const col = pt.kVal === 0 ? P.accent : pt.kVal % 4 === 2 ? P.groups[1] : pt.kVal % 4 === 0 ? P.groups[2] : P.groups[0];
          ctx.save();
          ctx.globalAlpha = np;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.kVal === 0 ? 7 : 5, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();

          if (seq.length <= 24 || i === 0 || pt.kVal === maxK || pt.kVal === 0 || i % 3 === 0) {
            const prevV = i > 0 ? pts[i - 1].kVal : pt.kVal;
            const nextV = i < pts.length - 1 ? pts[i + 1].kVal : pt.kVal;
            const isTrough = i > 0 && i < pts.length - 1 && pt.kVal < prevV && pt.kVal < nextV;
            ctx.font = "600 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "center";
            ctx.fillText(String(pt.kVal), pt.x, isTrough ? pt.y + 17 : pt.y - 13);
          }
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SCENE 12: Interactive Concentric Ring Explorer
    // -------------------------------------------------------
    {
      id: 12,
      tag: { en: "INTERACTIVE EXPLORER", tr: "ETKİLEŞİMLİ KEŞİF" },
      ref: { en: "Section XI · Polar Laboratory", tr: "Bölüm XI · Kutupsal Laboratuvar" },
      title: {
        en: "Concentric Ring Trajectory Explorer",
        tr: "Eşmerkezli Halka Yörünge Keşif Aracı"
      },
      body: {
        en: `
          <p>Explore the complete modulo 6 concentric ring manifold interactively:</p>
          <p>• <strong>Drag</strong> to pan and <strong>scroll</strong> for cursor-anchored zoom.<br/>
             • <strong>Hover</strong> over any integer (or enter a custom x₀ in the floating glass panel) to isolate its complete trajectory converging to 1.</p>
        `,
        tr: `
          <p>Mod 6 eşmerkezli halka uzayını doğrudan etkileşimli olarak keşfedin:</p>
          <p>• <strong>Sürükleyerek</strong> düzlemi kaydırın, <strong>tekerlekle</strong> imleç odaklı yakınlaşın.<br/>
             • Bir düğümün <strong>üzerine gelin</strong> (veya yüzen cam panelden bir x₀ girin) ve 1'e inen tam yörüngesini görün.</p>
        `
      },
      formulas: [
        {
          label: { en: "Polar Embedding", tr: "Kutupsal Yerleşim" },
          html: {
            en: `<div class="math-row">n = ⌊(x−1)/6⌋, &nbsp; r = (x−1) mod 6, &nbsp; θ = −π/2 + r·(π/3)</div>`,
            tr: `<div class="math-row">n = ⌊(x−1)/6⌋, &nbsp; r = (x−1) mod 6, &nbsp; θ = −π/2 + r·(π/3)</div>`
          }
        }
      ],
      callout: {
        title: { en: "Residue Class Filtering", tr: "Sınıf Filtreleme" },
        text: {
          en: "Toggle individual residue classes G₁–G₆ in the floating panel to inspect their isolated flow geometry.",
          tr: "Yüzen paneldeki G₁–G₆ kutucuklarını açıp kapatarak her kalan sınıfının akış geometrisini tek başına inceleyebilirsiniz."
        }
      },
      draw() {
        const P = pal();
        const T = tr();
        const maxNum = state.sbRings * 6;
        const activeTrace = hoveredPolarNumber || state.sbLockedTrace;

        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(state.sbRings, {
          fadeGroups: state.sbChecks.map((chk, idx) => (chk ? -1 : idx)).filter((v) => v >= 0)
        });

        if (!activeTrace) {
          for (let x = 1; x <= maxNum; x++) {
            const g = groupIndexOf(x);
            if (!state.sbChecks[g]) continue;
            const nx = collatzNext(x);
            if (nx > maxNum) continue;
            drawAnimatedBezierArrow(
              ctx, getNumberPos(x), getNumberPos(nx), getPolarArrowDir(x, nx),
              1, P.groups[g], { lineWidth: 1.5, alpha: 0.65, headSize: 7.5 }
            );
          }
        } else {
          drawPolarHoverTrace(activeTrace);
        }
        ctx.restore();

        const readoutEl = document.getElementById("sb-readout");
        if (readoutEl) {
          if (activeTrace) {
            const seq = collatzTrajectory(activeTrace);
            const peak = Math.max(...seq);
            readoutEl.innerHTML = T.sbReadout(activeTrace, GROUP_LABELS[groupIndexOf(activeTrace)], ringIndexOf(activeTrace), seq.length - 1, peak);
          } else {
            readoutEl.textContent = T.sbIdle;
          }
        }
      }
    }
  ];

  // =========================================================
  // 8. UI SYNCHRONIZATION & NAVIGATION
  // =========================================================
  const elBadge = document.getElementById("chapter-badge");
  const elTag = document.getElementById("step-tag");
  const elRef = document.getElementById("step-slide-ref");
  const elTitle = document.getElementById("step-title");
  const elBody = document.getElementById("step-body");
  const elFormulas = document.getElementById("step-formulas");
  const elCallout = document.getElementById("step-callout");
  const elControls = document.getElementById("step-controls");
  const elLegend = document.getElementById("group-legend");
  const elCamHint = document.getElementById("camera-hint");
  const elSandbox = document.getElementById("sandbox-panel");
  const elTimeline = document.getElementById("timeline");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnPlay = document.getElementById("btn-play");
  const playIcon = document.getElementById("play-icon");
  const playLabel = document.getElementById("play-label");
  const btnReplay = document.getElementById("btn-replay");
  const btnTheme = document.getElementById("btn-theme");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");

  function syncChromeLanguage() {
    const T = tr();
    document.documentElement.lang = state.lang;
    document.title = T.docTitle;
    document.getElementById("ui-brand-title").textContent = T.brandTitle;
    document.getElementById("ui-brand-sub").textContent = T.brandSub;
    playLabel.textContent = state.autoPlay ? T.pause : T.autoPlay;
    document.getElementById("replay-label").textContent = T.replay;
    themeLabel.textContent = currentTheme === "dark" ? T.themeToLight : T.themeToDark;
    document.getElementById("prev-label").textContent = T.prev;
    document.getElementById("next-label").textContent = T.next;
    elCamHint.textContent = T.camHint;

    document.getElementById("sb-title").textContent = T.sbTitle;
    document.getElementById("sb-reset-view").textContent = T.sbReset;
    document.getElementById("sb-rings-lbl").textContent = T.sbRingsLbl;
    document.getElementById("sb-rings-unit").textContent = T.sbRingsUnit;
    document.getElementById("sb-nums-unit").textContent = T.sbNumsUnit;
    document.getElementById("sb-filters-lbl").textContent = T.sbFiltersLbl;
    document.getElementById("sb-trace-lbl").textContent = T.sbTraceLbl;
    document.getElementById("sb-trace-go").textContent = T.sbTraceGo;
    document.getElementById("sb-trace-clear").textContent = T.sbTraceClear;
  }

  function setTargetCameraForScene(idx) {
    if (cam.manual) return;
    cam.targetX = 0;
    cam.targetY = 0;
    if (idx === 3 || idx === 4 || idx === 5) cam.targetScale = computeFitScale(6, 0.84);
    else if (idx === 6) cam.targetScale = computeFitScale(9, 0.84);
    else if (idx === 7) cam.targetScale = computeFitScale(8, 0.84);
    else if (idx === 9) cam.targetScale = computeFitScale(1.8, 0.72);
    else if (idx === 11) cam.targetScale = computeFitScale(state.sbRings, 0.86);
    else cam.targetScale = 1;
  }

  function renderTimeline() {
    elTimeline.innerHTML = "";
    SCENES.forEach((sc, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "tl-dot" + (i === state.sceneIdx ? " active" : i < state.sceneIdx ? " done" : "");
      btn.textContent = String(i + 1);
      btn.title = `${i + 1}. ${sc.title[state.lang]}`;
      btn.onclick = () => goToScene(i);
      elTimeline.appendChild(btn);
    });
  }

  function renderSceneSidebar() {
    const T = tr();
    const L = state.lang;
    const sc = SCENES[state.sceneIdx];
    syncChromeLanguage();

    elBadge.textContent = T.stepBadge(state.sceneIdx + 1, SCENES.length);
    elTag.textContent = sc.tag[L];
    elRef.textContent = sc.ref[L];
    elTitle.textContent = sc.title[L];
    elBody.innerHTML = sc.body[L];

    elFormulas.innerHTML = "";
    (sc.formulas || []).forEach((f) => {
      const card = document.createElement("div");
      card.className = "math-card" + (f.cls ? " " + f.cls : "");
      card.innerHTML = `<span class="math-label">${f.label[L]}</span>${f.html[L]}`;
      elFormulas.appendChild(card);
    });

    if (sc.callout) {
      elCallout.innerHTML = `<span class="callout-title">${sc.callout.title[L]}</span>${sc.callout.text[L]}`;
    } else {
      elCallout.innerHTML = "";
    }

    elControls.innerHTML = "";
    if (sc.buildControls) {
      sc.buildControls(elControls);
    }

    const polar = isPolarInteractiveScene(state.sceneIdx);
    elLegend.classList.toggle("hidden", !polar && state.sceneIdx !== 8);
    elCamHint.classList.toggle("hidden", !polar);
    elSandbox.classList.toggle("hidden", state.sceneIdx !== 11);

    btnPrev.disabled = state.sceneIdx === 0;
    btnNext.disabled = state.sceneIdx === SCENES.length - 1;
    renderTimeline();
  }

  function goToScene(idx) {
    const clamped = Math.max(0, Math.min(SCENES.length - 1, idx));
    state.sceneIdx = clamped;
    state.sceneElapsed = 0;
    state.s9Timer = 0;
    cam.manual = false;
    hoveredPolarNumber = null;
    setTargetCameraForScene(clamped);
    renderSceneSidebar();
  }

  btnPrev.onclick = () => goToScene(state.sceneIdx - 1);
  btnNext.onclick = () => goToScene(state.sceneIdx + 1);
  btnReplay.onclick = () => {
    state.sceneElapsed = 0;
    state.s9Timer = 0;
  };

  function toggleAutoPlay() {
    state.autoPlay = !state.autoPlay;
    btnPlay.classList.toggle("active", state.autoPlay);
    playIcon.textContent = state.autoPlay ? "⏸" : "▶";
    playLabel.textContent = state.autoPlay ? tr().pause : tr().autoPlay;
  }
  btnPlay.onclick = toggleAutoPlay;

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.onclick = () => {
      state.speed = parseFloat(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.onclick = () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSceneSidebar();
    };
  });

  btnTheme.onclick = () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
    themeLabel.textContent = currentTheme === "dark" ? tr().themeToLight : tr().themeToDark;
  };

  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      if (state.sceneIdx < SCENES.length - 1) goToScene(state.sceneIdx + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (state.sceneIdx > 0) goToScene(state.sceneIdx - 1);
    } else if (e.key === "r" || e.key === "R") {
      state.sceneElapsed = 0;
      state.s9Timer = 0;
    } else if (e.key === "p" || e.key === "P") {
      toggleAutoPlay();
    }
  });

  canvas.addEventListener("mousedown", (e) => {
    if (!isPolarInteractiveScene(state.sceneIdx)) return;
    cam.dragging = true;
    cam.manual = true;
    cam.lastMouseX = e.clientX;
    cam.lastMouseY = e.clientY;
  });

  window.addEventListener("mouseup", () => {
    cam.dragging = false;
  });

  window.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseScreen.x = e.clientX - rect.left;
    mouseScreen.y = e.clientY - rect.top;
    mouseScreen.inside =
      mouseScreen.x >= 0 && mouseScreen.x <= rect.width && mouseScreen.y >= 0 && mouseScreen.y <= rect.height;

    if (cam.dragging) {
      const dx = e.clientX - cam.lastMouseX;
      const dy = e.clientY - cam.lastMouseY;
      cam.x += dx;
      cam.y += dy;
      cam.targetX = cam.x;
      cam.targetY = cam.y;
      cam.lastMouseX = e.clientX;
      cam.lastMouseY = e.clientY;
    }
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!isPolarInteractiveScene(state.sceneIdx)) return;
      e.preventDefault();
      cam.manual = true;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const wBefore = screenToWorld(mx, my);

      const factor = Math.pow(1.1, -e.deltaY / 100);
      cam.scale = Math.max(0.1, Math.min(4.0, cam.scale * factor));
      cam.targetScale = cam.scale;

      const wAfter = screenToWorld(mx, my);
      cam.x += (wAfter.x - wBefore.x) * cam.scale;
      cam.y += (wAfter.y - wBefore.y) * cam.scale;
      cam.targetX = cam.x;
      cam.targetY = cam.y;
    },
    { passive: false }
  );

  (function initSandboxUI() {
    const cbWrap = document.getElementById("sb-checkboxes");
    GROUP_LABELS.forEach((lbl, idx) => {
      const label = document.createElement("label");
      label.className = "sb-cb";
      label.style.color = THEMES.dark.groups[idx];
      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = true;
      input.onchange = () => {
        state.sbChecks[idx] = input.checked;
      };
      label.appendChild(input);
      label.appendChild(document.createTextNode(lbl));
      cbWrap.appendChild(label);
    });

    const ringsInput = document.getElementById("sb-rings");
    const ringsVal = document.getElementById("sb-rings-val");
    const maxNumEl = document.getElementById("sb-maxnum");
    ringsInput.oninput = () => {
      state.sbRings = parseInt(ringsInput.value, 10);
      ringsVal.textContent = String(state.sbRings);
      maxNumEl.textContent = String(state.sbRings * 6);
      if (!cam.manual) setTargetCameraForScene(11);
    };

    document.getElementById("sb-reset-view").onclick = () => {
      cam.manual = false;
      state.sbLockedTrace = null;
      setTargetCameraForScene(11);
    };

    const traceInput = document.getElementById("sb-trace-num");
    document.getElementById("sb-trace-go").onclick = () => {
      const v = parseInt(traceInput.value, 10);
      if (v >= 1) {
        state.sbLockedTrace = v;
      }
    };
    document.getElementById("sb-trace-clear").onclick = () => {
      state.sbLockedTrace = null;
    };
  })();

  // =========================================================
  // 9. 60 FPS ANIMATION LOOP
  // =========================================================
  const AUTO_ADVANCE_SECONDS = 9.0;
  let lastFrameTime = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    state.globalTime += dt * state.speed;
    state.sceneElapsed += dt * state.speed;

    if (state.autoPlay && state.sceneElapsed >= AUTO_ADVANCE_SECONDS) {
      if (state.sceneIdx < SCENES.length - 1) {
        goToScene(state.sceneIdx + 1);
      } else {
        toggleAutoPlay();
      }
    }

    if (!cam.manual) {
      setTargetCameraForScene(state.sceneIdx);
      const k = 1 - Math.exp(-8 * dt);
      cam.x = lerp(cam.x, cam.targetX, k);
      cam.y = lerp(cam.y, cam.targetY, k);
      cam.scale = lerp(cam.scale, cam.targetScale, k);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);

    SCENES[state.sceneIdx].draw(dt);

    requestAnimationFrame(frame);
  }

  resizeCanvas();
  new ResizeObserver(() => resizeCanvas()).observe(canvas.parentElement);
  goToScene(0);
  cam.scale = cam.targetScale;
  requestAnimationFrame(frame);
})();
