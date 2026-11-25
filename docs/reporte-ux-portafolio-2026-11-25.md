# Reporte UX/UI del portafolio: cómo lo revisa una empresa y qué cambiar

**Fecha:** 25 de noviembre de 2026
**Alcance:** el sitio en la rama `feat/coherencia-cv`, incluidos los cambios sin confirmar de la ficha de proyecto (galería arriba, sin índice lateral ni panel de métricas).
**Método:**
- Revisión de investigación académica y de expertos (fuentes al final).
- Recorrido del sitio en el navegador a 1280 px y 390 px.
- Mediciones: pantallas de alto de cada página, palabras, llamadas a la acción y lo que se ve sin desplazarse.

---

## 1. Resumen ejecutivo

El portafolio ya tiene lo más difícil de conseguir: **evidencia real y verificable** (grafo generado del código, capturas de la app, clip, cifras de pruebas y honestidad sobre lo pendiente). El problema ahora es de **orden y de esfuerzo de lectura**. Quien revisa dedica segundos, escanea y solo profundiza si lo convences rápido, y hoy la evidencia más fuerte queda lejos de donde mira primero.

**Las 5 prioridades:**

1. **Primera pantalla de cada ficha de proyecto:** debe responder en 10 segundos qué es, qué hiciste tú y qué resultado comprobable tiene. Hoy, tras el título, sigue una imagen grande y el rol aparece mucho más abajo.
2. **Panel «Resumen» del inicio:** cambiar el dibujo decorativo por una prueba real (un proyecto destacado o 3 cifras verificables).
3. **Inicio más corto:** ocupa 4,7 pantallas en escritorio y 7,7 en móvil, con 13 llamadas a la acción. Conviene dejar 3 o 4 bloques y un solo camino principal.
4. **Inconsistencias que restan confianza:**
   - la disponibilidad dice «CR · Remoto» en el inicio y «Presencial / Híbrido / Remoto» en «Sobre mí»;
   - queda «expedientes» en `/proyectos`;
   - SICOP figura como «Documentado» en un sitio y como «En investigación» en otro;
   - falta el CV en PDF.
5. **Versión en inglés de las páginas clave:** el público objetivo en Costa Rica son multinacionales que trabajan en inglés (CINDE), y el CV declara «Inglés profesional».

---

## 2. Qué dice la investigación (y qué implica aquí)

| # | Hallazgo | Fuente | Implicación |
|---|---|---|---|
| 1 | La impresión visual se forma en **50 ms** y coincide con el juicio tras mirar más tiempo. El atractivo visual arrastra la confianza y la usabilidad percibida. | Lindgaard et al., Carleton University, *Behaviour & IT* 2006 | El primer pantallazo pesa mucho. Tu estética es una ventaja, pero debe poner la prueba a la vista, no solo decorar. |
| 2 | En la web la gente **escanea, no lee**: patrón en F, con la mirada en las primeras líneas y en el borde izquierdo. Funciona mejor la pirámide invertida: lo más importante primero. | Nielsen Norman Group (estudios de seguimiento ocular, 2006 y revisión ~2017); NN/g, *Inverted Pyramid* | Cada título y cada primer renglón deben llevar el dato clave: rol, resultado y tecnología. |
| 3 | Los reclutadores miran un CV unos **7,4 s** en el primer filtro. Les rinden los diseños simples, con títulos claros, poco texto y sin columnas múltiples. | Ladders, estudio de seguimiento ocular 2018 (estudio de industria, metodología criticada por ERE) | Es razonable suponer una conducta parecida en un portafolio: bloques cortos, títulos que dicen algo y una columna principal. |
| 4 | Al evaluar desarrolladores, las empresas confían más en **señales verificables** que en afirmaciones, y **solo miran las que se pueden comprobar rápido**. | Marlow y Dabbish, Carnegie Mellon, CSCW 2013 | Tu ventaja es la evidencia, que debe poder comprobarse en segundos (cifra + captura + enlace), no enterrada en párrafos. |
| 5 | La credibilidad web aumenta si es **fácil verificar la exactitud**: fuentes, datos concretos y diseño profesional. | Stanford Web Credibility Project (Fogg et al., más de 4 500 participantes) | Fechas de ejecución, comandos, capturas reales y repositorios cuando se puedan mostrar. |
| 6 | El 93 % de los gerentes miraría el sitio de un candidato junior y el 65 % lo haría con seguridad, pero el 51 % dice que no tenerlo no resta. Un sitio que se vea peor que el CV puede jugar en contra. | Encuesta de Profy.dev a más de 60 gerentes de contratación (informal; empresa con interés comercial) | El sitio debe sumar en poco tiempo y nunca contradecir al CV. |
| 7 | La confianza en el código de IA está bajando, y lo que se valora es **verificar y decidir**. Los procesos de contratación miden mal la habilidad real y premian ver trabajo concreto. | Stack Overflow 2025; DORA 2025 (Google); Behroozi et al., NC State, VL/HCC 2019 e ICSE-SEIS 2020 | La sección «Cómo guié a los agentes» es diferencial. Hay que mostrarla pronto y de forma escaneable. |
| 8 | En Costa Rica, las multinacionales piden comunicación, pensamiento crítico y saber convertir lo que produce la IA en decisiones. Trabajan en servicios globales, en su mayoría en inglés. | CINDE 2026 | Claridad del mensaje y, como mínimo, una versión en inglés del inicio y de las fichas. |

