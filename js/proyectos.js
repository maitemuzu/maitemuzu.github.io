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
   - comparaciones: (opcional) antes y después de un rediseño:
                [{ titulo: "Inicio", antes: "ruta.jpg", despues: "ruta.jpg" }]
   - pantallas: (opcional) pantallas de móvil:
                [{ imagen: "ruta.jpg", titulo: "Inicio" }]
   - capturas:  (opcional) pantallas de ordenador, por grupos y de dos en dos.
                Con ancha: true ocupa todo el ancho. Al pulsar una se abre
                en grande:
                [{ grupo: "Pantallas", pantallas: [
                  { imagen: "ruta.jpg", titulo: "Inicio", ancha: true }
                ] }]
   ========================================================= */

const PROYECTOS = [
  {
    titulo: "Plataforma Casiopea",
    categoria: "uxui",
    resumen: "Diseño de las páginas, los iconos, el logotipo y los juegos.",
    descripcion: "Casiopea es la plataforma de Polygon Education para trabajar la comunicación y la Lengua de 1.º a 3.º de Primaria, con espacios para el alumnado, el profesorado y las familias. Todas las secciones comparten cabecera, iconos y tipografía, y cada curso y cada secuencia se reconocen por su color. En la zona de juegos, un paisaje con casitas lleva a cada juego, con sus niveles, sus recompensas y un vídeo de presentación.",
    rol: "Diseño de todas las páginas, los iconos y el logotipo. En los juegos: diseño del juego, ilustraciones, niveles, recompensas y vídeo de presentación. Personajes: Natalia Soria.",
    herramientas: "Illustrator, Photoshop, Hype",
    portada: "img/proyectos/plataforma-casiopea/tarjeta.jpg",
    soloPaginas: true,
    video: "https://www.youtube-nocookie.com/embed/tEs3gD9p2v4?rel=0",
    imagenes: [
      "img/proyectos/plataforma-casiopea/principal.jpg"
    ],
    capturas: [
      { grupo: "Menú principal", pantallas: [
        { imagen: "img/proyectos/plataforma-casiopea/menu.jpg", titulo: "Proyectos por curso", ancha: true }
      ] },
      { grupo: "Juegos educativos", pantallas: [
        { imagen: "img/proyectos/plataforma-casiopea/juegos-mapa.jpg", titulo: "Mapa de juegos", ancha: true },
        { imagen: "img/proyectos/plataforma-casiopea/juegos-recorrido.jpg", titulo: "Recorrido del juego «Qué sucedería si...»", ancha: true }
      ] },
      { grupo: "Otras pantallas", pantallas: [
        { imagen: "img/proyectos/plataforma-casiopea/proyecto.jpg", titulo: "Recorrido de un proyecto" },
        { imagen: "img/proyectos/plataforma-casiopea/leer-y-escribir.jpg", titulo: "Leer y escribir" }
      ] }
    ]
  },
  {
    titulo: "Plataforma ComunicARTE",
    categoria: "uxui",
    resumen: "Diseño de los proyectos, los iconos y los widgets.",
    descripcion: "ComunicARTE es la plataforma de Polygon Education para trabajar la Lengua Castellana y la Literatura en Primaria y ESO. Cada proyecto tiene su propio estilo, con una pantalla para el alumno y otra para el profesor. Desde la pantalla de cada sesión, unos iconos de color llevan a los widgets: actividades interactivas para escribir, escuchar, jugar o reflexionar sobre lo aprendido.",
    rol: "Diseño y composición de los proyectos, tanto de la pantalla del alumno como de la del profesor, y diseño de los iconos y los widgets.",
    herramientas: "Illustrator, Photoshop",
    portada: "img/proyectos/plataforma-comunicarte/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/plataforma-comunicarte/principal.jpg"
    ],
    capturas: [
      { grupo: "Menú principal", pantallas: [
        { imagen: "img/proyectos/plataforma-comunicarte/menu.jpg", titulo: "Proyectos por curso", ancha: true }
      ] },
      { grupo: "Proyecto «A rienda suelta», 2.º ESO", pantallas: [
        { imagen: "img/proyectos/plataforma-comunicarte/alumno-mariposa.jpg", titulo: "Pantalla del alumno: sesión «Largos instantes»", ancha: true },
        { imagen: "img/proyectos/plataforma-comunicarte/portada.jpg", titulo: "Portada del proyecto" },
        { imagen: "img/proyectos/plataforma-comunicarte/presentacion.jpg", titulo: "Presentación del proyecto" },
        { imagen: "img/proyectos/plataforma-comunicarte/actividades.jpg", titulo: "Pantalla del alumno: menú de actividades" },
        { imagen: "img/proyectos/plataforma-comunicarte/profesor.jpg", titulo: "Pantalla del profesor" }
      ] },
      { grupo: "Proyecto «Negro sobre blanco», 1.º ESO", pantallas: [
        { imagen: "img/proyectos/plataforma-comunicarte/alumno-lupa.jpg", titulo: "Pantalla del alumno: sesión «Mirándolo bien...»" },
        { imagen: "img/proyectos/plataforma-comunicarte/alumno-telefono.jpg", titulo: "Pantalla del alumno: sesión «Te lo puedo decir más alto, pero no más claro»" }
      ] },
      { grupo: "Widgets", pantallas: [
        { imagen: "img/proyectos/plataforma-comunicarte/ortografia.jpg", titulo: "Repasando la ortografía" },
        { imagen: "img/proyectos/plataforma-comunicarte/palabras.jpg", titulo: "Las palabras: ¡exprésate!" },
        { imagen: "img/proyectos/plataforma-comunicarte/modalidades.jpg", titulo: "Modalidades oracionales" },
        { imagen: "img/proyectos/plataforma-comunicarte/csi.jpg", titulo: "Color, símbolo, imagen" },
        { imagen: "img/proyectos/plataforma-comunicarte/diario.jpg", titulo: "Diario de aprendizaje" },
        { imagen: "img/proyectos/plataforma-comunicarte/titulares.jpg", titulo: "Titulares" }
      ] }
    ]
  },
  {
    titulo: "Atlas de Danzas de Navarra",
    categoria: "uxui",
    resumen: "Rediseño de la web, en escritorio y móvil, y nuevo logotipo.",
    descripcion: "Rediseño de Nafarroako Dantzen Atlasa, la web de Ortzadar Euskal Folklore Elkartea que recoge las danzas tradicionales de Navarra. El objetivo era hacerla más limpia y homogénea: todas las páginas comparten cabecera, color y tipografía, y en el móvil la información de cada danza se ordena en apartados que se abren y se cierran. El nuevo diseño todavía no está en línea.",
    rol: "Diseño de la web, de la versión móvil y del nuevo logotipo.",
    herramientas: "Figma, Illustrator",
    portada: "img/proyectos/dantzatlas/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/dantzatlas/principal.jpg"
    ],
    comparaciones: [
      { titulo: "Inicio", antes: "img/proyectos/dantzatlas/inicio-antes.jpg", despues: "img/proyectos/dantzatlas/inicio-despues.jpg" },
      { titulo: "Buscador de danzas", antes: "img/proyectos/dantzatlas/buscador-antes.jpg", despues: "img/proyectos/dantzatlas/buscador-despues.jpg" },
      { titulo: "Página de una danza", antes: "img/proyectos/dantzatlas/danza-antes.jpg", despues: "img/proyectos/dantzatlas/danza-despues.jpg" },
      { titulo: "Logotipo", antes: "img/proyectos/dantzatlas/logo-antes.jpg", despues: "img/proyectos/dantzatlas/logo-despues.jpg" }
    ],
    pantallas: [
      { imagen: "img/proyectos/dantzatlas/movil-inicio.jpg", titulo: "Inicio" },
      { imagen: "img/proyectos/dantzatlas/movil-buscador.jpg", titulo: "Buscador" },
      { imagen: "img/proyectos/dantzatlas/movil-mapa.jpg", titulo: "Mapa" },
      { imagen: "img/proyectos/dantzatlas/movil-danza.jpg", titulo: "Página de una danza" }
    ]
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
    titulo: "Equipo Casiopea · Lengua de Primaria",
    categoria: "video",
    resumen: "Vídeos animados que presentan proyectos de Lengua.",
    descripcion: "Tres vídeos animados de Polygon Education para 1.º, 2.º y 3.º de Primaria. Los personajes del Equipo Casiopea plantean un reto y presentan un tipo de texto: las notas, los carteles y la entrevista.",
    rol: "Realización audiovisual: diseño, composición, ilustración, grabación, montaje y selección musical.",
    herramientas: "After Effects, Illustrator, Photoshop",
    portada: "img/proyectos/equipo-casiopea/tarjeta.jpg",
    video: "",
    videos: [
      { url: "https://www.youtube-nocookie.com/embed/SW8d4c3vkvM", formato: "horizontal", titulo: "¿Qué le pasa a Inuit? · Las notas, 1.º" },
      { url: "https://www.youtube-nocookie.com/embed/bzvU0NfwIfk", formato: "horizontal", titulo: "¿Por qué sonríe Vimana? · Los carteles, 2.º" },
      { url: "https://www.youtube-nocookie.com/embed/jXVdTcIk_Xk", formato: "horizontal", titulo: "¿En qué piensa Yaku? · La entrevista, 3.º" }
    ],
    imagenes: []
  },
  {
    titulo: "Booktrailers de ComunicARTE",
    categoria: "video",
    resumen: "Vídeos cortos que presentan los proyectos de Lengua.",
    descripcion: "Cinco booktrailers de los proyectos de Lengua y Literatura ComunicARTE, de Polygon Education. Cada uno tiene su propio estilo: escenarios de cuento para la lectura, ondas de sonido para la radio, viñetas para el cómic, pizarra para contar historias y pergamino para los juglares.",
    rol: "Realización audiovisual: diseño, composición, ilustración, grabación, montaje y selección musical.",
    herramientas: "After Effects, Illustrator, Photoshop",
    portada: "img/proyectos/booktrailers-comunicarte/tarjeta.jpg",
    video: "",
    videos: [
      { url: "https://www.youtube-nocookie.com/embed/dq7Y6rXqabw", formato: "horizontal", titulo: "La lectura, ese gran placer..." },
      { url: "https://www.youtube-nocookie.com/embed/QRVKlDxcRAw", formato: "horizontal", titulo: "¡Súbete a la radio!" },
      { url: "https://www.youtube-nocookie.com/embed/p8v6JqsWf78", formato: "horizontal", titulo: "¡Vamos a crear un cómic!" },
      { url: "https://www.youtube-nocookie.com/embed/dVoLjC9oGuM", formato: "horizontal", titulo: "¿Te lo imaginas? Entonces, ¡cuéntalo!" },
      { url: "https://www.youtube-nocookie.com/embed/Whd2L04R0ag", formato: "horizontal", titulo: "¡¡¡Juglares modernos!!!" }
    ],
    imagenes: []
  },
  {
    titulo: "Piezas para redes sociales",
    categoria: "video",
    resumen: "Vídeos para Instagram y YouTube de Polygon Education.",
    descripcion: "Vídeos para las redes sociales de Polygon Education, en vertical para Instagram y en horizontal para YouTube. Uno cuenta la llegada de El universo de Clin a un aula de Infantil y dos explican paso a paso la suma y la resta con Matemáticas Método Singapur.",
    rol: "Realización audiovisual: diseño, composición, grabación, montaje y selección musical. Stop motion en los vídeos de matemáticas. En algunos vídeos, grabación en el colegio.",
    herramientas: "Premiere Pro, After Effects",
    portada: "img/proyectos/redes-sociales/tarjeta.jpg",
    video: "",
    videos: [
      { url: "https://www.instagram.com/p/DfWf7IXDOmo/embed/", formato: "instagram", titulo: "Recibimiento de Clin" },
      { url: "https://www.instagram.com/p/DgHbBbpH4ES/embed/", formato: "instagram", titulo: "Método Singapur: la suma" },
      { url: "https://www.instagram.com/p/DhCpUFNgZRy/embed/", formato: "instagram", titulo: "Método Singapur: la resta" },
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
