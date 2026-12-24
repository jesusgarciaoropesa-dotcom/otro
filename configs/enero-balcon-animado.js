// Escenas del reel animado «Esta semana en el balcón: llega enero» (una por lámina de enero-balcon-reel.json).
// Cada dibujo enseña lo que dice la voz en ese momento: k(n) = inicio del trozo n (0 = titular).
const PX = 480;

// ---- dibujos propios de enero ----
function escarcha(x, y, w, p) {   // capa de escarcha blanca sobre la tierra de una maceta
  if (p <= 0) return '';
  let s = `<ellipse cx="${x}" cy="${y + 6}" rx="${(w / 2 - 12) * p}" ry="${12 * p}" fill="#eef6fb" opacity=".95"/>`;
  for (let i = 0; i < 9; i++) {
    const dx = (i - 4) * w / 11, dy = (i % 3) * 4;
    s += `<g transform="translate(${x + dx} ${y + 4 + dy}) scale(${p})" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".95">
      <line x1="-10" y1="0" x2="10" y2="0"/><line x1="-6" y1="-8" x2="6" y2="8"/><line x1="-6" y1="8" x2="6" y2="-8"/></g>`;
  }
  return s;
}
function plantula(x, y, s = 1, crec = 1, o = {}) {   // brote con dos cotiledones (y hojas verdaderas si crec>.6)
  if (crec <= 0) return '';
  const h = 70 * crec * s, c = o.color || '#7cc04a';
  let g = `<g transform="translate(${x} ${y})"><path d="M0 0 Q 4 ${-h * .5} 0 ${-h}" stroke="#5a9a3a" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>
    <ellipse cx="${-16 * s}" cy="${-h - 4 * s}" rx="${18 * s * crec}" ry="${9 * s * crec}" fill="${c}" transform="rotate(-25 ${-16 * s} ${-h - 4 * s})"/>
    <ellipse cx="${16 * s}" cy="${-h - 4 * s}" rx="${18 * s * crec}" ry="${9 * s * crec}" fill="${c}" transform="rotate(25 ${16 * s} ${-h - 4 * s})"/>`;
  if (crec > .6 && o.hojas) g += `<path d="M0 ${-h} q -6 -30 0 -40 q 6 10 0 40" fill="${o.hojas}"/>`;
  return g + '</g>';
}
function bandeja(x, y, w, cols, crec, o = {}) {   // bandeja de alvéolos vista de lado
  const cw = w / cols;
  let s = `<rect x="${x - w / 2 - 10}" y="${y}" width="${w + 20}" height="70" rx="10" fill="#2b2f33"/>`;
  for (let i = 0; i < cols; i++) {
    const cx = x - w / 2 + cw * (i + .5);
    s += `<rect x="${cx - cw / 2 + 6}" y="${y + 6}" width="${cw - 12}" height="22" rx="6" fill="#4a3226"/>`;
    s += plantula(cx, y + 12, o.s || .9, crec(i), { color: o.color && o.color(i) });
  }
  return s;
}
function ventana(x, y, w, h, o = {}) {   // ventana de casa con luz cálida y alféizar
  return `<rect x="${x - w / 2 - 20}" y="${y - 20}" width="${w + 40}" height="${h + 40}" rx="14" fill="#f3ead8"/>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="${o.cielo || '#bfe4f4'}"/>
    <rect x="${x - 5}" y="${y}" width="10" height="${h}" fill="#f3ead8"/><rect x="${x - w / 2}" y="${y + h / 2 - 5}" width="${w}" height="10" fill="#f3ead8"/>
    <rect x="${x - w / 2 - 50}" y="${y + h + 20}" width="${w + 100}" height="26" rx="6" fill="#e0d3b8"/>`;
}
function interior(o = {}) {   // pared de casa, cálida
  return `<rect width="960" height="960" fill="#f6e9d2"/><rect y="760" width="960" height="200" fill="#c99b6d"/>
    <rect y="752" width="960" height="12" fill="#b3855a"/>`;
}
function ajo(x, y, s = 1, p = 1) {   // cabeza de ajo
  const k = D.pop(p) * s; if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M0 -70 C 50 -60 70 -10 50 30 C 30 60 -30 60 -50 30 C -70 -10 -50 -60 0 -70 Z" fill="#f4efe2" stroke="#c9b99a" stroke-width="4"/>
    <path d="M0 -70 C 18 -40 20 20 10 52 M0 -70 C -18 -40 -20 20 -10 52" stroke="#d9ccb0" stroke-width="4" fill="none"/>
    <path d="M-6 -70 Q 0 -100 6 -70" fill="#e6dcc4"/>
    ${[-24, -10, 6, 22].map(dx => `<line x1="${dx}" y1="52" x2="${dx * 1.2}" y2="64" stroke="#b9a37c" stroke-width="3"/>`).join('')}</g>`;
}
function haba(x, y, s = 1, p = 1) {   // vaina de haba abierta con granos
  const k = D.pop(p) * s; if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k}) rotate(-12)">
    <path d="M-110 0 C -80 -46 80 -46 110 0 C 80 30 -80 30 -110 0 Z" fill="#7cb342" stroke="#4f8a2a" stroke-width="5"/>
    ${[-60, -20, 20, 60].map(dx => `<ellipse cx="${dx}" cy="-6" rx="20" ry="15" fill="#c5e1a5" stroke="#8bbf5a" stroke-width="3"/>`).join('')}</g>`;
}
function brujula(x, y, lado, p) {   // cartel de orientación: SUR o NORTE
  const k = D.pop(p); if (k <= 0) return '';
  const sur = lado === 'SUR';
  return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="70" fill="#fff" stroke="${sur ? '#d9a441' : '#7d8790'}" stroke-width="10"/>
    <path d="M0 ${sur ? 44 : -44} L-18 0 L18 0 Z" fill="${sur ? '#c0453a' : '#2f6f96'}"/>
    <text y="${sur ? -14 : 40}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="30" fill="#24401f">${lado}</text></g>`;
}
function naranjo(x, y, s = 1, frutos = 1, o = {}) {   // arbolito en maceta con frutos (naranja o limón)
  let g = `<g transform="translate(${x} ${y}) scale(${s})">${D.maceta(0, 0, 220, 140)}
    <rect x="-9" y="-150" width="18" height="160" rx="6" fill="#7a5235"/>
    <circle cx="0" cy="-230" r="130" fill="#3f8a3a"/><circle cx="-70" cy="-190" r="80" fill="#4a9a40"/><circle cx="72" cy="-200" r="84" fill="#4a9a40"/><circle cx="0" cy="-300" r="70" fill="#56a64a"/>`;
  const F = [[-80, -180], [60, -150], [-20, -260], [90, -250], [-60, -300], [30, -210], [-110, -230], [0, -150]];
  F.forEach(([fx, fy], i) => {
    const p = D.cl(frutos * F.length - i);
    if (p > 0) g += `<ellipse cx="${fx}" cy="${fy}" rx="${22 * p}" ry="${(o.limon ? 18 : 22) * p}" fill="${i % 2 && o.mixto ? '#f2d43a' : (o.limon ? '#f2d43a' : '#f28c28')}" stroke="rgba(0,0,0,.15)" stroke-width="3"/>`;
  });
  return g + '</g>';
}
function col(x, y, s = 1, dulce = 0) {   // col / kale redonda
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  [[-60, -40, 70], [60, -40, 70], [0, -70, 80], [-30, -110, 60], [30, -110, 60], [0, -130, 50]].forEach(([cx, cy, r], i) =>
    g += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${D.mix(i < 2 ? '#4f8f5a' : '#6fae6a', '#8fc06a', dulce * .3)}" stroke="#3a6e44" stroke-width="4"/>`);
  if (dulce > 0) g += `<text x="0" y="-210" text-anchor="middle" font-size="${60 * dulce}">✨</text>`;
  return g + '</g>';
}
function pared(x) {   // pared de casa a la izquierda, para arrimar macetas
  let s = `<rect x="0" y="0" width="${x}" height="960" fill="#c86f4a"/>`;
  for (let y = 0; y < 960; y += 36) for (let xx = (y / 36) % 2 ? -30 : 0; xx < x; xx += 64)
    s += `<rect x="${xx + 2}" y="${y + 2}" width="58" height="30" rx="3" fill="#d98a62"/>`;
  return s + `<rect x="${x - 8}" y="0" width="8" height="960" fill="rgba(0,0,0,.15)"/>`;
}

const ESCENAS = [
  // 1 · ¿Amanece escarcha en tu balcón? | Casi nada germina fuera, | pero tu balcón aún da cosecha.
  (t, k) => {
    const amanece = D.lerp(.75, .25, D.r(t, 0, 1.4));
    let s = D.fondo({ noche: amanece }) + D.sol(820, D.lerp(560, 170, D.r(t, .2, 1.8)), 50, t, .8);
    s += D.maceta(260, 560, 260, 160) + D.maceta(680, 560, 300, 175);
    s += escarcha(260, 560, 260, D.r(t, .2, .8)) + escarcha(680, 560, 300, D.r(t, .4, 1));
    if (t < k(1)) return s + D.etiqueta(PX, 210, '¿ESCARCHA?', D.r(t, .3, .7), { fs: 52, bg: '#fff' });
    [200, 260, 320].forEach(dx => s += `<ellipse cx="${dx}" cy="568" rx="9" ry="6" fill="#e9dcb0" stroke="#8a7a50" stroke-width="2"/>`);
    s += D.etiqueta(260, 420, 'NO GERMINA', D.r(t, k(1) + .2, k(1) + .6), { fs: 34, bg: '#c0453a', color: '#fff' });
    s += D.marca(260, 300, 'no', D.r(t, k(1) + .5, k(1) + .9), .7);
    s += D.acelga(680, 568, D.lerp(.3, .55, D.r(t, k(2), k(2) + .8)), {});
    if (t > k(2)) s += D.etiqueta(680, 160, 'DA COSECHA', D.r(t, k(2), k(2) + .4), { fs: 40 }) + D.marca(860, 260, 'ok', D.r(t, k(2) + .3, k(2) + .7), .7);
    return s;
  },
  // 2 · 1,3 °C de mínima en Toledo. | Con la tierra tan fría, | casi nada nace fuera. | ¿Qué se siembra?
  (t, k) => {
    let s = D.fondo({ noche: .7 }) + D.luna(150, 140, 46) + D.copos(t, 22, { op: .85 });
    if (t < k(1)) {
      s += D.termometro(PX, 180, D.lerp(10, 1.3, D.r(t, .1, 1.2)), { h: 440 });
      s += D.etiqueta(PX, 720, '1,3 °C', D.r(t, .8, 1.2), { fs: 52, bg: '#fff' });
      s += D.etiqueta(PX, 830, 'MÍNIMA · TOLEDO', D.r(t, 1, 1.4), { fs: 32 });
      return s;
    }
    s += D.maceta(PX, 560, 340, 190) + escarcha(PX, 560, 340, 1);
    [-60, 0, 60].forEach(dx => s += `<ellipse cx="${PX + dx}" cy="568" rx="10" ry="7" fill="#e9dcb0" stroke="#8a7a50" stroke-width="2"/>`);
    s += D.termometro(800, 260, 1, { h: 300 });
    s += D.etiqueta(PX, 260, 'TIERRA FRÍA', D.r(t, k(1), k(1) + .4), { fs: 40, bg: '#fff' });
    if (t > k(2)) s += D.marca(PX, 420, 'no', D.r(t, k(2), k(2) + .4), .8);
    if (t > k(3)) s += D.etiqueta(PX, 860, '¿QUÉ SE SIEMBRA?', D.r(t, k(3), k(3) + .5), { fs: 44 });
    return s;
  },
  // 3 · Al sur y resguardado: ajos y habas. | Al norte, | prácticamente nada. | Lo bueno pasa dentro de casa…
  (t, k) => {
    if (t < k(1)) {
      let s = D.fondo({ pared: 160 }) + D.sol(820, 150, 56, t);
      s += brujula(780, 360, 'SUR', D.r(t, .1, .6));
      s += D.maceta(PX, 560, 380, 190);
      s += ajo(380, 440, .9, D.r(t, .9, 1.4)) + haba(580, 450, .8, D.r(t, 1.2, 1.7));
      s += D.etiqueta(PX, 860, 'AJOS Y HABAS', D.r(t, 1.3, 1.7), { fs: 44 });
      return s;
    }
    if (t < k(3)) {
      let s = D.fondo({ noche: .45 }) + D.copos(t, 18, { op: .7 });
      s += brujula(780, 300, 'NORTE', D.r(t, k(1), k(1) + .5));
      s += D.maceta(PX, 560, 340, 190) + escarcha(PX, 560, 340, 1);
      s += D.etiqueta(PX, 860, 'PRÁCTICAMENTE NADA', D.r(t, k(2), k(2) + .4), { fs: 40, bg: '#fff' });
      s += D.marca(PX, 400, 'no', D.r(t, k(2), k(2) + .4), .8);
      return s;
    }
    let s = interior() + ventana(PX, 170, 420, 330);
    s += bandeja(PX, 560, 420, 5, i => D.r(t, k(3) + i * .12, k(3) + .7 + i * .12));
    s += D.etiqueta(PX, 860, 'DENTRO DE CASA…', D.r(t, k(3) + .2, k(3) + .6), { fs: 42 });
    return s;
  },
  // 4 · Lechugas y tomates, al semillero. | Pimientos y berenjenas, | solo si puedes darles calor extra; | si no, | en febrero. | Todo se trasplanta en marzo o abril.
  (t, k) => {
    let s = interior() + ventana(PX, 120, 380, 260);
    if (t < k(1)) {
      s += bandeja(PX, 560, 560, 6, i => D.r(t, .3 + i * .12, 1 + i * .12), { color: i => i < 3 ? '#a6db6a' : '#5fa83a' });
      s += D.etiqueta(330, 470, 'LECHUGA', D.r(t, .5, .9), { fs: 34, bg: '#fff' }) + D.etiqueta(630, 470, 'TOMATE', D.r(t, .8, 1.2), { fs: 34, bg: '#fff' });
      s += D.etiqueta(PX, 860, 'AL SEMILLERO', D.r(t, 1.2, 1.6), { fs: 44 });
      return s;
    }
    if (t < k(5)) {
      const conCalor = t < k(3);
      s += bandeja(PX, 560, 420, 4, i => conCalor ? D.r(t, k(2) + i * .15, k(2) + .8 + i * .15) : 0);
      s += D.etiqueta(PX, 470, 'PIMIENTO · BERENJENA', D.r(t, k(1), k(1) + .4), { fs: 32, bg: '#fff' });
      if (t > k(2) && conCalor) {   // esterilla de calor bajo la bandeja
        s += `<rect x="${PX - 240}" y="636" width="480" height="20" rx="8" fill="#e65c3a"/>`;
        for (let i = 0; i < 5; i++) { const yy = 620 - ((t * 60 + i * 30) % 120); s += `<path d="M${PX - 200 + i * 100} ${yy + 40} q 12 -20 0 -40" stroke="#e65c3a" stroke-width="6" fill="none" opacity=".7"/>`; }
        s += D.etiqueta(PX, 860, 'CON CALOR EXTRA', D.r(t, k(2) + .2, k(2) + .6), { fs: 40, bg: '#e65c3a', color: '#fff' });
      }
      if (!conCalor) s += D.calendario(PX, 840, 'SI NO', 'FEBRERO', { w: 300, h: 190, fs: 54, s: D.pop(D.r(t, k(3), k(4) + .3)) });
      return s;
    }
    s += bandeja(300, 560, 300, 4, () => 1);
    s += D.flecha(470, 560, 620, 560, D.r(t, k(5), k(5) + .6));
    s += D.maceta(760, 520, 220, 140) + plantula(760, 528, 1.4, D.r(t, k(5) + .5, k(5) + 1));
    s += D.calendario(PX, 840, 'TRASPLANTE', 'MAR-ABR', { w: 320, h: 190, fs: 54, s: D.pop(D.r(t, k(5) + .2, k(5) + .7)) });
    return s;
  },
  // 5 · Hojas, coles y cítricos. | Acelgas y espinacas, | cortando a demanda; | las coles, | más dulces tras las heladas. | Y plena temporada de limones y naranjas.
  (t, k) => {
    let s = D.fondo();
    if (t < k(1)) {
      s += D.maceta(190, 600, 220, 140) + D.acelga(190, 606, .42, {});
      s += D.maceta(PX, 600, 220, 140) + col(PX, 606, .7);
      s += naranjo(770, 600, .62, 1, { mixto: true });
      ['HOJAS', 'COLES', 'CÍTRICOS'].forEach((w, i) => s += D.etiqueta([190, PX, 770][i], 860, w, D.r(t, .2 + i * .4, .6 + i * .4), { fs: 34 }));
      return s;
    }
    if (t < k(3)) {
      s += D.maceta(PX, 600, 340, 180);
      const q = D.r(t, k(2) + .2, k(2) + .9);
      s += D.acelga(PX, 606, .9, { quitar: { e1: q } });
      s += D.tijeras(D.lerp(860, 640, D.r(t, k(2) - .3, k(2) + .3)), 430, 200, .5 + .5 * Math.sin(t * 10), .8);
      s += D.etiqueta(PX, 140, 'ACELGAS Y ESPINACAS', D.r(t, k(1), k(1) + .4), { fs: 36 });
      s += D.etiqueta(PX, 880, 'A DEMANDA', D.r(t, k(2), k(2) + .4), { fs: 40, bg: '#fff' });
      return s;
    }
    if (t < k(5)) {
      s = D.fondo({ noche: D.lerp(.45, 0, D.r(t, k(4), k(4) + 1)) }) + (t < k(4) + .6 ? D.copos(t, 16, { op: .7 }) : '');
      s += D.maceta(PX, 600, 340, 180) + col(PX, 606, 1.1, D.r(t, k(4) + .4, k(4) + 1));
      s += D.etiqueta(PX, 140, 'TRAS LA HELADA', D.r(t, k(3), k(3) + .4), { fs: 38, bg: '#fff' });
      s += D.etiqueta(PX, 880, 'MÁS DULCES', D.r(t, k(4) + .3, k(4) + .7), { fs: 44 });
      return s;
    }
    s += naranjo(320, 600, .95, D.r(t, k(5), k(5) + 1.2));
    s += naranjo(680, 600, .95, D.r(t, k(5) + .3, k(5) + 1.5), { limon: true });
    s += D.etiqueta(PX, 140, 'PLENA TEMPORADA', D.r(t, k(5), k(5) + .4), { fs: 42 });
    return s;
  },
  // 6 · Riega mucho menos. | En las heladas fuertes, | arrima las macetas a la pared o tápalas con velo antiheladas. | Y no trasplantes fuera hasta marzo.
  (t, k) => {
    if (t < k(1)) {
      let s = D.fondo() + D.maceta(PX, 600, 320, 180) + D.acelga(PX, 606, .7, {});
      s += D.regadera(720, 330, -25, .8) + (t < 1 ? D.gotas(590, 350, t, 6, 160) : '');
      s += D.medidor(230, 860, 500, D.lerp(.6, .22, D.r(t, .5, 1.5)));
      s += D.etiqueta(PX, 160, 'MUCHO MENOS', D.r(t, .4, .8), { fs: 44 });
      return s;
    }
    if (t < k(3)) {
      let s = D.fondo({ noche: .75 }) + D.luna(820, 130, 46) + D.copos(t, 22) + pared(170);
      const arr = D.r(t, k(2), k(2) + .9);
      s += D.maceta(D.lerp(560, 300, arr), 600, 240, 150) + D.acelga(D.lerp(560, 300, arr), 606, .45, {});
      s += D.maceta(760, 600, 240, 150) + D.acelga(760, 606, .45, {});
      s += D.manta(760, 380, 300, 230, D.r(t, k(2) + 1.4, k(2) + 2.4));
      s += D.etiqueta(PX, 160, 'HELADA FUERTE', D.r(t, k(1), k(1) + .4), { fs: 40, bg: '#fff' });
      if (t > k(2) + .8) s += D.etiqueta(330, 880, 'A LA PARED', D.r(t, k(2) + .8, k(2) + 1.2), { fs: 32 });
      if (t > k(2) + 2) s += D.etiqueta(760, 880, 'VELO', D.r(t, k(2) + 2, k(2) + 2.4), { fs: 32 });
      return s;
    }
    let s = D.fondo();
    s += bandeja(280, 600, 260, 3, () => 1);
    s += D.flecha(450, 600, 620, 600, 1, '#c0453a') + D.marca(535, 520, 'no', D.r(t, k(3) + .2, k(3) + .6), .6);
    s += D.calendario(740, 330, 'FUERA, DESDE', 'MARZO', { w: 300, h: 200, fs: 64, s: D.pop(D.r(t, k(3) + .4, k(3) + .9)) });
    return s;
  },
  // 7 · Siembra dentro y riega poco. | Y ve cortando lo justo: | en frío, | las plantas aguantan muy bien en la maceta.
  (t, k) => {
    if (t < k(1)) {
      let s = interior() + ventana(300, 170, 300, 260);
      s += bandeja(300, 560, 300, 4, () => 1);
      s += D.regadera(700, 470, -15, .7) + D.medidor(560, 860, 340, .25);
      s += D.etiqueta(300, 860, 'SIEMBRA DENTRO', D.r(t, .2, .6), { fs: 32 });
      s += D.etiqueta(700, 330, 'RIEGA POCO', D.r(t, .8, 1.2), { fs: 34 });
      return s;
    }
    let s = D.fondo({ noche: .3 }) + D.copos(t, 12, { op: .6 });
    s += D.maceta(PX, 600, 340, 180);
    const q = D.r(t, k(1) + .3, k(1) + 1);
    s += D.acelga(PX, 606, .9, { quitar: { e2: q } });
    s += D.tijeras(D.lerp(860, 650, D.r(t, k(1) - .2, k(1) + .4)), 440, 200, .5 + .5 * Math.sin(t * 10), .8);
    s += D.etiqueta(PX, 140, 'LO JUSTO', D.r(t, k(1), k(1) + .4), { fs: 44 });
    if (t > k(3)) s += D.etiqueta(PX, 880, 'AGUANTA EN LA MACETA', D.r(t, k(3), k(3) + .4), { fs: 36, bg: '#fff' }) + D.marca(800, 300, 'ok', D.r(t, k(3) + .3, k(3) + .7), .7);
    return s;
  },
];
