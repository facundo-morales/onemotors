/* ============================================================
   ONEmotors — main.js (vanilla, sin dependencias)
   ------------------------------------------------------------
   CONFIG: editá acá los datos centrales del negocio. Todos los
   botones de WhatsApp y los links a plataformas se construyen
   desde estos valores.
   ============================================================ */

const CONFIG = {
  // WhatsApp real de One Motors (099 983 125) en formato internacional sin "+".
  whatsapp: "59899983125",

  // Mensaje por defecto que se prellenará en WhatsApp.
  whatsappMsg: "¡Hola One Motors! Quiero hacer una consulta sobre un vehículo.",

  // Email: One Motors no publica email; el contacto es por WhatsApp / Instagram.
  // (Si más adelante tienen un email, ponelo acá y se muestra solo donde corresponda.)
  email: "",

  // Links a plataformas externas.
  // - ig: perfil oficial (confirmado; es el "sitio web" del negocio en Google).
  // - ml/miauto: tienen tienda en MercadoLibre ("Stock ML") y MiAuto, pero el link
  //   directo a la tienda no es público. Por ahora apuntan al Instagram, que es donde
  //   publican todo el stock. TODO: si tenés las URLs exactas de la tienda ML y del
  //   perfil MiAuto, pegalas acá.
  links: {
    ig: "https://www.instagram.com/onemotors_automotora/",
    ml: "https://vehiculos.mercadolibre.com.uy/_CustId_459914531",  // tienda oficial One Motors en MercadoLibre
    miauto: "https://www.instagram.com/onemotors_automotora/"       // TODO_LINK_MIAUTO (perfil directo a MiAuto)
  }
};

/* ---------- Helpers ---------- */
const waUrl = (msg) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || CONFIG.whatsappMsg)}`;

const fmtKm = (km) =>
  km === 0 ? "0 km" : `${km.toLocaleString("es-UY")} km`;

/* ---------- 1. Aplicar WhatsApp / email / links a todo el DOM ---------- */
function wireLinks() {
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", waUrl());
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-email]").forEach((el) => {
    el.setAttribute("href", `mailto:${CONFIG.email}`);
  });

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (CONFIG.links[key]) {
      el.setAttribute("href", CONFIG.links[key]);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    }
  });
}

/* ---------- 2. Render de vehículos destacados ---------- */
function renderVehiculos() {
  const grid = document.getElementById("vehiculosGrid");
  if (!grid || typeof VEHICULOS === "undefined") return;

  grid.innerHTML = VEHICULOS.map((v) => {
    const is0km = (v.estado || "").toLowerCase() === "0km";
    const tagClass = is0km ? "vcard__tag vcard__tag--0km" : "vcard__tag";
    const ctaMsg = `¡Hola One Motors! Me interesa el ${v.titulo} ${v.anio} (${v.precio}). ¿Sigue disponible?`;
    const fichaLink = v.link
      ? `<a class="vcard__ml" href="${v.link}" target="_blank" rel="noopener">Ver ficha ↗</a>`
      : "";

    return `
      <article class="vcard reveal">
        <div class="vcard__media">
          <span class="${tagClass}">${is0km ? "0 km" : "Usado"}</span>
          <img src="${v.img}" alt="${v.titulo} ${v.anio}" loading="lazy" />
        </div>
        <div class="vcard__body">
          <h3 class="vcard__title">${v.titulo}</h3>
          <div class="vcard__meta">
            <span>📅 ${v.anio}</span>
            <span>🛣️ ${fmtKm(v.km)}</span>
          </div>
          <div class="vcard__foot">
            <span class="vcard__price">${v.precio}</span>
            ${fichaLink}
          </div>
          <a class="vcard__cta" href="${waUrl(ctaMsg)}" target="_blank" rel="noopener">
            <span class="ico-wa" aria-hidden="true"></span> Consultar por WhatsApp
          </a>
        </div>
      </article>`;
  }).join("");

  // Reactivar el observer en las nuevas cards
  observeReveals();
}

/* ---------- 3. Scroll reveal ---------- */
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            revealObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
  }
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

/* ---------- 4. Nav: scroll state + menú móvil ---------- */
function wireNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      })
    );
  }
}

/* ---------- 5. Formulario de leads ---------- */
function wireForm() {
  const form = document.getElementById("leadForm");
  const status = document.getElementById("formStatus");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    // Si no se configuró Formspree, mandamos el lead por WhatsApp como fallback.
    const action = form.getAttribute("action") || "";
    const noBackend = action.includes("TODO_FORMSPREE_ID");

    const data = {
      nombre: form.nombre.value.trim(),
      telefono: form.telefono.value.trim(),
      interes: form.interes.value.trim(),
      mensaje: form.mensaje.value.trim()
    };

    if (!data.nombre || !data.telefono) {
      e.preventDefault();
      setStatus(status, "Completá tu nombre y teléfono.", "err");
      return;
    }

    if (noBackend) {
      // Fallback sin backend: abrir WhatsApp con los datos cargados.
      e.preventDefault();
      const msg =
        `¡Hola ONEmotors! Soy ${data.nombre}.\n` +
        `Tel: ${data.telefono}\n` +
        (data.interes ? `Interés: ${data.interes}\n` : "") +
        (data.mensaje ? `Mensaje: ${data.mensaje}` : "");
      window.open(waUrl(msg), "_blank", "noopener");
      setStatus(status, "Te redirigimos a WhatsApp para enviar tu consulta ✅", "ok");
      form.reset();
      return;
    }

    // Con Formspree configurado: envío AJAX para no salir de la página.
    e.preventDefault();
    setStatus(status, "Enviando…", "");
    try {
      const res = await fetch(action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (res.ok) {
        setStatus(status, "¡Gracias! Te vamos a contactar a la brevedad ✅", "ok");
        form.reset();
      } else {
        setStatus(status, "No pudimos enviar el formulario. Probá por WhatsApp.", "err");
      }
    } catch {
      setStatus(status, "Error de conexión. Probá por WhatsApp.", "err");
    }
  });
}

function setStatus(el, msg, kind) {
  if (!el) return;
  el.textContent = msg;
  el.className = "form__status" + (kind ? ` is-${kind}` : "");
}

/* ---------- 6. Año del footer ---------- */
function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  wireLinks();
  renderVehiculos();
  observeReveals();
  wireNav();
  wireForm();
  setYear();
});
