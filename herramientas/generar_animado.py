#!/usr/bin/env python3
"""
Reel ANIMADO (dibujos en movimiento) de MiHuertoUrbano, con el mismo texto y ritmo que el reel de fotos.

    python3 herramientas/generar_animado.py CONFIG_REEL.json ESCENAS.js SALIDA_SIN_VOZ.mp4 \
        --fuentes <copia de trabajo>/web/node_modules/@fontsource-variable

- CONFIG_REEL.json: la configuración del reel de fotos (<slug>-reel.json) YA medida con
  `voz_reel.py medir` (necesita "ritmo": "rapido" y "duraciones"). Se usan sus titulares,
  subtítulos, kicker y duraciones, así que la voz se mezcla igual que en el reel de fotos:
      python3 herramientas/voz_reel.py mezclar CONFIG_REEL.json SALIDA_SIN_VOZ.mp4 FINAL.mp4
- ESCENAS.js: un archivo con `const ESCENAS = [f0, f1, …]`, una función por lámina que devuelve
  el SVG (viewBox 960x960) del dibujo en el instante t. Firma: f(t, k, D) donde t = segundos desde
  que empieza la lámina, k(n) = segundo en que la voz empieza el trozo n de esa lámina (0 = titular)
  y D = utilidades de dibujo de animado_base.js (maceta, acelga, tijeras, termómetro…).
  Regla de Jesús (2-12-2026): cada dibujo enseña exactamente lo que dice la voz en esa escena.

Vertical 1080x1920, 30 fps. Arriba el titular y la frase (se iluminan palabra a palabra con la voz),
en medio el dibujo y abajo la marca.
"""
import argparse, base64, json, re, subprocess, sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import voz_reel as V  # mismos trozos y pausas que la voz

W, H = 1080, 1920


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def fuente(fuentes: Path, nombre, carpeta):
    f = fuentes / carpeta / "files"
    cand = sorted(f.glob("*latin-wght-normal.woff2")) or sorted(f.glob("*latin*normal*.woff2"))
    data = base64.b64encode(cand[0].read_bytes()).decode()
    return f"@font-face{{font-family:{nombre};src:url(data:font/woff2;base64,{data}) format('woff2');font-weight:100 900}}"