**Cómo lo revisa una persona en la práctica.** Es una síntesis de las fuentes anteriores; las guías de reclutadores coinciden, pero no hay un estudio académico que lo mida.

| Tiempo | Qué hace | Qué busca |
|---|---|---|
| 0–10 s | Mira el inicio | Quién eres, qué puesto buscas y si hay algo real |
| 10–40 s | Abre un proyecto | Su primera pantalla: qué es, tu rol y el resultado |
| 40–90 s | Busca la prueba | Captura, cifra, código o repositorio |
| Después | Decide | Contacto o CV |

Todo lo que no esté en ese recorrido casi no se ve.

---

## 3. Análisis por sección

Prioridad: **A** = alto impacto, hacer primero · **M** = medio · **B** = bajo.

### 3.1 Encabezado y navegación (todas las páginas)

**Funciona:**
- Tres secciones claras (Inicio, Proyectos, Sobre mí), con un estado activo visible.
- Es fijo al desplazar.

**Mejorar:**
- **[M] «Audio: OFF» en el encabezado.** Ocupa el lugar más visible de la derecha, donde suele ir la acción principal. A un reclutador no le aporta nada. Muévelo al pie y pon en su lugar **«Descargar CV»** o **«Contactar»**. Es el botón que más se busca (hallazgos 3 y 6).
- **[B] En la ficha, el centro muestra «Proyecto 01».** Mostrar el título corto, o nada, orienta más que el número.

### 3.2 Inicio: bloque principal (hero)

**Funciona:**
- El puesto es lo primero que se lee (hallazgo 2).
- Ubicación, stack real y el rol con IA, en dos líneas.
- Tres botones con jerarquía (dorado, cian y neutro).
- Correo, LinkedIn y GitHub visibles sin desplazarse.

**Mejorar:**
- **[A] Panel «Resumen».** Ocupa media pantalla con un dibujo decorativo y datos que repiten el texto de la izquierda (tobipets, stack, «Agentes de IA»). Además, «Disponible // CR · Remoto» contradice «Sobre mí». Propuesta: sustituirlo por una de estas dos opciones.
  - **Opción 1: prueba destacada.** La imagen de App Scan (antes y después) o el grafo, con una línea de resultado y un enlace.
  - **Opción 2: tres cifras verificables** que enlazan a su prueba:
    - **171** pruebas automatizadas (alquileres);
    - **29** decisiones de arquitectura documentadas (facturación);
    - **538** pruebas unitarias (portafolio 3D).
  Se apoya en los hallazgos 4 y 5: señal verificable y rápida.
- **[M] «Sobre mí / CV» lleva a una página, no al CV.** Cuando exista el PDF, el segundo botón debe ser «Descargar CV (PDF)».
- **[B] Clic en el correo.** Copiar el correo al hacer clic está bien. Añade también un enlace `mailto:`, porque muchos reclutadores esperan que se abra su cliente de correo.

### 3.3 Inicio: experiencia (tobipets)

**Funciona:**
- Empieza por tu logro diferencial (el stack y la metodología de agentes para TI).
- Puesto, fechas y stack, en formato de CV.

