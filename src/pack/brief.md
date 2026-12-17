# Brief de la marca

> **Estudiante:** este archivo lo genera la IA (fase 2) a partir de tu plan aprobado. Revísalo antes de usar Cline: todo lo que dice aquí es lo que se va a construir.
> Si algo queda pendiente, decídelo tú y pídele a la IA que lo actualice.
>
> **Agente:** este brief es la única fuente de decisiones de diseño y contenido.
> Si un campo que necesitas está pendiente o vacío, **detente y pregunta**: no inventes, no busques en otros archivos, no supongas.
> Copia los textos tal cual están escritos (no los reescribas ni "mejores").

## 1. Marca

| Campo | Decisión |
| --- | --- |
| Nombre de la marca | Atelier |
| Tipo | ficticia (estudio / marca de autor ficticia) |
| Qué hace, en una frase | Marca boutique orientada al diseño y fabricación de carteras, bolsos y accesorios de piel de lujo. |
| Para quién es (público) | Un público exigente que busca elegancia minimalista y durabilidad. |
| Personalidad (3 adjetivos) | elegante, minimalista, artesanal |
| Eslogan | Artesanía incomparable, diseño atemporal. |
| Descripción para Google (máx. 155 caracteres) | Atelier diseña y fabrica carteras, bolsos y accesorios de piel de lujo, con artesanía y diseño atemporal. |

## 2. Referencias

Qué tomar de cada sitio de referencia (las capturas están en el plan, `pack/plan.pdf`).

| Ref | Sitio | Detalle que tomamos | Dónde se aplica |
| --- | --- | --- | --- |
| 1a | Marc Ella London | Diagramación limpia en cuadrícula tipo revista, banners a doble columna. | Hero de Inicio y grilla de Colecciones |
| 1b | Marc Ella London | Fotografía de moda de alto contraste combinada con fondo blanco y oscuro. | Banda oscura de Estilo de Vida y fotos del Hero |
| 2a | Cuyana / Polène | Tipografía sans-serif fina y espaciada con menús minimalistas. | Menú del encabezado y textos del sitio |
| 2b | Cuyana / Polène | Enfoque en fotos de producto en ángulo primer plano mostrando textura de cuero. | Fotos de Artesanía y Destacados |

## 3. Paleta de color

Exactamente estos 7 colores, en hex (`#1a1a1a`). No se agregan otros.
`npm run verificar` exige contraste 4.5:1 o más en: `texto` sobre `fondo` y `superficie`, `texto-suave` sobre `fondo`, `marca-contraste` sobre `marca`.

| Token | Hex | Para qué se usa |
| --- | --- | --- |
| `fondo` | #ffffff | Fondo de toda la página |
| `superficie` | #f8f8f8 | Tarjetas, bloques destacados |
| `texto` | #1a1a1a | Texto principal |
| `texto-suave` | #4a5568 | Texto secundario, etiquetas |
| `borde` | #e2e8f0 | Líneas y bordes |
| `marca` | #a0522d | Color principal: botones, resaltados (Cuero Tan) |
| `marca-contraste` | #ffffff | Texto que va encima de `marca` |

## 4. Tipografías

Archivos (`.woff2`, `.woff`, `.ttf` u `.otf`) en `pack/fuentes/`. Solo fuentes con licencia libre.

| Uso | Nombre de la fuente | Archivo(s) en `pack/fuentes/` | Grosores |
| --- | --- | --- | --- |
| Títulos | Georgia (fuente del sistema, sin archivo ni `@font-face`) | ninguno | 400 y 700 |
| Texto | System UI (fuente del sistema, sin archivo ni `@font-face`) | ninguno | 400 y 600 |

## 5. Forma

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Esquinas (`radio`) | `0px` recto · `4px` · `8px` · `16px` · `9999px` píldora | `0px` |
| Grosor de borde | `0px` sin borde · `1px` · `2px` · `3px` | `1px` |
| Sombra | `none` · suave `0 4px 12px rgb(0 0 0 / 0.12)` · dura `4px 4px 0 0 <hex de borde>` | `none` |
| Ancho máximo del contenido | `max-w-3xl` estrecho · `max-w-5xl` medio · `max-w-7xl` ancho | `max-w-5xl` |

## 6. Animación

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Intensidad | `ninguna` · `sutil` · `marcada` | `sutil` (entrada suave: fade y slide-up) |

## 7. Logo y menú

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Logo (archivo en `pack/logos/` + texto alternativo) | o "sin logo, solo nombre" | `pack/logos/logo-atelier.svg` · texto alternativo: Logo de Atelier |
| Tipo de menú | `barra` · `desplegable` · `desplegable-siempre` | `barra` |
| Encabezado fijo arriba al bajar | `sí` · `no` | `sí` (navegación fija superior) |

## 8. Mapa del sitio

Una fila por página. La primera es Inicio.

