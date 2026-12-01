/* =========================================================
   Pérgolas Ortiz — app.js
   Sin dependencias ni cookies. Funciona en index.html (ES) y en/index.html (EN).
   ========================================================= */
(function () {
  "use strict";

  var html = document.documentElement;
  var LANG = html.lang === "en" ? "en" : "es";
  var BASE = html.getAttribute("data-base") || ""; // "" en ES, "../" en EN

  // Si llega un enlace de invitación / recuperación de Netlify Identity, se envía al panel /admin/
  if (/(invite_token|recovery_token|confirmation_token|email_change_token)=/.test(location.hash)) {
    location.replace(BASE + "admin/" + location.hash);
    return;
  }

  var T = {
    es: {
      cat: { pergolas: "Pérgolas", porches: "Porches", cubiertas: "Cubiertas y Tejados", jardin: "Jardín y Casetas" },
      enLoc: "en", provincia: "la provincia de Alicante",
      waMsg: "Hola Pérgolas Ortiz, me gustaría pedir información sobre vuestras pérgolas",
      presupuesto: "Hola Pérgolas Ortiz, quiero pedir presupuesto:",
      campos: { servicio: "Servicio", medidas: "Medidas aprox.", superficie: "Superficie aprox.", cubierta: "Cubierta", localidad: "Localidad", nombre: "Nombre", telefono: "Teléfono", mensaje: "Comentarios" },
      asunto: "Solicitud de presupuesto - Pérgolas Ortiz",
      errConsent: "Para enviar la solicitud debes aceptar la política de privacidad.",
      errNombre: "Indica tu nombre y un teléfono de contacto.",
      foto: "Foto"
    },
    en: {
      cat: { pergolas: "Pergolas", porches: "Porches", cubiertas: "Roofs", jardin: "Garden & Cabins" },
      enLoc: "in", provincia: "the province of Alicante",
      waMsg: "Hello Pérgolas Ortiz, I would like some information about your pergolas",
      presupuesto: "Hello Pérgolas Ortiz, I would like a quote:",
      campos: { servicio: "Service", medidas: "Approx. size", superficie: "Approx. area", cubierta: "Roofing", localidad: "Town", nombre: "Name", telefono: "Phone", mensaje: "Comments" },
      asunto: "Quote request - Pérgolas Ortiz",
      errConsent: "Please accept the privacy policy to send your request.",
      errNombre: "Please enter your name and a contact phone number.",
      foto: "Photo"
    }
  }[LANG];

  // Datos de contacto por defecto (se sobrescriben con data/contacto.json si existe)
  var CONTACTO = {
    whatsapp: "34691092218",
    telefono_principal: "+34 691 09 22 18",
    telefono_secundario: "+34 640 25 32 05",
    email: "info@pergolasortiz.es"
  };

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function telHref(t) { return "tel:" + String(t).replace(/[^\d+]/g, ""); }
  function waHref(texto) {
    return "https://wa.me/" + String(CONTACTO.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto || T.waMsg);
  }
  function rutaImg(src) {
    if (!src) return "";
    if (/^(https?:)?\/\//.test(src)) return src;
    return BASE + String(src).replace(/^\//, "");
  }
  function cargar(nombre) {
    return fetch(BASE + "data/" + nombre + "?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }

  /* ---------- Año del footer ---------- */
  $$("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Menú móvil ---------- */
  var burger = $(".hamburguesa"), menu = $("#menu-principal");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      burger.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { menu.classList.remove("abierto"); burger.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- Slider de portada ---------- */
  (function slider() {
    var slides = $$(".hero__slide");
    var puntos = $$(".hero__puntos button");
    if (slides.length < 2) return;
    var i = 0, timer = null;
    var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function ir(n) {
      slides[i].classList.remove("activa"); puntos[i] && puntos[i].setAttribute("aria-current", "false");
      i = (n + slides.length) % slides.length;
      var img = $("img", slides[i]);
      if (img && img.loading === "lazy") img.loading = "eager";
      slides[i].classList.add("activa"); puntos[i] && puntos[i].setAttribute("aria-current", "true");
    }
    function auto() { if (!reducido) timer = setInterval(function () { ir(i + 1); }, 6000); }
    puntos.forEach(function (b, n) { b.addEventListener("click", function () { clearInterval(timer); ir(n); auto(); }); });
    auto();
  })();

  /* ---------- Modales (servicios y textos legales) ---------- */
  function abrirModal(id) {
    var d = document.getElementById(id);
    if (!d) return;
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
  }
  document.addEventListener("click", function (e) {
    var abre = e.target.closest("[data-abrir]");
    if (abre) { e.preventDefault(); abrirModal(abre.getAttribute("data-abrir")); return; }
    var cierra = e.target.closest("[data-cerrar]");
    if (cierra) { var d = cierra.closest("dialog"); if (d) d.close(); return; }
    // clic en el fondo del modal
    if (e.target.tagName === "DIALOG") e.target.close();
  });
  // Al pulsar un enlace interno dentro de un modal, cerrarlo
  $$("dialog a[href^='#']").forEach(function (a) {
    a.addEventListener("click", function () { var d = a.closest("dialog"); if (d) d.close(); });
  });

  /* ---------- Galería: filtros + lightbox ---------- */
  var galeria = $("#galeria-lista");
  var filtroActual = "todos";

  function aplicarFiltro() {
    if (!galeria) return;
    $$("li", galeria).forEach(function (li) {
      li.hidden = !(filtroActual === "todos" || li.getAttribute("data-cat") === filtroActual);
    });
  }
  $$(".filtros button").forEach(function (b) {
    b.addEventListener("click", function () {
      filtroActual = b.getAttribute("data-filtro");
      $$(".filtros button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      aplicarFiltro();
    });
  });

  var lb = $("#lightbox"), lbImg = $("#lightbox-img"), lbPie = $("#lightbox-pie"), lbIndex = 0;
  function visibles() { return galeria ? $$("li:not([hidden]) button", galeria) : []; }
  function mostrar(n) {
    var lista = visibles(); if (!lista.length) return;
    lbIndex = (n + lista.length) % lista.length;
    var b = lista[lbIndex], img = $("img", b);
    lbImg.src = b.getAttribute("data-full") || img.src;
    lbImg.alt = img.alt;
    lbPie.textContent = b.getAttribute("data-titulo") || img.alt;
  }
  if (galeria && lb) {
    galeria.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      mostrar(visibles().indexOf(b));
      if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    });
    $(".lightbox__prev").addEventListener("click", function () { mostrar(lbIndex - 1); });
    $(".lightbox__next").addEventListener("click", function () { mostrar(lbIndex + 1); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mostrar(lbIndex - 1);
      if (e.key === "ArrowRight") mostrar(lbIndex + 1);
    });
  }

  function textoAlt(it) {
    var titulo = LANG === "en" ? (it.titulo_en || it.titulo_es) : (it.titulo_es || it.titulo_en);
    var loc = it.localidad ? it.localidad : T.provincia;
    return { titulo: titulo, alt: titulo + " " + T.enLoc + " " + loc + " – Pérgolas Ortiz" };
  }
  function pintarGaleria(items) {
    if (!galeria || !Array.isArray(items) || !items.length) return;
    galeria.innerHTML = items.map(function (it, n) {
      var t = textoAlt(it), src = rutaImg(it.imagen);
      var cat = T.cat[it.categoria] ? it.categoria : "pergolas";
      var pie = t.titulo + (it.localidad ? " · " + it.localidad : "");
      return '<li data-cat="' + esc(cat) + '"><button type="button" data-full="' + esc(src) + '" data-titulo="' + esc(pie) + '" aria-label="' + esc(T.foto + " " + (n + 1) + ": " + t.titulo) + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(t.alt) + '" loading="lazy" decoding="async" width="1200" height="900">' +
        '<span class="pie">' + esc(pie) + "</span></button></li>";
    }).join("");
    aplicarFiltro();
  }

  /* ---------- FAQ ---------- */
  function pintarFaq(items) {
    var cont = $("#faq-lista");
    if (!cont || !Array.isArray(items) || !items.length) return;
    cont.innerHTML = items.map(function (it) {
      var p = LANG === "en" ? it.pregunta_en : it.pregunta_es;
      var r = LANG === "en" ? it.respuesta_en : it.respuesta_es;
      if (!p) return "";
      return '<details><summary>' + esc(p) + '</summary><div class="respuesta"><p>' + esc(r).replace(/\n+/g, "</p><p>") + "</p></div></details>";
    }).join("");
  }

  /* ---------- Textos editables ---------- */
  function pintarTextos(datos) {
    var t = datos && datos[LANG];
    if (!t) return;
    $$("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (typeof t[k] === "string" && t[k].trim()) el.textContent = t[k];
    });
  }

  /* ---------- Datos de contacto ---------- */
  function pintarContacto() {
    $$("[data-c]").forEach(function (el) {
      var k = el.getAttribute("data-c");
      var v = CONTACTO[k];
      if (k === "horario") v = LANG === "en" ? CONTACTO.horario_en : CONTACTO.horario_es;
      if (typeof v === "string" && v.trim()) el.textContent = v;
    });
    $$("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      if (k === "tel1") el.href = telHref(CONTACTO.telefono_principal);
      if (k === "tel2") el.href = telHref(CONTACTO.telefono_secundario);
      if (k === "mail") el.href = "mailto:" + CONTACTO.email;
      if (k === "wa") el.href = waHref();
    });
  }

  /* ---------- Calculadora / formulario de presupuesto ---------- */
  (function calculadora() {
    var form = $("#form-presupuesto");
    if (!form) return;
    var ancho = $("#f-ancho"), fondo = $("#f-fondo"), sup = $("#f-superficie"), err = $("#form-error");
    function m2() {
      var a = parseFloat(String(ancho.value).replace(",", ".")), f = parseFloat(String(fondo.value).replace(",", "."));
      return a > 0 && f > 0 ? Math.round(a * f * 100) / 100 : 0;
    }
    function actualizar() { var v = m2(); sup.textContent = v ? v.toLocaleString(LANG === "en" ? "en-GB" : "es-ES") + " m²" : "— m²"; }
    ancho.addEventListener("input", actualizar); fondo.addEventListener("input", actualizar);
    actualizar();

    function valor(id) { var el = $(id); if (!el) return ""; if (el.tagName === "SELECT") return el.value ? el.options[el.selectedIndex].text : ""; return el.value.trim(); }
    function mensaje() {
      var c = T.campos, lineas = [T.presupuesto, ""];
      var v = m2();
      function add(et, val) { if (val) lineas.push("• " + et + ": " + val); }
      add(c.servicio, valor("#f-servicio"));
      if (ancho.value && fondo.value) add(c.medidas, ancho.value + " m × " + fondo.value + " m");
      if (v) add(c.superficie, v.toLocaleString(LANG === "en" ? "en-GB" : "es-ES") + " m²");
      add(c.cubierta, valor("#f-cubierta"));
      add(c.localidad, valor("#f-localidad"));
      add(c.nombre, valor("#f-nombre"));
      add(c.telefono, valor("#f-telefono"));
      var msg = valor("#f-mensaje"); if (msg) { lineas.push(""); lineas.push(c.mensaje + ": " + msg); }
      return lineas.join("\n");
    }
    function validar() {
      err.hidden = true;
      if (!valor("#f-nombre") || !valor("#f-telefono")) { err.textContent = T.errNombre; err.hidden = false; return false; }
      if (!$("#f-privacidad").checked) { err.textContent = T.errConsent; err.hidden = false; return false; }
      return true;
    }
    $("#enviar-wa").addEventListener("click", function () {
      if (!validar()) return;
      window.open(waHref(mensaje()), "_blank", "noopener");
    });
    $("#enviar-email").addEventListener("click", function () {
      if (!validar()) return;
      location.href = "mailto:" + CONTACTO.email + "?subject=" + encodeURIComponent(T.asunto) + "&body=" + encodeURIComponent(mensaje());
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); $("#enviar-wa").click(); });
  })();

  /* ---------- Carga de contenidos del CMS (data/*.json) ----------
     El HTML ya incluye todo el contenido (indexable por Google).
     Si los JSON se pueden leer, se aplican los cambios hechos desde /admin. */
  pintarContacto();
  if (location.protocol !== "file:") {
    cargar("contacto.json").then(function (d) { for (var k in d) if (d[k]) CONTACTO[k] = d[k]; pintarContacto(); }).catch(function () {});
    cargar("textos.json").then(pintarTextos).catch(function () {});
    cargar("galeria.json").then(function (d) { pintarGaleria(d && d.items); }).catch(function () {});
    cargar("faq.json").then(function (d) { pintarFaq(d && d.items); }).catch(function () {});
  }
})();

/* Carrusel de distribuidores: pausa y reanudación suaves al pasar el ratón */
(function () {
  var m = document.querySelector(".marquee"), pista = m && m.querySelector(".marquee__pista");
  if (!pista || !pista.getAnimations) return;
  m.classList.add("marquee--js");
  var raf;
  function rampa(destino) {
    var an = pista.getAnimations()[0];
    if (!an) return;
    cancelAnimationFrame(raf);
    var desde = an.playbackRate, t0 = performance.now(), dur = 600;
    (function paso(ahora) {
      var k = Math.min(1, (ahora - t0) / dur);
      k = 1 - Math.pow(1 - k, 3);
      an.playbackRate = desde + (destino - desde) * k;
      if (k < 1) raf = requestAnimationFrame(paso);
    })(t0);
  }
  m.addEventListener("mouseenter", function () { rampa(0); });
  m.addEventListener("mouseleave", function () { rampa(1); });
})();
