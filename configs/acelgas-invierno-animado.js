// Escenas del reel animado «Esta semana en el balcón: acelgas» (una por lámina de acelgas-invierno-reel.json).
// Cada dibujo enseña lo que dice la voz en ese momento: k(n) = inicio del trozo n (0 = titular).
const PX = 480, PY = 600;   // maceta: centro y borde de arriba
const planta = (o = {}, x = PX, y = PY) => D.maceta(x, y) + D.acelga(x, y + 12, 1, o);

const ESCENAS = [
  // 1 · Acelgas: hojas todo el invierno. Una sola planta te da hojas durante meses, si no cometes este error al cortarla.
  (t, k) => {
    const crec = D.r(t, 0, 1.6);
    let s = D.fondo() + D.copos(t, 22, { op: .85 });
    s += `<g transform="translate(${PX} ${PY + 180}) scale(${D.lerp(.6, 1, crec)}) translate(${-PX} ${-PY - 180})">${planta({ crec })}</g>`;
    ['DIC', 'ENE', 'FEB'].forEach((m, i) => s += D.calendario(200 + i * 280, 140, m, '🥬', { w: 180, h: 170, fs: 60, s: D.pop(D.r(t, k(1) + i * .35, k(1) + i * .35 + .45)) }));
    const pt = D.r(t, k(2), k(2) + .5);
    if (pt > 0) s += D.tijeras(D.lerp(1000, 720, pt), 520, 200, .5 + .5 * Math.sin(t * 9), 1.1) + D.etiqueta(760, 380, '¡OJO!', D.r(t, k(2) + .3, k(2) + .8), { bg: '#c0453a', color: '#fff' });
    return s;
  },
  // 2 · En diciembre casi se para. De diciembre a febrero apenas crece, y es normal. Lo que sí importa es cómo la cortas.
  (t, k) => {
    let s = D.fondo() + D.copos(t, 14, { op: .7 }) + planta();
    const meses = ['DIC', 'ENE', 'FEB'];
    const idx = t < k(1) ? 0 : Math.min(2, Math.floor((t - k(1)) / Math.max(.4, (k(2) - k(1)) / 3)));
    s += D.calendario(170, 170, meses[idx], idx === 0 ? '⏸' : '⏸', { w: 220, h: 210, fs: 80 });
    // velocidad de crecimiento: casi parada
    s += `<g transform="translate(700 120)"><rect x="-150" y="0" width="300" height="90" rx="20" fill="#fff" stroke="#24401f" stroke-width="5"/>
      <text x="0" y="-16" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="#24401f">CRECIMIENTO</text>
      <rect x="-130" y="30" width="${260 * D.lerp(.9, .1, D.r(t, .3, k(1) + .6))}" height="30" rx="12" fill="#6fbf5a"/></g>`;
    s += D.marca(700, 330, 'ok', D.r(t, k(2), k(2) + .4));
    const pt = D.r(t, k(3), k(3) + .5);
    if (pt > 0) s += D.tijeras(D.lerp(1000, 760, pt), 560, 200, .5 + .5 * Math.sin(t * 9), 1.1);
    return s;
  },
  // 3 · Cortar demasiado de golpe. Si le quitas muchas hojas a la vez, deja de producir. La forma buena es justo al revés.
  (t, k) => {
    let s = D.fondo();
    const orden = ['e3', 'i1', 'e4', 'i2', 'e1', 'e2', 'c1', 'c2'];
    const a = k(0) + .4, b = k(2) - .2;
    const quitar = {};
    orden.forEach((id, i) => quitar[id] = D.r(t, a + (b - a) * i / orden.length, a + (b - a) * i / orden.length + .7));
    s += planta({ quitar });
    const tx = D.lerp(620, 380, (Math.sin(t * 2.2) + 1) / 2);
    if (t < b + .5) s += D.tijeras(tx, 420 + Math.cos(t * 2.2) * 80, 180, .5 + .5 * Math.sin(t * 14), 1);
    s += D.marca(740, 260, 'no', D.r(t, k(2), k(2) + .4), 1.2);
    s += D.etiqueta(740, 400, 'DEJA DE PRODUCIR', D.r(t, k(2) + .2, k(2) + .6), { fs: 34, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
    s += D.etiqueta(250, 160, 'TODO DE GOLPE', D.r(t, k(1), k(1) + .4), { fs: 34 });
    return s;
  },
  // 4 · Hojas de fuera, centro intacto. Corta las exteriores, las más grandes, desde la base. Y ojo con las noches de helada.
  (t, k) => {
    const noche = D.r(t, k(4), k(4) + .8) * .85;
    let s = D.fondo({ noche });
    const brillo = D.r(t, k(0), k(0) + .5) > 0 ? '#f7c948' : null;
    const quitar = { e3: D.r(t, k(3) + .2, k(3) + 1.0), e4: D.r(t, k(3) + .9, k(3) + 1.7) };
    const resaltar = {};
    if (t > k(0) + .3) { ['e1', 'e2', 'e3', 'e4'].forEach(id => resaltar[id] = brillo); }
    s += planta({ quitar, resaltar });
    // círculo del cogollo intacto
    const pc = D.r(t, k(0) + .8, k(0) + 1.3);
    if (pc > 0) s += `<circle cx="${PX}" cy="${PY - 90}" r="${95 * D.pop(pc)}" fill="none" stroke="#6fdc5a" stroke-width="10" stroke-dasharray="18 12"/>` + D.etiqueta(PX, PY - 250 - 30, 'CENTRO INTACTO', pc, { fs: 32, bg: '#3f8a3a', color: '#fff' });
    s += D.etiqueta(180, 150, 'LAS DE FUERA', D.r(t, k(1), k(1) + .4), { fs: 32 });
    // tijeras a la base de la hoja exterior
    const pt = D.r(t, k(2) - .2, k(3) + .2);
    if (pt > 0 && t < k(4) + .5) s += D.tijeras(D.lerp(900, 380, pt), D.lerp(300, PY - 10, pt), 205, .5 + .5 * Math.sin(t * 12), .9);
    s += D.flecha(240, 520, 360, PY - 6, D.r(t, k(3), k(3) + .4));
    if (noche > 0) s += D.luna(820, 130, 50, D.r(t, k(4), k(4) + .8)) + D.copos(t, 16, { op: noche });
    return s;
  },
  // 5 · Aguanta hasta unos -2 °C. En Toledo hiela casi 10 días en diciembre: esas noches, pégala a la pared o tápala con una manta térmica.
  (t, k) => {
    let s = D.fondo({ noche: .85, pared: 170 }) + D.luna(560, 120, 46) + D.copos(t, 18, { op: .8 });
    const temp = D.lerp(8, -2, D.r(t, .2, k(1) - .2));
    s += D.termometro(840, 160, temp) + D.etiqueta(840, 120, `${temp.toFixed(0).replace('-0', '0')} °C`, 1, { fs: 36, bg: '#fff' });
    s += D.calendario(360, 180, 'DIC', '10', { w: 210, h: 210, s: D.pop(D.r(t, k(1), k(1) + .5)), color: '#3a6fa8' });
    s += D.etiqueta(360, 330, 'días de helada', D.r(t, k(1) + .3, k(1) + .7), { fs: 30, bg: '#fff' });
    const mv = D.r(t, k(3), k(3) + 1);
    const x = D.lerp(560, 340, mv);
    s += D.maceta(x, PY) + D.acelga(x, PY + 12, 1);
    s += D.flecha(560, 830, 300, 830, D.r(t, k(3), k(3) + .5), '#f7c948');
    s += D.manta(x, PY - 330, 430, 350, D.r(t, k(4), k(4) + 1));
    return s;
  },
  // 6 · Húmeda, pero sin encharcar. El riego irregular endurece las pencas y las amarga. Y le bastan 4 o 5 horas de sol.
  (t, k) => {
    let s = D.fondo() + planta();
    s += D.sol(820, 130, 56, t, D.r(t, k(2), k(2) + .5)) + D.etiqueta(820, 260, '4-5 h de sol', D.r(t, k(2) + .2, k(2) + .6), { fs: 32 });
    // aguja: va a HÚMEDO; con «riego irregular» salta entre seco y encharcado
    let v = D.lerp(.1, .5, D.r(t, .2, 1.4));
    const irr = t > k(1) && t < k(2);
    if (irr) v = .5 + .42 * Math.sin((t - k(1)) * 5);
    s += D.medidor(110, 110, 560, v);
    s += D.marca(390, 260, irr ? 'no' : 'ok', irr ? D.r(t, k(1), k(1) + .4) : D.r(t, .9, 1.3), .7);
    if (irr) s += D.etiqueta(250, 420, 'PENCAS DURAS Y AMARGAS', D.r(t, k(1) + .5, k(1) + .9), { fs: 30, bg: '#fff', borde: '#c0453a', color: '#c0453a' });
    if (t < k(1)) s += D.regadera(720, 390, -15, .9) + D.gotas(560, 410, t, 9, 180);
    return s;
  },
  // 7 · Cuando se suba a flor, siembra otra. Si al final del invierno echa un tallo alto en el centro, ya no dará hojas buenas.
  (t, k) => {
    let s = D.fondo();
    const pf = D.r(t, k(0), k(1) + 1.6);
    s += D.tallo_flor(380, PY - 30, 470, pf) + D.maceta(380, PY) + D.acelga(380, PY + 12, .9, { quemadas: t > k(2) ? ['e1', 'e2', 'e3', 'e4'] : [] });
    s += D.etiqueta(560, 170, 'TALLO ALTO', D.r(t, k(1) + .6, k(1) + 1), { fs: 32, bg: '#fff' }) + D.flecha(470, 180, 400, 200, D.r(t, k(1) + .8, k(1) + 1.1));
    s += D.marca(220, 470, 'no', D.r(t, k(2), k(2) + .4), .8);
    const ps = D.r(t, k(0) + .9, k(0) + 1.5);
    if (ps > 0) s += `<g transform="translate(760 560) scale(${D.pop(ps)})">${D.sobre(0, 0, 1)}</g>` + D.etiqueta(760, 390, 'SIEMBRA OTRA', ps, { fs: 30, bg: '#3f8a3a', color: '#fff' });
    return s;
  },
];
