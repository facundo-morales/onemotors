# Assets a reemplazar

Esta carpeta contiene los placeholders del sitio. Reemplazá cada archivo manteniendo el **mismo nombre**
(o actualizá la referencia en `index.html` / `js/vehiculos.js`).

## Logo
- `logo-placeholder.svg` → logo real de ONEmotors.
  - Ideal: SVG o PNG transparente, alto ~48px en el header. Si es PNG, exportá a 2x (96px) para retina.
  - El header usa fondo oscuro, así que conviene un logo en versión clara/blanca.

## Fotos de vehículos destacados
Las cards de "Vehículos destacados" usan imágenes definidas en `../js/vehiculos.js` (campo `img`).
Por ahora apuntan a placeholders remotos. Para cada auto destacado:
1. Guardá la foto en `assets/vehiculos/` (ej. `assets/vehiculos/vw-taos-2022.jpg`).
2. En `js/vehiculos.js` cambiá `img:` por la ruta local (`assets/vehiculos/...`).
- Recomendado: **1200×800 px**, formato JPG/WebP, < 300 KB cada una (optimizar para web).
- Usar relación de aspecto 3:2 para que la grilla quede pareja.

## Imagen del hero (opcional)
El hero usa un degradado + foto de fondo. Si querés una foto real (un auto entregado, el local, etc.):
- Guardala como `assets/hero.jpg` (recomendado **1920×1080 px**, < 500 KB) y descomentá la línea
  `background-image` indicada en `css/styles.css` (buscá `/* HERO-BG */`).

## Favicon (opcional)
- Reemplazá/añadí `assets/favicon.png` (32×32 o 64×64) y verificá el `<link rel="icon">` en `index.html`.
