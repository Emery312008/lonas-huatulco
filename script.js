const FACEBOOK_URL = "https://www.facebook.com/share/19DAZEiZ9C/"; // Pega aquí el link real de su página
const MESSENGER_URL = "https://m.me/";            // Pega aquí https://m.me/TU_PAGINA
const WHATSAPP_NUMBER = "529581063501";

const CATEGORIES = [
  {
    id: "toldos",
    label: "Toldos",
    icon: "⛺",
    subtitle: "Estructuras robustas de uso rudo para comercios y residencias.",
    folder: "images/toldos",
    prefix: "toldos",
    count: 25,
    ext: "jpg",
    theme: "robust"
  },
  {
    id: "lonas",
    label: "Lonas",
    icon: "🛡️",
    subtitle: "Cobertura amplia y alta resistencia para patios, eventos. \nMedidas: 10x15, 15x20, 30x20",
    folder: "images/lonas",
    prefix: "lonas",
    count: 10,
    ext: "jpg",
    theme: "robust"
  },
  {
    id: "modulos",
    label: "Módulos",
    icon: "🏛️",
    subtitle: "Módulos para todo tipo de eventos. \nMedidas: 4x6, 6x6  ",
    folder: "images/modulos",
    prefix: "modulos",
    count: 9,
    ext: "jpg",
    theme: "robust"
  },
  {
    id: "cortinas",
    label: "Cortinas",
    icon: "🪟",
    subtitle: "Cortinas enrollables de lona, para tu local",
    folder: "images/cortinas",
    prefix: "cortinas",
    count: 18,
    ext: "jpg",
    theme: "robust"
  },
  {
    id: "carritos",
    label: "Carritos",
    icon: "🛒",
    subtitle: "Carritos de comida, remolques y estructuras con lona a medida",
    folder: "images/carritos",
    prefix: "carritos",
    count: 16,
    ext: "jpeg",
    theme: "robust"
  },
  {
    id: "manteleria",
    label: "Mantelería",
    icon: "🍽️",
    subtitle: "Manteles y telas en variedad de colores para eventos",
    folder: "images/manteleria",
    prefix: "manteleria",
    count: 2,
    ext: "jpeg",
    theme: "sober"
  },
  {
    id: "sillas-y-mesas",
    label: "Sillas y Mesas",
    icon: "🪑",
    subtitle: "Renta de mobiliario para tus celebraciones",
    folder: "images/sillas-y-mesas",
    prefix: "sillas-y-mesas",
    count: 5,
    ext: "jpg",
    theme: "sober"
  },
  {
    id: "fundas-para-camioneta",
    label: "Fundas para Camioneta",
    icon: "🚚",
    subtitle: "Fundas reforzadas a medida para caja de carga y plataforma",
    folder: "images/fundas-para-camioneta",
    prefix: "fundas-para-camioneta",
    count: 9,
    ext: "jpeg",
    theme: "robust"
  },
  {
    id: "lonas-por-metro",
    label: "Lonas por Metro",
    icon: "🧵",
    subtitle: "Venta de lona tipo Oplex, por metro en variedad de colores",
    folder: "images/lonas-por-metro",
    prefix: "lonas-por-metro",
    count: 2,
    ext: "jpeg",
    theme: "robust"
  }
];

let activeCatIndex = 0;
let currentSlide = 1;

const catalogSection = document.getElementById("catalogo");
const categoryTabs = document.getElementById("categoryTabs");
const carouselImage = document.getElementById("carouselImage");
const categoryTitle = document.getElementById("categoryTitle");
const categorySubtitle = document.getElementById("categorySubtitle");
const slideCounter = document.getElementById("slideCounter");
const materialBadge = document.getElementById("materialBadge");
const servicesTrack = document.getElementById("servicesTrack");
const serviceSelect = document.getElementById("serviceSelect");

function pad(n) {
  return String(n).padStart(2, "0");
}

function buildPath(cat, index, extOverride) {
  return `${cat.folder}/${cat.prefix}-${pad(index)}.${extOverride || cat.ext}`;
}