def tiempos_trozos(slide, voz):
    """Inicio estimado (s desde el comienzo de la lámina) de cada trozo de voz, por longitud de texto."""
    trozos = V.trozos_lamina(slide)
    if not trozos:
        return [0.25]
    pausas = sum(p for _, p in trozos)
    chars = sum(len(t) for t, _ in trozos) or 1
    habla = max(0.5, voz - pausas)
    out, t = [], 0.25
    for txt, p in trozos:
        out.append(round(t, 2))
        t += habla * len(txt) / chars + p
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("config"); ap.add_argument("escenas"); ap.add_argument("salida")
    ap.add_argument("--fuentes", required=True)
    ap.add_argument("--fps", type=int, default=30)
    ap.add_argument("--solo", type=float, nargs="*", help="solo saca estos instantes (s) como JPG para revisar")
    a = ap.parse_args()
    cfg = json.loads(Path(a.config).read_text(encoding="utf-8"))
    slides = cfg["slides"]
    durs = cfg.get("duraciones")
    if not durs:
        sys.exit("ERROR: la config necesita \"duraciones\" (lanza antes voz_reel.py medir)")
    tdur = float(cfg.get("trans_dur", 0.5))
    V.RITMO.update(pausas=0.55, tempo=1.08)
    voces = cfg.get("voz_por_lamina") or [d - 0.45 - tdur for d in durs]
    inicios = [sum(durs[j] - tdur for j in range(i)) for i in range(len(slides))]
    total = inicios[-1] + durs[-1]
    datos = [{"kicker": s.get("kicker", ""), "titulo": s.get("titulo", ""), "subtitulo": s.get("subtitulo", ""),
              "pildora": s.get("pildora", ""), "inicio": inicios[i], "dur": durs[i],
              "voz": voces[i], "trozos": [t for t, _ in V.trozos_lamina(s)],
              "k": tiempos_trozos(s, voces[i])} for i, s in enumerate(slides)]
    fu = Path(a.fuentes)
    css = fuente(fu, "Fraunces", "fraunces") + fuente(fu, "Inter", "inter")
    base = (AQUI / "animado_base.js").read_text(encoding="utf-8")
    esc = Path(a.escenas).read_text(encoding="utf-8")
    html = PAGINA.replace("/*CSS*/", css).replace("/*BASE*/", base).replace("/*ESCENAS*/", esc) \
        .replace("/*DATOS*/", json.dumps({"laminas": datos, "tdur": tdur, "marca": cfg.get("marca", "MiHuertoUrbano.xyz")}, ensure_ascii=False))
    tmp = Path(a.salida).with_suffix(".html")
    tmp.write_text(html, encoding="utf-8")
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H})
        pg.goto(tmp.resolve().as_uri())
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(300)
        if a.solo:
            for t in a.solo:
                pg.evaluate(f"render({t})")
                out = Path(a.salida).with_name(Path(a.salida).stem + f"-{t:05.1f}.jpg")
                pg.screenshot(path=str(out), type="jpeg", quality=85)
                print(out)
            b.close(); return
        n = int(round(total * a.fps))
        cmd = [ffmpeg(), "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(a.fps), "-i", "-",
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", str(a.fps), a.salida]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for f in range(n):
            pg.evaluate(f"render({f / a.fps})")
            proc.stdin.write(pg.screenshot(type="jpeg", quality=88))
            if f % 150 == 0:
                print(f"  {f}/{n} fotogramas", flush=True)
        proc.stdin.close(); proc.wait()
        b.close()
    tmp.unlink()
    print(f"✅ Reel animado (sin voz): {a.salida} · {total:.1f} s")


PAGINA = r"""<!doctype html><html><head><meta charset="utf-8"><style>
/*CSS*/
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;background:#24401f;font-family:Inter,sans-serif}
#fondo{position:absolute;inset:0;background:radial-gradient(circle at 20% 12%,#4f8a3f 0,rgba(79,138,63,0) 38%),radial-gradient(circle at 85% 92%,#4f8a3f 0,rgba(79,138,63,0) 35%),linear-gradient(180deg,#2f5a2a,#1f3a1b)}
.lam{position:absolute;inset:0}
.cap{position:absolute;left:70px;right:70px;top:150px;height:470px;display:flex;flex-direction:column;justify-content:flex-end}
.kick{font-size:28px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#d9a441;margin-bottom:18px}
.tit{font-family:Fraunces;font-weight:800;font-size:80px;line-height:1.04;letter-spacing:-.02em;color:#fff}
.sub{font-size:40px;line-height:1.3;font-weight:600;margin-top:22px;color:#fff}
.w{opacity:.32;transition:none}.w.on{opacity:1}
.tit .w{opacity:.35}.tit .w.on{opacity:1}
.panel{position:absolute;left:60px;top:660px;width:960px;height:960px;border-radius:44px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.35);background:#eaf4f7}
.panel svg{width:960px;height:960px;display:block}
.pie{position:absolute;left:0;right:0;bottom:120px;text-align:center;color:#e9f0e3;font-weight:800;font-size:32px;letter-spacing:.02em}
.pild{position:absolute;left:50%;bottom:190px;transform:translateX(-50%);background:#d9a441;color:#24401f;font-weight:800;font-size:38px;padding:16px 40px;border-radius:50px;box-shadow:0 10px 30px rgba(0,0,0,.3);white-space:nowrap}
</style></head><body><div id="fondo"></div><div id="raiz"></div>
<script>
const DATOS = /*DATOS*/;
/*BASE*/
/*ESCENAS*/
function palabras(txt, desde, hasta, t){
  const ws = txt.split(/ +/).filter(Boolean); const tot = ws.reduce((s,w)=>s+w.length,0)||1; let acc=0;
  return ws.map(w=>{ const on = t >= desde + (hasta-desde)*acc/tot; acc += w.length; return `<span class="w${on?' on':''}">${w}</span>`}).join(' ');
}
function capa(i, tl, op){
  const L = DATOS.laminas[i];
  const k = n => L.k[Math.min(n, L.k.length-1)];
  const finTit = L.k.length>1 ? L.k[1] : L.k[0] + L.voz;
  const sube = Math.min(1, tl/0.35);
  let svg = '';
  try { svg = ESCENAS[i](tl, k, D, L); } catch(e) { svg = `<text x="40" y="80" font-size="30">${e}</text>`; }
  const pild = (i === DATOS.laminas.length-1 && L.pildora) ? `<div class="pild">${L.pildora}</div>` : '';
  return `<div class="lam" style="opacity:${op}">
    <div class="cap" style="transform:translateY(${(1-sube)*30}px)">
      <div class="kick">${L.kicker}</div>
      <div class="tit">${palabras(L.titulo, L.k[0], finTit - 0.2, tl)}</div>
      <div class="sub">${palabras(L.subtitulo, finTit, L.k[0] + L.voz, tl)}</div>
    </div>
    <div class="panel"><svg viewBox="0 0 960 960" xmlns="http://www.w3.org/2000/svg">${svg}</svg></div>
    ${pild}
    <div class="pie">${DATOS.marca.toLowerCase()}</div></div>`;
}
function render(T){
  const ls = DATOS.laminas; let html = '';
  for (let i=0;i<ls.length;i++){
    const tl = T - ls[i].inicio;
    if (tl < 0 || tl > ls[i].dur) continue;
    let op = 1;
    if (i>0 && tl < DATOS.tdur) op = tl/DATOS.tdur;
    else if (i<ls.length-1 && tl > ls[i].dur - DATOS.tdur) op = (ls[i].dur - tl)/DATOS.tdur;
    html += capa(i, tl, op);
  }
  document.getElementById('raiz').innerHTML = html;
}
</script></body></html>"""

if __name__ == "__main__":
    main()
