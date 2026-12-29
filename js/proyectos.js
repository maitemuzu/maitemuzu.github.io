/* =========================================================
   TUS PROYECTOS
   Aquí es donde añades, quitas o cambias proyectos.
   Copia un bloque { ... }, cambia los textos y guarda.

   - categoria: "uxui" | "marca" | "video" | "editorial"
                | "ilustracion" | "interactivos"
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
   - emails:    (opcional) cada email en sus dos versiones, una al lado
                de la otra. Al pulsar una se abre en grande:
                [{ titulo: "Nombre", escritorio: "ruta.jpg", movil: "ruta.jpg" }]
   - iconos:    (opcional) iconos o ilustraciones cuadradas, en rejilla:
                [{ imagen: "ruta.jpg", titulo: "Qué se ve" }]
   - pagina:    (opcional) el proyecto tiene su propia página, p. ej.
                "proyectos/dantzatlas.html". La tarjeta lleva directamente
                a ella y no hacen falta descripcion, rol ni herramientas.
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
    video: "https://www.youtube-nocookie.com/embed/9NDybRfpTSg?rel=0",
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
    portada: "img/proyectos/dantzatlas/tarjeta.jpg",
    pagina: "proyectos/dantzatlas.html"
  },
  {
    titulo: "El agua en la comarca de Pamplona",
    categoria: "interactivos",
    resumen: "Rediseño del mapa interactivo de la red de abastecimiento.",
    descripcion: "Rediseño del mapa interactivo de la red de abastecimiento de agua para la Mancomunidad de la Comarca de Pamplona, instalado en el depósito de aguas de Mendillorri. Se puede consultar en euskera y en castellano. Una parte muestra los datos generales y las tres fuentes de agua, cada una con su color. La otra permite elegir una localidad y ver en el mapa por dónde le llega el agua.",
    rol: "Rediseño del mapa y de las pantallas.",
    herramientas: "Illustrator",
    portada: "img/proyectos/mapa-agua/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    // Las fotos de la instalación en Mendillorri irán en esta lista, debajo del montaje
    imagenes: [
      "img/proyectos/mapa-agua/montaje.jpg"
    ],
    capturas: [
      { grupo: "Pantallas", pantallas: [
        { imagen: "img/proyectos/mapa-agua/red.jpg", titulo: "Red de abastecimiento", ancha: true },
        { imagen: "img/proyectos/mapa-agua/inicio.jpg", titulo: "Inicio y elección de idioma" },
        { imagen: "img/proyectos/mapa-agua/fuentes.jpg", titulo: "Las tres fuentes de agua" },
        { imagen: "img/proyectos/mapa-agua/recorrido.jpg", titulo: "Detalle: recorrido del agua hasta Cordovilla" },
        { imagen: "img/proyectos/mapa-agua/barrios.jpg", titulo: "Detalle: barrios de Pamplona" }
      ] }
    ]
  },
  {
    titulo: "Logotipo de Dantzatlas",
    categoria: "marca",
    resumen: "Rediseño del logotipo: el antiguo y el nuevo.",
    descripcion: "Dantzatlas es el atlas de danzas de Navarra de Ortzadar Euskal Folklore Elkartea. En el nuevo logotipo el nombre pasa a ser una sola palabra y la zapatilla sigue presente, ahora unida con sus cintas a la «a» central, en rojo.",
    rol: "Diseño del nuevo logotipo.",
    herramientas: "Illustrator",
    portada: "img/proyectos/logo-dantzatlas/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [],
    comparaciones: [
      { titulo: "Logotipo", antes: "img/proyectos/logo-dantzatlas/logo-antes.jpg", despues: "img/proyectos/logo-dantzatlas/logo-despues.jpg" }
    ]
  },
  {
    titulo: "Marian Salaverría · Gestión del talento",
    categoria: "marca",
    resumen: "Logotipo, tarjetas de visita y felicitación navideña.",
    descripcion: "Logotipo, tarjetas de visita y felicitación navideña para Marian Salaverría, dedicada a la gestión del talento. En las tarjetas, la figura del logotipo se amplía y se recorta en gris en las dos caras, una oscura y otra clara. En la felicitación, esa figura adorna un árbol hecho con trazos en espiral y, en rojo, lo corona. Los datos de contacto están desenfocados.",
    rol: "Diseño del logotipo, las tarjetas de visita y la felicitación.",
    herramientas: "",
    portada: "img/proyectos/marian-salaverria/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/marian-salaverria/tarjetas.jpg",
      "img/proyectos/marian-salaverria/felicitacion.jpg"
    ]
  },
  {
    titulo: "Tarjetas de La Cámara de Pandora",
    categoria: "marca",
    resumen: "Logotipo y tarjetas de visita para un fotógrafo.",
    descripcion: "Tarjetas de visita de La Cámara de Pandora, fotografía profesional. Una cara lleva el logotipo sobre blanco. La otra, en verde, reúne los datos de contacto como si se vieran por el visor de una cámara: esquinas de encuadre y, debajo, una franja con la velocidad, el diafragma, la exposición, la ISO y la batería.",
    rol: "Diseño del logotipo y de las tarjetas.",
    herramientas: "",
    portada: "img/proyectos/camara-de-pandora/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/camara-de-pandora/tarjetas.jpg"
    ]
  },
  {
    titulo: "Logotipo de MUvolt",
    categoria: "marca",
    resumen: "Logotipo para MUvolt, soluciones eléctricas.",
    descripcion: "Logotipo de MUvolt, soluciones eléctricas. El nombre se lee en dos partes por el color, «MU» en oscuro y «volt» en rojo, con letras de trazo irregular. A la derecha, el dibujo reúne los símbolos de la corriente alterna, una onda, y de la corriente continua, una línea entera sobre otra discontinua.",
    rol: "Diseño del logotipo.",
    herramientas: "Illustrator",
    portada: "img/proyectos/logo-muvolt/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/logo-muvolt/logo.jpg"
    ]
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
    descripcion: "Libro guía de Matemáticas para el profesorado de 3.º de ESO. En las imágenes, dos dobles páginas, una de ecuaciones y otra de giros, con etiquetas de color para cada sección, recuadros de apoyo y gráficas.",
    rol: "Maquetación editorial.",
    herramientas: "InDesign",
    portada: "img/proyectos/guia-3eso/tarjeta-libro-abierto.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/guia-3eso/libro-abierto.jpg",
      "img/proyectos/guia-3eso/libro-abierto-giros.jpg"
    ]
  },
  {
    titulo: "Ese espacio indefinido",
    categoria: "editorial",
    resumen: "Diseño de portada y contraportada de un libro de relatos.",
    descripcion: "Portada y contraportada para Ese espacio indefinido, un libro de relatos de Maia Losch. En la portada, la imagen de un mismo interior se repite en mosaico y cambia de color, y el título va en una etiqueta clara con el borde punteado. La contraportada, en azul oscuro y sin imágenes, deja todo el espacio al texto.",
    rol: "Diseño de la portada y la contraportada.",
    herramientas: "", // vacío: la ficha no enseña esta línea
    portada: "img/proyectos/ese-espacio-indefinido/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [
      "img/proyectos/ese-espacio-indefinido/montaje.jpg"
    ]
  },
  {
    titulo: "Iconos de ComunicARTE",
    categoria: "ilustracion",
    resumen: "Animales ilustrados para los proyectos de Lengua.",
    descripcion: "Selección de iconos ilustrados para ComunicARTE, los proyectos de Lengua y Literatura de Polygon Education. Cada animal lleva algo que le da carácter: una cámara, un megáfono, una corona, un rotulador o un sombrero. Los fondos rojos o claros y el símbolo de puntos los unen como serie.",
    rol: "Diseño e ilustración de los iconos.",
    herramientas: "Illustrator, Photoshop",
    portada: "img/proyectos/iconos-comunicarte/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [],
    iconos: [
      { imagen: "img/proyectos/iconos-comunicarte/perro-camara.jpg", titulo: "Perro con gafas de sol y cámara de fotos" },
      { imagen: "img/proyectos/iconos-comunicarte/guacamayo.jpg", titulo: "Guacamayo con megáfono" },
      { imagen: "img/proyectos/iconos-comunicarte/toro.jpg", titulo: "Toro con corona" },
      { imagen: "img/proyectos/iconos-comunicarte/cacatua.jpg", titulo: "Cacatúa negra con rotulador" },
      { imagen: "img/proyectos/iconos-comunicarte/camaleon-luna.jpg", titulo: "Camaleón con cámara mirando a la luna" },
      { imagen: "img/proyectos/iconos-comunicarte/loro-telon.jpg", titulo: "Loro con sombrero junto a un telón" }
    ]
  },
  {
    titulo: "Widgets interactivos",
    categoria: "interactivos",
    resumen: "Actividades digitales en HTML, CSS y JavaScript.",
    descripcion: "Widgets de Lengua y Literatura de Polygon Education. El alumnado escribe y guarda sus respuestas, dibuja en una pizarra, añade filas, arrastra y clasifica ideas o avanza por pasos. Todos comparten cabecera, botones, tipografía e ilustraciones, y cada tipo de actividad se reconoce por su color.",
    rol: "Programación y maquetación de los widgets.",
    herramientas: "HTML, CSS, JavaScript",
    portada: "img/proyectos/widgets/tarjeta.jpg",
    soloPaginas: true,
    video: "https://www.youtube-nocookie.com/embed/eMb_rsFJtFk?rel=0&end=39",
    imagenes: [],
    capturas: [
      { grupo: "Widgets", pantallas: [
        { imagen: "img/proyectos/widgets/pizarra.jpg", titulo: "Pizarra para dibujar un esquema" },
        { imagen: "img/proyectos/widgets/clasificar.jpg", titulo: "Arrastrar y clasificar" },
        { imagen: "img/proyectos/widgets/se-descubro-aprendo.jpg", titulo: "Sé, descubro, aprendo" },
        { imagen: "img/proyectos/widgets/comprension-lectora.jpg", titulo: "Comprensión lectora" },
        { imagen: "img/proyectos/widgets/biblioteca-nacional.jpg", titulo: "La Biblioteca Nacional" },
        { imagen: "img/proyectos/widgets/puerta-de-alcala.jpg", titulo: "La Puerta de Alcalá" }
      ] }
    ]
  },
  {
    titulo: "Emails responsive",
    categoria: "uxui",
    resumen: "Emails que se adaptan al ordenador y al móvil.",
    descripcion: "Emails de Polygon Education para centros educativos: uno presenta la editorial y otro anuncia una formación para docentes de Infantil. En el móvil, el texto y las imágenes se ajustan al ancho de la pantalla y las columnas pasan a leerse una debajo de otra.",
    rol: "Diseño y maquetación.",
    herramientas: "MJML",
    portada: "img/proyectos/emails-responsive/tarjeta.jpg",
    soloPaginas: true,
    video: "",
    imagenes: [],
    emails: [
      { titulo: "Presentación de la editorial",
        escritorio: "img/proyectos/emails-responsive/presentacion-escritorio.jpg",
        movil: "img/proyectos/emails-responsive/presentacion-movil.jpg" },
      { titulo: "Formación en Método Singapur para Infantil",
        escritorio: "img/proyectos/emails-responsive/infantil-escritorio.jpg",
        movil: "img/proyectos/emails-responsive/infantil-movil.jpg" }
    ]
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
