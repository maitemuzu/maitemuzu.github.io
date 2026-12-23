/* =========================================================
   TUS PROYECTOS
   Aquí es donde añades, quitas o cambias proyectos.
   Copia un bloque { ... }, cambia los textos y guarda.

   - categoria: "uxui" | "marca" | "video" | "editorial" | "interactivos"
   - portada:   ruta de la imagen, p. ej. "img/proyectos/mi-proyecto.jpg"
                (o un .gif / .mp4 corto en bucle). Si la dejas vacía ("")
                sale un recuadro de color de ejemplo.
   - video:     enlace de inserción de Vimeo o YouTube, p. ej.
                "https://player.vimeo.com/video/123456789"
                "https://www.youtube-nocookie.com/embed/ABCDEFGHIJK"
                Déjalo en "" si el proyecto no tiene vídeo.
   - videos:    (opcional) varios vídeos en la misma ficha, p. ej. de redes:
                videos: [
                  { url: "https://www.youtube-nocookie.com/embed/ABCDEFGHIJK",
                    formato: "vertical", titulo: "Nombre del vídeo" }
                ]
                formato: "vertical" (9:16) | "cuadrado" (1:1) | "horizontal" (16:9)
                         | "instagram" (enlace: https://www.instagram.com/p/CODIGO/embed/)
   - imagenes:  lista de imágenes extra para la ficha (puede estar vacía).
   - soloPaginas: true (opcional) la portada sale solo en la tarjeta y la
                ficha enseña directamente las imágenes.
   ========================================================= */

