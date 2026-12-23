/* ============ Portfolio Maite Muñoz ============ */

const NOMBRES_CATEGORIA = {
  uxui: "UX/UI y web",
  marca: "Marca e identidad",
  video: "Vídeo y animación",
  editorial: "Editorial",
  ilustracion: "Ilustración",
  interactivos: "Interactivos",
  lab: "Laboratorio"
};

// Tarjeta de un proyecto
function crearTarjeta(p, indice, lista) {
  const cat = p.categoria || "lab";
  const tarjeta = document.createElement(p.pagina ? "a" : "button");
  tarjeta.className = "tarjeta";
  tarjeta.dataset.categoria = cat;
  tarjeta.setAttribute("aria-label", "Ver proyecto: " + p.titulo);

  let portada;
  if (p.portada && p.portada.endsWith(".mp4")) {
    portada = `<video src="${p.portada}" autoplay muted loop playsinline></video>`;
  } else if (p.portada) {
    portada = `<img src="${p.portada}" alt="" loading="lazy">`;
  } else {
    portada = `<div class="portada-hueco hueco-${cat}"><span>${NOMBRES_CATEGORIA[cat]}</span></div>`;
  }

  tarjeta.innerHTML = `
    <div class="tarjeta-portada">${portada}${p.video || (p.videos || []).length ? '<span class="tarjeta-play">▶</span>' : ""}</div>
    <div class="tarjeta-texto">
      <p class="tarjeta-cat">${NOMBRES_CATEGORIA[cat]}</p>
      <h3>${p.titulo}</h3>
      <p>${p.resumen}</p>
    </div>`;
  if (p.pagina) tarjeta.href = p.pagina; // proyecto con página propia
  else tarjeta.addEventListener("click", () => abrirFicha(lista[indice]));
  return tarjeta;
}

function pintar(lista, idContenedor) {
  const cont = document.getElementById(idContenedor);
  lista.forEach((p, i) => cont.appendChild(crearTarjeta(p, i, lista)));
}

pintar(PROYECTOS, "rejilla-proyectos");
pintar(LABORATORIO, "rejilla-lab");

// Filtros
document.querySelectorAll(".filtro").forEach(boton => {
  boton.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
    const f = boton.dataset.filtro;
    document.querySelectorAll("#rejilla-proyectos .tarjeta").forEach(t => {
      t.hidden = !(f === "todos" || t.dataset.categoria === f);
    });
  });
});

// Varios vídeos en una misma ficha (redes sociales)
function crearVideos(p) {
  const videos = p.videos.map((v, i) => {
    const nombre = v.titulo || "Vídeo " + (i + 1);
    const marco = v.url
      ? `<iframe src="${v.url}" title="${p.titulo}: ${nombre}" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`
      : `<div class="portada-hueco hueco-video"><span>Aquí irá el vídeo</span></div>`;
    return `<figure class="video-${v.formato || "vertical"}">${marco}${v.titulo ? `<figcaption>${v.titulo}</figcaption>` : ""}</figure>`;
  });
  return `<div class="ficha-videos">${videos.join("")}</div>`;
}

// Antes y después de un rediseño
function crearComparaciones(lista) {
  const lado = (src, nombre, titulo) =>
    `<figure class="lado-${nombre === "Antes" ? "antes" : "despues"}"><figcaption>${nombre}</figcaption><img src="${src}" alt="${titulo}: ${nombre.toLowerCase()} del rediseño" loading="lazy"></figure>`;
  return lista.map(c => `
    <section class="comparacion">
      <h4>${c.titulo}</h4>
      <div class="comparacion-lados">${lado(c.antes, "Antes", c.titulo)}${lado(c.despues, "Después", c.titulo)}</div>
    </section>`).join("");
}

// Pantallas de la versión móvil
function crearPantallas(lista) {
  const pantallas = lista.map(m =>
    `<figure><img src="${m.imagen}" alt="Versión móvil: ${m.titulo}" loading="lazy"><figcaption>${m.titulo}</figcaption></figure>`);
  return `<section class="pantallas"><h4>Versión móvil</h4><div class="pantallas-fila">${pantallas.join("")}</div></section>`;
}

