# Prompts

## Prompt 01 · Global · Identidad

**Tarea:** Aplicar la paleta, las tipografías (`@font-face` desde `pack/fuentes/`), la forma y la animación del brief.
**Datos:** brief, secciones 3, 4, 5 y 6
**Pega estos archivos (versión actual, con su ruta):**
- `src/styles/global.css`
- `src/components/ui/Contenedor.astro`
- `src/datos/sitio.ts`
**Devuélveme completos:**
- `src/styles/global.css` (REEMPLAZA)
- `src/components/ui/Contenedor.astro` (REEMPLAZA)
- `src/datos/sitio.ts` (REEMPLAZA)
**Borrar:** nada
**Terminado cuando:**
- Los colores de la página coinciden con los hex del brief.
- Los títulos y el texto usan las fuentes locales del brief.
- Esquinas rectas (0px) y bordes de 1px en los elementos del sitio.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Global · Marco

**Tarea:** Cargar los datos del sitio (nombre, descripción, correo, pie, redes), el menú con las 4 páginas, el encabezado fijo, una página vacía por cada página del mapa y quitar de Inicio las secciones de ejemplo.
**Datos:** brief, secciones 1, 7, 8 y 10
**Pega estos archivos (versión actual, con su ruta):**
- `src/datos/sitio.ts`
- `src/pages/index.astro`
- `src/components/Encabezado.astro`
**Devuélveme completos:**
- `src/datos/sitio.ts` (REEMPLAZA)
- `src/pages/index.astro` (REEMPLAZA)
- `src/pages/tienda.astro` (NUEVO)
- `src/pages/nosotros.astro` (NUEVO)
- `src/pages/contacto.astro` (NUEVO)
- `src/components/Encabezado.astro` (REEMPLAZA)
**Borrar:** `src/components/inicio/Portada.astro`, `src/components/inicio/Comprobacion.astro`, `src/components/inicio/Pasos.astro`
**Terminado cuando:**
- El menú muestra Inicio, Colecciones, La Marca y Contacto, y cada enlace abre su página.
- El encabezado queda fijo arriba al bajar y muestra el logo de Atelier.
- Cada página tiene su título de pestaña y ya no aparecen las secciones de ejemplo en Inicio.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Hero con Modelo

**Tarea:** Crear la sección "Hero con Modelo" como componente y añadirla a la página Inicio.
**Datos:** brief, sección 9, Página Inicio, Sección Hero con Modelo
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/HeroModelo.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Hero con Modelo" aparece en la página en el orden del brief.
- Aparece `pack/imagenes/hero-modelo.jpg` con su texto alternativo.
- El título principal de la sección es el único `<h1>` de la página.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 04 · Inicio · Bloque Artesanía

**Tarea:** Crear la sección "Bloque Artesanía" como componente y añadirla a la página Inicio.
**Datos:** brief, sección 9, Página Inicio, Sección Bloque Artesanía
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Artesania.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Bloque Artesanía" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 05 · Inicio · Destacados

**Tarea:** Crear la sección "Destacados" como componente y añadirla a la página Inicio.
**Datos:** brief, sección 9, Página Inicio, Sección Destacados
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/Destacados.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Destacados" aparece en la página en el orden del brief.
- Se ven los productos con sus imágenes de `pack/imagenes/`, con texto alternativo.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 06 · Inicio · Estilo de Vida

**Tarea:** Crear la sección "Estilo de Vida" como componente y añadirla a la página Inicio.
**Datos:** brief, sección 9, Página Inicio, Sección Estilo de Vida
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro`
**Devuélveme completos:**
- `src/components/inicio/EstiloDeVida.astro` (NUEVO)
- `src/pages/index.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Estilo de Vida" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 07 · Colecciones · Grilla de productos

**Tarea:** Crear la sección "Grilla de productos" como componente y añadirla a la página Colecciones.
**Datos:** brief, sección 9, Página Colecciones, Sección Grilla de productos
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/tienda.astro`
**Devuélveme completos:**
- `src/components/tienda/GrillaProductos.astro` (NUEVO)
- `src/pages/tienda.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Grilla de productos" aparece en la página en el orden del brief.
- Se ven los 4 productos: Bolso Alma Burdeos, Tan, Cream y Tote Grey.
- Cada imagen tiene texto alternativo.
- La sección lleva el único `<h1>` de la página.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 08 · Colecciones · Filtros