**Mejorar:**
- **[M] Viñetas largas.** La primera tiene más de 30 palabras. Para escanear conviene una frase de 12 a 18 palabras que empiece por el verbo y el resultado, por ejemplo: «Diseñé el stack y la metodología con agentes de IA del departamento de TI; con eso empezó su uso en el equipo».
- **[B] Falta un dato de impacto** (alcance, usuarios o tiempo ahorrado). Ponlo solo si tienes la cifra real.

### 3.4 Inicio: proyectos con código

**Funciona:**
- Cuatro tarjetas en 2×2, con imagen real arriba, estado y una métrica destacada.
- Coincide con la recomendación de 3 a 5 proyectos pulidos.

**Mejorar:**
- **[A] Ordenar por valor para el puesto,** no por antigüedad:
  1. Facturación (backend Node/TS, el mismo stack del puesto).
  2. Alquileres.
  3. App Scan.
  4. Portafolio 3D.
  La primera tarjeta es la que más se mira (patrón en F).
- **[M] Una línea de rol en cada tarjeta,** por ejemplo «Mi rol: metodología, agentes y verificación». Hoy el rol solo está dentro de la ficha.
- **[M] Dos botones por tarjeta.** «Ver proyecto» y «Ver pruebas» suman 8 botones en el bloque. Un solo enlace, con toda la tarjeta clicable, reduce la carga.
- **[B] Imágenes desiguales:** el grafo es denso en miniatura y el teléfono queda pequeño. En la tarjeta, usa un recorte del grafo (3 o 4 cajas) y deja el grafo completo en la ficha.

### 3.5 Inicio: en investigación (SICOP)

**Funciona:** separado de los proyectos con código y con gráfico real. Es honesto.

**Mejorar:**
- **[B]** Bájalo más, o déjalo solo en `/proyectos`. En el inicio compite por atención con lo que sí demuestra código.

### 3.6 Inicio: «Cómo trabajo» y especificación técnica

**Funciona:** el método en 4 pasos es tu diferenciador (hallazgo 7).

**Mejorar:**
- **[A] Súbelo:** justo después del hero, o integrado en él como «Cómo trabajo: especificar → investigar → implementar → verificar». Hoy está al final, a unas 4 pantallas, donde casi nadie llega.
- **[M] La tabla «Especificación técnica» repite el stack** del hero y de «Sobre mí». Basta con tenerla en un solo sitio.

### 3.7 Pie y contacto

**Mejorar:**
- **[M]** El botón «Contactar» del hero lleva al pie (`#contacto`). Que ahí estén correo, LinkedIn, GitHub y **CV en PDF** juntos, con una frase de disponibilidad igual a la del CV.

### 3.8 `/proyectos` (lista completa)

**Funciona:**
- Filtros por estado y stack.
- Contadores.
- Tabla escaneable.

**Mejorar:**
- **[A] Restos de lenguaje anterior:** «Mostrando 5 de 5 **expedientes**» (`src/lib/projects/filter.ts:157`) y «arquitecturas documentadas».
- **[A] Estados con nombres distintos:** el estado «Documentado» de SICOP se llama «En investigación» en el inicio. Unifícalo en «En investigación».
- **[M]** La tabla tiene 6 columnas, con un resumen largo en una columna estrecha. Para escanear, quita «Resumen técnico» o déjalo en una línea. En móvil ocupa 4,2 pantallas.
- **[B]** En una lista de 5 proyectos los filtros de stack sobran; aportarán con 10 o más.

### 3.9 Ficha de proyecto (la página más importante)

La persona que llega aquí ya tiene interés. La investigación (hallazgos 2, 4 y 5) indica que la parte de arriba debe responder sin desplazarse:

1. qué es (una línea);
2. **qué hiciste tú;**
3. **el resultado comprobable;**
4. la prueba visual.

**Situación actual (con tus cambios sin confirmar):**
- Título y resumen.
- Categorías y tecnologías.
- **Una imagen grande** (el grafo ocupa toda la pantalla siguiente).
- Diagrama de arquitectura.
- Problema y Solución.
- Cómo guié a los agentes.
- Decisiones.
- Pruebas.
- Estado.

Mide 3,9 a 4,8 pantallas en escritorio y 6,2 a 7,7 en móvil, con 830 a 917 palabras.

**Lo que mejoraste:**
- Subir la evidencia visual es correcto, porque la prueba va antes que el texto.
- Simplificar a 2 columnas ayuda a leer.

