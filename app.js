/* =====================================================================
   APP.JS — FUNCIONAMIENTO DE LA PÁGINA (no hace falta editarlo)
     1. Pestañas (la dirección cambia a .../#histologia, etc.,
        para poder compartir el enlace de cada pestaña).
     2. Cartel, galerías y logos a partir de las listas de contenido.js.
        Grupo G, Grupo F y Figuras son carruseles horizontales.
     3. Visor: abre la imagen en grande y permite pasar a la
        anterior o la siguiente (flechas, teclado o deslizando).
   ===================================================================== */


/* ---------- Utilidades ---------- */

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function avisoFaltante(ruta) {
  const aviso = crear("div", "faltante");
  aviso.append("No se encontró el archivo: ", crear("code", "", ruta));
  aviso.append(crear("small", "", "Revisa que esté en esa carpeta y que el nombre en contenido.js sea idéntico."));
  return aviso;
}

function enlaceExterno(texto, href) {
  const a = crear("a", "", texto);
  a.href = href; a.target = "_blank"; a.rel = "noopener";
  return a;
}

const FLECHA_IZQ = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FLECHA_DER = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function botonFlecha(clase, direccion, etiqueta) {
  const b = crear("button", clase);
  b.type = "button";
  b.setAttribute("aria-label", etiqueta);
  b.innerHTML = direccion < 0 ? FLECHA_IZQ : FLECHA_DER;
  return b;
}

// Devuelve la lista de contenido.js, o una vacía si falta
function lista(valor) {
  return Array.isArray(valor) ? valor : [];
}


/* ---------- 1. Pestañas ---------- */

const pestanas = Array.from(document.querySelectorAll("[role=tab]"));
const paneles = Array.from(document.querySelectorAll("[role=tabpanel]"));

function mostrarPestana(id, enfocar) {
  if (!paneles.some(p => p.id === id)) id = paneles[0].id;
  paneles.forEach(p => { p.hidden = p.id !== id; });
  pestanas.forEach(t => {
    const activa = t.getAttribute("aria-controls") === id;
    t.setAttribute("aria-selected", activa);
    t.tabIndex = activa ? 0 : -1;
    if (activa && enfocar) t.focus();
    if (activa) {
      const barra = t.parentElement;   // en celular la barra se desliza: centra la activa
      barra.scrollLeft = t.offsetLeft - (barra.clientWidth - t.clientWidth) / 2;
    }
  });
  // Los carruseles de una pestaña oculta no se pueden medir: se actualizan al mostrarla
  document.querySelectorAll("#" + id + " .carrusel").forEach(c => c.actualizar && c.actualizar());
}

function seguirDireccion() {
  const id = decodeURIComponent(location.hash.slice(1));
  const destino = id && document.getElementById(id);
  if (!destino) return mostrarPestana(paneles[0].id);
  const panel = destino.closest("[role=tabpanel]");
  if (!panel) return;
  mostrarPestana(panel.id);
  if (destino !== panel) destino.scrollIntoView();
  else if (window.scrollY > panel.offsetTop - 80) panel.scrollIntoView();
}

pestanas.forEach((t, i) => {
  t.addEventListener("keydown", e => {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!paso) return;
    const sig = pestanas[(i + paso + pestanas.length) % pestanas.length];
    history.replaceState(null, "", "#" + sig.getAttribute("aria-controls"));
    mostrarPestana(sig.getAttribute("aria-controls"), true);
  });
});
window.addEventListener("hashchange", seguirDireccion);
document.body.classList.add("con-pestanas");


/* ---------- 2a. Póster ---------- */