// Pantallas de ordenador, por grupos (se abren en grande al pulsarlas)
function crearCapturas(grupos) {
  const captura = c =>
    `<figure${c.ancha ? ' class="ancha"' : ""}><a href="${c.imagen}" target="_blank" rel="noopener"><img src="${c.imagen}" alt="Pantalla: ${c.titulo}" loading="lazy"></a><figcaption>${c.titulo}</figcaption></figure>`;
  return grupos.map(g =>
    `<section class="capturas"><h4>${g.grupo}</h4><div class="capturas-rejilla">${g.pantallas.map(captura).join("")}</div></section>`).join("");
}

// Emails: versión de ordenador y de móvil, una al lado de la otra
function crearEmails(lista) {
  const version = (src, nombre, titulo) =>
    `<figure><figcaption>${nombre}</figcaption><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${titulo}: versión de ${nombre.toLowerCase()}" loading="lazy"></a></figure>`;
  return lista.map(e => `
    <section class="email">
      <h4>${e.titulo}</h4>
      <div class="email-versiones">${version(e.escritorio, "Ordenador", e.titulo)}${version(e.movil, "Móvil", e.titulo)}</div>
    </section>`).join("");
}

// Láminas de una identidad visual, por grupos
function crearLaminas(grupos) {
  const lamina = l =>
    `<figure${l.ancha ? ' class="ancha"' : ""}><img src="${l.imagen}" alt="" loading="lazy"><figcaption>${l.titulo}</figcaption></figure>`;
  return grupos.map(g =>
    `<section class="laminas"><h4>${g.grupo}</h4><div class="laminas-rejilla">${g.laminas.map(lamina).join("")}</div></section>`).join("");
}

// Iconos o ilustraciones cuadradas, en rejilla
function crearIconos(lista) {
  return `<div class="iconos">${lista.map(i => `<img src="${i.imagen}" alt="${i.titulo}" loading="lazy">`).join("")}</div>`;
}

// Ficha del proyecto
const ficha = document.getElementById("ficha");

function abrirFicha(p) {
  const cat = p.categoria || "lab";
  const media = document.getElementById("ficha-media");
  if ((p.videos || []).length) {
    media.innerHTML = crearVideos(p);
  } else if (p.video) {
    media.innerHTML = `<iframe src="${p.video}" title="${p.titulo}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  } else if (p.soloPaginas) {
    media.innerHTML = ""; // la ficha enseña solo las imágenes de la galería
  } else if (p.portada && p.portada.endsWith(".mp4")) {
    media.innerHTML = `<video src="${p.portada}" controls autoplay muted loop playsinline></video>`;
  } else if (p.portada) {
    media.innerHTML = `<img src="${p.portada}" alt="${p.titulo}">`;
  } else {
    media.innerHTML = `<div class="portada-hueco hueco-${cat}"><span>Aquí irá la imagen o el vídeo</span></div>`;
  }
  document.getElementById("ficha-cat").textContent = NOMBRES_CATEGORIA[cat];
  document.getElementById("ficha-titulo").textContent = p.titulo;
  document.getElementById("ficha-desc").textContent = p.descripcion;
  document.getElementById("ficha-rol").textContent = p.rol;
  document.getElementById("ficha-herr").textContent = p.herramientas;
  document.getElementById("ficha-galeria").innerHTML =
    (p.imagenes || []).map(src => `<img src="${src}" alt="" loading="lazy">`).join("")
    + ((p.iconos || []).length ? crearIconos(p.iconos) : "")
    + crearComparaciones(p.comparaciones || [])
    + crearCapturas(p.capturas || [])
    + crearEmails(p.emails || [])
    + crearLaminas(p.laminas || [])
    + ((p.pantallas || []).length ? crearPantallas(p.pantallas) : "");
  ficha.showModal();
}

function cerrarFicha() {
  ficha.close();
  document.getElementById("ficha-media").innerHTML = ""; // para el vídeo
}
ficha.querySelector(".ficha-cerrar").addEventListener("click", cerrarFicha);
ficha.addEventListener("click", e => { if (e.target === ficha) cerrarFicha(); });
ficha.addEventListener("cancel", () => { document.getElementById("ficha-media").innerHTML = ""; });

// Menú móvil
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");
menuBtn.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuBtn.setAttribute("aria-expanded", abierto);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("abierto");
  menuBtn.setAttribute("aria-expanded", false);
}));

// Año del pie
document.getElementById("anio").textContent = new Date().getFullYear();
