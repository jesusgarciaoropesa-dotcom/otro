// Escenas del reel animado «Esta semana en el balcón: espinacas con las heladas de enero»
// (una por lámina de espinacas-enero-reel.json). Cada dibujo enseña lo que dice la voz en ese momento:
// k(n) = inicio del trozo n de la lámina (0 = titular).
const PX = 480;

// ---- dibujos propios ----
const HOJAS_ESP = [
  { id: 'e1', a: -70, L: 250, w: 120 }, { id: 'e2', a: 70, L: 250, w: 120 },
  { id: 'e3', a: -45, L: 290, w: 128 }, { id: 'e4', a: 45, L: 290, w: 128 },
  { id: 'i1', a: -22, L: 270, w: 116 }, { id: 'i2', a: 22, L: 270, w: 116 },
  { id: 'c1', a: -8, L: 170, w: 80 }, { id: 'c2', a: 9, L: 160, w: 76 }, { id: 'c3', a: 0, L: 120, w: 60 },
];
function espinaca(x, y, s = 1, o = {}) {   // roseta de espinaca: hojas anchas verde oscuro, peciolo verde
  const quitar = o.quitar || {}, crec = o.crec == null ? 1 : o.crec, hielo = o.hielo || 0;
  let out = '';
  for (const h of HOJAS_ESP) {
    if ((o.ocultar || []).includes(h.id)) continue;
    const hh = { ...h, p: '#6fae4a', L: h.L * (h.id[0] === 'c' ? D.lerp(.5, 1, crec) : 1) };
    out += D.hoja(hh, { caida: quitar[h.id] || 0, color: D.mix('#2f7a34', '#7fa9a0', hielo * .5), oscuro: '#1f5a26', glow: (o.resaltar || {})[h.id] });
  }
  let g = `<g transform="translate(${x} ${y}) scale(${s})">${out}`;
  if (hielo > 0) for (let i = 0; i < 14; i++) {   // cristalitos de escarcha sobre las hojas
    const a = (i * 47) % 360, rr = 60 + (i * 37) % 180;
    g += `<circle cx="${Math.sin(a) * rr * .8}" cy="${-120 - Math.cos(a) * rr * .5}" r="${5 * hielo}" fill="#ffffff" opacity=".9"/>`;
  }
  return g + '</g>';
}
function plantula(x, y, s = 1, crec = 1, o = {}) {   // espinaca recién nacida: dos cotiledones alargados
  if (crec <= 0) return '';
  const h = 60 * crec * s, c = o.color || '#7cc04a';
  return `<g transform="translate(${x} ${y})"><path d="M0 0 Q 3 ${-h * .5} 0 ${-h}" stroke="#5a9a3a" stroke-width="${6 * s}" fill="none" stroke-linecap="round"/>
    <ellipse cx="${-20 * s}" cy="${-h - 4 * s}" rx="${24 * s * crec}" ry="${7 * s * crec}" fill="${c}" transform="rotate(-20 ${-20 * s} ${-h - 4 * s})"/>
    <ellipse cx="${20 * s}" cy="${-h - 4 * s}" rx="${24 * s * crec}" ry="${7 * s * crec}" fill="${c}" transform="rotate(20 ${20 * s} ${-h - 4 * s})"/></g>`;
}
function invernadero(x, y, w, h, p) {   // mini invernadero de plástico transparente que se cierra (p 0..1)
  if (p <= 0) return '';
  const hh = h * p;
  return `<g><rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh}" rx="18" fill="#dff1f7" opacity=".45" stroke="#9cc9d8" stroke-width="6"/>
    <path d="M${x - w / 2} ${y - hh + 30} Q ${x} ${y - hh - 40} ${x + w / 2} ${y - hh + 30}" fill="#dff1f7" opacity=".5" stroke="#9cc9d8" stroke-width="6"/>
    <line x1="${x - w / 2 + 30}" y1="${y - hh + 30}" x2="${x - w / 2 + 60}" y2="${y - 20}" stroke="#fff" stroke-width="8" opacity=".6" stroke-linecap="round"/></g>`;
}
function semillero(x, y, w, cols, crec) {   // bandeja de alvéolos con plántulas
  const cw = w / cols;
  let s = `<rect x="${x - w / 2 - 10}" y="${y}" width="${w + 20}" height="60" rx="10" fill="#2b2f33"/>`;
  for (let i = 0; i < cols; i++) {
    const cx = x - w / 2 + cw * (i + .5);
    s += `<rect x="${cx - cw / 2 + 6}" y="${y + 6}" width="${cw - 12}" height="20" rx="6" fill="#4a3226"/>`;
    s += plantula(cx, y + 10, .9, crec(i));
  }
  return s;
}
function escarchaMaceta(x, y, w, p) {   // capa blanca de escarcha sobre la tierra
  if (p <= 0) return '';
  return `<ellipse cx="${x}" cy="${y + 6}" rx="${(w / 2 - 12) * p}" ry="${12 * p}" fill="#eef6fb" opacity=".95"/>`;
}
function interior() {
  return `<rect width="960" height="960" fill="#f6e9d2"/><rect y="760" width="960" height="200" fill="#c99b6d"/><rect y="752" width="960" height="12" fill="#b3855a"/>`;
}
function ventana(x, y, w, h) {
  return `<rect x="${x - w / 2 - 20}" y="${y - 20}" width="${w + 40}" height="${h + 40}" rx="14" fill="#f3ead8"/>
    <rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" fill="#bfe4f4"/>
    <rect x="${x - 5}" y="${y}" width="10" height="${h}" fill="#f3ead8"/><rect x="${x - w / 2}" y="${y + h / 2 - 5}" width="${w}" height="10" fill="#f3ead8"/>`;
}
function regla(x, y1, y2, p, txt) {   // cinta métrica vertical junto a la maceta
  if (p <= 0) return '';
  const yy = D.lerp(y1, y2, p);
  let s = `<rect x="${x - 22}" y="${y1}" width="44" height="${yy - y1}" fill="#f2d43a" stroke="#b9952a" stroke-width="3"/>`;
  for (let v = y1 + 20; v < yy; v += 20) s += `<line x1="${x - 22}" y1="${v}" x2="${x - 4}" y2="${v}" stroke="#7a6420" stroke-width="3"/>`;
  return s + (p > .9 ? D.etiqueta(x, y2 + 50, txt, D.r(p, .9, 1), { fs: 32 }) : '');
}