function pintarPoster() {
  const caja = document.getElementById("visor-poster");
  if (!caja || typeof POSTER === "undefined") return;
  const marco = crear("div", "marco-poster");

  // En computadora: el PDF dentro de la página
  const pdf = document.createElement("object");
  pdf.className = "pdf-incrustado";
  pdf.data = POSTER.archivo + "#view=FitH";
  pdf.type = "application/pdf";
  pdf.setAttribute("aria-label", POSTER.titulo || "Póster");
  pdf.append(crear("p", "nota", "Tu navegador no puede mostrar el PDF aquí. Usa el botón para abrirlo."));
  marco.append(pdf);

  // En celular: la imagen de vista previa (muchos celulares no muestran PDF)
  if (POSTER.vistaPrevia) {
    const img = crear("img", "vista-previa");
    img.src = POSTER.vistaPrevia;
    img.alt = "Póster: " + (POSTER.titulo || "");
    img.loading = "lazy";
    img.addEventListener("click", () => abrirVisor([{ archivo: POSTER.vistaPrevia, titulo: POSTER.titulo }], 0));
    img.title = "Toca para ver en grande";
    marco.append(img);
    marco.classList.add("con-vista-previa");
  }

  const botones = crear("div", "botones");
  const abrir = enlaceExterno("Abrir en pantalla completa", POSTER.archivo);
  abrir.className = "boton";
  const bajar = crear("a", "boton", "Descargar PDF");
  bajar.href = POSTER.archivo; bajar.setAttribute("download", "");
  botones.append(abrir, bajar);
  caja.append(marco, botones);

  // Si el PDF aún no está en la carpeta, se muestra solo la imagen del cartel
  function sinPdf() {
    pdf.remove();
    botones.remove();
    if (POSTER.vistaPrevia) marco.classList.add("solo-imagen");
    else caja.replaceChildren(crear("p", "vacio", "El cartel todavía no está disponible. Vuelve pronto."));
  }
  if (location.protocol.startsWith("http")) {
    fetch(POSTER.archivo, { method: "HEAD" })
      .then(r => { if (!r.ok) sinPdf(); })
      .catch(() => {});
  }
}


/* ---------- 2b. Tarjeta de imagen ---------- */

function tarjeta(items, i) {
  const item = items[i];
  const fig = crear("figure", "tarjeta");
  const zona = crear("div", "miniatura");
  const btn = crear("button", "abrir-imagen");
  btn.type = "button";
  btn.setAttribute("aria-label", "Ver en grande: " + (item.titulo || ""));
  const img = crear("img");
  img.src = item.archivo;
  img.alt = item.titulo || "";
  img.decoding = "async";
  img.addEventListener("error", () => zona.replaceChildren(avisoFaltante(item.archivo)));
  btn.append(img);
  btn.addEventListener("click", () => abrirVisor(items, i));
  zona.append(btn);

  const pie = crear("figcaption");
  if (item.titulo) pie.append(crear("b", "", item.titulo));
  if (item.descripcion) pie.append(crear("span", "descripcion", item.descripcion));
  if (item.credito) {
    const cred = crear("small", "credito");
    cred.append(item.enlace ? enlaceExterno(item.credito, item.enlace) : item.credito);
    pie.append(cred);
  }
  fig.append(zona, pie);
  return fig;
}

function sinImagenes(caja) {
  caja.append(crear("p", "vacio", "Todavía no hay imágenes en esta sección."));
}


/* ---------- 2c. Carrusel horizontal (Grupo G, Grupo F y Figuras) ---------- */