const PROYECTOS = [
  {
    titulo: "Plataforma educativa digital",
    categoria: "uxui",
    resumen: "Diseño de interfaz para una plataforma de contenidos educativos.",
    descripcion: "Texto de ejemplo: cuenta en 2-3 frases qué era el proyecto, cuál era el reto y qué conseguiste.",
    rol: "Diseño UX/UI, prototipado y maquetación frontend.",
    herramientas: "Figma, HTML, CSS, JavaScript",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Rediseño web corporativo",
    categoria: "uxui",
    resumen: "Rediseño completo de una web: estructura, usabilidad e imagen.",
    descripcion: "Texto de ejemplo: qué estaba mal en la web anterior y qué mejoraste.",
    rol: "Diseño y rediseño web, maquetación.",
    herramientas: "Figma, WordPress, HTML, CSS",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Identidad visual para marca",
    categoria: "marca",
    resumen: "Logotipo, paleta, tipografía y aplicaciones de marca.",
    descripcion: "Texto de ejemplo: para quién era la marca y qué querías transmitir.",
    rol: "Diseño de logotipo e identidad visual.",
    herramientas: "Illustrator, Photoshop",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Vídeo didáctico animado",
    categoria: "video",
    resumen: "Animación explicativa para contenidos educativos.",
    descripcion: "Texto de ejemplo: guion, estilo de animación y para qué se usó.",
    rol: "Animación, montaje y diseño de personajes.",
    herramientas: "After Effects, Premiere Pro, Illustrator",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Piezas para redes sociales",
    categoria: "video",
    resumen: "Vídeos para Instagram y YouTube de Polygon Education.",
    descripcion: "Vídeos para las redes sociales de Polygon Education, en vertical para Instagram y en horizontal para YouTube. Uno cuenta la llegada de El universo de Clin a un aula de Infantil, dos explican paso a paso la suma y la resta con Matemáticas Método Singapur y otro presenta ComunicARTE, el proyecto de Lengua y Literatura.",
    rol: "Realización audiovisual: diseño, composición, grabación, montaje y selección musical. Stop motion en los vídeos de matemáticas. En algunos vídeos, grabación en el colegio.",
    herramientas: "Premiere Pro, After Effects",
    portada: "img/proyectos/redes-sociales/tarjeta.jpg",
    video: "",
    videos: [
      { url: "https://www.instagram.com/p/DfWf7IXDOmo/embed/", formato: "instagram", titulo: "Recibimiento de Clin" },
      { url: "https://www.instagram.com/p/DgHbBbpH4ES/embed/", formato: "instagram", titulo: "Método Singapur: la suma" },
      { url: "https://www.instagram.com/p/DhCpUFNgZRy/embed/", formato: "instagram", titulo: "Método Singapur: la resta" },
      { url: "https://www.youtube-nocookie.com/embed/duWNBthPJgY", formato: "horizontal", titulo: "ComunicARTE, Lengua y Literatura" },
      { url: "https://www.youtube-nocookie.com/embed/s42E1DYjrS4", formato: "horizontal", titulo: "Polygon Education" }
    ],
    imagenes: []
  },
  {
    titulo: "Cuadernos ComunicARTE · 5.º Primaria",
    categoria: "editorial",
    resumen: "Diseño y maquetación de tres cuadernos de Lengua.",
    descripcion: "Tres cuadernos del alumno de Lengua Castellana y Literatura para 5.º de Primaria: Hablando sin palabras, Periodistas y Actúa. Las tres portadas comparten la misma estructura y dentro cada sesión se organiza con franjas de color, iconos y espacios para escribir.",
    rol: "Diseño y maquetación editorial.",
    herramientas: "Illustrator, InDesign",
    portada: "img/proyectos/cuadernos-comunicarte/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/cuadernos-comunicarte/montaje.jpg"
    ]
  },
  {
    titulo: "Guía del profesor · 3.º ESO",
    categoria: "editorial",
    resumen: "Páginas interiores de un libro guía de Matemáticas.",
    descripcion: "Libro guía de Matemáticas para el profesorado de 3.º de ESO. En la imagen, una doble página de la unidad de ecuaciones, con etiquetas de color para cada sección, recuadros de apoyo y gráficas.",
    rol: "Maquetación editorial.",
    herramientas: "InDesign",
    portada: "img/proyectos/guia-3eso/tarjeta-libro-abierto.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/guia-3eso/libro-abierto.jpg"
    ]
  },
  {
    titulo: "Widgets interactivos",
    categoria: "interactivos",
    resumen: "Actividades interactivas para alumnado.",
    descripcion: "Texto de ejemplo: tipos de actividades y cómo funcionan.",
    rol: "Diseño de interacción y desarrollo frontend.",
    herramientas: "HTML, CSS, JavaScript, Hype",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Emails responsive",
    categoria: "uxui",
    resumen: "Diseño y desarrollo de newsletters adaptables.",
    descripcion: "Texto de ejemplo: para quién, frecuencia y qué cuidaste.",
    rol: "Diseño y maquetación de emails.",
    herramientas: "MJML, Figma",
    portada: "",
    video: "",
    imagenes: []
  }
];

/* =========================================================
   LABORATORIO (pruebas y aprendizaje)
   Mismo formato, la categoría aquí no hace falta.
   ========================================================= */

const LABORATORIO = [
  {
    titulo: "Primeros pasos en Blender",
    resumen: "Modelado y render 3D.",
    descripcion: "Texto de ejemplo: qué querías aprender con esta prueba.",
    rol: "Modelado, materiales e iluminación.",
    herramientas: "Blender",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "Vídeo con IA",
    resumen: "Experimentos de vídeo generado con IA.",
    descripcion: "Texto de ejemplo: idea, herramientas y proceso.",
    rol: "Dirección visual y edición.",
    herramientas: "Herramientas de IA generativa",
    portada: "",
    video: "",
    imagenes: []
  },
  {
    titulo: "3D con IA",
    resumen: "Modelos 3D generados y retocados.",
    descripcion: "Texto de ejemplo: qué generaste y cómo lo integraste.",
    rol: "Generación y retoque.",
    herramientas: "IA generativa, Blender",
    portada: "",
    video: "",
    imagenes: []
  }
];