| Página | Ruta | Archivo | Texto en el menú | Título de la pestaña |
| --- | --- | --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` | Inicio | Atelier \| Carteras y accesorios de piel |
| Colecciones | `/tienda` | `src/pages/tienda.astro` | Colecciones | Colecciones \| Atelier |
| La Marca | `/nosotros` | `src/pages/nosotros.astro` | La Marca | La Marca \| Atelier |
| Contacto | `/contacto` | `src/pages/contacto.astro` | Contacto | Contacto \| Atelier |

## 9. Contenido por página

Una sub-sección por página del mapa, y dentro sus secciones en orden de arriba hacia abajo.
La **disposición** describe el boceto en palabras (el agente no ve imágenes).
La primera sección de Inicio lleva el título principal (`<h1>`); en las demás páginas, la primera sección también lleva el `<h1>` de esa página.

### Página: Inicio (`/`)

#### Sección: Hero con Modelo

- **id:** hero-modelo
- **Título:** Carteras y accesorios de piel, hechos a mano
- **Texto:** Diseño atemporal y artesanía incomparable en cada detalle.
- **Elementos:** Etiqueta "Atelier" sobre el título.
- **Imágenes:** `pack/imagenes/hero-modelo.jpg` · texto alternativo: Bolsos de piel apilados en tonos verde oliva, negro y burdeos
- **Botones:** "Ver colecciones" → `/tienda` (primario); "Conocer la marca" → `/nosotros` (secundario)
- **Disposición** (celular / computadora): celular: una columna, texto arriba e imagen abajo / computadora: dos columnas, texto a la izquierda e imagen a la derecha
- **Referencia aplicada:** 1a

#### Sección: Bloque Artesanía

- **id:** artesania
- **Título:** Hecho a mano, pensado para durar
- **Texto:** Cada pieza de Atelier nace en el taller. Seleccionamos la piel con cuidado, la cortamos y la cosemos a mano para lograr un diseño atemporal.
- **Elementos:** Etiqueta "Artesanía". Tres puntos: Piel seleccionada (Elegimos cada piel por su textura y su durabilidad.), Costura a mano (Cada pieza se corta y se cose en el taller, una a una.), Acabados duraderos (Bordes y herrajes cuidados para que el bolso envejezca bien.). Fondo de superficie.
- **Imágenes:** `pack/imagenes/bolso-tan.jpg` · texto alternativo: Bolso de piel oscuro sobre la cajuela de un auto amarillo
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: imagen arriba y texto abajo / computadora: dos columnas, imagen a la izquierda
- **Referencia aplicada:** 2b

#### Sección: Destacados

- **id:** destacados
- **Título:** Piezas destacadas
- **Texto:** Tres piezas de la colección.
- **Elementos:** Etiqueta "Colección". Tres tarjetas: Bolso Alma Burdeos, Bolso Alma Tan y Bolso Alma Cream, cada una con el texto "Piel de lujo, hecha a mano."
- **Imágenes:** `pack/imagenes/bolso-burdeos.jpg` (Bolso de piel celeste sostenido por una modelo con medias rojas), `pack/imagenes/bolso-tan.jpg` (Bolso de piel oscuro sobre la cajuela de un auto amarillo), `pack/imagenes/bolso-cream.jpg` (Mujer recostada en un sofá verde sosteniendo un bolso de piel oscuro)
- **Botones:** "Ver todas las colecciones" → `/tienda`
- **Disposición** (celular / computadora): celular: una columna / tablet: dos columnas / computadora: tres columnas
- **Referencia aplicada:** 1a

#### Sección: Estilo de Vida

- **id:** estilo-de-vida
- **Título:** Un estilo para cada día
- **Texto:** De la oficina a una cena, las piezas de Atelier acompañan tu rutina con una elegancia minimalista.
- **Elementos:** Etiqueta "Estilo de vida". Banda oscura de ancho completo con texto claro.
- **Imágenes:** ninguna
- **Botones:** "Escríbenos" → `/contacto`
- **Disposición** (celular / computadora): celular y computadora: bloque de texto de ancho medio sobre fondo oscuro
- **Referencia aplicada:** 1b

### Página: Colecciones (`/tienda`)

#### Sección: Grilla de productos

- **id:** grilla-productos
- **Título:** Nuestras colecciones
- **Texto:** Carteras, bolsos y accesorios de piel, diseñados con líneas limpias y hechos a mano.
- **Elementos:** Etiqueta "Colecciones" y título principal (h1). Cuatro productos: Bolso Alma Burdeos, Bolso Alma Tan, Bolso Alma Cream y Tote Grey, cada uno con el texto "Piel de lujo, hecha a mano."
- **Imágenes:** `pack/imagenes/bolso-burdeos.jpg`, `pack/imagenes/bolso-tan.jpg` y `pack/imagenes/bolso-cream.jpg` con los mismos textos alternativos de Destacados. El Tote Grey no tiene foto: muestra el recuadro "Foto próximamente" y usa `pack/imagenes/tote-grey.jpg` si existe.
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: una columna / tablet: dos columnas / computadora: tres columnas
- **Referencia aplicada:** 1a

#### Sección: Filtros

- **id:** filtros
- **Título:** sin título (grupo "Filtrar productos por color")
- **Texto:** ninguno
- **Elementos:** Cinco botones: Todos, Burdeos, Tan, Cream y Grey. El activo se marca con aria-pressed y se avisa cuántos productos se ven.
- **Imágenes:** ninguna
- **Botones:** Todos, Burdeos, Tan, Cream, Grey
- **Disposición** (celular / computadora): celular y computadora: fila de botones que baja de línea si no cabe, entre el título y la grilla
- **Referencia aplicada:** 2a

### Página: La Marca (`/nosotros`)

#### Sección: Historia del taller

- **id:** historia-taller
- **Título:** La historia de nuestro taller
- **Texto:** Atelier nació con una idea simple: hacer carteras y accesorios de piel que duren muchos años. Seguimos trabajando igual, con pocas piezas, hechas a mano y con atención a cada detalle.
- **Elementos:** Etiqueta "La marca" y título principal (h1).
- **Imágenes:** `pack/imagenes/bolso-cream.jpg` · texto alternativo: Mujer recostada en un sofá verde sosteniendo un bolso de piel oscuro
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: texto arriba e imagen abajo / computadora: dos columnas
- **Referencia aplicada:** 2b

#### Sección: Filosofía de materiales éticos

- **id:** filosofia-materiales
- **Título:** Materiales éticos
- **Texto:** Tres principios del taller.
- **Elementos:** Etiqueta "Filosofía". Tres tarjetas: Piel responsable (Elegimos proveedores que cuidan el agua y los procesos de curtido.), Menos desperdicio (Aprovechamos cada corte para producir solo lo necesario.), Hecho para durar (Una pieza que dura años es la forma más simple de cuidar el entorno.). Fondo de superficie.
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: una columna / computadora: tres columnas
- **Referencia aplicada:** 2a

#### Sección: Proceso artesanal

- **id:** proceso-artesanal
- **Título:** Así hacemos cada pieza
- **Texto:** Los cuatro pasos del taller.
- **Elementos:** Etiqueta "Proceso". Lista numerada: Diseño, Selección de la piel, Corte y costura, Acabados, cada uno con una frase corta.
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: una columna / computadora: dos columnas
- **Referencia aplicada:** 2a

### Página: Contacto (`/contacto`)

#### Sección: Formulario de atención

- **id:** formulario
- **Título:** Escríbenos
- **Texto:** Cuéntanos qué necesitas y te responderemos pronto.
- **Elementos:** Etiqueta "Contacto" y título principal (h1). Campos con etiqueta visible: Nombre, Correo electrónico y Mensaje, todos obligatorios. Mensaje de confirmación de demostración: "Gracias por escribirnos. Te responderemos pronto."
- **Imágenes:** ninguna
- **Botones:** "Enviar mensaje"
- **Disposición** (celular / computadora): celular y computadora: formulario de una columna, ancho medio
- **Referencia aplicada:** 2a

#### Sección: Ubicación

- **id:** ubicacion
- **Título:** Visita nuestro taller
- **Texto:** Datos del taller.
- **Elementos:** Etiqueta "Ubicación". Cuatro datos: Dirección (Calle de los Artesanos 123), Horario (Lunes a viernes, de 9:00 a 17:00. Visitas con cita previa.), Correo (contacto@atelier.example). Fondo de superficie.
- **Imágenes:** ninguna
- **Botones:** ninguno
- **Disposición** (celular / computadora): celular: una columna / computadora: tres columnas
- **Referencia aplicada:** 1a

#### Sección: Suscripción al Newsletter

- **id:** newsletter
- **Título:** Recibe nuestras novedades
- **Texto:** Suscripción por correo.
- **Elementos:** Etiqueta "Newsletter". Un campo con etiqueta visible: Correo electrónico. Mensaje de confirmación de demostración: "¡Gracias! Ya recibirás nuestras novedades."
- **Imágenes:** ninguna
- **Botones:** "Suscribirme"
- **Disposición** (celular / computadora): celular: campo y botón en líneas separadas / computadora: en la misma línea
- **Referencia aplicada:** 2a

## 10. Contacto y pie de página

| Campo | Decisión |
| --- | --- |
| Correo | contacto@atelier.example |
| Redes (nombre → enlace) | ninguna |
| Texto del pie | © 2026 Atelier. Carteras y accesorios de piel hechos a mano. |

---

## Notas de contraste

Todos los pares calculados cumplen 4.5:1 (Burdeos #6b2d2d queda del plan sin token asignado):

- `texto` #1a1a1a sobre `fondo` #ffffff: 17.4:1; sobre `superficie` #f8f8f8: 16.39:1.
- `texto-suave` #4a5568 sobre `fondo`: 7.53:1; sobre `superficie`: 7.09:1.
- Blanco #ffffff sobre Cuero Tan #a0522d: 5.62:1; sobre Burdeos #6b2d2d: 10.3:1.

## Archivos que debo tener

- `pack/fuentes/`: vacía; se usan fuentes del sistema (Georgia y System UI).
- `pack/imagenes/`: `hero-modelo.jpg`, `bolso-tan.jpg`, `bolso-burdeos.jpg`, `bolso-cream.jpg`.
- `pack/logos/`: `logo-atelier.svg` (en tu plan aparece como `pack/logo-atelier.svg`; la plantilla lo espera dentro de `logos/`).
