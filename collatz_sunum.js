(function () {
  "use strict";

  // =========================================================
  // 1. RENK PALETİ VE TEMA YÖNETİMİ
  // =========================================================
  const THEMES = {
    dark: {
      bgCanvas: "#0f141c",
      bgPanel: "#161d27",
      bgCard: "#131923",
      gridLine: "rgba(154, 167, 184, 0.11)",
      gridLineStrong: "rgba(154, 167, 184, 0.22)",
      boxFill: "#18202c",
      boxBorder: "#34445c",
      boxHover: "#e2a856",
      boxHoverText: "#10151d",
      textPrimary: "#e6edf3",
      textSecondary: "#9aa7b8",
      textMuted: "#6c7a8d",
      accent: "#e2a856",
      danger: "#e06c75",
      dimmedAlpha: 0.2,
      groups: [
        "#e07a6f", // G1: 6n+1 (Tek)
        "#5fb38e", // G2: 6n+2 (Çift)
        "#6ba3d6", // G3: 6n+3 (Tek)
        "#e2a856", // G4: 6n+4 (Merkez Çift)
        "#b084cc", // G5: 6n+5 (Tek)
        "#5cb8bd"  // G6: 6n+6 (Geçici Çift)
      ]
    },
    light: {
      bgCanvas: "#f5f2eb",
      bgPanel: "#fdfcf9",
      bgCard: "#f7f4ec",
      gridLine: "rgba(75, 85, 99, 0.12)",
      gridLineStrong: "rgba(75, 85, 99, 0.24)",
      boxFill: "#ffffff",
      boxBorder: "#c4bcb0",
      boxHover: "#c47d1e",
      boxHoverText: "#ffffff",
      textPrimary: "#1f2937",
      textSecondary: "#4b5563",
      textMuted: "#6b7280",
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

  let currentTheme = "dark";
  function pal() {
    return THEMES[currentTheme];
  }

  // =========================================================
  // 2. MATEMATİKSEL YARDIMCI FONKSİYONLAR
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
    return ((x - 1) % 6 + 6) % 6; // 0..5 -> G1..G6
  }

  function ringIndexOf(x) {
    return Math.floor((x - 1) / 6); // n >= 0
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
  // 3. EASING, GEOMETRİ VE ÇİZİM İLKEL FONKSİYONLARI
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

  // 6LegStart.p5js'ten ilham alan kutupsal halka koordinatları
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

  // 6LegStart.p5js'teki perp() fonksiyonu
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

  // De Casteljau ile progress [0..1] arası pürüzsüz eğri oku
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

    // Kısmi Bézier kontrol noktası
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

    // Ok ucu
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

    // Opsiyonel akan enerji noktası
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

  // 6LegStart.p5js'teki yön seçici (göz yormayan düzenli kavis)
  function getPolarArrowDir(x, nextX) {
    const l = (x - 1) % 6;
    const cl = (nextX - 1) % 6;
    const flip = [-1, 1, -1, -1, 1, -1];
    let dir = ((cl % 2) * 2 - 1) * flip[cl];
    if (l === 5 || l === 1) dir *= -1;
    return dir;
  }

  // =========================================================
  // 4. TUVAL, KAMERA VE ETKİLEŞİM DURUMU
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
    return [3, 4, 5, 6, 7, 9, 11].includes(idx); // 0-tabanlı: Sahne 4,5,6,7,8,10,12
  }

  function computeFitScale(ringCount, paddingFactor = 0.84) {
    const maxR = BASE_RING_RADIUS * ringCount + 48;
    const minDim = Math.min(viewW, viewH) / 2;
    return Math.max(0.12, Math.min(2.2, (minDim * paddingFactor) / maxR));
  }

  // =========================================================
  // 5. SAHNE DURUMLARI VE ETKİLEŞİM PARAMETRELERİ
  // =========================================================
  const state = {
    sceneIdx: 0,
    sceneElapsed: 0,
    globalTime: 0,
    autoPlay: false,
    speed: 1,
    // Sahne 1
    s1Start: 7,
    // Sahne 5 filtre: 'all' | 'g2' | 'g4'
    s5Filter: "all",
    // Sahne 7 filtre: 'all' | 'g1' | 'g3' | 'g5'
    s7Filter: "all",
    // Sahne 9 token simülatörü
    s9Start: 15,
    s9Seq: collatzTrajectory(15),
    s9Timer: 0,
    // Sahne 11 Phi(k) grafiği
    s11K: 13,
    // Sahne 12 Sandbox
    sbRings: 12,
    sbChecks: [true, true, true, true, true, true],
    sbTraceNum: 27,
    sbLockedTrace: null
  };

  // =========================================================
  // 6. KUTUPSAL HALKA ÇİZİM YARDIMCILARI (Slayt 3-16)
  // =========================================================
  function drawPolarGridAndBoxes(ringCount, opts = {}) {
    const P = pal();
    const fadeGroups = opts.fadeGroups || [];
    const activeGroups = opts.activeGroups || null; // null = hepsi aktif
    const staggerMs = opts.staggerMs || 0; // 6LegStart.p5js görünüm zamanı
    const elapsedMs = state.sceneElapsed * 1000;
    const customBoxColorFn = opts.customBoxColorFn || null;
    const highlightNumbers = opts.highlightNumbers || null;
    const showRingGuides = opts.showRingGuides !== false;

    const wm = mouseScreen.inside ? screenToWorld(mouseScreen.x, mouseScreen.y) : { x: 1e9, y: 1e9 };
    hoveredPolarNumber = null;

    // Eşmerkezli daireler ve 6 ışın çizgisi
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
      // 6 ışın çizgisi ve grup etiketleri
      for (let g = 0; g < 6; g++) {
        const ang = -Math.PI / 2 + g * (Math.PI / 3);
        const isFaded = fadeGroups.includes(g);
        ctx.strokeStyle = hexToRgba(P.groups[g], isFaded ? 0.12 : 0.25);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * maxR, Math.sin(ang) * maxR);
        ctx.stroke();

        // Işın ucu etiketi
        const lx = Math.cos(ang) * (maxR + 24);
        const ly = Math.sin(ang) * (maxR + 24);
        ctx.font = "600 13px 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = hexToRgba(P.groups[g], isFaded ? 0.32 : 0.95);
        ctx.fillText(GROUP_LABELS[g], lx, ly);
      }
      ctx.restore();
    }

    // Sayı kutuları (6LegStart.p5js düzeni)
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

        drawRoundedRect(ctx, -half, -half, BOX_SIZE, BOX_SIZE, 6);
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
          ctx.strokeStyle = hexToRgba(borderColor, isHighlighted ? 1 : 0.72);
          ctx.stroke();
        }

        ctx.font = `${isHover || isHighlighted ? "700" : "600"} 13px 'Segoe UI', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = isHover ? P.boxHoverText : P.textPrimary;
        // 6LegStart.p5js'teki gibi fare üzerine gelince halka indeksi n göster
        const label = isHover ? `n=${c}` : String(num);
        ctx.fillText(label, 0, 1);
        ctx.restore();
      }
    }
  }

  function drawPolarHoverTrace(startNum) {
    const P = pal();
    const seq = collatzTrajectory(startNum, 250);
    // Önce yol üzerindeki kutuları (ekran dışıysa da) küçük rozetlerle destekle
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

    // Düğümler
    for (let idx = 0; idx < seq.length; idx++) {
      const num = seq[idx];
      const pos = getNumberPos(num);
      const g = groupIndexOf(num);
      ctx.save();
      drawRoundedRect(ctx, pos.x - 17, pos.y - 17, 34, 34, 6);
      ctx.fillStyle = idx === 0 ? P.accent : P.bgPanel;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = idx === 0 ? P.accent : P.groups[g];
      ctx.stroke();

      ctx.font = "700 12px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = idx === 0 ? P.boxHoverText : P.textPrimary;
      ctx.fillText(String(num), pos.x, pos.y + 1);
      ctx.restore();
    }
  }

  // =========================================================
  // 7. 12 SAHNELİK ANİMASYON SENARYOSU (İspata %100 Sadık)
  // =========================================================
  const SCENES = [
    // -------------------------------------------------------
    // SAHNE 1: Collatz Sanısının Temeli
    // -------------------------------------------------------
    {
      id: 1,
      tag: "TEMEL KAVRAM",
      ref: "Tanım 1.1",
      title: "Collatz Sanısı: 3x+1 ve x/2 Dinamiği",
      body: `
        <p>Herhangi bir pozitif tam sayı <strong>x ∈ ℤ⁺</strong> ile başlayın ve şu iki kuralı yineleyin:</p>
        <p>• Sayı <strong>tek</strong> ise 3 ile çarpıp 1 ekleyin (<strong>3x + 1</strong>).<br/>
           • Sayı <strong>çift</strong> ise ikiye bölün (<strong>x / 2</strong>).</p>
        <p><strong>Sanı:</strong> Başlangıç sayısı ne olursa olsun, yörünge sonlu adımda daima <strong>4 → 2 → 1</strong> döngüsüne ulaşır.</p>
      `,
      formulas: [
        {
          label: "Tanım 1.1 — Collatz Fonksiyonu C(x)",
          html: `
            <div class="math-row">
              <span>C(x) = { 3x + 1 &nbsp;(x tek), &nbsp; <span class="frac"><span class="num">x</span><span class="den">2</span></span> &nbsp;(x çift) }</span>
            </div>
          `
        }
      ],
      callout: {
        title: "Temel Soru",
        text: "3x + 1 adımı sayıyı büyütürken x / 2 küçültür. Tüm pozitif tam sayıların sonsuza kaçmadan veya başka bir döngüye girmeden 1'e ineceğini nasıl yapısal olarak inceleyebiliriz?"
      },
      buildControls(container) {
        const label = document.createElement("div");
        label.className = "sub-ctrl-label";
        label.textContent = "Örnek Yörünge Seç (x):";
        container.appendChild(label);

        const row = document.createElement("div");
        row.className = "pill-row";
        [7, 6, 11, 27].forEach((val) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pill-btn" + (state.s1Start === val ? " active" : "");
          btn.textContent = `x = ${val}`;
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
        const seq = collatzTrajectory(state.s1Start);
        const maxVal = Math.max(...seq);
        const padL = 72, padR = 54, padT = 84, padB = 76;
        const plotW = viewW - padL - padR;
        const plotH = viewH - padT - padB;

        ctx.save();
        // Başlık
        ctx.font = "700 17px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "left";
        ctx.fillText(`x₀ = ${state.s1Start} Yörüngesi (${seq.length - 1} adım · Tepe değer: ${maxVal})`, padL, 38);

        // Yatay kılavuz çizgileri
        const ticks = 4;
        for (let i = 0; i <= ticks; i++) {
          const y = padT + (plotH * i) / ticks;
          const v = Math.round(maxVal * (1 - i / ticks));
          ctx.strokeStyle = P.gridLine;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(viewW - padR, y);
          ctx.stroke();

          ctx.font = "500 11px 'Segoe UI', sans-serif";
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

        // Parçalı renkli çizgiler (yukarı = 3x+1 turuncu/mercan, aşağı = x/2 yeşil/mavi)
        for (let i = 0; i < pts.length - 1; i++) {
          const segP = clamp01(floatIdx - i);
          if (segP <= 0) break;
          const a = pts[i];
          const b = pts[i + 1];
          const isUp = b.val > a.val;
          const col = isUp ? P.groups[0] : P.groups[1];

          ctx.strokeStyle = col;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(lerp(a.x, b.x, segP), lerp(a.y, b.y, segP));
          ctx.stroke();
        }

        // Düğümler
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
            ctx.font = "600 11.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "center";
            ctx.fillText(String(pt.val), pt.x, isTrough ? pt.y + 17 : pt.y - 13);
          }
          ctx.restore();
        }

        // 4 -> 2 -> 1 döngü rozeti
        if (prog > 0.92) {
          const a = clamp01((prog - 0.92) / 0.08);
          ctx.save();
          ctx.globalAlpha = a;
          const bx = viewW - padR - 210;
          const by = padT + 14;
          drawRoundedRect(ctx, bx, by, 200, 44, 9);
          ctx.fillStyle = P.bgPanel;
          ctx.fill();
          ctx.strokeStyle = P.accent;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          ctx.font = "700 13px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.accent;
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("Temel Döngü: 4 → 2 → 1 → 4", bx + 100, by + 22);
          ctx.restore();
        }

        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 2: Ters Collatz Ağacı ve Kısır 3k Dalları (Slayt 1)
    // -------------------------------------------------------
    {
      id: 2,
      tag: "TERS AĞAÇ ANALİZİ",
      ref: "Slayt 1 · Lemma 1.3 & Sonuç 1.4",
      title: "Ters Öncül Kısıtları ve Kısır 3k Dalları",
      body: `
        <p>Problemi tersten, yani <strong>1'den geriye doğru</strong> büyüyen bir ağaç olarak kuralım. Bir <strong>n</strong> sayısına tek adımda ulaşan iki aday öncül vardır:</p>
        <p>• <strong>Çift Öncül:</strong> Ç = 2n (her n için daima geçerli).<br/>
           • <strong>Tek Öncül:</strong> T = (n − 1) / 3 (yalnızca tam sayı <strong>ve tek</strong> ise geçerli).</p>
        <p><strong>Kritik Bulgu:</strong> Örneğin n = 13 için (13 − 1) / 3 = <strong>4</strong> tam sayıdır ama <em>çifttir</em>; dolayısıyla geçersizdir! Ayrıca <strong>3k</strong> dalları (3-6-12…, 21-42-84…) asla yeni tek dal üretemez.</p>
      `,
      formulas: [
        {
          label: "Geçerli Tek Öncül Koşulu",
          html: `<div class="math-row">T = <span class="frac"><span class="num">n − 1</span><span class="den">3</span></span> ∈ 𝕋 &nbsp;⟺&nbsp; n ≡ 4 (mod 6)</div>`
        },
        {
          label: "Sonuç 1.4 — 3k Dallarının Kısırlığı",
          html: `<div class="math-row">2ʲ · 3s − 1 ≡ 2 (mod 3) &nbsp;⇒&nbsp; Tek öncül yok</div>`
        }
      ],
      callout: {
        title: "Neden Bazı Dallar Kısır Kalır?",
        text: "Slayt 1'deki ağaçta 10 → 3 → 6 → 12…(3k) ve 64 → 21 → 42 → 84…(3k) kolları 3'ün katı olduğu için sonsuza dek yalnızca ×2 ile büyür, hiçbir tek dal doğuramaz."
      },
      draw() {
        const P = pal();
        // Slayt 1'deki ağacın koordinatlandırılmış hali (merkezli normalize)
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
          // 16 -> 5 kolu
          { id: "5", x: 10, y: 15, lbl: "5", col: P.groups[4], t: 0.38 },
          { id: "10", x: 95, y: 15, lbl: "10", col: P.groups[3], t: 0.44 },
          { id: "20", x: 185, y: 15, lbl: "20", col: P.groups[1], t: 0.50 },
          { id: "40", x: 275, y: 15, lbl: "40", col: P.groups[3], t: 0.56 },
          // 10 -> 3 -> 6-12...(3k)
          { id: "3", x: 95, y: -75, lbl: "3", col: P.groups[2], t: 0.52 },
          { id: "3k1", x: 205, y: -75, lbl: "6 - 12 ... (3k)", w: 120, col: P.textMuted, t: 0.60 },
          // 40 -> 13 -> 26 -> 52 ve 13 -x-> 4
          { id: "13", x: 275, y: -75, lbl: "13", col: P.groups[0], t: 0.64 },
          { id: "26", x: 350, y: -75, lbl: "26", col: P.groups[1], t: 0.70 },
          { id: "52", x: 420, y: -75, lbl: "52", col: P.groups[3], t: 0.76 },
          { id: "bad4", x: 275, y: -165, lbl: "4 (Çift!)", w: 86, col: P.danger, t: 0.80, invalid: true },
          // 64 -> 21 -> 42-84...(3k)
          { id: "21", x: 200, y: 210, lbl: "21", col: P.groups[2], t: 0.55 },
          { id: "3k2", x: 325, y: 210, lbl: "42 - 84 ... (3k)", w: 126, col: P.textMuted, t: 0.64 }
        ];

        const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

        // İleri Collatz akış okları (Slayt 1'deki yönlere sadık)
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
          { a: "bad4", b: "13", lbl: "GEÇERSİZ", t: 0.82, invalid: true }
        ];

        const dur = 4.8;
        const pGlobal = state.sceneElapsed / dur;

        // Başlık rozeti
        ctx.font = "700 15px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textSecondary;
        ctx.textAlign = "left";
        ctx.fillText("Ters Collatz Ağacı (n ← Ç = 2n   |   n ← T = (n − 1) / 3)", -350, -210);

        for (const e of edges) {
          const ep = clamp01((pGlobal - e.t) / 0.1);
          if (ep <= 0) continue;
          const A = byId[e.a];
          const B = byId[e.b];
          drawAnimatedBezierArrow(
            ctx,
            A,
            B,
            0.01,
            ep,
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
            ctx.font = "600 10.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = e.invalid ? P.danger : P.textMuted;
            ctx.textAlign = "center";
            ctx.fillText(e.lbl, (A.x + B.x) / 2 + (e.invalid ? 40 : 0), (A.y + B.y) / 2 - 10);
            ctx.restore();
          }
        }

        for (const n of nodes) {
          const np = easeOutCubic((pGlobal - n.t) / 0.1);
          if (np <= 0) continue;
          const w = n.w || 44;
          const h = 34;
          ctx.save();
          ctx.globalAlpha = np;
          ctx.translate(n.x, n.y);
          ctx.scale(lerp(0.7, 1, np), lerp(0.7, 1, np));
          drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 7);
          ctx.fillStyle = n.invalid ? hexToRgba(P.danger, 0.18) : P.boxFill;
          ctx.fill();
          ctx.lineWidth = n.invalid ? 2 : 1.6;
          ctx.strokeStyle = n.col;
          ctx.stroke();

          ctx.font = "700 13px 'Segoe UI', sans-serif";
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
    // SAHNE 3: Mod 6 Ayrımı ve Tek Öncül Kriteri (Slayt 2)
    // -------------------------------------------------------
    {
      id: 3,
      tag: "MOD 6 ELEMESİ",
      ref: "Slayt 2 · Lemma 1.3",
      title: "1–36 Tablosunda Mod 6 Tek Öncül Kriteri",
      body: `
        <p>Slayt 2'de görüldüğü gibi, tüm sayıları 6 sütunlu mod 6 tablosuna dizdiğimizde <strong>(m − 1) mod 3 = 0</strong> koşulunu yalnızca <strong>6n + 1</strong> ve <strong>6n + 4</strong> sütunları sağlar.</p>
        <p>• <strong>6n + 1 sütunu:</strong> Bölüm <em>2k</em> (çift) olduğu için <strong>×</strong> ile elenir.<br/>
           • <strong>6n + 4 sütunu:</strong> Bölüm <em>2k + 1</em> (tek) olduğu için <strong>1, 3, 5, 7, 9, 11…</strong> biçiminde tüm tek sayıları üretir!</p>
      `,
      formulas: [
        {
          label: "Durum A (m = 6k + 1) — Elendi",
          html: `<div class="math-row"><span class="frac"><span class="num">(6k+1) − 1</span><span class="den">3</span></span> = 2k &nbsp;(çift ⇒ tek öncül değil)</div>`
        },
        {
          label: "Durum B (m = 6k + 4) — Bijeksiyon",
          html: `<div class="math-row">T = <span class="frac"><span class="num">(6k+4) − 1</span><span class="den">3</span></span> = 2k + 1 ∈ 𝕋</div>`
        }
      ],
      callout: {
        title: "Lemma 1.3 Sonucu",
        text: "Yalnızca G₄ (6k + 4) sınıfı geçerli tek öncüllere sahiptir ve T(6k+4) = 2k+1 eşlemesi tüm tek pozitif tam sayılarla birebir ve örtendir."
      },
      draw() {
        const P = pal();
        const t = state.sceneElapsed;
        const pTable = easeOutCubic(t / 1.1);
        const pMod3 = easeInOutCubic((t - 1.2) / 0.9);
        const pSplit = easeInOutCubic((t - 2.3) / 1.0);

        const cols = 6;
        const rows = 6;
        const cellW = Math.min(108, (viewW - 120) / 6);
        const cellH = Math.min(54, (viewH - 190) / 6);
        const startX = (viewW - cols * cellW) / 2;
        const startY = 108;

        ctx.save();
        ctx.font = "700 16px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "center";
        ctx.fillText("Pozitif Tam Sayıların (1..36) Mod 6 Öncül Sınıflandırması", viewW / 2, 42);

        // Sütun başlıkları
        for (let c = 0; c < 6; c++) {
          const cx = startX + c * cellW + cellW / 2;
          const isMod3 = c === 0 || c === 3;
          ctx.font = "700 13px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[c];
          ctx.fillText(`6n + ${c + 1}`, cx, startY - 22);

          if (pMod3 > 0 && isMod3) {
            ctx.save();
            ctx.globalAlpha = pMod3;
            ctx.font = "600 10.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = c === 0 && pSplit > 0.5 ? P.danger : P.groups[c];
            const sub =
              c === 0
                ? pSplit > 0.4 ? "(n−1)/3 = Çift (×)" : "(n−1) mod 3 = 0"
                : "(n−1)/3 = Tek (T)";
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
            const w = cellW - 10;
            const h = cellH - 10;

            let alpha = localP;
            let border = P.borderBox || P.groups[c];
            let bg = P.boxFill;
            let badge = c % 2 === 1 ? "Ç" : "T";
            let badgeCol = P.textMuted;

            if (pMod3 > 0 && c !== 0 && c !== 3) {
              alpha *= lerp(1, 0.32, pMod3);
            }
            if (c === 0) {
              if (pSplit > 0) {
                border = P.danger;
                bg = hexToRgba(P.danger, 0.1 * pSplit);
                badge = "× (çift)";
                badgeCol = P.danger;
              }
            } else if (c === 3) {
              if (pSplit > 0) {
                border = P.groups[3];
                bg = hexToRgba(P.groups[3], 0.16 * pSplit);
                badge = `T = ${2 * r + 1}`;
                badgeCol = P.groups[3];
              }
            }

            ctx.save();
            ctx.globalAlpha = alpha;
            drawRoundedRect(ctx, x, y, w, h, 8);
            ctx.fillStyle = bg;
            ctx.fill();
            ctx.lineWidth = (c === 3 && pSplit > 0) ? 2.2 : 1.3;
            ctx.strokeStyle = hexToRgba(border, 0.85);
            ctx.stroke();

            ctx.font = "700 15px 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "left";
            ctx.textBaseline = "middle";
            ctx.fillText(String(num), x + 10, y + h / 2);

            ctx.font = "700 11.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = badgeCol;
            ctx.textAlign = "right";
            ctx.fillText(badge, x + w - 9, y + h / 2);
            ctx.restore();
          }
        }

        if (pSplit > 0.5) {
          ctx.save();
          ctx.globalAlpha = clamp01((pSplit - 0.5) * 2);
          ctx.font = "600 13px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[3];
          ctx.textAlign = "center";
          ctx.fillText(
            "6n + 4 sütunu, tüm tek sayıları (1, 3, 5, 7, 9, 11, …) birebir üretir!",
            viewW / 2,
            startY + rows * cellH + 30
          );
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 4: Eşmerkezli Halka Geometrisi (Slayt 3 & 6LegStart)
    // -------------------------------------------------------
    {
      id: 4,
      tag: "KOORDİNAT SİSTEMİ",
      ref: "Slayt 3 · Tanım 2.1",
      title: "Mod 6 Eşmerkezli Halkalar Geometrisi",
      body: `
        <p>Çünkü ileri kural <strong>mod 2</strong>, ters öncül kuralı ise <strong>mod 3</strong> çalışır; doğal yapısal modül <strong>EKOK(2, 3) = 6</strong>'dır.</p>
        <p>Her <strong>x ∈ ℤ⁺</strong> sayısını halka (katman) indeksi <strong>n ∈ ℕ₀</strong> ve ışın indeksi <strong>r ∈ {1..6}</strong> ile kutupsal halkalara yerleştiriyoruz:</p>
        <p><strong>n = 0</strong> en iç halkadır (1..6). Merkeze doğru hareket etmek halka indeksi <strong>n</strong>'yi küçültmek demektir.</p>
      `,
      formulas: [
        {
          label: "Tanım 2.1 — Halka-Işın Parçalanışı",
          html: `<div class="math-row">x = 6n + r, &nbsp;&nbsp; ℤ⁺ = ⊔<sub>r=1..6</sub> G<sub>r</sub></div>`
        }
      ],
      callout: {
        title: "6LegStart Görselleştirmesi",
        text: "Kutuların üzerine fareyle geldiğinizde halka indeksi n görünür ve o sayının 1'e giden Collatz yörüngesi çizilir."
      },
      draw() {
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(6, { staggerMs: 1 });

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 5: Çift Sınıflar I — G2 (6n+2) ve G4 (6n+4) (Slayt 4-5)
    // -------------------------------------------------------
    {
      id: 5,
      tag: "ÇİFT İNDİRGEME I",
      ref: "Slayt 4–5 · Teorem 3.1",
      title: "Çift Sınıflar: G₂ (6n+2) ve G₄ (6n+4)",
      body: `
        <p>Çift sayılar ikiye bölündüğünde halka indeksi <strong>n ↦ ⌊n/2⌋</strong> şeklinde kesin olarak daralır. Ancak hedef ışın, <strong>n'nin paritesine</strong> (çift/tek) bağlıdır:</p>
        <p>• <strong>G₂ (6n + 2) → 3n + 1:</strong> n = 2k ise <strong>G₁ (6k+1)</strong>, n = 2k+1 ise <strong>G₄ (6k+4)</strong>.<br/>
           • <strong>G₄ (6n + 4) → 3n + 2:</strong> n = 2k ise <strong>G₂ (6k+2)</strong>, n = 2k+1 ise <strong>G₅ (6k+5)</strong>.</p>
      `,
      formulas: [
        {
          label: "G₂ (6n+2) / 2 = 3n + 1",
          cls: "g2",
          html: `<div class="math-row">n = 2k ⇒ 6k + 1 (G₁) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 4 (G₄)</div>`
        },
        {
          label: "G₄ (6n+4) / 2 = 3n + 2",
          cls: "g4",
          html: `<div class="math-row">n = 2k ⇒ 6k + 2 (G₂) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 5 (G₅)</div>`
        }
      ],
      callout: {
        title: "Halka Daralması",
        text: "Her çift adımda katman indeksi yarıya iner (n ≥ 1 için ⌊n/2⌋ < n); yani yörünge merkeze doğru çekilir."
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = "Gösterilen Çift Geçişler:";
        container.appendChild(lbl);

        const row = document.createElement("div");
        row.className = "pill-row";
        [
          { k: "all", txt: "Tümü (G₂ + G₄)" },
          { k: "g2", txt: "Yalnızca 6n+2" },
          { k: "g4", txt: "Yalnızca 6n+4" }
        ].forEach((opt) => {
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

        // Slayt 4 & 5 örnek okları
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
            ctx,
            getNumberPos(ar.a),
            getNumberPos(ar.b),
            ar.dir,
            p,
            P.groups[ar.g],
            { lineWidth: 2.3, pulseT: (state.globalTime * 0.7) % 1 }
          );
        }

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 6: Çift Sınıflar II — G6 ve Çift Alt-Grafı (Slayt 6-9)
    // -------------------------------------------------------
    {
      id: 6,
      tag: "ÇİFT İNDİRGEME II",
      ref: "Slayt 6–9 · Önerme 3.2",
      title: "G₆ (6n+6) İçe Büzülmesi ve Çift Alt-Grafı",
      body: `
        <p><strong>G₆ (6n + 6)</strong> sınıfı çift alt-graf içinde tamamen izoledir: G₂ ve G₄ ile hiçbir yönde bağlantısı yoktur.</p>
        <p>• <strong>n = 2k + 1 (tek halka):</strong> G₆ içinde merkeze büzülür (36 → 18 → 9? hayır: 24 → 12 → 6).<br/>
           • <strong>n = 2k (çift halka):</strong> G₃ (6k + 3) tek sınıfına çıkış yapar (6 → 3, 18 → 9, 30 → 15).</p>
        <p>Her çift sınıfın tek sınıflara çıkışı <strong>birebir</strong> ayrılmıştır: G₂→G₁, G₄→G₅, G₆→G₃.</p>
      `,
      formulas: [
        {
          label: "G₆ (6n+6) / 2 = 3n + 3",
          cls: "g6",
          html: `<div class="math-row">n = 2k ⇒ 6k + 3 (G₃) &nbsp;|&nbsp; n = 2k+1 ⇒ 6k + 6 (G₆)</div>`
        }
      ],
      callout: {
        title: "Önerme 3.2 — Sonlu Çıkış",
        text: "n₀ + 1 = 2ʳ·u (u tek) ise G₆ içindeki herhangi bir sayı tam r adımda mutlaka G₃'e çıkar; G₆ içinde sonsuza dek kalamaz."
      },
      draw() {
        const P = pal();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(6, { activeGroups: [5, 2, 1, 3] });

        // G6 okları (Slayt 6 & 7)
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
            ctx,
            getNumberPos(ar.a),
            getNumberPos(ar.b),
            ar.dir,
            p,
            P.groups[5],
            { lineWidth: 2.4, pulseT: (state.globalTime * 0.7) % 1 }
          );
        }

        // Arka planda G2 <-> G4 silik referans okları
        const refArrows = [
          [4, 2, 1], [16, 8, 1], [28, 14, 1], [8, 4, 1], [20, 10, 1], [32, 16, 1]
        ];
        for (const [a, b, dir] of refArrows) {
          drawAnimatedBezierArrow(
            ctx,
            getNumberPos(a),
            getNumberPos(b),
            dir,
            1,
            P.groups[1],
            { lineWidth: 1.4, alpha: 0.28 }
          );
        }

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();

        // Sağ alt köşede Slayt 8-9 Özet Alt-Grafı
        const cardW = 248, cardH = 152;
        const cx = viewW - cardW - 18;
        const cy = viewH - cardH - 16;
        const pCard = easeOutCubic((state.sceneElapsed - 1.2) / 0.7);
        if (pCard > 0) {
          ctx.save();
          ctx.globalAlpha = pCard;
          drawRoundedRect(ctx, cx, cy, cardW, cardH, 10);
          ctx.fillStyle = hexToRgba(P.bgPanel, 0.92);
          ctx.fill();
          ctx.strokeStyle = P.borderBox || P.gridLineStrong;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.font = "700 11.5px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textSecondary;
          ctx.textAlign = "left";
          ctx.fillText("Çift → Tek Ayrık Çıkış Kapıları", cx + 12, cy + 18);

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
            drawRoundedRect(ctx, mn.x - 24, mn.y - 13, 48, 26, 5);
            ctx.fillStyle = P.boxFill;
            ctx.fill();
            ctx.strokeStyle = mn.col;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.font = "700 10.5px 'Segoe UI', sans-serif";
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
    // SAHNE 7: Tek Sınıfların Evrensel G4 Hunilemesi (Slayt 10-12)
    // -------------------------------------------------------
    {
      id: 7,
      tag: "EVRENSEL HÜNİLEME",
      ref: "Slayt 10–12 · Teorem 4.1",
      title: "Tüm Tek Sınıfların G₄ (6k+4) Kapısına Akışı",
      body: `
        <p>Şimdi 3 tek sınıfın (<strong>G₁, G₃, G₅</strong>) <strong>3x + 1</strong> altında nereye gittiğine bakalım. Sonuç çarpıcıdır: <strong>Üçü de istisnasız G₄ (6k+4) sınıfına akar!</strong></p>
        <p>Dahası, hedef katman indeksi <strong>k</strong>'nın mod 3 değerlerine göre G₄'ü boşluksuz ve çakışmasız (bijektif) biçimde doldururlar:</p>
        <p>• <strong>G₁ (6n+1)</strong> → k = 3n (mod 3 ≡ 0)<br/>
           • <strong>G₃ (6n+3)</strong> → k = 3n+1 (mod 3 ≡ 1)<br/>
           • <strong>G₅ (6n+5)</strong> → k = 3n+2 (mod 3 ≡ 2)</p>
      `,
      formulas: [
        { label: "G₁ → G₄ (k = 3n)", cls: "g1", html: `<div class="math-row">3(6n+1) + 1 = 18n + 4 = 6(3n) + 4</div>` },
        { label: "G₃ → G₄ (k = 3n+1)", cls: "g3", html: `<div class="math-row">3(6n+3) + 1 = 18n + 10 = 6(3n+1) + 4</div>` },
        { label: "G₅ → G₄ (k = 3n+2)", cls: "g5", html: `<div class="math-row">3(6n+5) + 1 = 18n + 16 = 6(3n+2) + 4</div>` }
      ],
      callout: {
        title: "Teorem 4.1 — Tam Bijeksiyon",
        text: "Hiçbir tek sayı G₂ veya G₆ sınıfına geçemez. C|_𝕋: G₁ ⊔ G₃ ⊔ G₅ → G₄ tam bir birebir ve örten eşlemedir."
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = "Tek Sınıf Filtresi:";
        container.appendChild(lbl);
        const row = document.createElement("div");
        row.className = "pill-row";
        [
          { k: "all", txt: "Üçü Birden" },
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

        // G4 üzerindeki kutuları mod 3 kaynak rengiyle çerçevele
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
          flows.push(
            { a: 1, b: 4, g: 0, dir: 1, t: 0.0 },
            { a: 7, b: 22, g: 0, dir: 1, t: 0.25 },
            { a: 13, b: 40, g: 0, dir: 1, t: 0.5 }
          );
        }
        if (state.s7Filter === "all" || state.s7Filter === "g3") {
          flows.push(
            { a: 3, b: 10, g: 2, dir: 1, t: 0.15 },
            { a: 9, b: 28, g: 2, dir: 1, t: 0.4 },
            { a: 15, b: 46, g: 2, dir: 1, t: 0.65 }
          );
        }
        if (state.s7Filter === "all" || state.s7Filter === "g5") {
          flows.push(
            { a: 5, b: 16, g: 4, dir: -1, t: 0.3 },
            { a: 11, b: 34, g: 4, dir: -1, t: 0.55 },
            { a: 17, b: 52, g: 4, dir: -1, t: 0.8 }
          );
        }

        for (const f of flows) {
          const p = easeInOutCubic((state.sceneElapsed - f.t) / 0.85);
          if (p <= 0) continue;
          drawAnimatedBezierArrow(
            ctx,
            getNumberPos(f.a),
            getNumberPos(f.b),
            f.dir,
            p,
            P.groups[f.g],
            { lineWidth: 2.5, pulseT: (state.globalTime * 0.75) % 1 }
          );
        }

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 8: 3'ün Katlarının Kalıcı Elenmesi (Slayt 13)
    // -------------------------------------------------------
    {
      id: 8,
      tag: "GEÇİCİ BÖLGE ELEMESİ",
      ref: "Slayt 13 · Teorem 5.1",
      title: "3'ün Katlarının (G₆ ∪ G₃) Kalıcı Olarak Terki",
      body: `
        <p>Tüm çift ve tek geçişleri bir araya getirdiğimizde kritik bir asimetri ortaya çıkar:</p>
        <p>• <strong>G₆ (6n+6)</strong> sınıfına dışarıdan <em>hiçbir</em> ok gelmez.<br/>
           • <strong>G₃ (6n+3)</strong> sınıfına yalnızca G₆'dan ok gelir.</p>
        <p>Dolayısıyla 3'ün katı bir sayıdan başlayan her yörünge, sonlu adımda <strong>G₆ → G₃ → G₄</strong> üzerinden merkez kapıya akar ve bir daha <strong>asla</strong> 3'ün katlarına dönemez!</p>
      `,
      formulas: [
        {
          label: "Kapalı Çekirdek Alt-Sistemi",
          html: `<div class="math-row">C({ G₁, G₂, G₄, G₅ }) ⊆ { G₁, G₂, G₄, G₅ }</div>`
        },
        {
          label: "Çıkış Süresi (2-Adik Değerleme)",
          html: `<div class="math-row">n₀ + 1 = 2ʳ·u &nbsp;⇒&nbsp; r+1 adımda G₄'e giriş</div>`
        }
      ],
      callout: {
        title: "Teorem 5.1 (1) — Döngü İmkansızlığı",
        text: "Tüm tam sayıların üçte birini oluşturan G₃ ∪ G₆ bölgesi geçicidir (transient); burada hiçbir Collatz döngüsü var olamaz."
      },
      draw() {
        const P = pal();
        const drainPhase = easeInOutCubic((state.sceneElapsed - 1.6) / 1.4);

        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        // Geçici bölge kama vurgusu (G3 ve G6 ışınları solarken)
        drawPolarGridAndBoxes(8, {
          fadeGroups: drainPhase > 0.4 ? [2, 5] : []
        });

        // Çekirdek akış okları (1..36 içinde)
        const coreNumbers = [];
        for (let x = 1; x <= 36; x++) {
          const g = groupIndexOf(x);
          if (g !== 2 && g !== 5) coreNumbers.push(x);
        }
        for (const x of coreNumbers) {
          const nx = collatzNext(x);
          if (nx > 48) continue;
          const g = groupIndexOf(x);
          drawAnimatedBezierArrow(
            ctx,
            getNumberPos(x),
            getNumberPos(nx),
            getPolarArrowDir(x, nx),
            clamp01(state.sceneElapsed / 1.2),
            P.groups[g],
            { lineWidth: 1.7, alpha: lerp(0.5, 0.82, drainPhase) }
          );
        }

        // G6 -> G3 -> G4 boşaltma animasyonu
        const transientArrows = [
          [36, 18], [24, 12], [12, 6], [6, 3], [18, 9], [30, 15],
          [3, 10], [9, 28], [15, 46]
        ];
        for (const [a, b] of transientArrows) {
          const g = groupIndexOf(a);
          const alpha = lerp(0.95, 0.25, drainPhase);
          drawAnimatedBezierArrow(
            ctx,
            getNumberPos(a),
            getNumberPos(b),
            getPolarArrowDir(a, b),
            clamp01(state.sceneElapsed / 1.0),
            P.groups[g],
            {
              lineWidth: 2.3,
              alpha,
              pulseT: drainPhase < 0.9 ? (state.globalTime * 1.1) % 1 : undefined
            }
          );
        }

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();

        if (drainPhase > 0.35) {
          ctx.save();
          ctx.globalAlpha = clamp01((drainPhase - 0.35) / 0.45);
          const bx = 18, by = 18;
          drawRoundedRect(ctx, bx, by, 265, 52, 9);
          ctx.fillStyle = hexToRgba(P.bgPanel, 0.92);
          ctx.fill();
          ctx.strokeStyle = P.groups[5];
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.font = "700 12px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.groups[5];
          ctx.textAlign = "left";
          ctx.fillText("G₆ ∪ G₃: Geçici Bölge (Giriş Yok)", bx + 12, by + 20);
          ctx.font = "500 11.5px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textSecondary;
          ctx.fillText("Çekirdek {G₄, G₂, G₁, G₅} kendi içine kapalıdır.", bx + 12, by + 39);
          ctx.restore();
        }
      }
    },

    // -------------------------------------------------------
    // SAHNE 9: Tam Kapalı Durum Geçiş Otomatı (Slayt 14)
    // -------------------------------------------------------
    {
      id: 9,
      tag: "DURUM GEÇİŞ OTOMATI",
      ref: "Slayt 14 · Teorem 5.1 (2)",
      title: "G₄ Merkez Kavşaklı Kapalı Otomat",
      body: `
        <p>Slayt 14'ün tam şeması: Tüm pozitif tam sayıların dinamiği, merkezinde <strong>G₄ (6n+4)</strong> kavşağının durduğu sonlu bir durum otomatına dönüşür.</p>
        <p>Sağdaki canlı simülatörden bir başlangıç sayısı seçin ve <strong>akış jetonunun</strong> hangi sınıflardan geçerek <strong>4 → 2 → 1 → 4</strong> döngüsüne indiğine bakın.</p>
        <p><strong>Teorem 5.1 (2):</strong> G₄ düğümü çıkarıldığında kalan {G₁, G₂, G₅} alt-grafı çevrimsizdir; yani <em>her döngü G₄'ten geçmek zorundadır.</em></p>
      `,
      formulas: [
        {
          label: "Baskın Düğüm (Dominator) Özelliği",
          html: `<div class="math-row">{G₁, G₂, G₅} üzerinde tek kenar G₂ → G₁ (çevrim yok!)</div>`
        }
      ],
      callout: {
        title: "Canlı Jeton İzleyici",
        text: "Aşağıdan bir sayı seçin; jeton mevcut değer x, sınıf G_r ve katman indeksi n'yi güncelleyerek durumlar arası yolculuk yapar."
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = "Otomatta Jeton Yürüt (Başlangıç x):";
        container.appendChild(lbl);

        const row = document.createElement("div");
        row.className = "pill-row";
        [12, 7, 15, 27].forEach((val) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s9Start === val ? " active" : "");
          b.textContent = `x = ${val}`;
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
        state.s9Timer += dt * state.speed;

        const w = viewW, h = viewH;
        const cx = w / 2, cy = h / 2;

        // Slayt 14 düğüm yerleşimi
        const G4 = { id: 3, x: cx, y: cy - 135, w: 256, h: 100, col: P.groups[3] };
        const G2 = { id: 1, x: cx - 250, y: cy - 125, w: 158, h: 72, col: P.groups[1] };
        const G1 = { id: 0, x: cx - 190, y: cy + 50, w: 152, h: 66, col: P.groups[0] };
        const G3 = { id: 2, x: cx, y: cy + 50, w: 152, h: 66, col: P.groups[2] };
        const G5 = { id: 4, x: cx + 210, y: cy + 50, w: 152, h: 66, col: P.groups[4] };
        const G6 = { id: 5, x: cx, y: cy + 195, w: 170, h: 72, col: P.groups[5] };

        const nodesByGroup = [G1, G2, G3, G4, G5, G6];

        // Kenarlar
        const pIntro = clamp01(state.sceneElapsed / 0.9);
        const edges = [
          { from: G4, to: G2, dir: -0.7, lbl: "n = 2k", col: P.groups[3] },
          { from: G2, to: G4, dir: -0.7, lbl: "n = 2k+1", col: P.groups[1] },
          { from: G2, to: G1, dir: 0.4, lbl: "n = 2k", col: P.groups[1] },
          { from: G1, to: G4, dir: -0.3, lbl: "k = 3n", col: P.groups[0] },
          { from: G3, to: G4, dir: 0.01, lbl: "k = 3n+1", col: P.groups[2] },
          { from: G4, to: G5, dir: -0.6, lbl: "n = 2k+1", col: P.groups[3] },
          { from: G5, to: G4, dir: -0.6, lbl: "k = 3n+2", col: P.groups[4] },
          { from: G6, to: G3, dir: 0.01, lbl: "n = 2k", col: P.groups[5] }
        ];

        for (const e of edges) {
          drawAnimatedBezierArrow(ctx, e.from, e.to, e.dir, pIntro, e.col, {
            startMargin: 46,
            endMargin: 48,
            lineWidth: 2.1,
            alpha: 0.72
          });
        }

        // G6 öz-döngüsü (n = 2k+1)
        ctx.save();
        ctx.strokeStyle = hexToRgba(P.groups[5], 0.78);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(G6.x + G6.w / 2 + 12, G6.y, 24, -Math.PI * 0.7, Math.PI * 0.7);
        ctx.stroke();
        ctx.font = "600 11px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.groups[5];
        ctx.textAlign = "left";
        ctx.fillText("n = 2k+1 (G₆ ↺)", G6.x + G6.w / 2 + 40, G6.y + 4);
        ctx.restore();

        // Düğümleri çiz
        function drawStateBox(node, title, sub1, sub2) {
          ctx.save();
          drawRoundedRect(ctx, node.x - node.w / 2, node.y - node.h / 2, node.w, node.h, 11);
          ctx.fillStyle = P.bgPanel;
          ctx.fill();
          ctx.lineWidth = node === G4 ? 2.4 : 1.7;
          ctx.strokeStyle = node.col;
          ctx.stroke();

          ctx.font = "700 15px 'Segoe UI', sans-serif";
          ctx.fillStyle = node.col;
          ctx.textAlign = "center";
          ctx.fillText(title, node.x, node.y - node.h / 2 + 22);

          if (sub1) {
            ctx.font = "600 11.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textSecondary;
            ctx.fillText(sub1, node.x, node.y + 4);
          }
          if (sub2) {
            ctx.font = "600 11.5px 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textMuted;
            ctx.fillText(sub2, node.x, node.y + 24);
          }
          ctx.restore();
        }

        drawStateBox(G4, "G₄ : 6n + 4  (MERKEZ KAVŞAK)", "Çıkan:  2n → G₂   |   2n+1 → G₅", "Gelen k:  3n (G₁) · 3n+1 (G₃) · 3n+2 (G₅)");
        drawStateBox(G2, "G₂ : 6n + 2", "2n → G₁   |   2n+1 → G₄");
        drawStateBox(G1, "G₁ : 6n + 1", "3x+1 → G₄(3n)");
        drawStateBox(G3, "G₃ : 6n + 3 (Geçici)", "3x+1 → G₄(3n+1)");
        drawStateBox(G5, "G₅ : 6n + 5", "3x+1 → G₄(3n+2)");
        drawStateBox(G6, "G₆ : 6n + 6 (Geçici)", "2n → G₃   |   2n+1 → G₆");

        // Canlı jeton yürütme (kutunun üst kenar rozetinde dolaşır, metni kapatmaz)
        const anchorPt = (node) => ({ x: node.x, y: node.y - node.h / 2 - 2 });
        const seq = state.s9Seq;
        const stepDur = 0.85;
        const totalSeq = seq.length;
        // Son 4 -> 2 -> 1 -> 4 döngüsünü sonsuz döndür
        const rawStep = state.s9Timer / stepDur;
        let idxA, frac;
        if (rawStep < totalSeq - 1) {
          idxA = Math.floor(rawStep);
          frac = easeInOutCubic(rawStep - idxA);
        } else {
          // 1 -> 4 -> 2 -> 1 döngüsü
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

        const valA = seq[idxA];
        const valB = seq[idxA + 1];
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
          ctx.font = "800 11px 'Segoe UI', sans-serif";
          ctx.fillStyle = "#11161d";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(f < 0.5 ? vA : vB), p.x, p.y + 1);
          ctx.restore();
        }

        function drawTokenHUD(val, nRing, gIdx, stepIdx, inCycle) {
          const bx = 20, by = 18;
          drawRoundedRect(ctx, bx, by, 305, 56, 9);
          ctx.fillStyle = hexToRgba(P.bgPanel, 0.94);
          ctx.fill();
          ctx.strokeStyle = P.groups[gIdx];
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.font = "700 12.5px 'Segoe UI', sans-serif";
          ctx.fillStyle = P.textPrimary;
          ctx.textAlign = "left";
          ctx.fillText(
            `Adım ${stepIdx}: x = ${val}  (${GROUP_LABELS[gIdx]}, n = ${nRing})`,
            bx + 12,
            by + 22
          );
          ctx.font = "500 11.5px 'Segoe UI', sans-serif";
          ctx.fillStyle = inCycle ? P.accent : P.textSecondary;
          ctx.fillText(
            inCycle ? "4 → 2 → 1 → 4 temel döngüsüne ulaşıldı!" : `Başlangıç x₀ = ${state.s9Start} · Hedef 1'e iniyor…`,
            bx + 12,
            by + 42
          );
        }
      }
    },

    // -------------------------------------------------------
    // SAHNE 10: Temel Halka (n=0) ve Bölüm Grafı Döngüsü (Slayt 15)
    // -------------------------------------------------------
    {
      id: 10,
      tag: "TEMEL HALKA DÖNGÜSÜ",
      ref: "Slayt 15 · Önerme 5.2",
      title: "Temel Halka (n = 0) ve 1 → 4 → 2 → 1 Döngüsü",
      body: `
        <p>Halka indeksi <strong>n = 0</strong> temel katmanına ({1, 2, 3, 4, 5, 6} altıgenine) veya bölüm grafına baktığımızda:</p>
        <p>• <strong>6 → 3 → 4</strong> ve <strong>5 → 4</strong> yolları doğrudan 4 numaralı köşede birleşir.<br/>
           • <strong>G₄(k) → G₂(k/2) → G₁(k/4) → G₄(3k/4)</strong> çevriminde katman indeksini koruyan tek çözüm <strong>3k/4 = k ⇔ k = 0</strong>'dır.</p>
      `,
      formulas: [
        {
          label: "Önerme 5.2 — Sabit Halka Denklemi",
          html: `<div class="math-row"><span class="frac"><span class="num">3k</span><span class="den">4</span></span> = k &nbsp;⟺&nbsp; k = 0 &nbsp;⇒&nbsp; 4 → 2 → 1 → 4</div>`
        }
      ],
      callout: {
        title: "Tek Kapalı Çevrim",
        text: "Temel katmanda kapalı kalan tek yörünge 4 → 2 → 1 → 4 döngüsüdür; tüm dış katmanlar bölüm grafında bu üçgene akar."
      },
      draw() {
        const P = pal();
        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(1, { highlightNumbers: new Set([1, 2, 4]) });

        // Slayt 15 okları
        const p1 = easeInOutCubic(state.sceneElapsed / 0.8);
        const p2 = easeInOutCubic((state.sceneElapsed - 0.6) / 0.8);
        const p3 = easeInOutCubic((state.sceneElapsed - 1.2) / 0.9);
        const pulse = (state.globalTime * 0.85) % 1;

        // 6 -> 3 -> 4 (ve 5 -> 4)
        drawAnimatedBezierArrow(ctx, getNumberPos(6), getNumberPos(3), 0.15, p1, P.groups[5], { lineWidth: 2.2 });
        drawAnimatedBezierArrow(ctx, getNumberPos(3), getNumberPos(4), 0.25, p2, P.groups[2], { lineWidth: 2.2 });
        drawAnimatedBezierArrow(ctx, getNumberPos(5), getNumberPos(4), -0.25, p2, P.groups[4], { lineWidth: 2.2 });

        // 1 -> 4 -> 2 -> 1 ana döngüsü
        drawAnimatedBezierArrow(ctx, getNumberPos(1), getNumberPos(4), 0.08, p3, P.groups[0], { lineWidth: 3.1, pulseT: pulse, pulseRadius: 3.8 });
        drawAnimatedBezierArrow(ctx, getNumberPos(4), getNumberPos(2), 0.28, p3, P.groups[3], { lineWidth: 3.1, pulseT: (pulse + 0.33) % 1, pulseRadius: 3.8 });
        drawAnimatedBezierArrow(ctx, getNumberPos(2), getNumberPos(1), 0.28, p3, P.groups[1], { lineWidth: 3.1, pulseT: (pulse + 0.66) % 1, pulseRadius: 3.8 });

        if (hoveredPolarNumber) {
          drawPolarHoverTrace(hoveredPolarNumber);
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 11: G4 İlk-Dönüş Operatörü Phi(k) ve Akademik Değerlendirme
    // -------------------------------------------------------
    {
      id: 11,
      tag: "İLK-DÖNÜŞ OPERATÖRÜ",
      ref: "Bölüm 6 · Φ(k) Analizi",
      title: "G₄ İlk-Dönüş Operatörü Φ(k) ve Akademik Durum",
      body: `
        <p>Her yörünge G₄(k) kapısından sonsuz kez geçmek zorunda olduğundan, G₄'ten ayrılıp G₄'e ilk dönüş adımlarını birleştirerek halka indeksi <strong>k ∈ ℕ₀</strong> üzerinde tek bir operatör elde ederiz:</p>
        <p>• <strong>k = 4j:</strong> Φ(4j) = 3j (<strong>×3/4</strong>, büzülme)<br/>
           • <strong>k = 4j+2:</strong> Φ(4j+2) = j (<strong>×1/4</strong>, güçlü büzülme)<br/>
           • <strong>k = 2m+1:</strong> Φ(2m+1) = 3m+2 (<strong>×3/2</strong>, genişleme)</p>
        <p>Dört mod 4 kolunun geometrik ortalama çarpanı <strong>(27/64)¹/⁴ ≈ 0.8059 &lt; 1</strong> olduğundan yörüngeler ortalama olarak k = 0'a çekilir.</p>
      `,
      formulas: [
        {
          label: "Bölüm 6.2 — İndirgenmiş Φ(k) Dinamiği",
          html: `<div class="math-row">Φ(k) = { 3k/4 (k≡0), &nbsp; (k−2)/4 (k≡2), &nbsp; (3k+1)/2 (k tek) }</div>`
        }
      ],
      callout: {
        title: "Kanıtlananlar ve Açık Koşul",
        text: "Mod 6 bölüm grafında tüm sınıflar kesin olarak 1→4→2→1'e kapanır ve 3k+3/6k+6 sınıfları kalıcı olarak elenir. Tam ℤ⁺ uzayında istisnasız yakınsama için tek kolun ardışık bileşkelerinin k ≥ 1 için döngü/kaçış üretmediğinin gösterilmesi gerekir."
      },
      buildControls(container) {
        const lbl = document.createElement("div");
        lbl.className = "sub-ctrl-label";
        lbl.textContent = "Φ(k) Yörüngesi Seç (G₄ İndeksi k):";
        container.appendChild(lbl);
        const row = document.createElement("div");
        row.className = "pill-row";
        [13, 4, 21, 9].forEach((kv) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "pill-btn" + (state.s11K === kv ? " active" : "");
          b.textContent = `k = ${kv} (x=${6 * kv + 4})`;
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
        const seq = phiTrajectory(state.s11K);
        const maxK = Math.max(4, ...seq);
        const padL = 72, padR = 54, padT = 92, padB = 82;
        const plotW = viewW - padL - padR;
        const plotH = viewH - padT - padB;

        ctx.save();
        ctx.font = "700 16.5px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textPrimary;
        ctx.textAlign = "left";
        ctx.fillText(`G₄ İndeksi k₀ = ${state.s11K} (x₀ = ${6 * state.s11K + 4}) için Φ(k) Yörüngesi`, padL, 40);

        ctx.font = "500 12.5px 'Segoe UI', sans-serif";
        ctx.fillStyle = P.textSecondary;
        ctx.fillText("Yeşil: k≡2 (×1/4) · Mavi: k≡0 (×3/4) · Mercan: k tek (×3/2) · Geometrik Ort: (27/64)^¼ ≈ 0.806 < 1", padL, 62);

        for (let i = 0; i <= 4; i++) {
          const y = padT + (plotH * i) / 4;
          const v = Math.round(maxK * (1 - i / 4));
          ctx.strokeStyle = P.gridLine;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(viewW - padR, y);
          ctx.stroke();

          ctx.font = "500 11px 'Segoe UI', sans-serif";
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
            ctx.font = "600 11px 'Segoe UI', sans-serif";
            ctx.fillStyle = P.textPrimary;
            ctx.textAlign = "center";
            ctx.fillText(String(pt.kVal), pt.x, pt.y - 13);
          }
          ctx.restore();
        }
        ctx.restore();
      }
    },

    // -------------------------------------------------------
    // SAHNE 12: Etkileşimli 6LegStart Halka Laboratuvarı (Slayt 16)
    // -------------------------------------------------------
    {
      id: 12,
      tag: "ETKİLEŞİMLİ LABORATUVAR",
      ref: "Slayt 16 · 6LegStart.p5js",
      title: "Eşmerkezli Halkalar Simülatörü",
      body: `
        <p><strong>6LegStart.p5js</strong> kodundaki eşmerkezli halka düzleminin tam etkileşimli sürümüdür (off-by-one hatası düzeltilmiş ve 1'den başlatılmıştır).</p>
        <p>• <strong>Fareyle sürükleyerek</strong> düzlemi kaydırabilir, <strong>tekerlekle</strong> imleç odaklı yakınlaştırabilirsiniz.<br/>
           • Bir kutunun <strong>üzerine geldiğinizde</strong> (veya sağdaki panelden sayı girdiğinizde) yalnızca o sayının 1'e giden tüm yolu parlar.</p>
      `,
      formulas: [
        {
          label: "Kutupsal Yerleşim (6LegStart)",
          html: `<div class="math-row">n = ⌊(x−1)/6⌋, &nbsp; r = (x−1) mod 6, &nbsp; θ = −π/2 + r·(π/3)</div>`
        }
      ],
      callout: {
        title: "İpucu",
        text: "Grup kutucuklarını açıp kapatarak tek tek kalan sınıflarının ok akışlarını gözlemleyebilirsiniz."
      },
      draw() {
        const P = pal();
        const maxNum = state.sbRings * 6;
        const activeTrace = hoveredPolarNumber || state.sbLockedTrace;

        ctx.save();
        ctx.translate(viewW / 2 + cam.x, viewH / 2 + cam.y);
        ctx.scale(cam.scale, cam.scale);

        drawPolarGridAndBoxes(state.sbRings, {
          fadeGroups: state.sbChecks.map((chk, idx) => (chk ? -1 : idx)).filter((v) => v >= 0)
        });

        // İzlenen sayı yoksa, seçili grupların tüm oklarını çiz (6LegStart.p5js mantığı)
        if (!activeTrace) {
          for (let x = 1; x <= maxNum; x++) {
            const g = groupIndexOf(x);
            if (!state.sbChecks[g]) continue;
            const nx = collatzNext(x);
            if (nx > maxNum) continue;
            drawAnimatedBezierArrow(
              ctx,
              getNumberPos(x),
              getNumberPos(nx),
              getPolarArrowDir(x, nx),
              1,
              P.groups[g],
              { lineWidth: 1.5, alpha: 0.65, headSize: 7.5 }
            );
          }
        } else {
          drawPolarHoverTrace(activeTrace);
        }
        ctx.restore();

        // Readout güncelle
        const readoutEl = document.getElementById("sb-readout");
        if (readoutEl) {
          if (activeTrace) {
            const seq = collatzTrajectory(activeTrace);
            const peak = Math.max(...seq);
            readoutEl.innerHTML = `<strong>x = ${activeTrace}</strong> · ${GROUP_LABELS[groupIndexOf(activeTrace)]} · halka <strong>n = ${ringIndexOf(activeTrace)}</strong><br/>Adım: <strong>${seq.length - 1}</strong> · Tepe: <strong>${peak}</strong>`;
          } else {
            readoutEl.textContent = "Kutuların üzerine gelin veya bir sayı girip İzle'ye basın.";
          }
        }
      }
    }
  ];

  // =========================================================
  // 8. ARAYÜZ SENKRONİZASYONU VE GEZİNME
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
      btn.title = `${i + 1}. ${sc.title}`;
      btn.onclick = () => goToScene(i);
      elTimeline.appendChild(btn);
    });
  }

  function renderSceneSidebar() {
    const sc = SCENES[state.sceneIdx];
    elBadge.textContent = `Adım ${state.sceneIdx + 1} / ${SCENES.length}`;
    elTag.textContent = sc.tag;
    elRef.textContent = sc.ref;
    elTitle.textContent = sc.title;
    elBody.innerHTML = sc.body;

    elFormulas.innerHTML = "";
    (sc.formulas || []).forEach((f) => {
      const card = document.createElement("div");
      card.className = "math-card" + (f.cls ? " " + f.cls : "");
      card.innerHTML = `<span class="math-label">${f.label}</span>${f.html}`;
      elFormulas.appendChild(card);
    });

    if (sc.callout) {
      elCallout.innerHTML = `<span class="callout-title">${sc.callout.title}</span>${sc.callout.text}`;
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

  // Olay dinleyicileri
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
    playLabel.textContent = state.autoPlay ? "Duraklat" : "Otomatik Oynat";
  }
  btnPlay.onclick = toggleAutoPlay;

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.onclick = () => {
      state.speed = parseFloat(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    };
  });

  btnTheme.onclick = () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeIcon.textContent = currentTheme === "dark" ? "☀" : "☾";
    themeLabel.textContent = currentTheme === "dark" ? "Kağıt Modu" : "Gece Modu";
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

  // Tuval fare & tekerlek etkileşimi (6LegStart.p5js imleç odaklı zoom/pan)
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

  // Sahne 12 Sandbox Kontrolleri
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
  // 9. ANA ANİMASYON DÖNGÜSÜ (60 FPS)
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

    // Kamera yumuşak geçişi
    if (!cam.manual) {
      setTargetCameraForScene(state.sceneIdx);
      const k = 1 - Math.exp(-8 * dt);
      cam.x = lerp(cam.x, cam.targetX, k);
      cam.y = lerp(cam.y, cam.targetY, k);
      cam.scale = lerp(cam.scale, cam.targetScale, k);
    }

    // Tuval temizle
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = pal().bgCanvas;
    ctx.fillRect(0, 0, viewW, viewH);

    // Aktif sahneyi çiz
    SCENES[state.sceneIdx].draw(dt);

    requestAnimationFrame(frame);
  }

  // Başlatma
  resizeCanvas();
  new ResizeObserver(() => resizeCanvas()).observe(canvas.parentElement);
  goToScene(0);
  cam.scale = cam.targetScale;
  requestAnimationFrame(frame);
})();