**Lo que se perdió y conviene recuperar:**
- **[A] Las métricas.** Al quitar el panel ya no se ven en la ficha «171 pruebas», «29 ADR» ni «OCR 100 % en el teléfono», y eran lo más escaneable. Recupéralas como **una franja de 3 o 4 cifras justo bajo el título**.
- **[M] El índice de secciones.** Eran 7 secciones en 4 pantallas. Sin índice, quien busca «Pruebas» tiene que desplazarse. Basta una fila de enlaces cortos bajo la franja de cifras (Problema · Mi rol · Pruebas · Estado).

**Plantilla recomendada para cada ficha:**

| Bloque | Contenido | Por qué |
|---|---|---|
| 1. Encabezado | Título, estado y **una línea de qué es** | Pirámide invertida |
| 2. Franja de resultados | 3 o 4 cifras verificables con su fecha | Señal rápida y verificable (Marlow y Dabbish) |
| 3. Mi rol | 2 líneas: «El código lo escribieron agentes de IA. Yo diseñé… decidí… verifiqué…» | Responde lo que más pregunta un reclutador ante la IA |
| 4. Prueba visual | Imagen o clip de tamaño medio (máx. 60 % del ancho y unos 500 px de alto); la ampliación, al hacer clic | Evidencia sin tapar el texto |
| 5. Problema → Solución | 2 párrafos cortos | Contexto |
| 6. Cómo guié a los agentes | Proceso en 3–5 pasos; agentes y reglas plegables («Ver detalle») | Diferenciador, sin abrumar |
| 7. Pruebas | Verificado / pendiente | Credibilidad (Stanford) |
| 8. Decisiones clave y estado | Lista corta | Profundidad para quien la busca |
| 9. Siguiente proyecto y contacto | Botón visible | Que el recorrido no termine en un callejón |

**Otros ajustes de la ficha:**
- **[M] Tecnologías repetidas:** salen dos veces (fila del encabezado y diagrama). Deja una.
- **[M] El clip de App Scan** puede abrir la ficha en lugar de la foto: comunica el producto en 14 s.
- **[B]** «Volver al índice» debería decir «Todos los proyectos».
- **[B]** Hay un separador «|» suelto al final de la fila de categorías.

### 3.10 Sobre mí

**Funciona:**
- Trayectoria en línea de tiempo.
- Tecnologías agrupadas igual que el CV.
- Versión imprimible.

**Mejorar:**
- **[A]** Disponibilidad igual que en el CV y en el inicio: «Presencial en Cartago, híbrido en el GAM o remoto».
- **[A]** «Descargar CV (PDF)» como botón principal, cuando exista el PDF.
- **[M] El título «Sobre mí» no dice nada.** Usa la frase de valor, por ejemplo: «Backend & Full-Stack Developer que dirige el desarrollo con agentes de IA».
- **[M]** Solo tiene una llamada a la acción («Ver proyectos»). Añade «Contactar».
- **[B] Foto profesional:** es opcional. Humaniza, pero puede introducir sesgos de evaluación, así que es tu decisión. Si la pones, que sea sobria.

### 3.11 Transversales