function updateWhatsAppLinks(label) {
  const text = encodeURIComponent(
    `Hola Lonas Huatulco, me interesa cotizar sobre: ${label}.`
  );
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  ["headerWaBtn", "heroWaBtn", "whatsappFooterBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = url;
  });
}

function renderCatalog(scrollToSection = false) {
  const cat = CATEGORIES[activeCatIndex];

  // Cambio de fondo entre tema robusto y sobrio
  catalogSection.classList.remove("theme-robust", "theme-sober");
  catalogSection.classList.add(cat.theme === "sober" ? "theme-sober" : "theme-robust");

  // Pestaña activa
  document.querySelectorAll(".cat-tab").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === activeCatIndex);
    btn.setAttribute("aria-selected", String(idx === activeCatIndex));
  });

  // Imagen con respaldo automático .jpg <-> .jpeg
  carouselImage.dataset.fallback = "";
  carouselImage.src = buildPath(cat, currentSlide);
  carouselImage.alt = `${cat.label} ${currentSlide}`;
  carouselImage.onerror = () => {
    if (!carouselImage.dataset.fallback) {
      carouselImage.dataset.fallback = "true";
      const altExt = cat.ext === "jpg" ? "jpeg" : "jpg";
      carouselImage.src = buildPath(cat, currentSlide, altExt);
    }
  };

  // Textos y contadores
  slideCounter.textContent = `${currentSlide} / ${cat.count}`;
  materialBadge.textContent = cat.material;
  categoryTitle.textContent = cat.label;
  categorySubtitle.textContent = cat.subtitle;

  // Actualizar enlaces de WhatsApp
  updateWhatsAppLinks(cat.label);

  if (scrollToSection) {
    catalogSection.scrollIntoView({ behavior: "smooth" });
  }
}

// Controles del carrusel principal
document.getElementById("prevSlide").addEventListener("click", () => {
  const total = CATEGORIES[activeCatIndex].count;
  currentSlide = currentSlide <= 1 ? total : currentSlide - 1;
  renderCatalog();
});

document.getElementById("nextSlide").addEventListener("click", () => {
  const total = CATEGORIES[activeCatIndex].count;
  currentSlide = currentSlide >= total ? 1 : currentSlide + 1;
  renderCatalog();
});

// Controles del carrusel "Nuestros Servicios"
document.getElementById("svcPrev").addEventListener("click", () => {
  servicesTrack.scrollBy({ left: -260, behavior: "smooth" });
});

document.getElementById("svcNext").addEventListener("click", () => {
  servicesTrack.scrollBy({ left: 260, behavior: "smooth" });
});

// Menú lateral
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");
const menuToggle = document.getElementById("menuToggle");

function toggleMenu(open) {
  sideMenu.classList.toggle("open", open);
  menuOverlay.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => toggleMenu(true));
document.getElementById("menuClose").addEventListener("click", () => toggleMenu(false));
menuOverlay.addEventListener("click", () => toggleMenu(false));
document.querySelectorAll(".side-links a").forEach((a) => {
  a.addEventListener("click", () => toggleMenu(false));
});

// Modal de Messenger
const quoteModal = document.getElementById("quoteModal");
const quoteMessage = document.getElementById("quoteMessage");

function openQuoteModal() {
  const cat = CATEGORIES[activeCatIndex];
  serviceSelect.value = cat.label;
  quoteMessage.value = `Hola Lonas Huatulco, me interesa cotizar sobre: ${cat.label}.`;
  quoteModal.classList.add("open");
}

//document.getElementById("openQuoteModal").addEventListener("click", openQuoteModal);
document.getElementById("sideQuoteBtn").addEventListener("click", () => {
  toggleMenu(false);
  openQuoteModal();
});
document.getElementById("closeQuoteModal").addEventListener("click", () => {
  quoteModal.classList.remove("open");
});
quoteModal.addEventListener("click", (e) => {
  if (e.target === quoteModal) quoteModal.classList.remove("open");
});

