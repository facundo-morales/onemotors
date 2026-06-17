# ONEmotors — Landing web

Landing de una sola página (HTML/CSS/JS estático, sin build) para la automotora **ONEmotors**.
Enfocada en convertir leads: WhatsApp en toda la página + formulario de contacto.

## Estructura

```
onemotors-web/
├── index.html          # La página
├── css/styles.css      # Estilos
├── js/
│   ├── vehiculos.js    # 👈 Stock destacado (editás los autos acá)
│   └── main.js         # 👈 CONFIG del negocio (WhatsApp, email, links) + lógica
├── assets/             # Logo, fotos, favicon (ver assets/README-assets.md)
└── README.md
```

## ✅ Datos reales ya cargados (Google Maps + Instagram + MercadoLibre)

- **WhatsApp / Teléfono:** 099 983 125 (`59899983125`) — en `js/main.js`.
- **Dirección:** Colonia Valdense, Departamento de Colonia, Uruguay (Plus Code MP7P+R98, 70400).
- **Horarios:** Lun a Sáb 8:00–12:30 y 13:00–18:00; Domingo cerrado.
- **Instagram / "sitio web":** https://www.instagram.com/onemotors_automotora/
- **Tienda MercadoLibre:** https://vehiculos.mercadolibre.com.uy/_CustId_459914531 (vendedor ONE MOTORS).
- **Stock real:** 14 vehículos cargados en `js/vehiculos.js` con foto, precio, año, km y link a la
  publicación de ML. Fotos descargadas en `assets/vehiculos/` (de la tienda de ML, 1200×900).
- **Mapa:** embed apuntando a "One Motors Automotora Colonia Valdense".

## ⏳ Lo que todavía falta (opcional)

1. **Logo real** — reemplazar `assets/logo-placeholder.svg` por el logo azul "one motors".
2. **Link directo a MiAuto** — hoy ese botón apunta al Instagram. Si tenés la URL del perfil MiAuto,
   pegala en `links.miauto` de `js/main.js`.
3. **Mantener el stock al día** — cuando cambie el stock en MercadoLibre, actualizá `js/vehiculos.js`
   (y reemplazá las fotos en `assets/vehiculos/` si hace falta).

## ⚙️ Otros `TODO` opcionales

Buscá lo que falta así desde la carpeta:

```bash
grep -rn "TODO_" .
```

### 1. Datos del negocio → `js/main.js` (objeto `CONFIG`)
| Campo | Qué poner |
|-------|-----------|
| `whatsapp` | Número en formato internacional sin `+` ni espacios. Uruguay = `598` + número sin el 0. Ej: `0991 234 567` → `"59891234567"` |
| `email` | Email de contacto |
| `links.ml` | URL de la tienda en MercadoLibre |
| `links.miauto` | URL del perfil en MiAuto |
| `links.ig` | Ya apunta al Instagram real (ajustar si cambia) |

> Con solo editar `CONFIG`, **todos** los botones de WhatsApp, los links a plataformas y el email
> de la página quedan actualizados automáticamente.

### 2. Dirección, horarios y mapa → `index.html` (sección `#contacto`)
- Reemplazá los textos `TODO_DIRECCION` y `TODO_HORARIOS`.
- Mapa: en el `<iframe>` (`TODO_MAPA`), pegá el `src` del **embed real** de Google Maps
  (Google Maps → Compartir → Insertar un mapa → copiar el `src`).

### 3. Formulario → `index.html` (`TODO_FORMSPREE_ID`)
- Creá un formulario gratis en <https://formspree.io>, copiá tu ID y reemplazá
  `TODO_FORMSPREE_ID` en `action="https://formspree.io/f/TODO_FORMSPREE_ID"`.
- **Sin** configurar Formspree el formulario igual funciona: arma el mensaje y lo envía por WhatsApp.

### 4. Stock de vehículos → `js/vehiculos.js`
- Editá el array `VEHICULOS` (título, año, km, precio, estado `0km`/`usado`, foto y link opcional).
- Fotos: ver `assets/README-assets.md` (recomendado guardarlas en `assets/vehiculos/`).

### 5. Logo y fotos → carpeta `assets/`
- Ver `assets/README-assets.md` para medidas y nombres.

## 👀 Probar localmente

Abrí `index.html` en el navegador, o levantá un server (mejor, para que cargue el JS sin problemas):

```bash
cd onemotors-web
python3 -m http.server 8000
# luego abrí http://localhost:8000
```

## 🚀 Publicar (gratis)

Es un sitio estático, así que sirve cualquiera de estas opciones:

- **Netlify** (drag & drop): entrá a app.netlify.com → "Add new site" → "Deploy manually" → arrastrá la carpeta `onemotors-web`.
- **Vercel**: `npx vercel` dentro de la carpeta, o importar desde un repo Git.
- **GitHub Pages**: subí la carpeta a un repo y activá Pages sobre la rama `main`.
- **Cloudflare Pages**: conectar repo o subir la carpeta.

Para dominio propio (ej. `onemotors.com.uy`), apuntá el DNS según indique el proveedor de hosting.

## Notas
- No usa frameworks ni dependencias: todo es HTML/CSS/JS plano.
- Responsive (mobile-first), accesible y con animaciones suaves (respeta `prefers-reduced-motion`).
