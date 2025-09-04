const menuButton = document.getElementById("menu-button");
const menuItems = document.getElementById("menu-items");
menuButton.addEventListener("click", () => {
  menuItems.classList.toggle("hidden");
});
document.addEventListener("click", (e) => {
  if (!menuButton.contains(e.target) && !menuItems.contains(e.target)) {
    menuItems.classList.add("hidden");
  }
});

const propiedades = {
  1: {
    titulo: "Depto 2 Amb. Palermo",
    descripcion:
      "Departamento moderno, 2 ambientes, totalmente amoblado en Palermo. Ideal para parejas.",
    imagenes: [
      "https://picsum.photos/600/400?random=11",
      "https://picsum.photos/600/400?random=12",
      "https://picsum.photos/600/400?random=13",
    ],
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.123456!2d-58.395!3d-34.590!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x123456789abcdef!2sPalermo!5e0!3m2!1ses!2sar!4v1693850000000",
  },
  2: {
    titulo: "Casa Familiar",
    descripcion:
      "Casa con 3 dormitorios, pileta y amplio jardín. Perfecta para familias.",
    imagenes: [
      "https://picsum.photos/600/400?random=21",
      "https://picsum.photos/600/400?random=22",
      "https://picsum.photos/600/400?random=23",
    ],
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.654321!2d-58.567!3d-34.612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0xabcdef123456789!2sPilar!5e0!3m2!1ses!2sar!4v1693850000001",
  },
  3: {
    titulo: "Monoambiente",
    descripcion:
      "Excelente monoambiente en Recoleta, cerca de universidades y zona céntrica.",
    imagenes: [
      "https://picsum.photos/600/400?random=31",
      "https://picsum.photos/600/400?random=32",
      "https://picsum.photos/600/400?random=33",
    ],
    mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3280.987654!2d-58.395!3d-34.590!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0xabcdefabcdef123!2sRecoleta!5e0!3m2!1ses!2sar!4v1693850000002",
  },
};

let indiceCarrusel = 0;
let imagenesActuales = [];

function abrirModal(id) {
  const propiedad = propiedades[id];
  document.getElementById("modal-titulo").textContent = propiedad.titulo;
  document.getElementById("modal-descripcion").textContent =
    propiedad.descripcion;
  const carruselInner = document.getElementById("carrusel-inner");
  carruselInner.innerHTML = "";
  propiedad.imagenes.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.className = "w-full h-64 object-cover flex-shrink-0";
    carruselInner.appendChild(img);
  });
  imagenesActuales = propiedad.imagenes;
  indiceCarrusel = 0;
  moverCarrusel(0);
  document.getElementById("mapa-iframe").src = propiedad.mapa;
  document.getElementById(
    "whatsapp-link"
  ).href = `https://wa.me/5491112345678?text=Hola, estoy interesado en ${encodeURIComponent(
    propiedad.titulo
  )}`;
  document.getElementById("modalPropiedad").classList.remove("hidden");
}

function cerrarModal() {
  document.getElementById("modalPropiedad").classList.add("hidden");
}

function moverCarrusel(d) {
  const c = document.getElementById("carrusel-inner");
  indiceCarrusel =
    (indiceCarrusel + d + imagenesActuales.length) % imagenesActuales.length;
  c.style.transform = `translateX(-${indiceCarrusel * 100}%)`;
}

function filtrarPropiedades(tipo) {
  document.querySelectorAll(".propiedad").forEach((c) => {
    c.style.display =
      tipo === "todos" || c.dataset.tipo === tipo ? "block" : "none";
  });
}