const ESCENAS = [
  // 1 · ¿Tu espinaca pasa frío en el balcón? | En enero hiela casi 13 días, | y aguanta. | Lo que no aguanta es otra cosa.
  (t, k) => {
    const noche = t < k(2) ? .7 : D.lerp(.7, .15, D.r(t, k(2), k(2) + .8));
    let s = D.fondo({ noche }) + (t < k(2) + .4 ? D.copos(t, 22) : '');
    if (t < k(2)) s += D.luna(820, 130, 46);
    s += D.maceta(PX, 560, 360, 190) + escarchaMaceta(PX, 560, 360, 1);
    s += espinaca(PX, 570, .95, { hielo: t < k(2) ? 1 : 1 - D.r(t, k(2), k(2) + 1) });
    if (t > k(1) && t < k(3)) s += D.calendario(800, 300, 'ENERO', '13', { w: 220, h: 210, fs: 90, s: D.pop(D.r(t, k(1), k(1) + .5)) }) + D.etiqueta(800, 450, 'HELADAS', D.r(t, k(1) + .3, k(1) + .7), { fs: 30, bg: '#fff' });
    if (t > k(2) && t < k(3)) s += D.marca(180, 320, 'ok', D.r(t, k(2), k(2) + .4), .8) + D.etiqueta(PX, 870, 'AGUANTA', D.r(t, k(2), k(2) + .4), { fs: 46 });
    if (t > k(3)) s += `<text x="800" y="380" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="${200 * D.pop(D.r(t, k(3), k(3) + .5))}" fill="#d9a441">?</text>` + D.etiqueta(PX, 870, 'LO QUE NO AGUANTA…', D.r(t, k(3) + .2, k(3) + .6), { fs: 38, bg: '#fff' });
    return s;
  },
  // 2 · El frío no es su problema. | Casi 13 heladas en enero y unas 7 en febrero. | Es de clima fresco y lo lleva bien… salvo en un caso.
  (t, k) => {
    let s = D.fondo({ noche: .25 }) + D.copos(t, 12, { op: .6 });
    if (t < k(1)) {
      s += D.maceta(PX, 560, 360, 190) + espinaca(PX, 570, .95);
      s += D.termometro(160, 560, .15) + D.marca(800, 320, 'ok', D.r(t, .5, .9), .8);
      return s;
    }
    if (t < k(2)) {
      s += D.calendario(300, 380, 'ENERO', '13', { w: 260, h: 250, fs: 110, s: D.pop(D.r(t, k(1), k(1) + .5)) });
      s += D.calendario(660, 380, 'FEBRERO', '7', { w: 260, h: 250, fs: 110, s: D.pop(D.r(t, k(1) + 1.2, k(1) + 1.7)) });
      s += D.etiqueta(PX, 720, 'HELADAS · AEMET', D.r(t, k(1) + .3, k(1) + .7), { fs: 40 });
      return s;
    }
    s += D.maceta(PX, 560, 360, 190) + espinaca(PX, 570, .95);
    s += D.etiqueta(PX, 150, 'CLIMA FRESCO', D.r(t, k(2), k(2) + .4), { fs: 44 });
    if (t > k(2) + 2) s += D.etiqueta(PX, 870, 'SALVO EN UN CASO…', D.r(t, k(2) + 2, k(2) + 2.4), { fs: 40, bg: '#fff' });
    return s;
  },
  // 3 · La que sufre es la plántula recién nacida. | La espinaca ya crecida aguanta las heladas ligeras del balcón. | Sembrar ahora a la intemperie, | no.
  (t, k) => {
    let s = D.fondo({ noche: .6 }) + D.copos(t, 22);
    if (t < k(1)) {
      s += D.maceta(PX, 600, 320, 170) + escarchaMaceta(PX, 600, 320, 1);
      [-80, 0, 80].forEach((dx, i) => s += plantula(PX + dx, 606, 1.3, D.lerp(1, .75, D.r(t, .6, 1.6)), { color: D.mix('#7cc04a', '#a6a05a', D.r(t, .6, 1.6)) }));
      s += D.etiqueta(PX, 160, 'PLÁNTULA RECIÉN NACIDA', D.r(t, .3, .7), { fs: 38, bg: '#fff' });
      s += D.marca(PX, 400, 'no', D.r(t, 1, 1.4), .7);
      return s;
    }
    if (t < k(2)) {
      s += D.maceta(PX, 560, 360, 190) + escarchaMaceta(PX, 560, 360, 1) + espinaca(PX, 570, .95, { hielo: .6 });
      s += D.etiqueta(PX, 160, 'YA CRECIDA', D.r(t, k(1), k(1) + .4), { fs: 42 });
      s += D.marca(800, 330, 'ok', D.r(t, k(1) + .6, k(1) + 1), .8);
      return s;
    }
    s += D.maceta(PX, 600, 320, 170) + escarchaMaceta(PX, 600, 320, 1);
    s += plantula(PX - 60, 606, 1.2, D.r(t, k(2), k(2) + .6)) + plantula(PX + 60, 606, 1.2, D.r(t, k(2) + .2, k(2) + .8));
    s += D.etiqueta(PX, 160, 'SEMBRAR A LA INTEMPERIE', D.r(t, k(2), k(2) + .4), { fs: 36, bg: '#fff' });
    if (t > k(3)) s += D.marca(PX, 420, 'no', D.r(t, k(3), k(3) + .4), 1.1);
    return s;
  },
  // 4 · En pleno invierno, bajo techo. | En semillero o en mini invernadero. | La siembra buena, | en febrero y marzo. | Y ahora, | lo que ya puedes comer…
  (t, k) => {
    if (t < k(2)) {
      let s = interior() + ventana(PX, 120, 380, 260);
      s += semillero(PX, 600, 460, 5, i => D.r(t, .3 + i * .15, 1 + i * .15));
      s += invernadero(PX, 670, 560, 300, D.r(t, k(1) + .8, k(1) + 1.6));
      s += D.etiqueta(PX, 870, t < k(1) + .8 ? 'SEMILLERO' : 'MINI INVERNADERO', D.r(t, k(1), k(1) + .4), { fs: 42 });
      return s;
    }
    if (t < k(4)) {
      let s = D.fondo();
      s += D.calendario(300, 420, 'SIEMBRA', 'FEB', { w: 260, h: 240, fs: 100, s: D.pop(D.r(t, k(3), k(3) + .5)) });
      s += D.calendario(660, 420, 'SIEMBRA', 'MAR', { w: 260, h: 240, fs: 100, s: D.pop(D.r(t, k(3) + .4, k(3) + .9)) });
      s += D.etiqueta(PX, 150, 'LA SIEMBRA BUENA', D.r(t, k(2), k(2) + .4), { fs: 42 });
      return s;
    }
    let s = D.fondo() + D.maceta(PX, 560, 360, 190) + espinaca(PX, 570, .95, { resaltar: { e1: '#d9a441', e2: '#d9a441' } });
    s += D.etiqueta(PX, 150, 'Y AHORA…', D.r(t, k(4), k(4) + .4), { fs: 46 });
    return s;
  },
  // 5 · Corta las hojas de fuera. | Ahora crece despacio, | pero aguanta. | Deja el centro y la planta seguirá produciendo.
  (t, k) => {
    let s = D.fondo({ noche: .2 }) + D.maceta(PX, 600, 360, 190);
    if (t < k(1)) {
      s += espinaca(PX, 610, .95, { quitar: { e1: D.r(t, .5, 1.3) } });
      s += D.tijeras(D.lerp(160, 300, D.r(t, .1, .6)), 420, 20, .5 + .5 * Math.sin(t * 10), .8);
      s += D.etiqueta(PX, 150, 'HOJAS DE FUERA', D.r(t, .2, .6), { fs: 44 });
      return s;
    }
    if (t < k(3)) {
      s += espinaca(PX, 610, .95, { ocultar: ['e1'], crec: D.lerp(.6, .75, D.r(t, k(1), k(3))) }) + D.copos(t, 10, { op: .5 });
      s += D.etiqueta(PX, 150, 'CRECE DESPACIO', D.r(t, k(1), k(1) + .4), { fs: 42, bg: '#fff' });
      if (t > k(2)) s += D.marca(800, 330, 'ok', D.r(t, k(2), k(2) + .4), .8);
      return s;
    }
    s += espinaca(PX, 610, .95, { ocultar: ['e1', 'e2'], crec: D.r(t, k(3), k(3) + 2.5) * .5 + .5, resaltar: { c1: '#d9a441', c2: '#d9a441', c3: '#d9a441' } });
    s += D.etiqueta(PX, 150, 'DEJA EL CENTRO', D.r(t, k(3), k(3) + .4), { fs: 44 });
    return s;
  },
  // 6 · Siembra un grupo cada 3-4 semanas. | En maceta de 20 a 25 cm, | y tolera la semisombra. | Ojo en mayo: | con el calor se sube a flor.
  (t, k) => {
    if (t < k(1)) {
      let s = D.fondo();
      [[200, .45], [PX, .65], [760, .9]].forEach(([x, sc], i) => s += D.maceta(x, 600, 240, 150) + espinaca(x, 608, sc * .7 * D.r(t, .2 + i * .4, .7 + i * .4)));
      s += D.etiqueta(PX, 150, 'CADA 3-4 SEMANAS', D.r(t, .2, .6), { fs: 44 });
      s += D.flecha(290, 870, 680, 870, D.r(t, .4, 1.6));
      return s;
    }
    if (t < k(3)) {
      const sombra = t > k(2);
      let s = D.fondo() + D.maceta(PX, 560, 360, 190) + espinaca(PX, 570, .9);
      s += regla(740, 594, 754, D.r(t, k(1), k(1) + .8), '20-25 CM');
      if (sombra) s += `<rect width="960" height="960" fill="#24401f" opacity="${.25 * D.r(t, k(2), k(2) + .6)}"/>` + D.sol(820, 140, 56, t, .5) + D.etiqueta(PX, 150, 'SEMISOMBRA', D.r(t, k(2), k(2) + .4), { fs: 44 }) + D.marca(180, 320, 'ok', D.r(t, k(2) + .3, k(2) + .7), .7);
      return s;
    }
    let s = D.fondo() + D.sol(820, 150, 80, t);
    s += D.maceta(PX, 600, 340, 180) + espinaca(PX, 610, .85) + D.tallo_flor(PX, 560, 380, D.r(t, k(4), k(4) + 1.4));
    s += D.calendario(200, 300, 'OJO EN', 'MAYO', { w: 260, h: 200, fs: 70, s: D.pop(D.r(t, k(3), k(3) + .5)) });
    s += D.termometro(780, 560, D.r(t, k(4), k(4) + 1) * .8 + .1);
    if (t > k(4) + .8) s += D.etiqueta(PX, 880, 'SE SUBE A FLOR', D.r(t, k(4) + .8, k(4) + 1.2), { fs: 42, bg: '#fff' });
    return s;
  },
  // 7 · Aguanta, corta y siembra en febrero. | La espinaca crecida, | fuera; | la plántula, | bajo techo. | ¿Tienes espinacas este invierno?
  (t, k) => {
    if (t < k(1)) {
      let s = D.fondo({ noche: .2 }) + D.maceta(PX, 600, 340, 180) + espinaca(PX, 610, .9);
      s += D.calendario(780, 300, 'SIEMBRA', 'FEB', { w: 240, h: 210, fs: 84, s: D.pop(D.r(t, .8, 1.3)) });
      return s;
    }
    if (t < k(5)) {
      let s = D.fondo({ noche: .3 }) + D.copos(t, 10, { op: .6 });
      s += `<rect x="560" y="300" width="400" height="660" fill="#f6e9d2"/><rect x="560" y="300" width="400" height="10" fill="#b3855a"/>`;
      s += D.maceta(270, 600, 300, 170) + espinaca(270, 608, .75 * D.pop(D.r(t, k(1), k(1) + .6)));
      s += D.etiqueta(270, 880, 'FUERA', D.r(t, k(2), k(2) + .4), { fs: 40 });
      if (t > k(3)) {
        s += semillero(760, 640, 300, 4, i => D.r(t, k(3) + i * .12, k(3) + .6 + i * .12));
        s += invernadero(760, 700, 360, 240, D.r(t, k(4), k(4) + .6));
        s += D.etiqueta(760, 880, 'BAJO TECHO', D.r(t, k(4), k(4) + .4), { fs: 36 });
      }
      return s;
    }
    let s = D.fondo() + D.maceta(PX, 560, 360, 190) + espinaca(PX, 570, .95);
    s += `<text x="800" y="380" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="${180 * D.pop(D.r(t, k(5), k(5) + .5))}" fill="#d9a441">?</text>`;
    s += D.etiqueta(PX, 880, '¿Y TÚ?', D.r(t, k(5) + .2, k(5) + .6), { fs: 46 });
    return s;
  },
];
