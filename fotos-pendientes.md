# Fotos pendientes — lista de seguimiento

Checklist de trabajo para ir sustituyendo fotos "prestadas" (compartidas entre
varios artículos) por fotos propias del mismo estilo. Complementa la estrategia
de `especificaciones-fotos-articulos.md`.

## Cómo trabajamos las fotos

1. Claude da los **prompts** (uno por artículo).
2. Tú las generas (Gemini / ChatGPT-DALL·E / la IA que uses) y las mandas al chat.
3. Claude las procesa: recorte a **1200×670 + logo**, las guarda en
   `web/public/images/articulos/` y actualiza `src`, `alt` y pie en el artículo.

**Regla de estilo** (añadir al final de cada prompt):
> Fotografía realista estilo móvil, luz natural suave, balcón urbano mediterráneo,
> muy detallada, colores naturales, sin texto ni marcas de agua. Formato horizontal.

---

## ✅ Hechas (sesión anterior)

- [x] Hojas del aguacate marrones
- [x] Habas en maceta
- [x] Rúcula en maceta
- [x] Repollo / col en maceta
- [x] Destallar la tomatera (el chupón)
- [x] Tamaño de maceta por hortaliza
- [x] Semillas que no germinan

## ✅ Tanda 1 — prioritarias (hechas)

- [x] `brocoli-coliflor-no-forma-cabeza` — brócoli espigado sin cabeza formada
- [x] `proteger-huerto-calor-extremo-verano` — malla de sombreo en verano
- [x] `atraer-polinizadores-balcon` — abeja en flor de calabacín (macro)
- [x] `acolchado-mulching-huerto-balcon` — tierra cubierta con acolchado de paja
- [x] `reutilizar-restos-cocina-abonar-huerto` — restos de cocina para compost (cenital)
- [x] `test-germinacion-semillas-viejas` — semillas germinando en servilleta húmeda
- [x] `como-prevenir-plagas-huerto-urbano-sin-pesticidas` — trampa amarilla + repelente
- [x] `errores-comunes-empezar-huerto-urbano` — planta sana vs. planta mustia (fusionado el 13-11 en `como-empezar-huerto-urbano-balcon`)

## 📷 Artículos nuevos sin foto propia

- [x] `gomosis-frutales-hueso-durazno-ciruelo` — tronco de durazno con goma/resina (gomosis)
- [x] `manchas-marrones-hojas-acelga-cercospora` — hoja de acelga con manchas redondas de cercospora

## 🟡 Próximas tandas (candidatas, pedir prompts cuando toque)

Artículos con foto prestada y tema concreto que se beneficiarían de foto propia:

- [ ] `oidio-huerto-urbano-como-eliminarlo` — hoja con oídio (polvo blanco) en primer plano
- [ ] `manchas-blancas-hojas-plantas-que-son` — comparativa de manchas blancas en hoja
- [ ] `como-revivir-planta-marchita-maceta` — planta muy mustia siendo recuperada
- [ ] `como-cambiar-planta-a-maceta-mas-grande` — trasplante a maceta mayor, cepellón visible
- [ ] `como-hacer-sustrato-casero-macetas` — mezcla de sustrato con las manos
- [ ] `reutilizar-tierra-macetas-regenerar-sustrato` — tierra vieja siendo cribada/regenerada
- [ ] `cada-cuanto-abonar-huerto-maceta` — aplicar abono a una maceta
- [ ] `patatas-saco-balcon` (owner) vs `mejores-sacos-cultivo-grow-bags-balcon` — patatas en saco
- [ ] `atraer-polinizadores-balcon` ya en tanda 1

> Nota: muchos otros artículos comparten foto pero son **resúmenes mensuales**
> ("qué plantar en junio/julio…") o comparativas donde reutilizar una foto
> representativa es aceptable; no es prioritario cambiarlas.

## Tanda diciembre 2026 (artículos nuevos con foto prestada)

- [ ] `como-hacer-germinados-en-casa-tarro` — ahora usa `test-germinacion-servilleta.jpg` (prestada). Prompt: «Tarro de cristal de boca ancha con tapa de rejilla, inclinado boca abajo sobre un cuenco en una encimera de cocina, lleno de germinados de alfalfa recién brotados con algunas hojitas verdes; al lado un cuenco pequeño con brotes de soja verde. Luz natural de ventana, cocina luminosa.» + regla de estilo.
- [ ] `planificar-huerto-balcon-primavera` — ahora usa `sobres-semillas-kraft.jpg` (prestada). Prompt: «Mesa de madera junto a la puerta del balcón en invierno con una libreta abierta con un plano dibujado a mano de macetas, sobres de semillas, un lápiz y una taza; al fondo, macetas vacías apiladas en el balcón. Luz fría y suave de invierno.» + regla de estilo.
- [x] `microgreens-en-casa-como-cultivarlos` — usa `brotes-guisante-bandeja.jpg` (propia, no la usaba ningún artículo).
