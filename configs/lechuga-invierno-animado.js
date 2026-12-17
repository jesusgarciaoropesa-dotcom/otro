// Escenas del reel animado «Esta semana en el balcón: lechuga de invierno» (una por lámina de lechuga-invierno-reel.json).
// Cada dibujo enseña lo que dice la voz en ese momento: k(n) = inicio del trozo n (0 = titular).
const PX = 480, PY = 600;

// ---- dibujos de la lechuga ----
const HOJAS_L = [   // f = exterior (de fuera), m = media, c = centro
  { id: 'f1', a: -72, L: 250, w: 120 }, { id: 'f2', a: 72, L: 250, w: 120 },
  { id: 'f3', a: -44, L: 290, w: 130 }, { id: 'f4', a: 44, L: 290, w: 130 },
  { id: 'm1', a: -20, L: 270, w: 115 }, { id: 'm2', a: 20, L: 270, w: 115 },
  { id: 'c1', a: -6, L: 190, w: 90 }, { id: 'c2', a: 7, L: 170, w: 80 },
];
function hojaL(h, o = {}) {
  const L = h.L, w = h.w * .62, c = o.color || '#7cc04a', osc = o.oscuro || '#4f9a32';
  const caida = o.caida || 0, lado = h.a < 0 ? -1 : 1;
  const tr = caida ? `translate(${lado * caida * 180} ${caida * 380}) rotate(${lado * caida * 80})` : '';
  let fr = '';
  for (let i = 0; i < 7; i++) {   // borde rizado
    const an = Math.PI * (i / 6), rx = Math.cos(an) * w * .95, ry = -L * .78 - Math.sin(an) * L * .2;
    fr += `<circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="${(w * .32).toFixed(1)}" fill="${c}"/>`;
  }
  const glow = o.glow ? `<path d="M0 6 C ${w * 1.5} ${-L * .3} ${w * 1.6} ${-L * 1.05} 0 ${-L - 30} C ${-w * 1.6} ${-L * 1.05} ${-w * 1.5} ${-L * .3} 0 6 Z" fill="none" stroke="${o.glow}" stroke-width="12" opacity=".9"/>` : '';
  return `<g transform="${tr} rotate(${h.a})" opacity="${caida ? 1 - caida * .3 : 1}">${glow}
    <path d="M0 0 C ${w * 1.2} ${-L * .25} ${w * 1.3} ${-L * .8} 0 ${-L * .9} C ${-w * 1.3} ${-L * .8} ${-w * 1.2} ${-L * .25} 0 0 Z" fill="${c}" stroke="${osc}" stroke-width="4"/>
    ${fr}
    <path d="M0 0 Q ${w * .08} ${-L * .5} 0 ${-L * .85}" stroke="#d8efb8" stroke-width="7" fill="none" stroke-linecap="round"/></g>`;
}
function lechuga(x, y, s = 1, o = {}) {   // x,y = base sobre la tierra
  const crec = o.crec == null ? 1 : o.crec, quitar = o.quitar || {};
  const roja = o.roja, frio = o.frio || 0;
  const col = id => {
    let c = roja ? (id[0] === 'c' ? '#9bcf5a' : '#a4415a') : (id[0] === 'f' ? '#6fb043' : id[0] === 'm' ? '#82c64e' : '#a6db6a');
    return frio ? D.mix(c, '#9ec7e0', frio) : c;
  };
  let g = `<g transform="translate(${x} ${y}) scale(${s * D.lerp(.25, 1, crec)})">`;
  if (o.cortada) {   // solo queda el tallo
    g += `<rect x="-30" y="-34" width="60" height="38" rx="10" fill="#e8f2c8" stroke="#b5c98a" stroke-width="4"/>`;
    if (o.rebrote) HOJAS_L.slice(6).forEach(h => g += `<g transform="translate(0 -30) scale(${.5 * o.rebrote})">${hojaL(h, { color: '#a6db6a' })}</g>`);
    return g + '</g>';
  }
  HOJAS_L.forEach(h => {
    if (o.solo && !o.solo.includes(h.id[0])) return;
    const q = quitar[h.id] || 0;
    g += hojaL(h, { color: col(h.id), oscuro: roja ? '#6e2a3c' : '#4f9a32', caida: q, glow: o.glow && o.glow.includes(h.id[0]) ? '#f7c948' : null });
  });
  return g + '</g>';
}
function corte(x, y, w = 520, h = 340, o = {}) {      // maceta vista en corte: x = centro, y = borde de arriba
  const b = w * .82;
  let s = `<path d="M${x - w / 2} ${y} L${x - b / 2} ${y + h} L${x + b / 2} ${y + h} L${x + w / 2} ${y} Z" fill="#c4683f"/>
    <path d="M${x - w / 2 + 18} ${y + 30} L${x - b / 2 + 16} ${y + h - 16} L${x + b / 2 - 16} ${y + h - 16} L${x + w / 2 - 18} ${y + 30} Z" fill="#5a3b2a"/>
    <rect x="${x - w / 2 - 12}" y="${y - 6}" width="${w + 24}" height="36" rx="8" fill="#d77a4e"/>`;
  return s;
}
function regla(x, y1, y2, texto, p = 1, color = '#fff') {
  if (p <= 0) return '';
  const ye = D.lerp(y1, y2, p);
  return `<g><line x1="${x}" y1="${y1}" x2="${x}" y2="${ye}" stroke="${color}" stroke-width="6"/>
    <line x1="${x - 18}" y1="${y1}" x2="${x + 18}" y2="${y1}" stroke="${color}" stroke-width="6"/>
    <line x1="${x - 18}" y1="${ye}" x2="${x + 18}" y2="${ye}" stroke="${color}" stroke-width="6"/></g>` +
    D.etiqueta(x + 90, (y1 + ye) / 2 + 12, texto, D.r(p, .6, 1), { fs: 32 });
}
function horiz(x1, x2, y, texto, p = 1) {
  if (p <= 0) return '';
  const xe = D.lerp(x1, x2, p);
  return `<g stroke="#fff" stroke-width="6"><line x1="${x1}" y1="${y}" x2="${xe}" y2="${y}"/><line x1="${x1}" y1="${y - 16}" x2="${x1}" y2="${y + 16}"/><line x1="${xe}" y1="${y - 16}" x2="${xe}" y2="${y + 16}"/></g>` +
    D.etiqueta((x1 + xe) / 2, y - 44, texto, D.r(p, .6, 1), { fs: 32 });
}
function sobreL(x, y, s, p, letra, nombre, o = {}) {   // sobre de semillas de lechuga con letra A/B
  const k = D.pop(p) * s; if (k <= 0) return '';
  const col = o.color || '#3f6b3a';
  return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${o.rot || 0})">
    ${o.glow ? `<rect x="-112" y="-142" width="224" height="284" rx="22" fill="none" stroke="#f7c948" stroke-width="12"/>` : ''}
    <rect x="-100" y="-130" width="200" height="260" rx="14" fill="#fbf3e2" stroke="${col}" stroke-width="6"/>
    <rect x="-100" y="-130" width="200" height="52" rx="14" fill="${col}"/>
    <text x="0" y="-92" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">SEMILLAS</text>
    <g transform="translate(0 40) scale(.33)">${lechuga(0, 0, 1, { roja: o.roja })}</g>
    <text x="0" y="104" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="${o.fs || 28}" fill="#24401f">${nombre}</text>
    <circle cx="-100" cy="-130" r="40" fill="#d9a441" stroke="#fff" stroke-width="6"/>
    <text x="-100" y="-116" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="44" fill="#24401f">${letra}</text></g>`;
}
function gusano(x, y, s = 1, p = 1) {   // gusano gris enroscado
  const k = D.pop(p) * s; if (k <= 0) return '';
  let g = `<g transform="translate(${x} ${y}) scale(${k})">`;
  for (let i = 0; i < 9; i++) {
    const a = i * 0.62, rr = 46 - i * 3.6;
    g += `<circle cx="${(Math.cos(a) * rr).toFixed(1)}" cy="${(Math.sin(a) * rr * .8).toFixed(1)}" r="${24 - i}" fill="${i % 2 ? '#9aa0a3' : '#b7bcbe'}" stroke="#6d7376" stroke-width="3"/>`;
  }
  return g + `<circle cx="46" cy="0" r="16" fill="#6d5a4a"/></g>`;
}

const ESCENAS = [
  // 1 · ¿Tu maceta, vacía hasta primavera? | Aún puedes sembrar lechuga. | Pero ¿cuál: | la romana o la de invierno? Te lo digo al final.
  (t, k) => {
    let s = D.fondo({ pared: true });
    const sube = t > k(2) ? D.r(t, k(2), k(2) + .6) : 0;
    const my = D.lerp(PY, 720, sube), ms = D.lerp(1, .7, sube);
    s += D.maceta(PX, my, 300 * ms, 175 * ms);
    if (t < k(1)) s += D.etiqueta(PX, 440, '¿VACÍA?', D.r(t, .3, .8), { fs: 46, bg: '#fff' });
    const pc = D.r(t, k(1), k(1) + 1.2);
    if (pc > 0) s += lechuga(PX, my + 8, .9 * ms, { crec: pc });
    if (t < k(1)) s += D.calendario(780, 180, 'HASTA', 'MARZO', { w: 240, h: 200, fs: 52, s: D.pop(D.r(t, .5, 1)), color: '#7d8790' });
    else if (t < k(2)) s += D.calendario(780, 180, 'AHORA', 'DIC', { w: 220, h: 200, fs: 70, s: D.pop(D.r(t, k(1), k(1) + .5)) });
    const pa = D.r(t, k(2), k(2) + .5), pb = D.r(t, k(3), k(3) + .5);
    const bam = t > k(3) ? Math.sin(t * 6) * 4 : 0;
    s += sobreL(250, 380, .95, pa, 'A', 'ROMANA', { rot: bam, roja: false });
    s += sobreL(710, 380, .95, pb, 'B', 'DE INVIERNO', { rot: -bam, fs: 24, color: '#2f6f96' });
    if (t > k(2)) s += D.etiqueta(PX, 160, '¿CUÁL?', D.r(t, k(2) + .2, k(2) + .6), { fs: 52 });
    s += D.etiqueta(PX, 880, 'RESPUESTA AL FINAL', D.r(t, k(3) + 1.2, k(3) + 1.6), { fs: 34, bg: '#fff' });
    return s;
  },
  // 2 · La helada castiga más a las pequeñas. | Una adulta aguanta heladas ligeras, | hasta unos -2 °C. | Para las noches más frías, | ten a mano una manta térmica.
  (t, k) => {
    const noche = D.lerp(.55, .85, D.r(t, k(3), k(3) + .6));
    let s = D.fondo({ noche }) + D.luna(150, 140, 46) + D.copos(t, 22, { op: .9 });
    s += D.maceta(280, 620, 250, 150) + D.maceta(680, 620, 300, 175);
    const tiembla = Math.sin(t * 40) * 3;
    s += lechuga(280 + tiembla, 628, .45, { frio: .6 });
    s += lechuga(680, 628, .95, { frio: .15 });
    if (t < k(1)) s += D.etiqueta(280, 420, 'PLÁNTULA', D.r(t, .3, .7), { fs: 34, bg: '#fff' }) + D.marca(280, 290, 'no', D.r(t, .8, 1.2), .7);
    else s += D.etiqueta(680, 300, 'ADULTA', D.r(t, k(1), k(1) + .4), { fs: 36 }) + D.marca(860, 210, 'ok', D.r(t, k(1) + .3, k(1) + .7), .7);
    const vt = D.lerp(6, -2, D.r(t, k(2) - .2, k(2) + .8));
    if (t > k(2) - .2 && t < k(4)) s += D.termometro(PX, 200, vt, { h: 300 }) + D.etiqueta(PX + 130, 380, '-2 °C', D.r(t, k(2) + .5, k(2) + .9), { fs: 36, bg: '#fff' });
    const pm = D.r(t, k(4), k(4) + 1);
    if (pm > 0) {
      s += D.manta(280, 470, 300, 160, pm) + D.manta(680, 380, 380, 250, D.r(t, k(4) + .3, k(4) + 1.3));
      s += D.etiqueta(PX, 160, 'MANTA TÉRMICA', D.r(t, k(4) + .8, k(4) + 1.2), { fs: 40 });
    }
    return s;
  },
  // 3 · A 1 cm y con poca semilla. | Deja 15 cm entre las de hoja suelta y 30 entre las de cogollo, | en maceta de al menos 30 cm de ancho.
  (t, k) => {
    let s = D.fondo();
    const y0 = 430, h = 330;
    s += corte(PX, y0, 680, h);
    const tierra = y0 + 30;
    if (t < k(1)) {
      [-1, 0, 1].forEach((i, n) => {
        const p = D.r(t, .2 + n * .2, .8 + n * .2);
        s += `<ellipse cx="${PX + i * 40}" cy="${D.lerp(120, tierra + 30, p)}" rx="8" ry="5" fill="#e9dcb0" stroke="#8a7a50" stroke-width="2"/>`;
      });
      s += regla(PX + 140, tierra, tierra + 30, '1 cm', D.r(t, 1, 1.6));
      s += D.etiqueta(PX, 200, 'POCA SEMILLA', D.r(t, .4, .8), { fs: 38 });
    } else if (t < k(1) + 1.6 || t < k(2) - 1.2) {
      const fase = t < k(1) + (k(2) - k(1)) * .45 ? 0 : 1;
      if (fase === 0) {
        [-160, 0, 160].forEach((dx, i) => s += lechuga(PX + dx, tierra + 4, .42, { crec: D.r(t, k(1) + i * .15, k(1) + .6 + i * .15) }));
        s += horiz(PX - 160, PX, tierra + 130, '15 cm', D.r(t, k(1) + .5, k(1) + 1));
        s += D.etiqueta(PX, 160, 'HOJA SUELTA', D.r(t, k(1), k(1) + .4), { fs: 38 });
      } else {
        const t2 = k(1) + (k(2) - k(1)) * .45;
        [-170, 170].forEach((dx, i) => s += lechuga(PX + dx, tierra + 4, .55, { crec: D.r(t, t2 + i * .15, t2 + .6 + i * .15), solo: 'fmc' }));
        s += horiz(PX - 170, PX + 170, tierra + 130, '30 cm', D.r(t, t2 + .4, t2 + 1));
        s += D.etiqueta(PX, 160, 'DE COGOLLO', D.r(t, t2, t2 + .4), { fs: 38 });
      }
    } else {
      [-160, 0, 160].forEach(dx => s += lechuga(PX + dx, tierra + 4, .42));
      s += horiz(PX - 340, PX + 340, y0 - 60, 'AL MENOS 30 CM DE ANCHO', D.r(t, k(2), k(2) + 1));
    }
    return s;
  },
  // 4 · Por la mañana y sin encharcar. | El riego irregular es la principal causa de amargor. | Y si amanece cortada por la base, | sospecha del gusano gris.
  (t, k) => {
    let s = D.fondo() + D.sol(160, D.lerp(420, 200, D.r(t, 0, 1.5)), 56, t);
    s += D.maceta(PX, 600, 320, 180);
    if (t < k(2)) {
      s += lechuga(PX, 608, .9);
      if (t < k(1)) {
        s += D.regadera(740, 330, -25, .8) + D.gotas(600, 350, t, 6, 150);
        s += D.etiqueta(250, 160, 'POR LA MAÑANA', D.r(t, .3, .7), { fs: 34, bg: '#fff' });
        s += D.medidor(230, 840, 500, .5);
      } else {
        const v = .5 + .48 * Math.sin((t - k(1)) * 3.2);
        s += D.medidor(230, 840, 500, v);
        s += D.etiqueta(PX, 200, 'RIEGO IRREGULAR', D.r(t, k(1), k(1) + .4), { fs: 36, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
        s += D.etiqueta(PX, 320, '= AMARGA', D.r(t, k(1) + 1, k(1) + 1.4), { fs: 40, bg: '#c0453a', color: '#fff' });
      }
    } else {
      const cae = D.r(t, k(2), k(2) + .8);
      s += lechuga(PX, 600, .5, { cortada: true });
      s += `<g transform="translate(${PX + cae * 150} ${600 - cae * 10}) rotate(${cae * 80})">${lechuga(0, 0, .8)}</g>`;
      s += D.etiqueta(PX, 180, 'CORTADA POR LA BASE', D.r(t, k(2) + .3, k(2) + .7), { fs: 34, bg: '#fff' });
      s += gusano(PX - 120, 590, .9, D.r(t, k(3), k(3) + .5));
      s += D.etiqueta(PX - 120, 470, 'GUSANO GRIS', D.r(t, k(3) + .4, k(3) + .8), { fs: 34, bg: '#c0453a', color: '#fff' });
    }
    return s;
  },
  // 5 · Corta las de fuera, deja el centro. | La de hoja suelta está lista en 4 a 6 semanas: | coge las hojas cuando midan unos 10 cm y seguirá produciendo.
  (t, k) => {
    let s = D.fondo();
    s += D.maceta(PX, 640, 340, 180);
    const q1 = D.r(t, .9, 1.6), q2 = D.r(t, 1.3, 2);
    const fin = t > k(2) + 1.5;
    const quitar = { f1: q1, f2: q2, f3: fin ? D.r(t, k(2) + 1.5, k(2) + 2.2) : 0 };
    s += lechuga(PX, 648, 1, { quitar, glow: t > 1.8 && t < k(1) ? 'c' : null });
    if (t < k(1)) {
      s += D.tijeras(D.lerp(900, 700, D.r(t, .2, .9)), 470, 200, .5 + .5 * Math.sin(t * 10), .8);
      s += D.etiqueta(PX, 140, 'EL CENTRO, INTACTO', D.r(t, 1.8, 2.2), { fs: 36 });
    } else {
      s += D.calendario(190, 180, 'LISTA EN', '4-6', { w: 220, h: 210, fs: 76, s: D.pop(D.r(t, k(1), k(1) + .5)) });
      s += D.etiqueta(190, 330, 'SEMANAS', D.r(t, k(1) + .3, k(1) + .7), { fs: 30, bg: '#fff' });
      if (t > k(2)) s += regla(760, 600, 420, '10 cm', D.r(t, k(2), k(2) + .8));
      s += D.etiqueta(PX, 880, 'SIGUE PRODUCIENDO', D.r(t, k(2) + 2.2, k(2) + 2.6), { fs: 36 });
    }
    return s;
  },
  // 6 · Una tanda cada 2 o 3 semanas. | Y la de cogollo tarda 10 a 14 semanas: | córtala dejando 2,5 cm de tallo y a menudo rebrota.
  (t, k) => {
    let s = D.fondo();
    if (t < k(1)) {
      [[190, 1], [480, .6], [770, .25]].forEach(([x, c], i) => {
        const p = D.r(t, .2 + i * .5, .7 + i * .5);
        if (p <= 0) return;
        s += `<g opacity="${p}">${D.maceta(x, 620, 230, 140)}${lechuga(x, 626, .55, { crec: c * p })}</g>`;
        s += D.etiqueta(x, 860, i === 0 ? 'TANDA 1' : `+${i * 2}-${i * 3} SEM`, p, { fs: 28, bg: '#fff' });
      });
      s += D.etiqueta(PX, 160, 'CADA 2-3 SEMANAS', D.r(t, .3, .7), { fs: 38 });
    } else {
      s += D.maceta(PX, 640, 320, 180);
      const corta = t > k(2);
      const reb = D.r(t, k(2) + 1.6, k(2) + 2.8);
      if (!corta) s += lechuga(PX, 648, 1, { solo: 'fmc' });
      else {
        s += lechuga(PX, 648, 1, { cortada: true, rebrote: reb });
        const cae = D.r(t, k(2), k(2) + .7);
        if (cae < 1) s += `<g transform="translate(${PX + cae * 300} ${648 - cae * 60}) rotate(${cae * 60})" opacity="${1 - cae}">${lechuga(0, 0, .9, { solo: 'fmc' })}</g>`;
        s += regla(PX + 70, 648, 610, '2,5 cm', D.r(t, k(2) + .5, k(2) + 1));
        s += D.etiqueta(PX, 880, 'REBROTA', D.r(t, k(2) + 1.8, k(2) + 2.2), { fs: 38 });
      }
      s += D.calendario(780, 180, 'COGOLLO', '10-14', { w: 230, h: 210, fs: 66, s: D.pop(D.r(t, k(1), k(1) + .5)) });
      s += D.etiqueta(780, 330, 'SEMANAS', D.r(t, k(1) + .3, k(1) + .7), { fs: 30, bg: '#fff' });
    }
    return s;
  },
  // 7 · La buena es la de invierno. | Romana y batavia van de febrero a abril. | De noviembre a enero, | busca «de invierno» o «resistente al frío».
  (t, k) => {
    let s = D.fondo({ noche: .2 }) + D.copos(t, 14, { op: .6 });
    s += sobreL(260, 470, 1.05, D.r(t, .1, .5), 'A', 'ROMANA', {});
    s += sobreL(700, 470, 1.15, D.r(t, .3, .7), 'B', 'DE INVIERNO', { fs: 24, color: '#2f6f96', glow: t > .8 });
    s += D.marca(820, 280, 'ok', D.r(t, .8, 1.2), .8);
    if (t > k(1)) {
      s += D.marca(360, 300, 'no', D.r(t, k(1), k(1) + .4), .7);
      s += D.calendario(260, 820, 'ROMANA', 'FEB-ABR', { w: 280, h: 190, fs: 48, s: D.pop(D.r(t, k(1) + .2, k(1) + .7)), color: '#7d8790' });
    }
    if (t > k(2)) s += D.calendario(700, 820, 'AHORA', 'NOV-ENE', { w: 280, h: 190, fs: 48, s: D.pop(D.r(t, k(2), k(2) + .5)) });
    s += D.etiqueta(PX, 150, t < k(3) + 1.2 ? '«DE INVIERNO»' : '«RESISTENTE AL FRÍO»', D.r(t, k(3), k(3) + .4), { fs: 40 });
    return s;
  },
];
