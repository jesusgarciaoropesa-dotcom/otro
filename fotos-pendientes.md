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
- [ ] `verduras-que-rebrotan-restos-cocina` — ahora usa `restos-cocina-compost-abonar.jpg` (prestada). Prompt: «Alféizar de cocina con varios vasos de cristal con agua: bases de cebolleta con raíces y hojas verdes nuevas, la base de un apio con hojitas en el centro en un platito, y un troncho de lechuga romana rebrotando. Luz natural de ventana.» + regla de estilo.
- [ ] `cultivar-setas-en-casa-con-kit` — ahora usa `kit-huerto-principiantes.jpg` (prestada). Prompt: «Caja de kit de cultivo de setas de ostra abierta en una encimera de cocina, con un racimo de setas de ostra grises saliendo por la abertura del plástico, un pulverizador al lado. Luz natural suave, sin sol directo.» + regla de estilo.
- [ ] `plantas-balcon-toxicas-perros-gatos` — ahora usa `balcon-cosecha-atardecer.jpg`. Prompt: «Gato atigrado tumbado en el suelo de tarima del balcón junto a una maceta de hierba gatera, con aromáticas en macetas de terracota alrededor (albahaca, romero) y una jardinera en alto en la barandilla.» + regla de estilo.
- [ ] `como-cultivar-lavanda-en-maceta` — ahora usa `balcon-cosecha-atardecer.jpg` (prestada). Prompt: «Maceta grande de barro con una mata de lavanda en flor, espigas moradas, en el rincón más soleado del balcón, con una abeja posada.» + regla de estilo.
- [ ] `como-cultivar-hierba-gatera-en-maceta` — ahora usa `canonigos-jardinera-terraza.jpg` (prestada). Prompt: «Gato oliendo una maceta de nébeda (hierba gatera) con flores lilas pequeñas en el suelo del balcón, al lado una bandeja de trigo verde recién brotado.» + regla de estilo.
- [ ] `como-cultivar-calendula-en-maceta` — ahora usa `balcon-otono-amanecer.jpg` (prestada). Prompt: «Maceta de terracota con caléndulas naranjas y amarillas en flor junto a una tomatera, en el balcón.» + regla de estilo.
- [ ] `como-cultivar-pimientos-padron-en-maceta` — ahora usa `semillero-bandeja-alveolos-tomate.jpg` (prestada). Prompt: «Planta de pimientos de Padrón en maceta grande en el balcón, cargada de pimientos verdes pequeños, y una mano cortando uno con tijera.» + regla de estilo.
- [ ] `como-cultivar-stevia-en-maceta` — ahora usa `albahaca-supermercado-dividir.jpg` (prestada). Prompt: «Planta de stevia en maceta de terracota en el balcón, hojas verdes pequeñas y dentadas, con un platito de hojas secas al lado.» + regla de estilo.
- [ ] `como-cultivar-mandarino-en-maceta` — ahora usa `limonero-invierno-pared-soleada.jpg` (prestada). Prompt: «Mandarino en maceta grande en la terraza en invierno, cargado de mandarinas naranjas, junto a una pared soleada.» + regla de estilo.

## Lote 22-12-2026 (fotos prestadas, sustituir)
- como-cultivar-sandia-en-maceta: planta de sandía mini guiada en enrejado en terraza, fruto sujeto con red de tela, luz de tarde. 1200x670.
- como-cultivar-melon-en-maceta: melón cantalupo pequeño colgando en malla, planta en maceta grande en balcón. 1200x670.
- como-cultivar-pak-choi-en-maceta: varias plantas de pak choi en jardinera de balcón, pencas blancas, otoño. 1200x670.
- como-cultivar-alcachofa-en-maceta: alcachofera en maceta grande de terraza con una cabezuela cerrada lista para cortar. 1200x670.
- como-cultivar-hinojo-en-maceta: bulbo de hinojo de Florencia en maceta honda, hojas plumosas. 1200x670.
- como-cultivar-hierba-limon-en-maceta: mata de hierba limón en maceta de barro en balcón soleado; tallos enraizando en un vaso al lado. 1200x670.

## Lote 2 del 22-12-2026 (fotos prestadas, sustituir)
- como-cultivar-boniato-en-maceta: saco de cultivo con plantas de boniato de hojas acorazonadas colgando del balcón; boniatos recién sacados al lado. 1200x670.
- como-cultivar-curcuma-en-maceta: maceta ancha con hojas grandes de cúrcuma; rizomas naranjas cortados sobre una tabla. 1200x670.
- como-cultivar-maracuya-en-maceta: maracuyá trepando por una malla en terraza, con flor y frutos morados. 1200x670.
- como-cultivar-physalis-en-maceta: planta de physalis en maceta con farolillos secos abiertos mostrando la baya naranja. 1200x670.
- como-cultivar-okra-en-maceta: planta de okra en maceta con flor amarilla y vainas verdes. 1200x670.
- como-cultivar-mostaza-mizuna-en-maceta: jardinera con mostaza de hoja morada y mizuna de hojas recortadas. 1200x670.

## Lote 24-12-2026 (fotos prestadas, sustituir)
- como-cultivar-coles-de-bruselas-en-maceta: planta de coles de Bruselas en maceta grande en terraza de invierno, tallo cargado de coles verdes, atada a una caña. 1200x670.
- como-cultivar-azafran-en-maceta: maceta de barro con flores moradas de azafrán abiertas y sus hebras rojas, y unas pinzas con hebras en un platito al lado. Luz de mañana de otoño. 1200x670.
- como-cultivar-capuchina-en-maceta: capuchinas naranjas y amarillas colgando de una jardinera en la barandilla del balcón, hojas redondas. 1200x670.
- como-cultivar-melisa-toronjil-en-maceta: mata de melisa en maceta de barro, hojas verdes rugosas, y una taza de infusión con hojas al lado. 1200x670.
- como-cultivar-olivo-en-maceta: olivo joven en maceta grande de barro en una terraza soleada, hojas plateadas, alguna aceituna verde. 1200x670.
- como-cultivar-pitahaya-en-maceta: pitahaya trepando por un poste en maceta grande en terraza, con una flor blanca grande abierta y un fruto rosa. 1200x670.
