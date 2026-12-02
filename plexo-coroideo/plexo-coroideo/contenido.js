/* =====================================================================
   CONTENIDO.JS — LISTAS DE IMÁGENES DE LA PÁGINA
   ---------------------------------------------------------------------
   Aquí se dice qué imágenes aparecen en cada galería. La página las
   acomoda sola: no hay que tocar el HTML.

   CÓMO AGREGAR UNA MICROGRAFÍA
   1. Súbela a su carpeta: archivos/grupo-g/ o archivos/grupo-f/
      (por ejemplo: archivos/grupo-f/f1-plexo.jpg).
   2. En la lista de su grupo, quita las // de un bloque de ejemplo
      (o copia uno de los que ya están) y cambia los datos.
   3. Guarda. En GitHub el cambio tarda 1 o 2 minutos en verse.

   CAMPOS DE CADA IMAGEN
   archivo:     ruta de la imagen (.jpg, .png o .svg).
   titulo:      nombre corto. Empieza con el ID del animal (G.1, F.3...).
   descripcion: qué se ve, en una o dos líneas.
   detalle:     opcional. Texto que solo aparece al abrir la imagen
                en grande. Puede ser "..." o una lista [ "...", "..." ].
   credito:     opcional. De dónde salió la imagen.

   REGLAS PARA QUE NO SE ROMPA
   - Cada texto va entre comillas "así".
   - Cada bloque { ... } termina con una coma.
   - El nombre del archivo debe ser idéntico al que subiste
     (mayúsculas y extensión incluidas). Mejor sin espacios ni acentos.
   - Las líneas que empiezan con // no cuentan: son ejemplos.
   ===================================================================== */


/* ---------------------------------------------------------------------
   PESTAÑA «CARTEL»
   archivo:     el cartel completo en PDF. Mientras no lo subas, la
                página muestra la imagen de vistaPrevia.
   vistaPrevia: imagen del cartel (se usa en celulares, que muchas veces
                no abren el PDF dentro de la página).
   --------------------------------------------------------------------- */
const POSTER = {
  archivo: "archivos/cartel/cartel.pdf",
  vistaPrevia: "archivos/cartel/cartel.jpg",
  titulo: "Caracterización histológica del plexo coroideo en crías hembra de ratón expuestas a obesidad materna"
};


/* ---------------------------------------------------------------------
   PESTAÑA «GRUPO G» · crías de madres obesas (G.1 y G.2)
   Carrusel horizontal. Carpeta: archivos/grupo-g/
   --------------------------------------------------------------------- */
const GRUPO_G = [
  {
    archivo: "archivos/grupo-g/g1-plexo.jpg",
    titulo: "G.1 · Plexo coroideo (H&E)",
    descripcion: "Epitelio cúbico y estroma conservados. Es la micrografía de la Figura 4 del cartel."
  },
  {
    archivo: "archivos/grupo-g/higado-obesidad.jpg",
    titulo: "Hígado de cría de madre obesa (H&E)",
    descripcion: "Hepatocitos con citoplasma claro y vacuolado. Es la Figura 3 del cartel.",
    detalle: "Un cambio similar se observó también en los controles, por lo que podría tratarse de un artefacto de procesamiento o de un factor común a ambos grupos."
  },
  // {
  //   archivo: "archivos/grupo-g/g2-plexo.jpg",
  //   titulo: "G.2 · Plexo coroideo (H&E)",
  //   descripcion: "Escribe aquí qué se ve."
  // },
  // {
  //   archivo: "archivos/grupo-g/g2-higado.jpg",
  //   titulo: "G.2 · Hígado (H&E)",
  //   descripcion: "Escribe aquí qué se ve."
  // },
];


/* ---------------------------------------------------------------------
   PESTAÑA «GRUPO F» · crías control (F.1, F.2 y F.3)
   Carrusel horizontal. Carpeta: archivos/grupo-f/
   --------------------------------------------------------------------- */
