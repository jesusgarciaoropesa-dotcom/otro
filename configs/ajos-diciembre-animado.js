// Escenas del reel animado «Esta semana en el balcón: ajos» (una por lámina de ajos-diciembre-reel.json).
// Cada dibujo enseña lo que dice la voz en ese momento: k(n) = inicio del trozo n (0 = titular).
const PX = 480, PY = 600;

// ---- dibujos del ajo ----
function diente(x, y, s = 1, ang = 0, o = {}) {        // x,y = base del diente; punta hacia arriba
  const c = o.color || '#f6ecef', l = o.raya || '#d9a3b8';
  const glow = o.glow ? `<path d="M0 6 C -46 0 -44 -60 0 -112 C 44 -60 46 0 0 6 Z" fill="none" stroke="${o.glow}" stroke-width="10"/>` : '';
  return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">${glow}
    <path d="M0 0 C -36 -4 -36 -56 0 -100 C 36 -56 36 -4 0 0 Z" fill="${c}" stroke="#b98aa0" stroke-width="3"/>
    <path d="M-12 -8 C -20 -40 -12 -70 0 -96" stroke="${l}" stroke-width="4" fill="none"/>
    <path d="M12 -8 C 20 -40 12 -70 0 -96" stroke="${l}" stroke-width="4" fill="none"/>
    <rect x="-14" y="-4" width="28" height="8" rx="4" fill="#c9a98a"/></g>`;
}
function cabeza(x, y, s = 1, o = {}) {                  // x,y = centro de la cabeza
  const c = o.podrida ? '#8a6a4a' : '#f6ecef', l = o.podrida ? '#5a4030' : '#d9a3b8';
  let g = `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 -120 Q 0 -150 10 -120" stroke="#c9b48a" stroke-width="10" fill="none"/>`;
  [[-62, .9], [62, .9], [-34, 1], [34, 1], [0, 1.05]].forEach(([dx, k]) =>
    g += `<ellipse cx="${dx}" cy="0" rx="${46 * k}" ry="${100 * k}" fill="${c}" stroke="${l}" stroke-width="4"/>`);
  g += `<path d="M-90 40 Q 0 120 90 40" fill="none" stroke="${l}" stroke-width="4"/>`;
  for (let i = -3; i <= 3; i++) g += `<path d="M${i * 12} 92 l${i * 6} 26" stroke="#c9b48a" stroke-width="4"/>`;
  return g + '</g>';
}
function plantaAjo(x, y, alto = 1, s = 1, o = {}) {    // x,y = base sobre la tierra
  const verde = o.color || '#5a9a3c';
  const hojas = [[-26, 300], [-12, 360], [4, 390], [18, 340], [30, 280]];
  let g = `<g transform="translate(${x} ${y}) scale(${s})">`;
  hojas.forEach(([a, L], i) => {
    const h = L * alto;
    g += `<path d="M${(i - 2) * 5} 0 Q ${a * 1.2} ${-h * .55} ${a * 3.2} ${-h}" stroke="${i % 2 ? verde : '#4a8a30'}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  });
  return g + '</g>';
}
function corte(x, y, w = 520, h = 340, o = {}) {      // maceta vista en corte: x = centro, y = borde de arriba
  const b = w * .82;
  let s = `<path d="M${x - w / 2} ${y} L${x - b / 2} ${y + h} L${x + b / 2} ${y + h} L${x + w / 2} ${y} Z" fill="#c4683f"/>
    <path d="M${x - w / 2 + 18} ${y + 30} L${x - b / 2 + 16} ${y + h - 16} L${x + b / 2 - 16} ${y + h - 16} L${x + w / 2 - 18} ${y + 30} Z" fill="#5a3b2a"/>
    <rect x="${x - w / 2 - 12}" y="${y - 6}" width="${w + 24}" height="36" rx="8" fill="#d77a4e"/>`;
  if (o.agua) s += `<path d="M${x - b / 2 + 16} ${y + h - 16 - o.agua} L${x + b / 2 - 16} ${y + h - 16 - o.agua} L${x + b / 2 - 16} ${y + h - 16} L${x - b / 2 + 16} ${y + h - 16} Z" fill="#4a8fd1" opacity=".75"/>`;
  if (o.agujeros) [-1, 0, 1].forEach(i => s += `<rect x="${x + i * 90 - 12}" y="${y + h - 18}" width="24" height="22" fill="#2a1a12"/>`);
  return s;
}
function regla(x, y1, y2, texto, p = 1, color = '#fff') {
  if (p <= 0) return '';
  const ye = D.lerp(y1, y2, p);
  return `<g><line x1="${x}" y1="${y1}" x2="${x}" y2="${ye}" stroke="${color}" stroke-width="6"/>
    <line x1="${x - 18}" y1="${y1}" x2="${x + 18}" y2="${y1}" stroke="${color}" stroke-width="6"/>
    <line x1="${x - 18}" y1="${ye}" x2="${x + 18}" y2="${ye}" stroke="${color}" stroke-width="6"/></g>` +
    D.etiqueta(x, (y1 + ye) / 2 + 12, texto, D.r(p, .6, 1), { fs: 34 });
}
function horiz(x1, x2, y, texto, p = 1) {
  if (p <= 0) return '';
  const xe = D.lerp(x1, x2, p);
  return `<g stroke="#fff" stroke-width="6"><line x1="${x1}" y1="${y}" x2="${xe}" y2="${y}"/><line x1="${x1}" y1="${y - 16}" x2="${x1}" y2="${y + 16}"/><line x1="${xe}" y1="${y - 16}" x2="${xe}" y2="${y + 16}"/></g>` +
    D.etiqueta((x1 + xe) / 2, y - 40, texto, D.r(p, .6, 1), { fs: 32 });
}
function bolsa(x, y, s = 1, p = 1) {                   // malla de ajos del súper
  const k = D.pop(p) * s; if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <path d="M-110 -120 L110 -120 L90 130 L-90 130 Z" fill="#e8e1d2" stroke="#7d8790" stroke-width="5"/>
    ${[-60, -20, 20, 60].map(dx => `<line x1="${dx}" y1="-120" x2="${dx * .8}" y2="130" stroke="#c0453a" stroke-width="3"/>`).join('')}
    <rect x="-90" y="-60" width="180" height="56" rx="10" fill="#c0453a"/>
    <text x="0" y="-22" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="#fff">SÚPER</text>
    ${cabeza(-40, 70, .32)}${cabeza(40, 70, .32)}</g>`;
}
function sobreAjo(x, y, s = 1, p = 1) {
  const k = D.pop(p) * s; if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-90" y="-120" width="180" height="240" rx="12" fill="#fbf3e2" stroke="#3f6b3a" stroke-width="6"/>
    <rect x="-90" y="-120" width="180" height="50" rx="12" fill="#3f6b3a"/>
    <text x="0" y="-84" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#fff">DE SIEMBRA</text>
    ${cabeza(0, 10, .45)}
    <text x="0" y="100" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="34" fill="#24401f">AJO</text></g>`;
}
function reloj(x, y, t, p = 1) {
  const k = D.pop(p); if (k <= 0) return '';
  return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="70" fill="#fff" stroke="#24401f" stroke-width="8"/>
    <line x1="0" y1="0" x2="0" y2="-48" stroke="#24401f" stroke-width="8" stroke-linecap="round" transform="rotate(${t * 240})"/>
    <line x1="0" y1="0" x2="34" y2="0" stroke="#c0453a" stroke-width="8" stroke-linecap="round" transform="rotate(${t * 40})"/><circle r="8" fill="#24401f"/></g>`;
}

const ESCENAS = [
  // 1 · ¿Tienes una maceta vacía? | Aún llegas a plantar ajos. | Pero hay un error que hace que broten mal.
  (t, k) => {
    let s = D.fondo() + D.maceta(PX, PY);
    if (t < k(1)) s += D.etiqueta(PX, 420, '¿VACÍA?', D.r(t, .3, .8), { fs: 44, bg: '#fff' });
    const pd = D.r(t, k(1), k(1) + .6);
    if (pd > 0) s += diente(PX, D.lerp(300, PY + 4, pd), 1.1);
    const pp = D.r(t, k(1) + .6, k(2));
    if (pp > 0) s += plantaAjo(PX, PY + 8, pp * .8);
    s += D.calendario(170, 160, 'DIC', 'AJOS', { w: 220, h: 200, fs: 48, s: D.pop(D.r(t, k(1), k(1) + .5)) });
    s += D.etiqueta(760, 200, '¡OJO!', D.r(t, k(2), k(2) + .5), { fs: 48, bg: '#c0453a', color: '#fff' });
    s += D.marca(760, 360, 'no', D.r(t, k(2) + .3, k(2) + .7));
    return s;
  },
  // 2 · Diciembre es el último mes. | El ajo necesita pasar frío para formar bien la cabeza. | Pero ojo con qué ajo usas.
  (t, k) => {
    const frio = D.r(t, k(1), k(1) + .8);
    let s = D.fondo({ noche: frio * .5 }) + (frio > 0 ? D.copos(t, 20, { op: frio }) : '');
    ['OCT', 'NOV', 'DIC'].forEach((m, i) => {
      const last = i === 2;
      s += D.calendario(200 + i * 280, 150, m, last ? 'ÚLTIMO' : '✓', { w: 220, h: 200, fs: last ? 40 : 70, color: last ? '#c0453a' : '#3f6b3a', s: D.pop(D.r(t, .1 + i * .3, .5 + i * .3)) * (last ? 1.1 : .85), op: (!last && t > k(0) + 1.2) ? .5 : 1 });
    });
    s += corte(PX, 470, 520, 330);
    const pc = D.r(t, k(1) + .4, k(2) - .2);
    s += plantaAjo(PX, 500, D.lerp(.25, .5, pc), .8) + cabeza(PX, 650, D.lerp(.25, .6, pc));
    if (frio > 0) s += D.termometro(860, 360, D.lerp(10, 0, frio), { h: 260 });
    if (pc > .5) s += D.etiqueta(PX, 800, 'FORMA LA CABEZA', D.r(t, k(1) + 1.5, k(1) + 2), { fs: 30 });
    s += D.etiqueta(PX, 330, '¿QUÉ AJO?', D.r(t, k(2), k(2) + .5), { fs: 40, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
    return s;
  },
  // 3 · Ni cabeza entera ni ajo del súper. | Se plantan dientes sueltos, | y los del súper a veces llevan antigerminante. | Mejor ajo de siembra o ecológico.
  (t, k) => {
    let s = D.fondo() + D.maceta(PX, 700, 360, 160);
    const sep = D.r(t, k(1), k(1) + .9);
    if (sep < .05) {
      s += cabeza(PX, 470, .9);
      s += D.marca(PX + 150, 330, 'no', D.r(t, .4, .8), .8);
    } else {
      [[-150, -10], [-80, -30], [0, -40], [80, -30], [150, -10]].forEach(([dx, dy], i) =>
        s += diente(PX + dx * sep * 1.3, 560 + dy * sep, 1.05, dx / 12));
      s += D.marca(PX + 260, 360, 'ok', D.r(t, k(1) + .6, k(1) + 1), .7) + D.etiqueta(PX, 330, 'DIENTES SUELTOS', D.r(t, k(1) + .4, k(1) + .8), { fs: 34 });
    }
    s += bolsa(180, 260, .9, D.r(t, k(2), k(2) + .5));
    s += D.etiqueta(200, 440, 'ANTIGERMINANTE', D.r(t, k(2) + .6, k(2) + 1), { fs: 26, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
    s += D.marca(300, 140, 'no', D.r(t, k(2) + .9, k(2) + 1.3), .6);
    s += sobreAjo(800, 260, .9, D.r(t, k(3), k(3) + .5)) + D.marca(890, 120, 'ok', D.r(t, k(3) + .3, k(3) + .7), .6);
    s += D.etiqueta(800, 440, 'O ECOLÓGICO', D.r(t, k(3) + .6, k(3) + 1), { fs: 28 });
    return s;
  },
  // 4 · Los de fuera, los más grandes. | Cuanto mayor es el diente, | mayor es la cabeza. | Ahora, cómo se entierra.
  (t, k) => {
    let s = D.fondo();
    const fase2 = t > k(1);
    if (!fase2) {
      // la cabeza abierta: los de fuera grandes, los de dentro pequeños
      const glow = D.r(t, .3, .7) > 0 ? '#f7c948' : null;
      [[-200, 1.3, 1], [200, 1.3, 1], [-110, 1.1, 1], [110, 1.1, 1], [-30, .75, 0], [30, .75, 0]].forEach(([dx, sc, fuera]) =>
        s += diente(PX + dx, 640, sc, dx / 14, { glow: fuera ? glow : null }));
      s += D.etiqueta(PX, 300, 'LOS DE FUERA', D.r(t, .3, .7), { fs: 40 });
      s += D.flecha(240, 360, 290, 480, D.r(t, .5, .9)) + D.flecha(720, 360, 670, 480, D.r(t, .5, .9));
    } else {
      const pg = D.r(t, k(1), k(1) + .7);
      s += diente(250, 640, D.lerp(.8, 1.5, pg), 0, { glow: '#f7c948' });
      s += D.flecha(370, 560, 560, 560, D.r(t, k(2) - .2, k(2) + .3));
      s += cabeza(740, 540, D.lerp(.4, 1.05, D.r(t, k(2), k(2) + .8)));
      s += D.etiqueta(250, 300, 'DIENTE GRANDE', D.r(t, k(1), k(1) + .4), { fs: 30 }) + D.etiqueta(740, 300, 'CABEZA GRANDE', D.r(t, k(2), k(2) + .4), { fs: 30 });
      const pp = D.r(t, k(3), k(3) + .5);
      if (pp > 0) s += `<g opacity="${pp}">${D.maceta(PX, 800, 260, 120)}</g>` + D.etiqueta(PX, 760, '¿CÓMO SE ENTIERRA?', pp, { fs: 30, bg: '#fff' });
    }
    return s;
  },
  // 5 · Punta arriba, a 3 o 4 cm. | En maceta de al menos 20 cm de fondo, | con drenaje y separados 10 cm. | Y luego, | casi nada que hacer.
  (t, k) => {
    let s = D.fondo();
    const y0 = 340, h = 440;
    s += corte(PX, y0, 600, h, { agujeros: t > k(2) });
    const tierra = y0 + 30;
    const pd = D.r(t, .2, k(0) + 1.1);
    const xs = t > k(2) ? [PX - 150, PX, PX + 150] : [PX];
    xs.forEach((x, i) => {
      const p = i === 1 || xs.length === 1 ? pd : D.r(t, k(2) + .2 + i * .15, k(2) + .8 + i * .15);
      s += diente(x, D.lerp(130, tierra + 70, p), .7);
      const brote = D.r(t, k(4), k(4) + 1);
      if (brote > 0) s += plantaAjo(x, tierra + 2, brote * .4, .7);
    });
    s += D.etiqueta(PX, 110, 'PUNTA ARRIBA ↑', D.r(t, .3, .7), { fs: 36 });
    if (pd > .9) s += regla(PX + 70, tierra, tierra + 70, '3-4 cm', D.r(t, k(0) + .8, k(0) + 1.3));
    s += regla(PX + 330, y0, y0 + h, '20 cm', D.r(t, k(1), k(1) + .8));
    if (t > k(2)) {
      s += horiz(PX - 150, PX, tierra + 140, '10 cm', D.r(t, k(2) + .6, k(2) + 1.1));
      s += D.gotas(PX - 90, y0 + h + 4, t, 3, 60) + D.gotas(PX + 90, y0 + h + 4, t, 3, 60);
      s += D.etiqueta(PX - 270, y0 + h + 60, 'DRENAJE', D.r(t, k(2), k(2) + .4), { fs: 28, bg: '#fff' });
    }
    s += D.marca(820, 160, 'ok', D.r(t, k(4), k(4) + .4), .8);
    return s;
  },
  // 6 · Sol directo y poco riego. | En invierno apenas necesita agua, | y nunca encharques: | el exceso pudre las cabezas. | ¿Tienes prisa? Hay un atajo.
  (t, k) => {
    const inv = D.r(t, k(1), k(1) + .5) * (t < k(2) ? 1 : 0);
    let s = D.fondo() + D.sol(820, 130, 56, t, D.r(t, .2, .7) * (1 - inv * .6));
    if (inv > 0) s += D.copos(t, 16, { op: inv });
    if (t < k(2)) {
      s += corte(PX, 420, 520, 360) + plantaAjo(PX, 452, .9, .9) + cabeza(PX, 640, .5);
      if (t > k(1)) s += D.regadera(700, 300, -20, .7) + D.gotas(570, 320, t, 3, 110) + D.etiqueta(260, 300, 'APENAS AGUA', D.r(t, k(1) + .2, k(1) + .6), { fs: 30, bg: '#fff' });
      else s += D.etiqueta(250, 160, 'SOL DIRECTO', D.r(t, .3, .7), { fs: 34 });
    } else if (t < k(4)) {
      const nivel = D.lerp(0, 260, D.r(t, k(2), k(2) + 1));
      s += corte(PX, 420, 520, 360, { agua: nivel }) + plantaAjo(PX, 452, .9, .9, { color: t > k(3) ? '#9a9a3a' : null }) + cabeza(PX, 640, .5, { podrida: t > k(3) + .3 });
      s += D.regadera(720, 260, -40, .8) + D.gotas(560, 270, t, 9, 170);
      s += D.marca(200, 260, 'no', D.r(t, k(2), k(2) + .4), .8) + D.etiqueta(200, 420, 'ENCHARCADO', D.r(t, k(2) + .2, k(2) + .6), { fs: 30, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
      s += D.etiqueta(PX, 880, 'CABEZA PODRIDA', D.r(t, k(3) + .3, k(3) + .7), { fs: 32, bg: '#c0453a', color: '#fff' });
    } else {
      s += D.maceta(PX, 620, 300, 160) + plantaAjo(PX, 630, .7, .8);
      s += reloj(PX, 300, t, D.r(t, k(4), k(4) + .4)) + D.etiqueta(PX, 470, '¿PRISA?', D.r(t, k(4) + .2, k(4) + .6), { fs: 40 });
    }
    return s;
  },
  // 7 · ¿Prisa? Cosecha ajetes. | Plántalos más juntos | y córtalos cuando lo verde mida 20 o 25 cm. | Las cabezas, | a principios de verano.
  (t, k) => {
    const ver = D.r(t, k(3), k(3) + .6);
    let s = D.fondo() + (ver > 0 ? D.sol(820, 130, 60, t, ver) : '');
    if (t < k(3)) {
      s += D.maceta(PX, 640, 460, 170);
      const xs = [-150, -100, -50, 0, 50, 100, 150];
      const crece = D.r(t, k(1) + .3, k(2) + .6);
      xs.forEach((dx, i) => {
        const p = D.r(t, k(1) + i * .08, k(1) + .4 + i * .08);
        if (p > 0) s += plantaAjo(PX + dx, 650, D.lerp(.15, .62, crece) * p, .55);
      });
      s += D.etiqueta(PX, 200, t < k(2) ? 'MÁS JUNTOS' : 'AJETES', D.r(t, k(1), k(1) + .4), { fs: 38 });
      if (t > k(2)) {
        s += regla(800, 640, 640 - 230, '20-25 cm', D.r(t, k(2), k(2) + .8));
        s += D.tijeras(D.lerp(1000, 640, D.r(t, k(2) + .8, k(2) + 1.4)), 600, 190, .5 + .5 * Math.sin(t * 10), .8);
      }
      s += D.etiqueta(160, 120, 'POCAS SEMANAS', D.r(t, .2, .6), { fs: 28, bg: '#fff' });
    } else {
      s += D.maceta(PX, 660, 360, 160) + plantaAjo(PX, 670, .8, .8, { color: '#b9b04a' });
      s += cabeza(PX + 230, 520, .6 * D.pop(ver)) + cabeza(PX - 230, 520, .6 * D.pop(D.r(t, k(3) + .2, k(3) + .8)));
      s += D.calendario(200, 170, 'VERANO', 'JUN', { w: 230, h: 200, fs: 70, s: D.pop(D.r(t, k(4), k(4) + .5)), color: '#d9a441' });
    }
    return s;
  },
];
