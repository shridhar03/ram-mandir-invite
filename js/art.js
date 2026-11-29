/* Original SVG illustrations, generated in code. */
(function () {
  const A = {};
  const f = (n) => Math.round(n * 10) / 10;
  let uid = 0;
  const id = (p) => p + (++uid);

  /* ---------- shared gradients ---------- */
  A.defs = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <linearGradient id="gStone" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#fbe8bf"/><stop offset=".45" stop-color="#eec47c"/><stop offset="1" stop-color="#c88d47"/>
      </linearGradient>
      <linearGradient id="gStoneV" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stop-color="#f6d9a0"/><stop offset="1" stop-color="#d49a52"/>
      </linearGradient>
      <linearGradient id="gGold" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#fff1b8"/><stop offset=".4" stop-color="#e0b44e"/><stop offset=".7" stop-color="#b8862b"/><stop offset="1" stop-color="#f3d27a"/>
      </linearGradient>
      <linearGradient id="gBrass" x1="0" x2="1">
        <stop offset="0" stop-color="#8a5a12"/><stop offset=".35" stop-color="#f4cf6b"/><stop offset=".6" stop-color="#c8922c"/><stop offset="1" stop-color="#6e4710"/>
      </linearGradient>
      <linearGradient id="gSaffron" x1="0" x2="1">
        <stop offset="0" stop-color="#ff9a2e"/><stop offset="1" stop-color="#e8661a"/>
      </linearGradient>
      <radialGradient id="gDoorGlow" cx=".5" cy=".6" r=".7">
        <stop offset="0" stop-color="#fff6d8"/><stop offset=".5" stop-color="#ffd27a"/><stop offset="1" stop-color="#c77b25"/>
      </radialGradient>
      <linearGradient id="gHill1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fb06a"/><stop offset="1" stop-color="#5d8a4a"/></linearGradient>
      <linearGradient id="gHill2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6f9a52"/><stop offset="1" stop-color="#3f6e3a"/></linearGradient>
      <linearGradient id="gMarble" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6efe2"/><stop offset="1" stop-color="#e6d8bf"/></linearGradient>
      <linearGradient id="gWater" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#cfe0d8"/><stop offset=".5" stop-color="#9fc1b4"/><stop offset="1" stop-color="#6f9c8c"/></linearGradient>
      <linearGradient id="gRed" x1="0" x2="1"><stop offset="0" stop-color="#b3122b"/><stop offset=".5" stop-color="#d92a3f"/><stop offset="1" stop-color="#8e0e22"/></linearGradient>
      <linearGradient id="gTail" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2e7d5b"/><stop offset="1" stop-color="#5a9a3c"/></linearGradient>
      <radialGradient id="gLantern" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7d0"/><stop offset=".6" stop-color="#ffd16b" stop-opacity=".8"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0"/></radialGradient>
    </defs>
  </svg>`;

  /* ---------- temple ---------- */
  function shikhara(cx, baseY, w, h, bands) {
    const pts = [];
    const hw = (s) => (w / 2) * (1 - Math.pow(s, 1.7) * 0.8);
    const n = 24;
    for (let i = 0; i <= n; i++) { const s = i / n; pts.push([cx - hw(s), baseY - s * h]); }
    for (let i = n; i >= 0; i--) { const s = i / n; pts.push([cx + hw(s), baseY - s * h]); }
    let g = `<path d="M${pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="url(#gStone)" stroke="#a8702f" stroke-width="1.2"/>`;
    for (let b = 1; b < bands; b++) {
      const s = b / bands, y = baseY - s * h, x = hw(s);
      g += `<path d="M${f(cx - x)} ${f(y)}H${f(cx + x)}" stroke="#a8702f" stroke-width="${b % 3 === 0 ? 2 : 0.8}" opacity=".7"/>`;
    }
    [-0.62, -0.3, 0, 0.3, 0.62].forEach((r) => {
      let d = '';
      for (let i = 0; i <= n; i++) { const s = i / n; d += (i ? 'L' : 'M') + f(cx + r * hw(s)) + ' ' + f(baseY - s * h); }
      g += `<path d="${d}" stroke="#b07a35" stroke-width="${r === 0 ? 1.6 : 0.9}" fill="none" opacity=".75"/>`;
    });
    const top = baseY - h, tw = hw(1);
    g += `<ellipse cx="${cx}" cy="${f(top - 6)}" rx="${f(tw * 1.5)}" ry="${f(tw * 0.45)}" fill="url(#gStone)" stroke="#a8702f"/>`;
    for (let k = -3; k <= 3; k++) g += `<path d="M${f(cx + k * tw * 0.42)} ${f(top - 6 - tw * 0.4)}V${f(top - 6 + tw * 0.4)}" stroke="#a8702f" stroke-width=".7"/>`;
    g += `<path d="M${f(cx - tw * 0.5)} ${f(top - 10)}Q${cx} ${f(top - 10 - tw * 2.2)} ${f(cx + tw * 0.5)} ${f(top - 10)}Z" fill="url(#gGold)"/>`;
    return { svg: g, top: top - 10 - tw * 1.4 };
  }
  function dome(cx, baseY, w) {
    let g = '', y = baseY;
    for (let i = 0; i < 6; i++) {
      const ww = w * (1 - i * 0.13), hh = w * 0.07;
      g += `<rect x="${f(cx - ww / 2)}" y="${f(y - hh)}" width="${f(ww)}" height="${f(hh)}" rx="2" fill="url(#gStone)" stroke="#a8702f" stroke-width=".8"/>`;
      y -= hh;
    }
    const bw = w * 0.28;
    g += `<path d="M${f(cx - bw)} ${f(y)}Q${f(cx - bw)} ${f(y - bw * 1.3)} ${cx} ${f(y - bw * 1.5)}Q${f(cx + bw)} ${f(y - bw * 1.3)} ${f(cx + bw)} ${f(y)}Z" fill="url(#gStone)" stroke="#a8702f"/>`;
    g += `<circle cx="${cx}" cy="${f(y - bw * 1.6)}" r="${f(bw * 0.18)}" fill="url(#gGold)"/>`;
    g += `<path d="M${cx} ${f(y - bw * 1.75)}V${f(y - bw * 2.2)}" stroke="#c8922c" stroke-width="1.5"/>`;
    return g;
  }
  function pillars(x1, x2, y1, y2, step) {
    let g = `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${y2 - y1}" fill="#c78b46"/>`;
    for (let x = x1 + 2; x < x2 - 6; x += step) {
      g += `<rect x="${x}" y="${y1}" width="${step * 0.45}" height="${y2 - y1}" fill="url(#gStoneV)"/>`;
      g += `<path d="M${x - 1} ${y1 + 4}h${step * 0.45 + 2}M${x - 1} ${y2 - 4}h${step * 0.45 + 2}" stroke="#a8702f" stroke-width="1.5"/>`;
    }
    return g;
  }
  A.temple = function (opts = {}) {
    let s = `<svg viewBox="0 0 1000 640" class="${opts.cls || ''}" xmlns="http://www.w3.org/2000/svg">`;
    // flag
    const sh = shikhara(500, 420, 250, 330, 14);
    const poleTop = sh.top - 70;
    s += `<g class="flag"><path d="M500 ${f(sh.top)}V${f(poleTop)}" stroke="#8a5a12" stroke-width="3"/>
          <path class="flag-cloth" d="M501 ${f(poleTop + 2)}Q560 ${f(poleTop + 8)} 600 ${f(poleTop + 22)}Q560 ${f(poleTop + 30)} 501 ${f(poleTop + 46)}Z" fill="url(#gSaffron)"/></g>`;
    // side small shikharas behind
    s += shikhara(395, 430, 120, 150, 7).svg + shikhara(605, 430, 120, 150, 7).svg;
    s += sh.svg;
    // wing domes
    s += dome(250, 410, 150) + dome(750, 410, 150) + dome(140, 420, 100) + dome(860, 420, 100);
    // front mandapa dome
    s += dome(500, 432, 170);
    // body
    s += pillars(110, 890, 432, 540, 26);
    s += `<rect x="100" y="425" width="800" height="12" fill="url(#gStoneV)" stroke="#a8702f"/>`;
    s += `<rect x="100" y="536" width="800" height="10" fill="url(#gStoneV)" stroke="#a8702f"/>`;
    // doors (side arches)
    [330, 670].forEach((x) => { s += `<path d="M${x - 22} 536V478Q${x} 452 ${x + 22} 478V536Z" fill="#7a3a16" stroke="url(#gGold)" stroke-width="3"/>`; });
    s += `<rect x="452" y="440" width="96" height="100" fill="#e8bd78" stroke="#a8702f"/>`;
    s += `<path id="templeDoor" d="M470 540V478Q500 444 530 478V540Z" fill="url(#gDoorGlow)" stroke="url(#gGold)" stroke-width="4"/>`;
    // plinth
    s += `<path d="M60 546H940L960 600H40Z" fill="url(#gStoneV)" stroke="#a8702f"/>`;
    for (let y = 556; y < 600; y += 11) s += `<path d="M${60 - (y - 546) * 0.37} ${y}H${940 + (y - 546) * 0.37}" stroke="#a8702f" stroke-width=".8" opacity=".6"/>`;
    // steps
    for (let i = 0; i < 6; i++) {
      const y = 546 + i * 13, w = 70 + i * 16;
      s += `<rect x="${500 - w}" y="${y}" width="${w * 2}" height="13" fill="${i % 2 ? '#f3dcae' : '#e9c98c'}" stroke="#b9853f" stroke-width=".6"/>`;
    }
    s += `</svg>`;
    return s;
  };

  /* ---------- bells & torans ---------- */
  A.bell = function () {
    return `<svg viewBox="0 0 60 220" class="bell"><path d="M30 0V120" stroke="#9b6a1c" stroke-width="2" stroke-dasharray="6 3"/>
      ${[20, 50, 80].map((y) => `<circle cx="30" cy="${y}" r="5" fill="url(#gBrass)"/>`).join('')}
      <path d="M30 118c-6 0-8 6-8 10h16c0-4-2-10-8-10z" fill="url(#gBrass)"/>
      <path d="M12 190C12 150 18 128 30 128S48 150 48 190Z" fill="url(#gBrass)" stroke="#6e4710"/>
      <rect x="8" y="188" width="44" height="8" rx="4" fill="url(#gBrass)" stroke="#6e4710"/>
      <circle cx="30" cy="204" r="7" fill="#8a5a12"/></svg>`;
  };
  A.toran = function (w, h, sag) {
    let g = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" class="toran-svg">`;
    const flowers = ['#f59e1b', '#f7b32b', '#ef7f1a', '#e94f6e', '#f8c9d4'];
    // main swag
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, x = t * w, y = 10 + Math.sin(Math.PI * t) * sag;
      g += `<circle cx="${f(x)}" cy="${f(y)}" r="${i % 5 === 0 ? 9 : 7}" fill="${flowers[i % 5 === 0 ? 3 : i % 3]}"/>`;
      if (i % 6 === 3) g += `<ellipse cx="${f(x)}" cy="${f(y + 10)}" rx="4" ry="9" fill="#4f8a3c"/>`;
    }
    // hanging strands
    for (let k = 1; k < 8; k++) {
      const t = k / 8, x = t * w, y0 = 10 + Math.sin(Math.PI * t) * sag, len = 30 + (k % 2) * 25;
      for (let j = 1; j < len / 8; j++) g += `<circle cx="${f(x)}" cy="${f(y0 + j * 8)}" r="4.5" fill="${flowers[(j + k) % 3]}"/>`;
      g += `<circle cx="${f(x)}" cy="${f(y0 + len + 4)}" r="7" fill="#e94f6e"/><circle cx="${f(x)}" cy="${f(y0 + len + 4)}" r="3" fill="#f8c9d4"/>`;
    }
    return g + `</svg>`;
  };

  /* ---------- clouds, mountains, hills, birds ---------- */
  A.cloud = () => `<svg viewBox="0 0 300 100" class="cloud-svg"><g fill="#fff" opacity=".9">
    <ellipse cx="80" cy="65" rx="70" ry="28"/><ellipse cx="150" cy="50" rx="65" ry="38"/><ellipse cx="220" cy="66" rx="70" ry="26"/><ellipse cx="150" cy="75" rx="130" ry="20"/></g></svg>`;
  A.mountains = () => `<svg viewBox="0 0 1600 400" preserveAspectRatio="none" class="mountains-svg">
    <path d="M0 260L120 170L230 220L380 110L520 210L640 150L760 230L900 120L1040 200L1180 140L1320 220L1450 160L1600 230V400H0Z" fill="#e8dccb"/>
    <path d="M0 300L160 230L300 280L450 200L620 280L780 220L940 290L1100 210L1260 280L1420 230L1600 290V400H0Z" fill="#d9ccb5"/></svg>`;
  A.hills = () => `<svg viewBox="0 0 1600 420" preserveAspectRatio="none" class="hills-svg">
    <path d="M0 180Q200 90 420 150T860 140T1260 120T1600 160V420H0Z" fill="url(#gHill1)"/>
    ${trees(1600, 150, 22)}
    <path d="M0 270Q260 190 520 250T1040 240T1600 230V420H0Z" fill="url(#gHill2)"/>
    <path d="M0 360Q300 300 640 340T1200 330T1600 330V420H0Z" fill="#355f33"/></svg>`;
  function trees(w, y, n) {
    let g = '';
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * (w / n) + Math.sin(i * 7) * 20, yy = y + Math.sin(i * 1.7) * 25 + 10, r = 14 + (i % 3) * 5;
      g += `<circle cx="${f(x)}" cy="${f(yy)}" r="${r}" fill="${i % 2 ? '#4f7f3f' : '#5f9048'}"/><circle cx="${f(x + r * .6)}" cy="${f(yy + 4)}" r="${r * .7}" fill="#46733a"/>`;
    }
    return g;
  }
  A.bird = () => `<svg viewBox="0 0 40 20" class="bird"><path class="wing" d="M0 6Q10 0 20 10Q30 0 40 6Q30 4 20 14Q10 4 0 6Z" fill="#6b3a2a"/></svg>`;

  /* ---------- couple (from behind) ---------- */
  A.couple = () => `<svg viewBox="0 0 220 280" class="couple-svg">
    <!-- groom -->
    <g class="groom">
      <path d="M52 268l6-60h12l-2 60zM78 268l-2-60h12l4 60z" fill="#efe3c8"/>
      <path d="M50 270h20v8H48zM76 270h20l2 8H76z" fill="#8c1c2b"/>
      <path d="M44 92Q72 80 100 92L108 214H36Z" fill="#f6ecd6" stroke="#c9a24a" stroke-width="1.5"/>
      <path d="M72 92V214" stroke="#d8c39a" stroke-width="1"/>
      <path d="M50 96Q60 150 46 210" stroke="#8c1c2b" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M100 96Q112 112 118 128" stroke="#f6ecd6" stroke-width="13" stroke-linecap="round"/>
      <path d="M44 96Q34 140 40 170" stroke="#f6ecd6" stroke-width="13" stroke-linecap="round"/>
      <rect x="62" y="70" width="20" height="18" fill="#c98a5e"/>
      <ellipse cx="72" cy="56" rx="22" ry="20" fill="url(#gSaffron)"/>
      <path d="M52 52Q72 34 92 52M52 62Q72 46 92 62" stroke="#ffd27a" stroke-width="2" fill="none"/>
      <path d="M88 44Q104 30 98 14" stroke="#fff3d2" stroke-width="3" fill="none"/>
      <path d="M66 74Q60 110 58 120" stroke="#ef7f1a" stroke-width="5" fill="none"/>
    </g>
    <!-- bride -->
    <g class="bride">
      <path d="M118 106Q150 92 172 106L206 266Q150 284 96 266Z" fill="url(#gRed)"/>
      ${[230, 246, 258].map((y, i) => `<path d="M${103 - i * 2} ${y}Q150 ${y + 14} ${199 + i * 2} ${y}" stroke="#e7b84a" stroke-width="${3 - i * .6}" fill="none"/>`).join('')}
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${112 + i * 5.6}" cy="${170 + Math.sin(i) * 8}" r="1.4" fill="#f3d27a"/>`).join('')}
      <path d="M124 106Q118 124 122 128" stroke="#c98a5e" stroke-width="9" stroke-linecap="round" fill="none"/>
      <path d="M126 70Q148 52 170 70L182 118Q150 108 120 118Z" fill="#c21a33"/>
      <circle cx="148" cy="64" r="18" fill="#2b1a14"/>
      <path d="M126 64Q148 30 172 64L186 160Q190 210 176 250L150 120Z" fill="#d42a40" opacity=".93"/>
      <path d="M126 64Q148 30 172 64" stroke="#e7b84a" stroke-width="4" fill="none"/>
      <path d="M172 64L186 160Q190 210 176 250" stroke="#e7b84a" stroke-width="3" fill="none"/>
      ${Array.from({ length: 6 }, (_, i) => `<circle cx="${140 + i * 3}" cy="${78 + i * 4}" r="2.2" fill="#fff"/>`).join('')}
    </g>
    <circle cx="120" cy="128" r="6" fill="#c98a5e"/>
  </svg>`;

  /* ---------- flower bush ---------- */
  A.bush = function (x, y, s, seed) {
    const cols = ['#e94f6e', '#f59e1b', '#f8c9d4', '#d42a40', '#fff4e0', '#f7b32b'];
    let g = `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">`;
    g += `<ellipse cx="0" cy="0" rx="34" ry="22" fill="#4f8a3c"/><ellipse cx="-14" cy="-8" rx="18" ry="14" fill="#5f9a46"/><ellipse cx="14" cy="-10" rx="20" ry="14" fill="#5a9442"/>`;
    for (let i = 0; i < 9; i++) {
      const a = i * 2.3 + seed, r = 6 + (i * 37 % 18);
      g += `<circle cx="${f(Math.cos(a) * r * 1.4)}" cy="${f(Math.sin(a) * r * 0.7 - 8)}" r="5" fill="${cols[(i + seed) % cols.length]}"/>`;
    }
    return g + `</g>`;
  };

  /* ---------- the couple-walk scene (single SVG so we can zoom via viewBox) ---------- */
  A.walkScene = function () {
    let s = `<svg id="walkSvg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">`;
    s += `<rect width="1600" height="1000" fill="#fbf3e2"/>`;
    s += `<ellipse cx="800" cy="380" rx="500" ry="260" fill="#fff6dc"/>`;
    s += `<g transform="translate(0 320) scale(1 .7)" opacity=".8">${A.mountains().replace(/<\/?svg[^>]*>/g, '')}</g>`;
    s += `<path d="M0 620Q400 540 800 600T1600 590V1000H0Z" fill="url(#gHill1)"/>`;
    s += `<g transform="translate(490 232) scale(.62)">${A.temple().replace(/<\/?svg[^>]*>/g, '')}</g>`;
    s += `<path d="M0 640Q400 600 760 624H840Q1200 600 1600 640V1000H0Z" fill="#6f9a52"/>`;
    // path
    s += `<path d="M778 604H822L1080 1000H520Z" fill="url(#gMarble)" stroke="#d8c39a"/>`;
    for (let i = 1; i < 10; i++) { const t = Math.pow(i / 10, 1.6), y = 604 + t * 396, hw = 22 + t * 258; s += `<path d="M${f(800 - hw)} ${f(y)}H${f(800 + hw)}" stroke="#e2d2b2" stroke-width="${f(0.5 + t * 2)}"/>`; }
    s += `<path d="M800 604V1000" stroke="#e2d2b2" stroke-width="1.5"/>`;
    // bushes along both sides, back to front
    for (let i = 0; i < 9; i++) {
      const t = Math.pow((i + 0.5) / 9, 1.5), y = 612 + t * 388, hw = 30 + t * 300, sc = 0.25 + t * 1.6;
      s += A.bush(800 - hw, y, sc, i) + A.bush(800 + hw, y, sc, i + 3);
    }
    // cypress trees
    [[300, 650, 1], [1300, 650, 1], [140, 720, 1.4], [1460, 720, 1.4]].forEach(([x, y, k]) => {
      s += `<path d="M${x} ${y - 220 * k}Q${x + 40 * k} ${y - 60 * k} ${x} ${y}Q${x - 40 * k} ${y - 60 * k} ${x} ${y - 220 * k}Z" fill="#3f6e3a"/>`;
    });
    s += `<g id="walkCouple" transform="translate(690 700)">${A.couple().replace(/<\/?svg[^>]*>/g, '')}</g>`;
    return s + `</svg>`;
  };

  /* ---------- lantern ---------- */
  A.lantern = () => `<svg viewBox="0 0 80 260" class="lantern"><path d="M40 0V110" stroke="#9b6a1c" stroke-width="2"/>
    <circle cx="40" cy="190" r="60" fill="url(#gLantern)"/>
    <path d="M28 110h24l8 16H20z" fill="url(#gBrass)"/>
    <path d="M22 126h36l6 70H16z" fill="#ffe7a3" stroke="url(#gBrass)" stroke-width="4"/>
    <path d="M40 126V196M28 126l-6 70M52 126l6 70" stroke="#c8922c" stroke-width="2"/>
    <path d="M14 196h52l-8 14H22z" fill="url(#gBrass)"/>
    <path d="M40 210v16" stroke="#c8922c" stroke-width="3"/><circle cx="40" cy="230" r="5" fill="#e94f6e"/></svg>`;

  /* ---------- jharokha arch row ---------- */
  A.archRow = (n) => {
    let s = `<svg viewBox="0 0 ${n * 200} 300" preserveAspectRatio="xMidYMax slice" class="archrow">`;
    for (let i = 0; i < n; i++) {
      const x = i * 200;
      s += `<rect x="${x}" y="0" width="200" height="300" fill="#f3e3c2"/>`;
      s += `<path d="M${x + 30} 300V150Q${x + 30} 70 ${x + 100} 40Q${x + 170} 70 ${x + 170} 150V300Z" fill="#fffaf0" stroke="#d6b06a" stroke-width="4"/>`;
      s += `<path d="M${x + 46} 300V156Q${x + 46} 90 ${x + 100} 62Q${x + 154} 90 ${x + 154} 156V300" fill="none" stroke="#e8cf98" stroke-width="2"/>`;
      s += `<rect x="${x}" y="0" width="14" height="300" fill="#e3c890"/><rect x="${x + 186}" y="0" width="14" height="300" fill="#e3c890"/>`;
    }
    return s + `</svg>`;
  };

  /* ---------- scalloped Mughal arch (top of cards) ---------- */
  A.archTop = function (opts = {}) {
    const W = 400, H = opts.h || 170, base = H, side = H - 50;
    const pts = [];
    const n = opts.scallops || 9;
    // ogee-ish outline from left (0,side) up to apex (200,8)
    const curve = (t) => {
      const x = 200 * t; const y = side - (side - 8) * Math.pow(Math.sin(t * Math.PI / 2), 1.3);
      return [x, y];
    };
    for (let i = 0; i <= n; i++) pts.push(curve(i / n));
    const right = pts.slice(0, -1).reverse().map(([x, y]) => [W - x, y]);
    const all = pts.concat(right);
    const path = (inset) => {
      let d = `M${inset} ${base}V${f(side + inset * 0.5)}`;
      for (let i = 1; i < all.length; i++) {
        const [x0, y0] = all[i - 1], [x1, y1] = all[i];
        const sx0 = x0 + (x0 < 200 ? inset : -inset), sx1 = x1 + (x1 < 200 ? inset : x1 > 200 ? -inset : 0);
        const r = Math.hypot(sx1 - sx0, y1 - y0) * 0.56;
        d += `L${f(sx0)} ${f(y0 + inset)}A${f(r)} ${f(r)} 0 0 1 ${f(sx1)} ${f(y1 + inset)}`;
      }
      return d + `L${W - inset} ${f(side + inset * 0.5)}V${base}`;
    };
    return `<svg class="arch-top" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      <path d="${path(0)}Z" fill="${opts.fill || '#fffaf0'}"/>
      <path d="${path(1.5)}" fill="none" stroke="#c9a24a" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      <path d="${path(10)}" fill="none" stroke="#e2c27a" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>`;
  };

  /* ---------- ganesh motif ---------- */
  A.ganesh = () => `<svg viewBox="0 0 120 130" class="ganesh">
    <g fill="none" stroke="#b8862b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M44 34Q60 2 76 34" fill="#f6dc93"/>
      <circle cx="60" cy="8" r="3.5" fill="#e0b44e"/>
      <path d="M44 34H76" stroke-width="3"/>
      <path d="M45 36C26 26 14 50 26 64C33 71 42 64 45 56" fill="#fbecc4"/>
      <path d="M75 36C94 26 106 50 94 64C87 71 78 64 75 56" fill="#fbecc4"/>
      <path d="M45 36Q45 60 54 66Q56 80 50 90Q44 100 52 104Q60 106 60 98" fill="#fbecc4"/>
      <path d="M75 36Q75 60 66 66Q62 70 60 70" />
      <path d="M54 66Q60 72 66 66"/>
      <path d="M51 46q3 -2 5 0M64 46q3 -2 5 0"/>
      <path d="M70 66l6 8"/>
    </g>
    <path d="M60 38v8" stroke="#e8661a" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="50" r="1.8" fill="#c21a33"/>
    <g transform="translate(60 118)" fill="#f2a7bb" stroke="#c9a24a" stroke-width="1">
      <path d="M0 0C-6 -10 -4 -18 0 -22C4 -18 6 -10 0 0Z"/><path d="M0 0C-12 -6 -16 -14 -16 -18C-8 -16 -3 -10 0 0Z"/><path d="M0 0C12 -6 16 -14 16 -18C8 -16 3 -10 0 0Z"/>
      <path d="M-26 2Q0 -4 26 2" fill="none" stroke="#c9a24a" stroke-width="1.5"/></g></svg>`;

  /* ---------- divider ---------- */
  A.divider = (motif = 'lotus') => `<div class="divider"><svg viewBox="0 0 400 40">
      <path d="M10 20H160M240 20H390" stroke="#c9a24a" stroke-width="1.2"/>
      <path d="M150 20l8-4l8 4l-8 4zM234 20l8-4l8 4l-8 4z" fill="#c9a24a"/>
      ${motif === 'lotus'
        ? `<g transform="translate(200 28)" fill="#f2a7bb" stroke="#c9a24a" stroke-width=".8"><path d="M0 0C-6 -10 -4 -20 0 -24C4 -20 6 -10 0 0Z"/><path d="M0 0C-12 -6 -18 -14 -18 -18C-8 -16 -3 -10 0 0Z"/><path d="M0 0C12 -6 18 -14 18 -18C8 -16 3 -10 0 0Z"/></g>`
        : `<g transform="translate(200 20)" stroke="#c9a24a" stroke-width="1">${Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<path d="M${f(Math.cos(a) * 5)} ${f(Math.sin(a) * 5)}L${f(Math.cos(a) * (i % 2 ? 11 : 17))} ${f(Math.sin(a) * (i % 2 ? 11 : 17))}"/>`; }).join('')}<circle r="4" fill="#e0b44e"/></g>`}
    </svg></div>`;

  /* ---------- chhatri ---------- */
  A.chhatri = () => `<svg viewBox="0 0 240 340" class="chhatri">
    <path d="M120 6V30" stroke="#b8862b" stroke-width="3"/><circle cx="120" cy="34" r="6" fill="url(#gGold)"/>
    <path d="M60 120Q60 50 120 38Q180 50 180 120Z" fill="url(#gStone)" stroke="#a8702f" stroke-width="1.5"/>
    <path d="M80 120Q84 66 120 46M160 120Q156 66 120 46M120 46V120" stroke="#b07a35" stroke-width="1" fill="none" opacity=".7"/>
    <path d="M50 120H190V132H50Z" fill="url(#gStoneV)" stroke="#a8702f"/>
    <path d="M20 160L50 130H190L220 160Z" fill="url(#gStone)" stroke="#a8702f"/>
    ${[40, 80, 120, 160, 200].map((x) => `<path d="M${x} 160v10" stroke="#a8702f" stroke-width="2"/>`).join('')}
    ${[38, 102, 138, 202].map((x) => `<rect x="${x - 7}" y="160" width="14" height="120" fill="url(#gStoneV)" stroke="#a8702f"/>`).join('')}
    <path d="M45 280V210Q45 180 70 172Q95 180 95 210V280M109 280V210Q109 182 120 176Q131 182 131 210V280M145 280V210Q145 180 170 172Q195 180 195 210V280" fill="#fff6e4" stroke="#d6b06a" stroke-width="2"/>
    <path d="M16 280H224V300H16ZM6 300H234V330H6Z" fill="url(#gStoneV)" stroke="#a8702f"/></svg>`;

  /* ---------- peacock (perched, tail hanging) ---------- */
  A.peacock = (flip) => {
    let eyes = '';
    for (let r = 0; r < 7; r++) for (let c = -2; c <= 2; c++) {
      const y = 140 + r * 26, spread = 8 + r * 3.2, x = 100 + c * spread;
      if (Math.abs(c) === 2 && r < 2) continue;
      eyes += `<g transform="translate(${f(x)} ${y})"><ellipse rx="7" ry="9" fill="#d9b23a"/><ellipse rx="5" ry="6.5" fill="#1f8a7a"/><ellipse rx="2.6" ry="3.4" cy="1" fill="#1b2a6b"/></g>`;
    }
    return `<svg viewBox="0 0 200 340" class="peacock" ${flip ? 'style="transform:scaleX(-1)"' : ''}>
      <path d="M86 110Q70 220 60 330Q100 345 140 330Q130 220 114 110Z" fill="url(#gTail)"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M100 112L${62 + i * 5.5} 330" stroke="#244f2f" stroke-width=".6" opacity=".6"/>`).join('')}
      ${eyes}
      <ellipse cx="100" cy="96" rx="22" ry="28" fill="#1d5fa8"/>
      <ellipse cx="94" cy="100" rx="12" ry="20" fill="#3b7fd0" opacity=".8"/>
      <path d="M112 84Q118 52 108 28" stroke="#1d5fa8" stroke-width="14" stroke-linecap="round" fill="none"/>
      <path d="M112 84Q118 52 108 28" stroke="#3b9bd8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
      <circle cx="108" cy="24" r="10" fill="#1d5fa8"/>
      <path d="M116 24l12 4l-12 3z" fill="#b8862b"/>
      <path d="M108 20q2 2 6 0" stroke="#fff" stroke-width="2" fill="none"/>
      <circle cx="110" cy="22" r="1.6" fill="#111"/>
      ${[-8, 0, 8].map((d) => `<path d="M106 14L${104 + d} 0" stroke="#1d5fa8" stroke-width="1.2"/><circle cx="${104 + d}" cy="0" r="2.6" fill="#1d5fa8"/>`).join('')}
      <path d="M84 110Q70 100 76 84Q86 100 92 112Z" fill="#c08a4a"/>
      <path d="M92 122v12M106 122v12" stroke="#8a6a4a" stroke-width="3"/></svg>`;
  };

  /* ---------- foliage cluster ---------- */
  A.foliage = (w, h, seed, dense) => {
    let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice">`;
    const greens = ['#2f5f33', '#3f7a3c', '#4f8a3c', '#5f9a46', '#6faa52'];
    const n = dense || 70;
    s += `<path d="M0 ${h}V${f(h * 0.55)}${Array.from({ length: 12 }, (_, i) => `Q${f((i + 0.5) * w / 12)} ${f(h * (0.3 + ((i * 7 + seed) % 5) * 0.05))} ${f((i + 1) * w / 12)} ${f(h * 0.55)}`).join('')}V${h}Z" fill="#2f5f33"/>`;
    for (let i = 0; i < 14; i++) { const x = (i + 0.5) * w / 14, r = w / 14 * 0.9; s += `<circle cx="${f(x)}" cy="${f(h * 0.5 + ((i * 5 + seed) % 4) * 12)}" r="${f(r)}" fill="${greens[(i + seed) % 3]}"/>`; }
    for (let i = 0; i < n; i++) {
      const x = ((i * 97 + seed * 31) % w), y = h - ((i * 53 + seed * 17) % (h * 0.8)) * (0.4 + (i % 5) / 8);
      const r = (18 + (i * 13 % 26)) * 1.3, a = (i * 47 % 180) - 90;
      s += `<ellipse cx="${x}" cy="${f(y)}" rx="${r}" ry="${f(r * 0.42)}" transform="rotate(${a} ${x} ${f(y)})" fill="${greens[i % 5]}"/>`;
      if (i % 7 === 0) s += `<circle cx="${x + 6}" cy="${f(y - 8)}" r="7" fill="${['#e94f6e', '#f8c9d4', '#fff4e0', '#f59e1b'][i % 4]}"/>`;
    }
    return s + `</svg>`;
  };

  /* ---------- marble steps ---------- */
  A.steps = () => {
    let s = `<svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMax slice" class="steps-svg">`;
    for (let i = 0; i < 7; i++) {
      const y = i * 34 + 20, inset = 300 - i * 45;
      s += `<path d="M${inset} ${y}H${1000 - inset}L${1000 - inset + 14} ${y + 34}H${inset - 14}Z" fill="${i % 2 ? '#efe6d6' : '#f8f2e8'}" stroke="#d8c8aa"/>`;
    }
    s += `<path d="M0 260V120Q60 90 130 110L280 20V260Z" fill="#4f8a3c"/><path d="M1000 260V120Q940 90 870 110L720 20V260Z" fill="#4f8a3c"/>`;
    for (let i = 0; i < 5; i++) s += A.bush(60 + i * 50, 190 - i * 30, 0.9 - i * 0.1, i) + A.bush(940 - i * 50, 190 - i * 30, 0.9 - i * 0.1, i + 2);
    return s + `</svg>`;
  };

  /* ---------- event card shape ---------- */
  A.eventCard = (ev, i) => `
    <article class="event-card" style="--i:${i}">
      ${A.archTop({ h: 120, scallops: 7 })}
      <div class="event-body">
        <h3>${ev.name}</h3>
        <p class="ev-date">${ev.date}</p>
        <p class="ev-time">${ev.time}</p>
        <p class="ev-venue">${ev.venue}</p>
        <svg class="sunburst" viewBox="0 0 120 40">${Array.from({ length: 13 }, (_, k) => { const a = Math.PI + k * Math.PI / 12; return `<path d="M60 40L${f(60 + Math.cos(a) * (k % 2 ? 26 : 38))} ${f(40 + Math.sin(a) * (k % 2 ? 26 : 38))}" stroke="#d6b06a" stroke-width="1"/>`; }).join('')}</svg>
      </div>
    </article>`;

  /* ---------- floral mandap arch with curtains ---------- */
  A.mandap = () => {
    let roses = '';
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, a = Math.PI * (1 - t), x = 500 + Math.cos(a) * 380, y = 420 - Math.sin(a) * 300;
      roses += `<g transform="translate(${f(x)} ${f(y)})"><ellipse rx="26" ry="16" fill="#4f8a3c" transform="rotate(${f(t * 180 - 90)})"/><circle r="${i % 3 ? 18 : 24}" fill="${i % 4 ? '#f2a7bb' : '#e94f6e'}"/><circle r="${i % 3 ? 9 : 12}" fill="${i % 4 ? '#e889a8' : '#c21a33'}"/><circle r="4" fill="#fff4e0"/></g>`;
    }
    return `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice" id="mandapSvg">
      <rect width="1000" height="1000" fill="#fbf3e2"/>
      <path d="M0 760H1000V1000H0Z" fill="#f4ede0"/>
      <path d="M0 760H1000" stroke="#e3d3b3" stroke-width="2"/>
      <g id="mandapInner">
        <rect x="150" y="420" width="700" height="340" fill="#fff6e6"/>
        <path d="M380 700h240v-50q0 -50 -50 -50h-140q-50 0 -50 50z" fill="url(#gGold)" stroke="#a8702f" stroke-width="3"/>
        <rect x="400" y="640" width="200" height="60" rx="16" fill="#b3122b"/>
        <ellipse cx="440" cy="640" rx="34" ry="20" fill="#d92a3f"/><ellipse cx="560" cy="640" rx="34" ry="20" fill="#d92a3f"/>
        <path d="M380 700h240v30h-240z" fill="#c8922c"/>
        ${[230, 770].map((x) => `<g transform="translate(${x} 700)"><path d="M-40 0q0 -60 40 -70q40 10 40 70z" fill="url(#gGold)"/>${A.bush(0, -70, 1.1, x).replace(/^<g/, '<g')}</g>`).join('')}
      </g>
      <path d="M120 420Q120 120 500 120Q880 120 880 420" fill="none" stroke="url(#gGold)" stroke-width="30"/>
      <path class="curtain-l" d="M140 410Q140 140 500 140Q300 300 330 760H140Z" fill="url(#gRed)"/>
      <path class="curtain-r" d="M860 410Q860 140 500 140Q700 300 670 760H860Z" fill="url(#gRed)"/>
      <path d="M500 140Q440 200 330 300M500 140Q560 200 670 300" stroke="#f3d27a" stroke-width="3" fill="none" opacity=".7"/>
      ${Array.from({ length: 15 }, (_, i) => `<path d="M${300 + i * 28} 160V${230 + (i % 3) * 30 + Math.sin(i) * 20}" stroke="#fff4e0" stroke-width="2"/><circle cx="${300 + i * 28}" cy="${236 + (i % 3) * 30 + Math.sin(i) * 20}" r="4" fill="#fff4e0"/>`).join('')}
      <rect x="100" y="420" width="60" height="340" fill="url(#gStone)" stroke="#a8702f"/><rect x="840" y="420" width="60" height="340" fill="url(#gStone)" stroke="#a8702f"/>
      ${roses}
    </svg>`;
  };

  /* ---------- elephant (side view, trunk raised holding a lotus) ---------- */
  A.elephant = () => `<svg viewBox="0 0 420 360" class="elephant">
    <path d="M110 330V260h40v70zM270 330V262h40v68z" fill="#8d8a8e"/>
    <path d="M140 334V266h38v68zM300 334V266h36v68z" fill="#a19ea2"/>
    <ellipse cx="220" cy="210" rx="140" ry="90" fill="#a5a2a7"/>
    <path d="M100 150Q220 110 330 150L340 250Q220 280 100 250Z" fill="#b3122b"/>
    <path d="M100 250Q220 280 340 250" stroke="#f3d27a" stroke-width="8" fill="none"/>
    <path d="M110 240Q220 266 330 240" stroke="#2e7d5b" stroke-width="4" fill="none"/>
    ${Array.from({ length: 11 }, (_, i) => `<circle cx="${110 + i * 22}" cy="${260 + Math.sin(i / 10 * Math.PI) * 10}" r="5" fill="#f3d27a"/>`).join('')}
    <path d="M150 170l20 20l-20 20l-20 -20zM290 170l20 20l-20 20l-20 -20zM220 160l24 30l-24 30l-24 -30z" fill="#f3d27a" opacity=".9"/>
    <path d="M78 206Q80 290 90 300" stroke="#a5a2a7" stroke-width="10" fill="none"/>
    <circle cx="350" cy="150" r="62" fill="#b0adb2"/>
    <path d="M330 110Q280 120 290 190Q310 220 340 196Z" fill="#9b989d"/>
    <path d="M390 170Q420 150 412 100Q406 60 380 40" stroke="#b0adb2" stroke-width="30" stroke-linecap="round" fill="none"/>
    <path d="M396 176Q426 150 418 100" stroke="#9b989d" stroke-width="4" fill="none"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${398 + i * 2} ${150 - i * 18}q12 -2 16 4" stroke="#8d8a8e" stroke-width="2" fill="none"/>`).join('')}
    <path d="M378 180Q400 196 410 188" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>
    <circle cx="372" cy="138" r="5" fill="#2b2b2b"/>
    <path d="M310 100Q350 70 392 104L380 130Q350 112 322 126Z" fill="#b3122b" stroke="#f3d27a" stroke-width="4"/>
    <circle cx="352" cy="110" r="7" fill="#2e7d5b" stroke="#f3d27a" stroke-width="2"/>
    <g transform="translate(378 34)" fill="#f2a7bb" stroke="#d6608a" stroke-width="1"><path d="M0 0C-8 -14 -6 -28 0 -34C6 -28 8 -14 0 0Z"/><path d="M0 0C-16 -8 -22 -20 -22 -26C-10 -22 -4 -14 0 0Z"/><path d="M0 0C16 -8 22 -20 22 -26C10 -22 4 -14 0 0Z"/></g>
  </svg>`;

  A.lotus = (s = 1) => `<g transform="scale(${s})" stroke="#d6608a" stroke-width=".8"><ellipse cx="0" cy="8" rx="34" ry="8" fill="#4f8a3c"/>
    <path d="M0 0C-8 -16 -6 -30 0 -36C6 -30 8 -16 0 0Z" fill="#f8c9d4"/><path d="M0 0C-18 -8 -24 -22 -24 -28C-12 -24 -4 -16 0 0Z" fill="#f2a7bb"/><path d="M0 0C18 -8 24 -22 24 -28C12 -24 4 -16 0 0Z" fill="#f2a7bb"/><path d="M0 2C-26 0 -32 -10 -34 -14C-20 -12 -8 -6 0 2Z" fill="#e889a8"/><path d="M0 2C26 0 32 -10 34 -14C20 -12 8 -6 0 2Z" fill="#e889a8"/></g>`;

  /* ---------- placeholder portrait ---------- */
  A.portrait = (who) => `<svg viewBox="0 0 200 240" class="portrait-svg"><rect width="200" height="240" fill="${who === 'bride' ? '#fbe3e6' : '#f6ecd6'}"/>
    <circle cx="100" cy="96" r="38" fill="#c98a5e"/>
    ${who === 'bride'
      ? `<path d="M56 100Q60 40 100 40Q140 40 144 100Q150 170 160 240H40Q50 170 56 100Z" fill="#d42a40"/><circle cx="100" cy="100" r="34" fill="#c98a5e"/><path d="M66 90Q70 56 100 56Q130 56 134 90Q120 70 100 72Q80 70 66 90Z" fill="#2b1a14"/><circle cx="100" cy="76" r="3" fill="#c21a33"/><path d="M40 240Q100 150 160 240" fill="#b3122b"/>`
      : `<path d="M62 84Q64 40 100 42Q136 40 138 84Q120 62 100 64Q80 62 62 84Z" fill="url(#gSaffron)"/><path d="M50 240Q56 150 100 146Q144 150 150 240Z" fill="#f6ecd6" stroke="#c9a24a"/><path d="M80 150Q100 200 120 150" stroke="#8c1c2b" stroke-width="6" fill="none"/>`}
    <text x="100" y="226" text-anchor="middle" font-family="EB Garamond,serif" font-size="11" fill="#7a1424" opacity=".7">add your photo</text></svg>`;

  A.galleryTile = (i) => {
    const hues = [['#f8c9d4', '#e94f6e'], ['#fbe8bf', '#e0b44e'], ['#d8ead0', '#5f9a46'], ['#ffd9b0', '#ef7f1a'], ['#e9dcf2', '#9a6bb8'], ['#cfe0d8', '#2e7d5b']][i % 6];
    return `<svg viewBox="0 0 300 380" class="tile-svg"><defs><linearGradient id="gt${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hues[0]}"/><stop offset="1" stop-color="${hues[1]}"/></linearGradient></defs>
      <rect width="300" height="380" fill="url(#gt${i})"/><g transform="translate(150 210)">${A.lotus(2.2)}</g>
      <text x="150" y="330" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="22" fill="#7a1424">Memory ${i + 1}</text></svg>`;
  };

  window.ART = A;
})();
