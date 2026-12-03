// Utilidades de dibujo para los reels animados (generar_animado.py). Escenario 960x960, estilo plano.
const D = (() => {
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const r = (t, a, b) => ease(cl((t - a) / (b - a)));          // rampa 0→1 suave entre a y b
  const lerp = (a, b, p) => a + (b - a) * p;
  const mix = (c1, c2, p) => {                                  // mezcla de colores #rrggbb
    const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const a = h(c1), b = h(c2);
    return '#' + a.map((v, i) => Math.round(lerp(v, b[i], p)).toString(16).padStart(2, '0')).join('');
  };
  const pop = p => p <= 0 ? 0 : (p < .7 ? p / .7 * 1.12 : 1.12 - .12 * (p - .7) / .3);   // escala con rebote

  function fondo(o = {}) {
    const n = o.noche || 0;
    const cielo1 = mix('#bfe4f4', '#1b2747', n), cielo2 = mix('#eef8fb', '#3a4b7a', n);
    let s = `<defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cielo1}"/><stop offset="1" stop-color="${cielo2}"/></linearGradient></defs>
      <rect width="960" height="960" fill="url(#cielo)"/>`;
    // ciudad al fondo
    const ed = [[0, 430, 120], [110, 470, 90], [190, 400, 130], [310, 455, 100], [400, 420, 140], [530, 480, 90], [610, 410, 120], [720, 450, 110], [820, 430, 140]];
    const ce = mix('#d9c7a8', '#2c3557', n), ce2 = mix('#c9b08a', '#262e4c', n);
    ed.forEach(([x, y, w], i) => {
      s += `<rect x="${x}" y="${y}" width="${w}" height="${700 - y}" fill="${i % 2 ? ce : ce2}"/>`;
      s += `<path d="M${x - 6} ${y} L${x + w / 2} ${y - 34} L${x + w + 6} ${y} Z" fill="${mix('#b8603a', '#3a2c3c', n)}"/>`;
      for (let yy = y + 30; yy < 640; yy += 60) for (let xx = x + 18; xx < x + w - 20; xx += 40)
        s += `<rect x="${xx}" y="${yy}" width="16" height="24" rx="3" fill="${n > .5 && (xx + yy) % 3 === 0 ? '#f3d27a' : mix('#8fa6b5', '#1e2540', n)}"/>`;
    });
    // barandilla y suelo
    const bar = mix('#ffffff', '#9aa3bf', n);
    s += `<rect x="0" y="560" width="960" height="18" fill="${bar}"/>`;
    for (let x = 20; x < 960; x += 46) s += `<rect x="${x}" y="578" width="12" height="190" fill="${bar}"/>`;
    s += `<rect x="0" y="760" width="960" height="200" fill="${mix('#c9876a', '#4a3a44', n)}"/>`;
    for (let x = 0; x < 960; x += 120) s += `<rect x="${x}" y="760" width="2" height="200" fill="rgba(0,0,0,.08)"/>`;
    s += `<rect x="0" y="760" width="960" height="10" fill="rgba(0,0,0,.08)"/>`;
    if (o.pared) {   // pared de la casa a la izquierda
      const pw = o.pared === true ? 190 : o.pared;
      s += `<rect x="0" y="0" width="${pw}" height="960" fill="${mix('#c86f4a', '#5b3434', n)}"/>`;
      for (let y = 0; y < 960; y += 36) for (let x = (y / 36) % 2 ? -30 : 0; x < pw; x += 64)
        s += `<rect x="${x + 2}" y="${y + 2}" width="58" height="30" rx="3" fill="${mix('#d98a62', '#6a3e3a', n)}"/>`;
      s += `<rect x="${pw - 8}" y="0" width="8" height="960" fill="rgba(0,0,0,.15)"/>`;
    }
    return s;
  }

  function maceta(x, y, w = 300, h = 175) {   // x = centro, y = borde de arriba
    const b = w * .74;
    return `<ellipse cx="${x}" cy="${y + h + 4}" rx="${w * .5}" ry="16" fill="rgba(0,0,0,.18)"/>
      <path d="M${x - w / 2 + 10} ${y + 28} L${x - b / 2} ${y + h} L${x + b / 2} ${y + h} L${x + w / 2 - 10} ${y + 28} Z" fill="#c4683f"/>
      <path d="M${x + w / 2 - 60} ${y + 28} L${x + b / 2 - 40} ${y + h} L${x + b / 2} ${y + h} L${x + w / 2 - 10} ${y + 28} Z" fill="rgba(0,0,0,.1)"/>
      <rect x="${x - w / 2}" y="${y}" width="${w}" height="34" rx="8" fill="#d77a4e"/>
      <ellipse cx="${x}" cy="${y + 6}" rx="${w / 2 - 12}" ry="12" fill="#4a3226"/>`;
  }

  // Hojas de la acelga: e = exteriores (grandes), i = intermedias, c = cogollo central
  const HOJAS = [
    { id: 'e1', a: -64, L: 300, w: 92, p: '#c0392b' }, { id: 'e2', a: 62, L: 300, w: 92, p: '#f1ead2' },
    { id: 'e3', a: -40, L: 340, w: 98, p: '#e7b41f' }, { id: 'e4', a: 40, L: 340, w: 98, p: '#c0392b' },
    { id: 'i1', a: -20, L: 290, w: 82, p: '#f1ead2' }, { id: 'i2', a: 22, L: 290, w: 82, p: '#e7b41f' },
    { id: 'c1', a: -8, L: 170, w: 52, p: '#c0392b' }, { id: 'c2', a: 9, L: 160, w: 48, p: '#f1ead2' }, { id: 'c3', a: 0, L: 120, w: 40, p: '#e7b41f' },
  ];
  function hoja(h, o = {}) {
    const L = h.L, w = h.w * .72;
    const verde = o.color || '#3f8a3a', osc = o.oscuro || '#2f6e2b';
    const caida = o.caida || 0;
    const tr = caida ? `translate(${(h.a < 0 ? -1 : 1) * caida * 160} ${caida * 420}) rotate(${(h.a < 0 ? -1 : 1) * caida * 70})` : '';
    const g = o.glow ? `<path d="M0 ${-L * .28} C ${w * 1.25} ${-L * .4} ${w * 1.3} ${-L * .88} 0 ${-L - 10} C ${-w * 1.3} ${-L * .88} ${-w * 1.25} ${-L * .4} 0 ${-L * .28} Z" fill="none" stroke="${o.glow}" stroke-width="12" opacity=".9"/>` : '';
    return `<g transform="${tr} rotate(${h.a})" opacity="${1 - cl(caida * 1.4 - .4)}">
      ${g}
      <path d="M0 ${-L * .3} C ${w} ${-L * .38} ${w * 1.1} ${-L * .86} 0 ${-L} C ${-w * 1.1} ${-L * .86} ${-w} ${-L * .38} 0 ${-L * .3} Z" fill="${verde}"/>
      <path d="M0 ${-L * .3} C ${w} ${-L * .38} ${w * 1.1} ${-L * .86} 0 ${-L} Z" fill="${osc}" opacity=".45"/>
      ${[.45, .6, .75].map(f => `<path d="M0 ${-L * f} q ${w * .5} ${-L * .06} ${w * .78} ${-L * .16}" stroke="${osc}" stroke-width="4" fill="none"/><path d="M0 ${-L * f} q ${-w * .5} ${-L * .06} ${-w * .78} ${-L * .16}" stroke="${osc}" stroke-width="4" fill="none"/>`).join('')}
      <path d="M0 0 L0 ${-L * .93}" stroke="${h.p}" stroke-width="${Math.max(8, w * .16)}" stroke-linecap="round"/>
    </g>`;
  }
  function acelga(x, y, s = 1, o = {}) {   // x,y = base de la planta (sobre la tierra)
    const quitar = o.quitar || {}, resaltar = o.resaltar || {}, ocultar = o.ocultar || [];
    const crec = o.crec == null ? 1 : o.crec;
    let out = '';
    for (const h of HOJAS) {
      if (ocultar.includes(h.id)) continue;
      const hh = { ...h, L: h.L * (h.id[0] === 'c' ? lerp(.5, 1, crec) : 1) };
      out += hoja(hh, { caida: quitar[h.id] || 0, glow: resaltar[h.id], color: o.quemadas && o.quemadas.includes(h.id) ? '#8a7a3a' : (o.color || null), oscuro: o.quemadas && o.quemadas.includes(h.id) ? '#6b5a2a' : null });
    }
    return `<g transform="translate(${x} ${y}) scale(${s})">${out}</g>`;
  }

  function tijeras(x, y, ang = 0, ab = .5, s = 1) {
    const a = 8 + ab * 18;
    const hoja = sig => `<g transform="rotate(${sig * a})"><path d="M0 0 L150 -8 L150 8 Z" fill="#cfd6dc" stroke="#7d8790" stroke-width="3"/>
       <ellipse cx="-62" cy="${sig * 12}" rx="38" ry="24" fill="none" stroke="#d9a441" stroke-width="14"/></g>`;
    return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">${hoja(1)}${hoja(-1)}<circle r="8" fill="#555"/></g>`;
  }

  function copos(t, n = 26, o = {}) {
    let s = '';
    for (let i = 0; i < n; i++) {
      const x = (i * 137.5) % 960, vel = 40 + (i * 53) % 50;
      const y = ((i * 91) % 960 + t * vel) % 960;
      const rr = 5 + (i % 3) * 3;
      s += `<g transform="translate(${x + Math.sin(t + i) * 12} ${y})" opacity="${o.op == null ? .9 : o.op}" stroke="#fff" stroke-width="3" stroke-linecap="round">
        <path d="M${-rr} 0 H${rr} M0 ${-rr} V${rr} M${-rr * .7} ${-rr * .7} L${rr * .7} ${rr * .7} M${-rr * .7} ${rr * .7} L${rr * .7} ${-rr * .7}"/></g>`;
    }
    return s;
  }

  function termometro(x, y, valor, o = {}) {   // valor en °C, escala -6..14
    const min = o.min ?? -6, max = o.max ?? 14, h = o.h || 380;
    const f = cl((valor - min) / (max - min));
    const ycero = y + h - h * (0 - min) / (max - min);
    return `<g><rect x="${x - 26}" y="${y - 20}" width="52" height="${h + 40}" rx="26" fill="#fff" stroke="#24401f" stroke-width="5"/>
      <rect x="${x - 10}" y="${y + h - h * f}" width="20" height="${h * f + 10}" fill="#d64541"/>
      <circle cx="${x}" cy="${y + h + 40}" r="42" fill="#d64541" stroke="#24401f" stroke-width="5"/>
      <line x1="${x + 26}" y1="${ycero}" x2="${x + 48}" y2="${ycero}" stroke="#24401f" stroke-width="4"/>
      <text x="${x + 54}" y="${ycero + 10}" font-family="Inter" font-weight="800" font-size="28" fill="#24401f">0</text></g>`;
  }

  function luna(x, y, rr = 46, op = 1) {
    return `<g opacity="${op}"><circle cx="${x}" cy="${y}" r="${rr}" fill="#f6eecb"/><circle cx="${x + rr * .45}" cy="${y - rr * .25}" r="${rr * .85}" fill="#1f2c50" opacity=".0"/>
      <circle cx="${x - rr * .3}" cy="${y - rr * .2}" r="${rr * .16}" fill="#e2d6a6"/><circle cx="${x + rr * .25}" cy="${y + rr * .3}" r="${rr * .12}" fill="#e2d6a6"/></g>`;
  }
  function sol(x, y, rr = 60, t = 0, op = 1) {
    let rayos = '';
    for (let i = 0; i < 12; i++) { const a = i * 30 + t * 20; rayos += `<line x1="0" y1="${-rr - 14}" x2="0" y2="${-rr - 40}" stroke="#f4b93a" stroke-width="10" stroke-linecap="round" transform="rotate(${a})"/>`; }
    return `<g transform="translate(${x} ${y})" opacity="${op}">${rayos}<circle r="${rr}" fill="#f7c948"/></g>`;
  }

  function calendario(x, y, arriba, grande, o = {}) {
    const w = o.w || 220, h = o.h || 220, s = o.s ?? 1;
    return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o.op ?? 1}">
      <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="22" fill="#fff" stroke="#24401f" stroke-width="5"/>
      <path d="M${-w / 2} ${-h / 2 + 22} a22 22 0 0 1 22 -22 h${w - 44} a22 22 0 0 1 22 22 v44 h${-w} Z" fill="${o.color || '#3f6b3a'}"/>
      <text x="0" y="${-h / 2 + 52}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="#fff" letter-spacing="3">${arriba}</text>
      <text x="0" y="${h / 2 - 40}" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="${o.fs || 84}" fill="#24401f">${grande}</text></g>`;
  }

  function manta(x, y, w, h, p) {   // velo blanco que baja sobre la planta (p 0..1)
    const yy = y - (1 - p) * 500;
    return `<g opacity="${cl(p * 2)}"><path d="M${x - w / 2} ${yy + h} C ${x - w / 2} ${yy - h * .25} ${x + w / 2} ${yy - h * .25} ${x + w / 2} ${yy + h} Z" fill="#ffffff" opacity=".78" stroke="#e6eef2" stroke-width="6"/>
      ${[.25, .5, .75].map(f => `<path d="M${x - w / 2 + w * f} ${yy + h} Q ${x - w / 2 + w * f + 8} ${yy + h * .3} ${x} ${yy + h * .02}" stroke="#dfe7ea" stroke-width="4" fill="none"/>`).join('')}</g>`;
  }

  function regadera(x, y, ang = 0, s = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})">
      <path d="M-70 -50 L70 -50 L60 60 L-60 60 Z" fill="#3a8fc7"/><rect x="-74" y="-60" width="148" height="18" rx="8" fill="#2f7ab0"/>
      <path d="M-70 -30 C -130 -40 -130 40 -64 40" stroke="#2f7ab0" stroke-width="14" fill="none"/>
      <path d="M60 30 L170 -40" stroke="#3a8fc7" stroke-width="18" stroke-linecap="round"/>
      <path d="M160 -58 L196 -22 L178 -4 L142 -40 Z" fill="#2f7ab0"/></g>`;
  }
  function gotas(x, y, t, n = 9, largo = 220) {
    let s = '';
    for (let i = 0; i < n; i++) { const f = ((t * 1.6 + i / n) % 1); s += `<ellipse cx="${x + (i % 3 - 1) * 16 + f * 30}" cy="${y + f * largo}" rx="7" ry="11" fill="#5fb3e6" opacity="${1 - f * .5}"/>`; }
    return s;
  }

  function marca(x, y, tipo, p, s = 1) {   // ✓ verde o ✗ roja que aparece con rebote
    const k = pop(p) * s; if (k <= 0) return '';
    const c = tipo === 'ok' ? '#3f8a3a' : '#c0453a';
    const icono = tipo === 'ok' ? `<path d="M-26 2 L-8 22 L28 -20" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`;
    return `<g transform="translate(${x} ${y}) scale(${k})"><circle r="56" fill="${c}" stroke="#fff" stroke-width="8"/>${icono}</g>`;
  }

  function etiqueta(x, y, texto, p = 1, o = {}) {
    const k = pop(p); if (k <= 0) return '';
    const fs = o.fs || 40, w = o.w || texto.length * fs * .58 + 56;
    return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${o.rot || 0})">
      <rect x="${-w / 2}" y="${-fs * .95}" width="${w}" height="${fs * 1.75}" rx="${fs * .5}" fill="${o.bg || '#d9a441'}" stroke="${o.borde || 'none'}" stroke-width="4"/>
      <text x="0" y="${fs * .25}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${fs}" fill="${o.color || '#24401f'}">${texto}</text></g>`;
  }

  function flecha(x1, y1, x2, y2, p = 1, color = '#d9a441') {
    if (p <= 0) return '';
    const xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    return `<g><line x1="${x1}" y1="${y1}" x2="${xe}" y2="${ye}" stroke="${color}" stroke-width="14" stroke-linecap="round"/>
      <path d="M0 0 L-34 -22 L-34 22 Z" fill="${color}" transform="translate(${xe} ${ye}) rotate(${a})"/></g>`;
  }

  function tallo_flor(x, y, alto, p) {   // la acelga se sube a flor: tallo central con racimos
    if (p <= 0) return '';
    const h = alto * p;
    let s = `<path d="M${x} ${y} C ${x + 10} ${y - h * .4} ${x - 10} ${y - h * .7} ${x + 4} ${y - h}" stroke="#5d9a3a" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    for (let i = 1; i <= 6; i++) {
      const f = i / 7; if (f > p) break;
      const yy = y - alto * f, lado = i % 2 ? 1 : -1;
      s += `<path d="M${x} ${yy} l${lado * 46} -30" stroke="#5d9a3a" stroke-width="7"/>`;
      for (let j = 0; j < 5; j++) s += `<circle cx="${x + lado * (40 + j * 7)}" cy="${yy - 30 - (j % 2) * 10}" r="9" fill="#c9cf5a"/>`;
    }
    return s;
  }

  function sobre(x, y, s = 1, texto = 'ACELGA') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-80" y="-110" width="160" height="220" rx="12" fill="#fbf3e2" stroke="#a8562f" stroke-width="6"/>
      <rect x="-80" y="-110" width="160" height="46" rx="12" fill="#a8562f"/><text x="0" y="-76" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#fff">SEMILLAS</text>
      <g transform="translate(0 30) scale(.32)">${HOJAS.slice(2, 9).map(h => hoja(h)).join('')}</g>
      <text x="0" y="92" text-anchor="middle" font-family="Fraunces" font-weight="800" font-size="30" fill="#24401f">${texto}</text></g>`;
  }

  function medidor(x, y, w, valor, o = {}) {   // barra seco | húmedo | encharcado con aguja
    const tramos = [['SECO', '#e2c07a'], ['HÚMEDO', '#6fbf5a'], ['ENCHARCADO', '#4a8fd1']];
    let s = '';
    tramos.forEach(([t, c], i) => {
      s += `<rect x="${x + i * w / 3}" y="${y}" width="${w / 3}" height="60" fill="${c}" ${i === 0 ? 'rx="0"' : ''}/>`;
      s += `<text x="${x + i * w / 3 + w / 6}" y="${y + 40}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="#fff">${t}</text>`;
    });
    const xa = x + w * cl(valor);
    s += `<rect x="${x}" y="${y}" width="${w}" height="60" rx="14" fill="none" stroke="#24401f" stroke-width="5"/>
      <path d="M${xa} ${y - 6} l-20 -34 h40 Z" fill="#24401f"/>`;
    return s;
  }

  return { cl, ease, r, lerp, mix, pop, fondo, maceta, acelga, hoja, HOJAS, tijeras, copos, termometro, luna, sol, calendario, manta, regadera, gotas, marca, etiqueta, flecha, tallo_flor, sobre, medidor };
})();