const GRUPO_F = [
  {
    archivo: "archivos/grupo-f/f3-plexo.jpg",
    titulo: "F.3 · Plexo coroideo (H&E)",
    descripcion: "Epitelio cúbico y estroma conservados. Es la micrografía de la Figura 4 del cartel."
  },
  // {
  //   archivo: "archivos/grupo-f/f1-plexo.jpg",
  //   titulo: "F.1 · Plexo coroideo (H&E)",
  //   descripcion: "Escribe aquí qué se ve."
  // },
  // {
  //   archivo: "archivos/grupo-f/f2-plexo.jpg",
  //   titulo: "F.2 · Plexo coroideo (H&E)",
  //   descripcion: "Escribe aquí qué se ve."
  // },
  // {
  //   archivo: "archivos/grupo-f/f1-higado.jpg",
  //   titulo: "F.1 · Hígado (H&E)",
  //   descripcion: "Escribe aquí qué se ve."
  // },
];


/* ---------------------------------------------------------------------
   INFORMACIÓN COMPLEMENTARIA › FIGURAS DEL CARTEL (carrusel horizontal)
   --------------------------------------------------------------------- */
const FIGURAS = [
  {
    archivo: "archivos/figuras/figura-1-plexo.jpg",
    titulo: "Figura 1. Plexo coroideo de ratón",
    descripcion: "Dentro del ventrículo, junto al parénquima cerebral (H&E). Vellosidades revestidas por epitelio cúbico simple con eje vascular.",
    credito: "Elaboración propia."
  },
  {
    archivo: "archivos/figuras/figura-2-diseno.png",
    titulo: "Figura 2. Diseño del estudio piloto",
    descripcion: "2 crías de madres obesas (G.1 y G.2) y 3 controles (F.1, F.2 y F.3); peso y disección a las 10 semanas, H&E y evaluación descriptiva.",
    credito: "Elaboración propia."
  },
  {
    archivo: "archivos/grupo-g/higado-obesidad.jpg",
    titulo: "Figura 3. Hígado de una cría de madre obesa",
    descripcion: "Hepatocitos con citoplasma claro y vacuolado (H&E); un cambio similar se observó en ambos grupos."
  },
  {
    archivo: "archivos/grupo-g/g1-plexo.jpg",
    titulo: "Figura 4. Plexo coroideo · G.1 (obesidad materna)",
    descripcion: "En ambos grupos se conservan el epitelio cúbico y el estroma. Desliza a la siguiente para ver el control.",
  },
  {
    archivo: "archivos/grupo-f/f3-plexo.jpg",
    titulo: "Figura 4. Plexo coroideo · F.3 (control)",
    descripcion: "Epitelio cúbico y estroma conservados, igual que en G.1."
  },
  {
    archivo: "archivos/figuras/figura-5-modelo.png",
    titulo: "Figura 5. Modelo hipotético propuesto",
    descripcion: "La obesidad materna reduciría Klotho en el epitelio coroideo antes de que aparezca daño estructural visible con H&E.",
    credito: "Elaborado por los autores a partir de [3,4]."
  },
];


/* ---------------------------------------------------------------------
   PESTAÑA «HERRAMIENTAS»
   nombre: nombre de la página o programa.
   uso:    para qué lo usamos.
   logo:   ruta del logo (SVG o PNG). Si no está, se muestra la inicial.
   enlace: opcional, sitio oficial.
   --------------------------------------------------------------------- */
const HERRAMIENTAS = [
  {
    nombre: "PubMed",
    uso: "Búsqueda bibliográfica.",
    logo: "archivos/herramientas/pubmed.svg",
    enlace: "https://pubmed.ncbi.nlm.nih.gov/"
  },
  {
    nombre: "Figma",
    uso: "Diseño del cartel y de las figuras.",
    logo: "archivos/herramientas/figma.svg",
    enlace: "https://www.figma.com/"
  },
  {
    nombre: "GitHub Pages",
    uso: "Publicación de esta página.",
    logo: "archivos/herramientas/github.svg",
    enlace: "https://pages.github.com/"
  },
];