- **[A] Idioma:** una versión en inglés, al menos del inicio, las fichas y el CV. Tu CV2 ya es bilingüe; reutiliza ese enfoque.
- **[M] Mayúsculas y monoespaciado en exceso.** Las etiquetas en monoespaciado, mayúsculas y con mucho espaciado de letras son estilo, pero cuestan más de leer en bloques largos. Resérvalas para rótulos de 1 a 3 palabras y escribe en tipografía normal las frases (viñetas, resúmenes, rol).
- **[B] Accesibilidad:**
  - el contraste del texto gris (#8F98A3 sobre #0B0E11) es de 6,6:1 y cumple AA;
  - el tamaño mínimo de 12 px está cumplido;
  - el video respeta el movimiento reducido;
  - conviene una prueba con lector de pantalla del flujo Inicio → Ficha.
- **[B] Rendimiento:** imágenes de 159 KB como máximo y video solo en su ficha. Está bien.

---

## 4. Estructura recomendada del sitio

**Inicio (objetivo: 2,5 pantallas en escritorio):**
1. **Hero:**
   - puesto + stack + frase de rol con IA;
   - botones «Ver proyectos», «Descargar CV» y «Contactar»;
   - a la derecha, prueba destacada o 3 cifras.
2. **Cómo trabajo:** los 4 pasos en una fila.
3. **Proyectos con código:** 4 tarjetas ordenadas por relevancia para el puesto, con una línea de rol.
4. **Experiencia:** tobipets en 3 viñetas cortas.
5. **Pie:** contacto, CV y disponibilidad. La investigación, el audio y la especificación técnica se mueven o se eliminan.

**Ficha:** la plantilla de la sección 3.9.

**Proyectos:** una tabla simple, con los estados unificados y SICOP como «En investigación».

**Sobre mí:**
- título de valor;
- disponibilidad;
- CV;
- trayectoria;
- tecnologías.

---

## 5. Plan priorizado

| Prioridad | Cambio | Esfuerzo |
|---|---|---|
| A | Franja de 3–4 cifras y «Mi rol» bajo el título de cada ficha; imagen a tamaño medio | Medio |
| A | Panel «Resumen» del hero → prueba destacada o 3 cifras verificables | Medio |
| A | Unificar disponibilidad, «expedientes» → «proyectos» y «Documentado» → «En investigación» | Bajo |
| A | CV en PDF y botón en el hero, encabezado, pie y «Sobre mí» | Bajo (una vez que tengas el PDF corregido) |
| A | Subir «Cómo trabajo» y reordenar los proyectos por relevancia | Bajo |
| A | Versión en inglés del inicio, las fichas y el CV | Alto |
| M | Índice corto de secciones en la ficha; tecnologías una sola vez | Bajo |
| M | Una línea de rol en cada tarjeta; un solo enlace por tarjeta | Bajo |
| M | Viñetas de experiencia más cortas; título de valor en «Sobre mí» | Bajo |
| M | Mover «Audio» al pie | Bajo |
| B | Recorte del grafo en la tarjeta; `mailto:`; separador «|» suelto; «Todos los proyectos» | Bajo |

---

## 6. Límites de este reporte

- No hay estudios académicos específicos sobre **portafolios de desarrolladores** con medición de tiempos. Se extrapolan estudios de impresión visual (Carleton), lectura web (NN/g), CV (Ladders, de industria) y señales en GitHub (CMU).
- La encuesta de Profy.dev es pequeña e informal.
- Las recomendaciones de orden y longitud son criterio experto basado en esos hallazgos, no reglas medidas. Lo ideal es validarlas con **3 a 5 personas que contraten**: pedirles que revisen el sitio 90 s en voz alta y anotar dónde se detienen.

## Fuentes

- Lindgaard, G. et al. (2006). *Attention web designers: You have 50 milliseconds to make a good first impression!* Behaviour & Information Technology 25. Cobertura: [Nature News](https://www.nature.com/news/2006/060109/full/news060109-13.html) · [registro Crossref](https://api.crossref.org/works/10.1080%2F01449290500330448)
- Nielsen Norman Group. [F-Shaped Pattern For Reading Web Content](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/) · [Text Scanning Patterns](https://nngroup.com/articles/text-scanning-patterns-eyetracking/) · [Inverted Pyramid](https://www.nngroup.com/articles/inverted-pyramid/)
- Ladders (2018). [Eye-Tracking Study](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf) · [HR Dive](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-7-seconds/541582/) · crítica: [ERE](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth)
- Marlow, J. y Dabbish, L. (2013). [Activity traces and signals in software developer recruitment and hiring](https://www.cs.cmu.edu/~xia/resources/Documents/Marlow-cscw13.pdf). CSCW, Carnegie Mellon.
- Stanford Persuasive Technology Lab. [Stanford Web Credibility Guidelines](https://credibility.stanford.edu/guidelines)
- Profy.dev. [Survey among 60+ hiring managers](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge)
- Behroozi, M. et al. [Hiring is Broken](https://web.eecs.umich.edu/~weimerw/2022-481W/readings/hiring-is-broken.pdf) (VL/HCC 2019) · [NC State: entrevistas técnicas y estrés](https://www.sciencedaily.com/releases/2020/07/200714101228.htm)
- [Stack Overflow Developer Survey 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here) · [DORA 2025](https://dora.dev/dora-report-2025/)
- CINDE (2026). [La IA redefine las habilidades que demandan las multinacionales](https://www.cinde.org/es/noticias/la-ia-redefine-las-habilidades-que-demandan-las-multinacionales-con-servicios-globales-en-costa-rica)