serviceSelect.addEventListener("change", () => {
  quoteMessage.value = `Hola Lonas Huatulco, me interesa cotizar sobre: ${serviceSelect.value}.`;
});

document.getElementById("sendMessengerBtn").addEventListener("click", () => {
  const msg = encodeURIComponent(quoteMessage.value.trim());
  window.open(`${MESSENGER_URL}?text=${msg}`, "_blank", "noopener");
});

// Inicializar pestañas, tarjetas de servicios y selector del modal
CATEGORIES.forEach((cat, idx) => {
  // Pestaña en la barra flotante
  const tab = document.createElement("button");
  tab.className = "cat-tab";
  tab.type = "button";
  tab.setAttribute("role", "tab");
  tab.innerHTML = `
    <span class="cat-icon">${cat.icon}</span>
    <span>${cat.label}</span>
    <span class="cat-count">${cat.count}</span>
  `;
  tab.addEventListener("click", () => {
    activeCatIndex = idx;
    currentSlide = 1;
    renderCatalog();
  });
  categoryTabs.appendChild(tab);

  // Tarjeta en "Nuestros Servicios"
  const card = document.createElement("button");
  card.className = "service-card";
  card.type = "button";
  const altExt = cat.ext === "jpeg" ? "jpg" : "jpeg";
  card.innerHTML = `
    <img src="${buildPath(cat, 1)}" alt="${cat.label}" loading="lazy" onerror="this.onerror=null; this.src='${buildPath(cat, 1, altExt)}';" />
    <div class="service-card-body">
      <h3>${cat.label}</h3>
      <div class="service-card-meta">
        <span>${cat.count} proyectos</span>
        <strong>Ver fotos</strong>
      </div>
    </div>
  `;
  card.addEventListener("click", () => {
    activeCatIndex = idx;
    currentSlide = 1;
    renderCatalog(true);
  });
  servicesTrack.appendChild(card);

  // Opción en el modal
  const opt = document.createElement("option");
  opt.value = cat.label;
  opt.textContent = cat.label;
  serviceSelect.appendChild(opt);
});

// Enlaces de Facebook
document.getElementById("sideFbLink").href = FACEBOOK_URL;
document.getElementById("footerFbLink").href = FACEBOOK_URL;

// Primera carga
renderCatalog();
// Visor de imagen en pantalla completa (Lightbox)
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

if (carouselImage && lightboxModal && lightboxImg && lightboxClose) {
  // Abrir al dar clic en la foto del carrusel
  carouselImage.addEventListener("click", () => {
    lightboxImg.src = carouselImage.src;
    lightboxImg.alt = carouselImage.alt;
    lightboxModal.classList.add("open");
    document.body.style.overflow = "hidden"; // Evita que la página haga scroll atrás
  });

  // Función para cerrar
  const closeLightbox = () => {
    lightboxModal.classList.remove("open");
    document.body.style.overflow = "";
  };

  lightboxClose.addEventListener("click", closeLightbox);

  // Cerrar al dar clic fuera de la imagen
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) {
      closeLightbox();
    }
  });

  // Cerrar con la tecla Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightboxModal.classList.contains("open")) {
      closeLightbox();
    }
  });
}
// Ocultar header al bajar y mostrarlo al subir
const siteHeader = document.querySelector(".site-header");
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (!siteHeader) return;

  const menuOpen = sideMenu?.classList.contains("open");
  const modalOpen = quoteModal?.classList.contains("open");
  const lightboxOpen = lightboxModal?.classList.contains("open");
  if (menuOpen || modalOpen || lightboxOpen) {
    siteHeader.classList.remove("header-hidden");
    lastScrollY = window.scrollY;
    return;
  }

  const currentY = window.scrollY;
  if (currentY > 120 && currentY > lastScrollY) {
    siteHeader.classList.add("header-hidden");
  } else if (currentY < lastScrollY || currentY <= 40) {
    siteHeader.classList.remove("header-hidden");
  }

  lastScrollY = currentY;
}, { passive: true });