**Tarea:** Crear la sección "Filtros" como componente y añadirla a la página Colecciones.
**Datos:** brief, sección 9, Página Colecciones, Sección Filtros
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/tienda.astro`
**Devuélveme completos:**
- `src/components/tienda/Filtros.astro` (NUEVO)
- `src/pages/tienda.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Filtros" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 09 · La Marca · Historia del taller

**Tarea:** Crear la sección "Historia del taller" como componente y añadirla a la página La Marca.
**Datos:** brief, sección 9, Página La Marca, Sección Historia del taller
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nosotros.astro`
**Devuélveme completos:**
- `src/components/nosotros/HistoriaTaller.astro` (NUEVO)
- `src/pages/nosotros.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Historia del taller" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- La sección lleva el único `<h1>` de la página.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 10 · La Marca · Filosofía de materiales éticos

**Tarea:** Crear la sección "Filosofía de materiales éticos" como componente y añadirla a la página La Marca.
**Datos:** brief, sección 9, Página La Marca, Sección Filosofía de materiales éticos
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nosotros.astro`
**Devuélveme completos:**
- `src/components/nosotros/FilosofiaMateriales.astro` (NUEVO)
- `src/pages/nosotros.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Filosofía de materiales éticos" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 11 · La Marca · Proceso artesanal

**Tarea:** Crear la sección "Proceso artesanal" como componente y añadirla a la página La Marca.
**Datos:** brief, sección 9, Página La Marca, Sección Proceso artesanal
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/nosotros.astro`
**Devuélveme completos:**
- `src/components/nosotros/ProcesoArtesanal.astro` (NUEVO)
- `src/pages/nosotros.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Proceso artesanal" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 12 · Contacto · Formulario de atención

**Tarea:** Crear la sección "Formulario de atención" como componente y añadirla a la página Contacto.
**Datos:** brief, sección 9, Página Contacto, Sección Formulario de atención
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/Formulario.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Formulario de atención" aparece en la página en el orden del brief.
- El formulario muestra los campos del brief y se ve el foco al navegar con teclado.
- La sección lleva el único `<h1>` de la página.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 13 · Contacto · Ubicación

**Tarea:** Crear la sección "Ubicación" como componente y añadirla a la página Contacto.
**Datos:** brief, sección 9, Página Contacto, Sección Ubicación
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/Ubicacion.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Ubicación" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 14 · Contacto · Suscripción al Newsletter

**Tarea:** Crear la sección "Suscripción al Newsletter" como componente y añadirla a la página Contacto.
**Datos:** brief, sección 9, Página Contacto, Sección Suscripción al Newsletter
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/contacto.astro`
**Devuélveme completos:**
- `src/components/contacto/Newsletter.astro` (NUEVO)
- `src/pages/contacto.astro` (REEMPLAZA)
**Borrar:** nada
**Disposición:** celular: POR DEFINIR / computadora: POR DEFINIR
**Referencia:** POR DEFINIR (brief, sección 2)
**Terminado cuando:**
- La sección "Suscripción al Newsletter" aparece en la página en el orden del brief.
- El contenido coincide con el brief, sección 9.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 15 · Global · Revisión final

**Tarea:** Revisar cada página (pegando la página y sus secciones) a 360, 768 y 1280 px, `alt`, enlaces y botones, y corregir solo errores.
**Datos:** brief completo
**Pega estos archivos (versión actual, con su ruta):**
- `src/pages/index.astro` y los componentes de `src/components/inicio/`
- `src/pages/tienda.astro` y los componentes de `src/components/tienda/`
- `src/pages/nosotros.astro` y los componentes de `src/components/nosotros/`
- `src/pages/contacto.astro` y los componentes de `src/components/contacto/`
**Devuélveme completos:**
- Cada archivo corregido (REEMPLAZA), solo si tenía errores
**Borrar:** nada
**Terminado cuando:**
- Todas las imágenes tienen `alt` y cada página tiene un solo `<h1>`.
- Todos los enlaces y botones llevan a una página o acción que existe.
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.