function pintarCarrusel(id, items) {
  const caja = document.getElementById(id);
  if (!caja) return;
  if (!items.length) return sinImagenes(caja);

  const pista = crear("div", "pista");
  pista.tabIndex = 0;
  pista.setAttribute("role", "region");
  pista.setAttribute("aria-label", (caja.dataset.nombre || "Galería") + ": usa las flechas del teclado para avanzar");
  items.forEach((_, i) => pista.append(tarjeta(items, i)));

  const anterior = botonFlecha("flecha", -1, "Imagen anterior");
  const siguiente = botonFlecha("flecha", 1, "Imagen siguiente");
  const contador = crear("span", "contador");
  contador.setAttribute("aria-live", "polite");
  const controles = crear("div", "controles");
  controles.append(anterior, contador, siguiente);
  caja.append(pista, controles);

  const tarjetas = Array.from(pista.children);
  const alFinal = () => pista.scrollLeft >= pista.scrollWidth - pista.clientWidth - 4;

  function actual() {
    if (alFinal()) return tarjetas.length - 1;
    let mejor = 0, distancia = Infinity;
    tarjetas.forEach((t, i) => {
      const d = Math.abs(t.offsetLeft - pista.scrollLeft);
      if (d < distancia) { distancia = d; mejor = i; }
    });
    return mejor;
  }

  function ir(n) {
    n = Math.max(0, Math.min(tarjetas.length - 1, n));
    pista.scrollTo({ left: tarjetas[n].offsetLeft, behavior: "smooth" });
  }

  function actualizar() {
    const cabe = pista.scrollWidth <= pista.clientWidth + 4;
    controles.hidden = cabe;
    contador.textContent = (actual() + 1) + " / " + tarjetas.length;
    anterior.disabled = pista.scrollLeft <= 4;
    siguiente.disabled = alFinal();
  }

  anterior.addEventListener("click", () => ir(actual() - 1));
  siguiente.addEventListener("click", () => ir(actual() + 1));
  pista.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      ir(actual() + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  let pendiente = false;
  pista.addEventListener("scroll", () => {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(() => { pendiente = false; actualizar(); });
  }, { passive: true });
  window.addEventListener("resize", actualizar);
  pista.querySelectorAll("img").forEach(img => img.addEventListener("load", actualizar));

  caja.actualizar = actualizar;
  actualizar();
}


/* ---------- 2d. Herramientas (logos) ---------- */

function pintarHerramientas() {
  const caja = document.getElementById("lista-herramientas");
  if (!caja) return;
  lista(typeof HERRAMIENTAS !== "undefined" && HERRAMIENTAS).forEach(h => {
    const tarjeta = h.enlace ? enlaceExterno("", h.enlace) : crear("div");
    tarjeta.className = "herramienta";
    const logo = crear("span", "logo");
    const inicial = () => crear("span", "inicial", h.nombre.charAt(0));
    if (h.logo) {
      const img = crear("img");
      img.src = h.logo;
      img.alt = "";
      img.addEventListener("error", () => logo.replaceChildren(inicial()));
      logo.append(img);
    } else logo.append(inicial());
    const texto = crear("span", "texto");
    texto.append(crear("b", "", h.nombre), crear("small", "", h.uso || ""));
    tarjeta.append(logo, texto);
    caja.append(tarjeta);
  });
}


/* ---------- 3. Visor de imágenes en grande ---------- */

const visor = document.getElementById("visor");
let visorItems = [];
let visorIndice = 0;

function abrirVisor(items, i) {
  if (!visor || typeof visor.showModal !== "function") { window.open(items[i].archivo, "_blank"); return; }
  visorItems = items;
  mostrarEnVisor(i);
  if (!visor.open) visor.showModal();
}

function mostrarEnVisor(i) {
  const n = visorItems.length;
  visorIndice = (i + n) % n;
  const item = visorItems[visorIndice];
  const img = visor.querySelector(".escenario img");
  img.src = item.archivo;
  img.alt = item.titulo || "";
  visor.querySelector(".visor-titulo").textContent = item.titulo || "";
  visor.querySelector(".visor-texto").textContent = item.descripcion || "";

  const detalle = visor.querySelector(".visor-detalle");
  detalle.replaceChildren();
  if (Array.isArray(item.detalle)) {
    const ul = crear("ul");
    item.detalle.forEach(t => ul.append(crear("li", "", t)));
    detalle.append(ul);
  } else if (item.detalle) detalle.append(crear("p", "", item.detalle));

  const cred = visor.querySelector(".visor-credito");
  cred.replaceChildren();
  if (item.credito) cred.append(item.enlace ? enlaceExterno(item.credito, item.enlace) : item.credito);

  visor.querySelector(".visor-original").href = item.archivo;
  visor.querySelector(".visor-contador").textContent = n > 1 ? (visorIndice + 1) + " / " + n : "";
  visor.querySelectorAll(".visor-flecha").forEach(b => { b.hidden = n < 2; });
  visor.querySelector(".contenido-visor").scrollTop = 0;
}

if (visor) {
  const escenario = visor.querySelector(".escenario");
  const anterior = botonFlecha("visor-flecha anterior", -1, "Imagen anterior");
  const siguiente = botonFlecha("visor-flecha siguiente", 1, "Imagen siguiente");
  anterior.addEventListener("click", () => mostrarEnVisor(visorIndice - 1));
  siguiente.addEventListener("click", () => mostrarEnVisor(visorIndice + 1));
  escenario.append(anterior, siguiente);

  visor.querySelector(".cerrar").addEventListener("click", () => visor.close());
  visor.addEventListener("click", e => { if (e.target === visor) visor.close(); });   // tocar fuera cierra
  visor.addEventListener("keydown", e => {
    if (visorItems.length < 2) return;
    if (e.key === "ArrowLeft") mostrarEnVisor(visorIndice - 1);
    if (e.key === "ArrowRight") mostrarEnVisor(visorIndice + 1);
  });

  // Deslizar el dedo a los lados cambia de imagen
  let inicioX = null;
  escenario.addEventListener("touchstart", e => { inicioX = e.touches[0].clientX; }, { passive: true });
  escenario.addEventListener("touchend", e => {
    if (inicioX === null || visorItems.length < 2) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 50) mostrarEnVisor(visorIndice + (dx < 0 ? 1 : -1));
  });
}


/* ---------- Arranque ---------- */
pintarPoster();
pintarCarrusel("galeria-g", lista(typeof GRUPO_G !== "undefined" && GRUPO_G));
pintarCarrusel("galeria-f", lista(typeof GRUPO_F !== "undefined" && GRUPO_F));
pintarCarrusel("galeria-figuras", lista(typeof FIGURAS !== "undefined" && FIGURAS));
pintarHerramientas();
seguirDireccion();
