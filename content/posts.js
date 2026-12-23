// content/posts.js
//
// Artículos del blog en español. El campo opcional `translationOf` es el
// slug del mismo artículo en inglés (content/posts.en.js): las plantillas
// de blog emiten hreflang es/en/x-default y un enlace visible, y el sitemap
// añade las alternates de idioma. Los precios que citan los artículos
// recientes salen SIEMPRE de content/documents.js (eur(id) / MIN_PRICE),
// para que nunca se desincronicen del catálogo.
import { DOCUMENTS, MIN_PRICE } from "./documents";
import { POSTS_EXPEDIENTES_ES } from "./posts-expedientes";
import {
  getPack,
  SAME_DAY_MAX_PAGES,
  SAME_DAY_CUTOFF,
  OVER_LIMIT_HOURS,
  OVER_LIMIT_MAX_PAGES,
  MIN_DOC_PRICE,
} from "./site";
import { PRICE_PER_PAGE, FIXED_PRICE_MAX_PAGES, URGENCY_SURCHARGE } from "./pricing";
import {
  FILE_PER_PAGE,
  FILE_MID_CAP,
  FILE_MID_PER_PAGE,
  FILE_MID_MIN_PAGES,
  FILE_MID_MAX_PAGES,
  FILE_PER_PAGE_MIN,
  FILE_PER_PAGE_MAX,
  filePrice,
} from "./expediente";

const priceOf = (id) => DOCUMENTS.find((d) => d.id === id)?.price ?? null;
const eur = (id) =>
  priceOf(id) != null ? `${priceOf(id)} €` : "presupuesto cerrado en menos de 2 h";
const pack = (id) => getPack(id);
const URGENCY_PCT = Math.round(URGENCY_SURCHARGE * 100);

export const posts = [
  {
    slug: "como-pedir-presupuesto-rapido",
    metaDescription:
      "Presupuesto de traducción jurada en minutos: qué enviar para recibir un precio cerrado (documentos, idioma, destino, entrega y plazos).",
    title: "Cómo pedir presupuesto (rápido y cerrado)",
    excerpt: "Qué enviar para recibir un precio cerrado en minutos (documentos, idioma, destino, entrega y plazos).",
    date: "2025-10-22",
    updated: "2025-10-22",
    author: "Elena Peñaranda Ortega",
    tags: ["consejos", "precios"],
    readingTime: "4 min",
    image: "/fotos/blog/como-pedir-presupuesto-rapido.webp",
    alt: "Móvil con la calculadora abierta sobre unos papeles, junto a una libreta: pedir presupuesto de una traducción jurada",
    // IMPORTANTE: El contenido en HTML va entre backticks ( ` ... ` )
    html: `
      <p>Para preparar un <strong>presupuesto cerrado</strong>, envíanos:</p>
      <ol>
        <li>Escaneos o fotos legibles de <em>todo</em> el documento (anverso y reverso si procede).</li>
        <li>Idioma de origen y destino (p. ej., español → inglés).</li>
        <li>Uso/destino (universidad, registro civil, consulado, empresa...).</li>
        <li>Preferencia de entrega: <strong>PDF</strong> o <strong>papel</strong>.</li>
        <li>Plazo deseado, si es urgente.</li>
      </ol>

      <p>Con eso te respondemos con <strong>precio</strong> y <strong>plazo</strong> orientativo (en el día para documentos de hasta 10 páginas).</p>

      <p>¿No sabes por dónde empezar? Consulta nuestro <a href="/documentos">catálogo de documentos</a> con los precios más habituales.</p>

      <p>
        Contacto:
        <a href="mailto:info@juradaexpress.es">info@juradaexpress.es</a> ·
        WhatsApp <a href="https://wa.me/34685891214">685 891 214</a>
      </p>
    `,
  },

  // Añade estos 3 objetos dentro del array "posts" en content/posts.js
// (justo debajo del post existente "como-pedir-presupuesto-rapido",
// antes del comentario "// Puedes duplicar este objeto...")
  {
    slug: "cuanto-cuesta-traducir-titulo-universitario",
    title: "¿Cuánto cuesta traducir un título universitario? Guía de precios 2026",
    excerpt:
      "Precio real de la traducción jurada de un título universitario o expediente académico: de qué depende, plazos y cómo ahorrar.",
    date: "2026-06-10",
    updated: "2026-06-10",
    author: "Elena Peñaranda Ortega",
    tags: ["academico", "precios"],
    readingTime: "5 min",
    image: "/fotos/blog/cuanto-cuesta-traducir-titulo-universitario.webp",
    alt: "Graduada con toga que sostiene el birrete y el título universitario enrollado, listo para su traducción jurada",
    html: `
      <p>Si necesitas presentar tu título universitario ante una universidad extranjera, un colegio profesional o un organismo de homologación, necesitarás una <a href="/traduccion-jurada-titulo-universitario"><strong>traducción jurada</strong></a>, no una traducción normal. Esto es lo que debes saber antes de pedir presupuesto.</p>
      <h2>¿De qué depende el precio?</h2>
      <ul>
        <li><strong>Extensión del documento:</strong> un título universitario simple (una página) cuesta menos que un expediente académico completo con notas de varios cursos.</li>
        <li><strong>Complejidad del contenido:</strong> nombres de asignaturas, calificaciones y terminología académica específica pueden requerir más tiempo de traducción.</li>
        <li><strong>Idioma:</strong> en la combinación español-inglés, al haber muchos traductores jurados acreditados, los precios suelen ser más ajustados que en idiomas menos comunes.</li>
        <li><strong>Plazo y urgencia:</strong> hasta 10 páginas, en el día y sin recargo; de 11 a 30 páginas, en 24 horas; expedientes más largos, en la fecha que te confirmo por escrito. Si lo necesitas antes, según el volumen puede llevar un recargo de urgencia de hasta el 30 %, a consultar.</li>
      </ul>
      <h2>Precio orientativo</h2>
      <p>Para un título universitario estándar (una página), el precio habitual se sitúa entre <strong>45€ y 60€</strong>. Si necesitas también el expediente académico completo con todas las asignaturas, el precio depende del número de páginas y se calcula con presupuesto cerrado tras ver el documento.</p>
      <h2>¿Necesito apostillar el título antes de traducirlo?</h2>
      <p>Depende del organismo de destino. Si el título se va a presentar en otro país, normalmente necesitarás la <strong>apostilla de La Haya</strong> en el documento original, tramitada en España (Ministerio de Justicia o el propio centro educativo), antes de enviarlo a traducir. Si tienes dudas sobre si tu caso la necesita, pregúntanos al pedir presupuesto y te orientamos sin compromiso.</p>
      <h2>¿Cómo pido presupuesto?</h2>
      <p>Envía una foto o escaneo legible de tu título (y expediente, si lo necesitas) por WhatsApp o email, indicando para qué organismo lo necesitas. En unas horas recibirás un precio cerrado y el plazo real de entrega.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20quiero%20presupuesto%20para%20traducir%20mi%20t%C3%ADtulo%20universitario">Pide presupuesto por WhatsApp</a>
        o escribe a
        <a href="mailto:info@juradaexpress.es">info@juradaexpress.es</a>.
      </p>
    `,
  },

  {
    slug: "que-es-la-apostilla-de-la-haya",
    title: "¿Qué es la apostilla de La Haya y cuándo la necesitas?",
    excerpt:
      "Explicación sencilla de la apostilla: qué es, cuándo hace falta antes de una traducción jurada y dónde se tramita.",
    date: "2026-06-24",
    updated: "2026-06-24",
    author: "Elena Peñaranda Ortega",
    tags: ["apostilla", "consejos"],
    readingTime: "4 min",
    image: "/fotos/blog/que-es-la-apostilla-de-la-haya.webp",
    alt: "Sellos de lacre y un tampón sobre un sobre azul, como los sellos que legalizan un documento con la apostilla de La Haya",
    html: `
      <p>Es una de las dudas más frecuentes antes de encargar una traducción jurada: <em>"¿tengo que apostillar mi documento antes o no?"</em>. Aquí te lo explico de forma sencilla.</p>
      <h2>¿Qué es la apostilla?</h2>
      <p>La apostilla de La Haya es un sello o certificado oficial que confirma que un documento público (certificado de nacimiento, título universitario, antecedentes penales, etc.) es auténtico, para que tenga validez legal en otro país. Es un trámite <strong>distinto e independiente</strong> de la traducción jurada.</p>
      <h2>¿Se apostilla antes o después de traducir?</h2>
      <p>Siempre <strong>antes</strong>. La apostilla se coloca sobre el documento original, en el país donde se emitió. Una vez apostillado, se traduce el documento completo, incluyendo el texto de la propia apostilla.</p>
      <h2>¿Todos los documentos necesitan apostilla?</h2>
      <p>No. Depende de dos factores:</p>
      <ul>
        <li><strong>El país de origen del documento</strong>: solo aplica entre países firmantes del Convenio de La Haya de 1961 (la mayoría de países de Europa, América y muchos más, pero no todos).</li>
        <li><strong>Documentos de países de la Unión Europea</strong>: desde el Reglamento UE 2016/1191, muchos documentos públicos entre países de la UE ya no requieren apostilla.</li>
        <li><strong>El organismo de destino</strong>: algunos organismos españoles no la exigen para determinados trámites. Ante la duda, pregunta directamente al organismo que te pide la traducción.</li>
      </ul>
      <h2>¿Dónde se tramita?</h2>
      <p>Siempre en el país donde se emitió el documento original, no en España (salvo que el documento sea español y vaya a usarse en el extranjero, en cuyo caso se tramita aquí). No es un servicio que gestionemos directamente, pero si tienes dudas sobre tu caso concreto, pregúntanos al pedir presupuesto y te orientamos.</p>
      <h2>Resumen rápido</h2>
      <ol>
        <li>Consigue el documento original.</li>
        <li>Si aplica, apostíllalo en el país de origen.</li>
        <li>Envíanoslo (ya apostillado si corresponde) para la traducción jurada.</li>
      </ol>
      <p>Si tu documento (partida de nacimiento, título universitario, certificado de penales…) ya está apostillado, consulta nuestro <a href="/documentos">catálogo de documentos</a> para ver precios y pedir presupuesto.</p>
      <p>
        ¿Tienes dudas sobre tu caso concreto? Escríbenos por
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20tengo%20una%20duda%20sobre%20la%20apostilla">WhatsApp</a>
        y te orientamos sin compromiso.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-vs-traduccion-certificada",
    title: "Traducción jurada vs. traducción certificada: diferencias que debes conocer",
    excerpt:
      "No son lo mismo. Te explico la diferencia entre traducción jurada, certificada y simple, y cuál necesitas según tu trámite.",
    date: "2026-07-08",
    updated: "2026-07-08",
    author: "Elena Peñaranda Ortega",
    tags: ["validez", "consejos"],
    readingTime: "4 min",
    image: "/fotos/blog/traduccion-jurada-vs-traduccion-certificada.webp",
    alt: "Diccionario bilingüe abierto sobre un mapa de Inglaterra: traducción jurada y traducción certificada",
    html: `
      <p>Es habitual confundir estos términos, y elegir el tipo equivocado puede hacer que un organismo rechace tu documento. Aquí tienes la diferencia clara.</p>
      <h2>Traducción jurada</h2>
      <p>Es la única con <strong>validez legal oficial</strong> en España. Solo puede realizarla un traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores, Unión Europea y Cooperación (MAEC). Va firmada y sellada, y el traductor certifica bajo su responsabilidad que la traducción es fiel al original. Es la que exigen organismos oficiales: registros civiles, universidades, notarías, juzgados, consulados, etc. Más info sobre su <a href="/traduccion-jurada-validez-oficial">validez ante organismos oficiales, universidades y consulados</a>.</p>
      <h2>Traducción certificada</h2>
      <p>Es un término que se usa más en el ámbito anglosajón (EE.UU., Reino Unido) y no siempre equivale legalmente a la traducción jurada española. En muchos países no existe la figura del "traductor jurado" como tal, y una traducción certificada es simplemente una traducción acompañada de una declaración firmada por el traductor. <strong>Importante:</strong> si el organismo español te pide "traducción jurada", una traducción certificada de otro país normalmente no es suficiente.</p>
      <h2>Traducción simple (no oficial)</h2>
      <p>Cualquier traductor profesional puede hacerla, sin necesidad de acreditación oficial. Válida para uso informativo, webs, documentos internos de empresa, currículums, etc. <strong>Nunca</strong> válida para trámites oficiales.</p>
      <h2>¿Cómo sé cuál necesito?</h2>
      <p>La forma más fiable es preguntar directamente al organismo que te pide el documento: <em>"¿necesito que sea una traducción jurada oficial?"</em>. Si la respuesta es sí, necesitas un traductor-intérprete jurado nombrado por el MAEC — puedes comprobar cualquier acreditación (incluida la mía) en el <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Traductores-Interpretes-Jurados.aspx" target="_blank" rel="noopener noreferrer">buscador oficial del Ministerio</a>.</p>
      <p>
        Si tienes dudas sobre tu documento concreto, escríbenos por
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20tengo%20una%20duda%20sobre%20qu%C3%A9%20tipo%20de%20traducci%C3%B3n%20necesito">WhatsApp</a>
        y te lo confirmamos antes de que pidas presupuesto.
      </p>
    `,
  },

  {
    slug: "homologacion-titulo-universitario-extranjero-espana",
    title: "Homologar un título universitario extranjero en España: qué traducir y cómo",
    excerpt:
      "Guía práctica sobre la homologación de títulos extranjeros en España: qué documentos necesitas traducir de forma jurada y en qué orden.",
    date: "2026-07-22",
    updated: "2026-07-22",
    author: "Elena Peñaranda Ortega",
    tags: ["academico", "apostilla"],
    readingTime: "5 min",
    image: "/fotos/blog/homologacion-titulo-universitario-extranjero-espana.webp",
    alt: "Claustro de piedra de una universidad histórica española, destino de quien homologa un título universitario extranjero",
    html: `
      <p>Si estudiaste fuera de España y quieres que tu título tenga validez aquí (para trabajar, opositar o seguir estudiando), necesitas pasar por el proceso de <strong>homologación o equivalencia</strong> del Ministerio de Educación. La traducción jurada es un paso obligatorio dentro de ese proceso.</p>

      <h2>¿Qué documentos suelen pedir traducidos?</h2>
      <ul>
        <li><a href="/traduccion-jurada-titulo-universitario">Título universitario original</a></li>
        <li>Certificado académico oficial con las asignaturas cursadas y calificaciones</li>
        <li>En algunos casos, el plan de estudios o programa de la titulación</li>
      </ul>
      <p>Cada uno debe traducirse de forma jurada, es decir, firmada y sellada por un traductor-intérprete jurado acreditado por el MAEC — no vale una traducción simple ni la que a veces facilita la propia universidad extranjera.</p>

      <h2>¿En qué orden se hacen los trámites?</h2>
      <ol>
        <li><strong>Legalización o apostilla</strong> del documento original en el país donde se emitió (salvo excepciones dentro de la UE).</li>
        <li><strong>Traducción jurada</strong> de cada documento ya apostillado, incluyendo el texto de la apostilla.</li>
        <li><strong>Presentación</strong> de toda la documentación en la sede electrónica del Ministerio de Educación, Formación Profesional y Deportes, o en registro presencial.</li>
      </ol>

      <h2>Errores comunes que retrasan el trámite</h2>
      <ul>
        <li>Traducir el documento antes de apostillarlo (hay que traducir también el sello de la apostilla, así que si se hace al revés, hay que volver a traducir).</li>
        <li>Presentar una traducción sin firma ni sello del traductor jurado.</li>
        <li>Faltar el certificado académico completo y presentar solo el título.</li>
      </ul>

      <h2>¿Cuánto se tarda en traducir estos documentos?</h2>
      <p>Con el documento ya apostillado y en buena calidad de escaneo, la entrega es <strong>en el día para documentos de hasta 10 páginas</strong>. Si el expediente académico es más extenso (varios cursos con muchas asignaturas), lo tienes en 24 horas.</p>

      <p>
        ¿Tienes tus documentos listos y quieres presupuesto? Escríbenos por
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20necesito%20traducir%20documentos%20para%20homologar%20mi%20t%C3%ADtulo">WhatsApp</a>
        indicando qué documentos necesitas traducir.
      </p>
    `,
  },

  {
    slug: "documentos-traducidos-nacionalidad-espanola-residencia",
    title: "Nacionalidad española por residencia: qué documentos necesitas traducir",
    excerpt:
      "Lista de los documentos que suelen requerir traducción jurada al pedir la nacionalidad española por residencia.",
    date: "2026-08-05",
    updated: "2026-08-05",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "apostilla"],
    readingTime: "5 min",
    image: "/fotos/blog/documentos-traducidos-nacionalidad-espanola-residencia.webp",
    alt: "Fachada del Palacio de Cibeles en Madrid con la bandera española, para ilustrar los documentos de la nacionalidad española por residencia",
    html: `
      <p>El expediente de nacionalidad española por residencia exige aportar varios documentos del país de origen, y si no están en español, deben acompañarse de su <strong>traducción jurada</strong>. Esto es lo que normalmente se pide traducido.</p>

      <h2>Documentos que suelen necesitar traducción</h2>
      <ul>
        <li><a href="/traduccion-jurada-partida-nacimiento">Certificado de nacimiento</a> (literal, actualizado)</li>
        <li><a href="/traduccion-jurada-certificado-penales">Certificado de antecedentes penales</a> del país de origen (y de cualquier otro país donde se haya residido en los últimos 5 años)</li>
        <li>Certificado de matrimonio, si aplica</li>
        <li>Libro de familia o certificado de estado civil</li>
        <li>Certificado de empadronamiento histórico, si se emitió en otro idioma</li>
      </ul>

      <h2>Un detalle importante: la vigencia</h2>
      <p>Muchos organismos exigen que ciertos certificados (especialmente el de antecedentes penales) tengan una <strong>antigüedad máxima</strong>, normalmente 3 o 6 meses desde su emisión, y a veces también desde la traducción. Si tu documento es antiguo, infórmate antes de traducirlo para no tener que repetir el trámite.</p>

      <h2>¿Hace falta apostilla?</h2>
      <p>En la mayoría de los casos sí, salvo que el documento venga de un país de la Unión Europea acogido al Reglamento UE 2016/1191, que exime de apostilla para determinados documentos públicos entre países miembros. Si tienes dudas sobre tu país concreto, pregúntanos al enviarnos el documento.</p>

      <h2>Consejo práctico</h2>
      <p>Reúne y apostilla todos los documentos antes de empezar a traducir, en vez de ir traduciendo uno a uno según te los van pidiendo — así ahorras tiempo y evitas pagar varios envíos sueltos.</p>

      <p>
        Envíanos tus documentos y te decimos exactamente qué necesita traducción y el precio cerrado:
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20estoy%20tramitando%20la%20nacionalidad%20espa%C3%B1ola%20y%20necesito%20traducir%20documentos">escríbenos por WhatsApp</a>.
      </p>
    `,
  },

  {
    slug: "como-escanear-bien-documentos-con-el-movil",
    title: "Cómo escanear correctamente tus documentos con el móvil (para que no te los rechacen)",
    excerpt:
      "Consejos prácticos para fotografiar o escanear tus documentos con el móvil antes de enviarlos a traducir, y evitar retrasos.",
    date: "2026-08-12",
    updated: "2026-08-12",
    author: "Elena Peñaranda Ortega",
    tags: ["consejos"],
    readingTime: "3 min",
    image: "/fotos/blog/como-escanear-bien-documentos-con-el-movil.webp",
    alt: "Manos que colocan una hoja sobre una mesa oscura junto a un móvil con la cámara abierta para escanear el documento",
    html: `
      <p>Un escaneo o foto de mala calidad es la causa más frecuente de retraso al pedir una traducción jurada: si el traductor no puede leer un dato con total claridad, tiene que pararse a confirmarlo contigo. Con estos consejos lo evitas.</p>

      <h2>1. Usa una app de escaneo, no la cámara normal</h2>
      <p>Las apps de escaneo (como Adobe Scan, Google Drive o el propio escáner del iPhone en Notas) enderezan la imagen, ajustan el contraste y suelen convertir directamente a PDF. Se nota mucho la diferencia frente a una foto suelta.</p>

      <h2>2. Buena luz, sin sombras ni reflejos</h2>
      <p>Evita hacer la foto con luz directa que genere reflejos sobre el papel (frecuente en documentos plastificados como el DNI). La luz natural indirecta, de día, suele dar el mejor resultado.</p>

      <h2>3. Documento completo, sin cortar bordes</h2>
      <p>Asegúrate de que se ve el documento entero, incluyendo sellos, márgenes y cualquier anotación al borde — a veces ahí hay información relevante (números de registro, fechas) que también hay que traducir.</p>

      <h2>4. Un archivo por documento</h2>
      <p>Si tienes varias páginas de un mismo documento (por ejemplo, un expediente académico), únelas en un solo PDF en el orden correcto, en vez de enviar varias fotos sueltas y desordenadas.</p>

      <h2>5. Revisa que se lea todo antes de enviarlo</h2>
      <p>Antes de enviarlo, amplía la imagen en tu propio móvil y comprueba que puedes leer perfectamente los nombres propios, fechas y números — si tú no lo lees bien, nosotros tampoco podremos.</p>

      <p>Cuando tengas tu escaneo listo, consulta nuestro <a href="/documentos">catálogo de documentos</a> para ver precios y enviarlo directamente.</p>

      <p>
        Si tienes dudas sobre si tu escaneo vale, envíanoslo igualmente por
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20tengo%20una%20duda%20sobre%20la%20calidad%20de%20mi%20escaneo">WhatsApp</a>
        y te decimos si hace falta repetirlo antes de seguir.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-tramites-extranjeria",
    title: "Traducción jurada para trámites de extranjería: arraigo, reagrupación y más",
    excerpt:
      "Qué documentos necesitas traducir de forma jurada para arraigo, reagrupación familiar y otros trámites de extranjería habituales.",
    date: "2026-08-13",
    updated: "2026-08-13",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria"],
    readingTime: "4 min",
    image: "/fotos/blog/traduccion-jurada-tramites-extranjeria.webp",
    alt: "Pasaporte abierto con las páginas llenas de sellos de entrada y salida, como los que acompañan a un trámite de extranjería",
    html: `
      <p>Los trámites de extranjería (arraigo, reagrupación familiar, renovaciones, tarjeta comunitaria de familiar) suelen requerir documentación del país de origen, que debe presentarse traducida de forma jurada al español.</p>

      <h2>Arraigo social, laboral o familiar</h2>
      <p>Dependiendo del tipo de arraigo, es habitual necesitar traducción de:</p>
      <ul>
        <li><a href="/traduccion-jurada-partida-nacimiento">Certificado de nacimiento</a></li>
        <li><a href="/traduccion-jurada-certificado-penales">Certificado de antecedentes penales</a> del país de origen</li>
        <li><a href="/traduccion-jurada-titulo-universitario">Título académico o certificados de formación</a>, si se aportan como mérito</li>
      </ul>

      <h2>Reagrupación familiar</h2>
      <p>Además de los certificados de nacimiento de los familiares a reagrupar, suele pedirse:</p>
      <ul>
        <li>Certificado de matrimonio (si se reagrupa a cónyuge)</li>
        <li>Libro de familia o documento equivalente que acredite el vínculo</li>
        <li>Certificados de convivencia previa, si el organismo de destino los exige</li>
      </ul>

      <h2>Un aviso importante sobre los plazos</h2>
      <p>Los expedientes de extranjería suelen tener plazos ajustados para subsanar documentación. Si te piden una traducción jurada con poco margen, dínoslo al pedir presupuesto — entregamos en el día los documentos de hasta 10 páginas, y si es realmente urgente, intentamos ajustarnos siempre que sea posible.</p>

      <h2>¿Y si el documento está dañado o es una copia?</h2>
      <p>Podemos traducir a partir de una fotocopia o escaneo, pero el traductor debe hacer constar en la traducción que se ha trabajado a partir de una copia y no del original. Si el organismo exige expresamente el original, tenlo en cuenta antes de presentar el expediente.</p>

      <p>
        Cuéntanos tu caso concreto por
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20tengo%20un%20tr%C3%A1mite%20de%20extranjer%C3%ADa%20y%20necesito%20traducir%20documentos">WhatsApp</a>
        y te decimos exactamente qué necesitas y el plazo real.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-permiso-conducir",
    title: "Traducción jurada del permiso de conducir: cuándo hace falta y cuánto cuesta",
    excerpt:
      "Canje del permiso británico en la DGT tras el Brexit: cuándo te pedirán traducción jurada del carnet de conducir, precio desde 40 € y entrega en el día.",
    date: "2026-08-04",
    updated: "2026-08-04",
    author: "Elena Peñaranda Ortega",
    tags: ["conducir", "reino-unido", "precios"],
    readingTime: "5 min",
    image: "/fotos/blog/traduccion-jurada-permiso-conducir.webp",
    alt: "Mano al volante de un coche en una carretera recta y despejada, para el canje del permiso de conducir extranjero",
    html: `
      <p>Desde el acuerdo posterior al Brexit, los residentes británicos en España pueden <strong>canjear su permiso de conducir en la DGT</strong> sin repetir el examen. La noticia corrió rápido; lo que corre menos es la letra pequeña del expediente, y ahí es donde aparece la traducción jurada del carnet de conducir. Te cuento cuándo hace falta, cuánto cuesta y cómo evitar el error más común.</p>

      <h2>¿La DGT me va a pedir la traducción del permiso?</h2>
      <p>No siempre, y por eso conviene entender el porqué. El permiso de conducir británico es un documento bastante estandarizado, con códigos europeos que la DGT reconoce. Pero el expediente de canje no se compone solo del carnet: según tu caso, Tráfico puede pedirte <strong>certificados de la DVLA</strong> — el llamado <em>check code</em>, cartas sobre tu <em>entitlement</em> o la confirmación de que el permiso sigue vigente — y esos documentos llegan en inglés y sin formato estándar. Es ahí donde entra la <a href="/traduccion-jurada-permiso-conducir">traducción jurada</a>: da fe oficial de lo que dice el documento, con firma y sello de traductora nombrada por el MAEC.</p>
      <p>Mi consejo práctico: cuando pidas tu cita en la DGT, revisa la lista exacta de documentos que te indican. Si en ella aparece cualquier papel de la DVLA o el propio permiso "con traducción", ya sabes lo que toca — y si tienes dudas con la lista delante, mándamela por WhatsApp y te digo en minutos qué se traduce y qué no.</p>

      <h2>¿Cuánto cuesta y cuánto se tarda?</h2>
      <p>El permiso de conducir es de los documentos más breves que existen, y el precio lo refleja: <strong>desde 40 €</strong>, con entrega <strong>en el día</strong>. Los certificados de la DVLA cuentan como documento aparte, también breve. Recibes un PDF firmado digitalmente, válido para presentarlo telemáticamente, y el papel por mensajería si tu oficina lo pide.</p>

      <h2>¿Necesita apostilla?</h2>
      <p>Normalmente <strong>no</strong>. La DGT no suele exigir apostilla ni para el permiso ni para los certificados de la DVLA, a diferencia de lo que pasa con los <a href="/traduccion-jurada-certificado-penales">antecedentes penales</a> en los trámites de extranjería. Si tu oficina concreta la pidiera — pasa muy de tarde en tarde —, la apostilla viene en el mismo documento y la traduzco sin coste adicional.</p>

      <h2>¿Qué pasa si dejé pasar el plazo de canje?</h2>
      <p>Los plazos del acuerdo y sus prórrogas los fija la DGT, no la traducción: la traducción jurada no caduca, así que puedes prepararla cuando quieras. Si tu situación se ha complicado (permiso caducado, cambio de residencia, permisos de otros países anglófonos), el expediente puede requerir más documentos — certificados de residencia, historiales de la DVLA — y todos se traducen con el mismo formato y la misma validez.</p>

      <h2>Cómo pedirlo sin equivocarte</h2>
      <ol>
        <li>Haz una <strong>foto nítida del permiso por las dos caras</strong> (o descarga el PDF de la DVLA).</li>
        <li>Envíamela por WhatsApp o email junto con la lista de requisitos de tu cita, si la tienes.</li>
        <li>Te confirmo qué documentos necesitan traducción, el precio cerrado y el plazo — en menos de 2 horas.</li>
      </ol>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20necesito%20traducir%20mi%20permiso%20de%20conducir%20para%20el%20canje%20en%20la%20DGT">Pide presupuesto por WhatsApp</a>
        o consulta la <a href="/traduccion-jurada-permiso-conducir">ficha del permiso de conducir</a> con precios y plazos.
      </p>
    `,
  },

  {
    slug: "documentos-para-casarse-en-espana-con-extranjero",
    metaDescription:
      "Documentos para casarse en España con un extranjero: qué pide el Registro Civil, qué lleva traducción jurada y por qué importa la vigencia de 3-6 meses.",
    title: "Casarse en España con un ciudadano extranjero: documentos que necesitan traducción jurada",
    excerpt:
      "Certificado de nacimiento, capacidad matrimonial, penales y empadronamiento: qué pide el Registro Civil, qué se traduce y por qué la vigencia de 3-6 meses importa tanto.",
    date: "2026-08-18",
    updated: "2026-08-18",
    author: "Elena Peñaranda Ortega",
    tags: ["matrimonio", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/documentos-para-casarse-en-espana-con-extranjero.webp",
    alt: "Dos alianzas de oro sobre la entrada «marriage» de un diccionario inglés, para el expediente matrimonial en el Registro Civil",
    html: `
      <p>Preparar una boda ya da trabajo; preparar el <strong>expediente matrimonial</strong> cuando uno de los dos es extranjero, más. La buena noticia: la lista de documentos es corta y siempre parecida. La mala: casi todos caducan, y pedir las cosas en el orden equivocado obliga a empezar de nuevo. Esto es lo que el Registro Civil te va a pedir y cómo organizarlo bien a la primera.</p>

      <h2>¿Qué documentos pide el Registro Civil?</h2>
      <p>Para el cónyuge extranjero, el expediente incluye normalmente:</p>
      <ul>
        <li><strong><a href="/traduccion-jurada-partida-nacimiento">Certificado de nacimiento</a></strong> reciente, expedido por su país de origen.</li>
        <li><strong>Certificado de capacidad matrimonial</strong> o de soltería — en Reino Unido, el <em>Certificate of No Impediment (CNI)</em>. Si hay un divorcio previo, también la sentencia.</li>
        <li><strong><a href="/traduccion-jurada-certificado-penales">Certificado de antecedentes penales</a></strong>, según el Registro y la nacionalidad.</li>
        <li><strong>Empadronamiento</strong> de los dos, que acredita el domicilio (este es español y no se traduce).</li>
      </ul>
      <p>Todos los documentos extranjeros deben presentarse con su <strong>traducción jurada</strong> al español, firmada y sellada por traductor nombrado por el MAEC.</p>

      <h2>¿Se apostillan antes o después de traducir?</h2>
      <p>Siempre <strong>antes</strong>. El certificado se apostilla en el país que lo emitió y después se traduce todo junto, apostilla incluida. En el caso británico: el certificado de nacimiento del GRO y el CNI se apostillan en la <em>Legalisation Office</em>; una vez en tu correo, me los envías escaneados y te los devuelvo traducidos en el día (hasta 10 páginas).</p>

      <h2>¿Por qué importa tanto la vigencia de 3-6 meses?</h2>
      <p>Es el error que más expedientes retrasa. La mayoría de Registros Civiles exigen que los certificados extranjeros tengan <strong>menos de 3 a 6 meses</strong> en el momento de presentarlos (cada Registro fija su criterio — confírmalo en el tuyo). Como el expediente matrimonial tarda en tramitarse, el orden correcto es: pregunta primero en tu Registro qué vigencia aplican, pide los certificados cuando ya tengas fecha para iniciar el expediente, apostíllalos y tradúcelos entonces. La traducción no caduca, pero de nada sirve traducir en enero un certificado que presentarás en junio.</p>

      <h2>¿Y si nos casamos por lo civil fuera y luego lo inscribimos en España?</h2>
      <p>Es la otra ruta habitual: matrimonio celebrado en el extranjero e inscripción posterior en el Registro Civil español (o en el consulado). En ese caso el documento clave es el <a href="/traduccion-jurada-certificado-matrimonio">certificado de matrimonio</a> extranjero, apostillado y con traducción jurada, junto con los certificados de nacimiento. El proceso de traducción es idéntico.</p>

      <h2>Cómo lo organizo yo con las parejas</h2>
      <ol>
        <li>Me envías por WhatsApp la lista que te ha dado tu Registro Civil.</li>
        <li>Te confirmo qué documentos necesitan traducción y cuáles apostilla, con precio cerrado del conjunto.</li>
        <li>Cuando llegan los certificados, los traduzco todos a la vez: mismo formato, mismos nombres, cero incoherencias.</li>
      </ol>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20nos%20casamos%20en%20Espa%C3%B1a%20y%20necesitamos%20traducci%C3%B3n%20jurada%20de%20los%20documentos">Cuéntame tu caso por WhatsApp</a>
        y te digo exactamente qué traducir — sin compromiso y con respuesta en menos de 2 horas.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-visado-reino-unido",
    metaDescription:
      "Traducción para visados del Reino Unido: qué exige el UKVI, cuándo compensa la jurada y qué se traduce para el settled status y la nacionalidad británica.",
    translationOf: "sworn-translation-uk-home-office-visas-settled-status-citizenship",
    title: "Traducción jurada para el Home Office: visados, settled status y nacionalidad británica",
    excerpt:
      "El Home Office acepta traducciones certificadas y no exige juradas: qué requisitos pide el UKVI, cuándo compensa la traducción jurada española y qué documentos se traducen para un visado, el EU Settlement Scheme (settled status) y la nacionalidad británica. Precios reales.",
    date: "2026-08-24",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["reino-unido", "extranjeria", "validez"],
    readingTime: "9 min",
    image: "/fotos/blog/traduccion-jurada-visado-reino-unido.webp",
    alt: "Torre Victoria del Palacio de Westminster en Londres, para la traducción jurada de documentos ante el Home Office",
    html: `
      <p>El Home Office <strong>no exige traducción jurada</strong>: pide una <em>certified translation</em>, es decir, una traducción completa acompañada de la confirmación del traductor de que es fiel al original, con su nombre, firma, fecha y datos de contacto. La traducción jurada española cumple esos requisitos y va más allá, porque la firma una traductora nombrada por el Ministerio de Asuntos Exteriores cuyo número puede comprobar cualquier funcionario. Merece la pena elegir la jurada cuando el mismo documento va a servir también en España, cuando lo pide un abogado o un tribunal, o cuando quieres que nadie discuta quién firmó la traducción. Los certificados habituales (nacimiento, matrimonio, antecedentes penales) cuestan <strong>desde ${MIN_PRICE} €</strong> y se entregan en el día (hasta 10 páginas). Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y en esta guía te cuento qué documentos españoles se traducen para un visado, para el <em>settled status</em> y para la nacionalidad británica, y cuándo basta con la certificada.</p>

      <h2>Qué exige exactamente el Home Office en una traducción</h2>
      <p>Las guías de <strong>UK Visas and Immigration (UKVI)</strong> repiten la misma regla para todos los trámites: cualquier documento que no esté en inglés o galés debe ir acompañado de una traducción completa que incluya:</p>
      <ul>
        <li>la <strong>confirmación del traductor</strong> de que es una traducción fiel del documento original;</li>
        <li>la <strong>fecha</strong> de la traducción;</li>
        <li>el <strong>nombre completo y la firma</strong> del traductor;</li>
        <li>sus <strong>datos de contacto</strong> (o los de la empresa de traducción).</li>
      </ul>
      <p>No hay una lista de traductores «autorizados» por el Reino Unido ni un sello obligatorio: la responsabilidad recae en quien firma. Por eso vale una traducción certificada de cualquier traductor profesional. Tampoco piden, como regla general, <a href="/blog/que-es-la-apostilla-de-la-haya">apostilla</a>: el Home Office trabaja sobre copias digitales subidas a la plataforma de solicitud.</p>

      <h2>Jurada o certificada: cuándo conviene cada una</h2>
      <p>Hago las dos. La <strong>certificada</strong> lleva mi declaración de fidelidad, fecha, firma y datos de contacto, exactamente lo que pide el UKVI. La <strong>jurada</strong> lleva, además, la certificación con la fórmula oficial, mi sello con el nº 7310 del MAEC y la copia sellada del original, y tiene validez legal en España. Esta es la regla que aplico con mis clientes:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Situación</th><th>Qué conviene</th><th>Por qué</th></tr></thead>
        <tbody>
          <tr><td>El documento solo se usará en el Reino Unido (extractos, nóminas, cartas)</td><td>Certificada</td><td>Cumple el requisito del UKVI y no necesitas más</td></tr>
          <tr><td>Certificados del Registro Civil (nacimiento, matrimonio, pareja de hecho)</td><td>Jurada</td><td>Los reutilizarás: consulado, Registro Civil, herencias, otro visado. Una sola traducción vale para todo</td></tr>
          <tr><td>Antecedentes penales, sentencias, resoluciones judiciales</td><td>Jurada</td><td>Un documento judicial traducido por un traductor con nombramiento oficial no se cuestiona</td></tr>
          <tr><td>Un solicitor, tribunal o empleador pide «sworn» u «official translation»</td><td>Jurada</td><td>Es lo que están describiendo; te ahorras una segunda traducción</td></tr>
          <tr><td>Documentos que también irán a una autoridad española</td><td>Jurada</td><td>En España solo vale la jurada</td></tr>
          <tr><td>Recurso o reconsideración de una denegación</td><td>Jurada</td><td>Tu abogado querrá una traducción que nadie pueda discutir</td></tr>
        </tbody>
      </table></div>
      <p>Te digo cuál te conviene cuando veo los documentos, antes de cobrar, y en el presupuesto va por escrito qué recibes. La diferencia entre las dos figuras la explico a fondo en <a href="/blog/traduccion-jurada-vs-traduccion-certificada">traducción jurada frente a traducción certificada</a>.</p>

      <h2>Visados: qué documentos españoles se traducen</h2>
      <p>Los ciudadanos españoles no necesitan visado para visitar el Reino Unido (desde abril de 2025 basta la <strong>ETA</strong>, la autorización electrónica de viaje), pero sí para vivir, trabajar o estudiar. Estos son los expedientes que más traduzco:</p>
      <ul>
        <li><strong>Skilled Worker (trabajo cualificado).</strong> Para puestos en sanidad, educación y servicios sociales el Home Office exige un <a href="/traduccion-jurada-certificado-penales">certificado de antecedentes penales</a> de cada país en el que hayas vivido más de doce meses en los últimos diez años: el español lo expide el Ministerio de Justicia y se traduce (<strong>${eur("antecedentes-penales")}</strong>). Si tu <em>Certificate of Sponsorship</em> menciona una titulación, también el <a href="/traduccion-jurada-titulo-universitario">título universitario</a> (<strong>${eur("titulo-universitario")}</strong>).</li>
        <li><strong>Visado de familiar o pareja (Family visa).</strong> El <a href="/traduccion-jurada-certificado-matrimonio">certificado de matrimonio</a> (<strong>${eur("certificado-matrimonio")}</strong>) o la inscripción como pareja de hecho, las <a href="/traduccion-jurada-partida-nacimiento">partidas de nacimiento</a> de los hijos (<strong>${eur("partida-nacimiento")}</strong> cada una) y, para el requisito económico, <a href="/traduccion-jurada-certificado-empresa">nóminas, certificado de empresa</a> (<strong>${eur("certificado-empresa")}</strong>), contrato de trabajo y extractos bancarios si están en español. El umbral de ingresos vigente lo fija el Home Office; tu abogado o la guía oficial te dirán cuál te aplica.</li>
        <li><strong>Visado de estudiante.</strong> Título, expediente y justificantes económicos: lo detallo en <a href="/blog/estudiar-en-reino-unido-traduccion-expediente">estudiar en Reino Unido: qué documentos necesitas traducir</a>.</li>
        <li><strong>Hijos y dependientes.</strong> Partida de nacimiento, sentencia de custodia o consentimiento del otro progenitor si viaja uno solo.</li>
      </ul>

      <h2>EU Settlement Scheme: settled y pre-settled status</h2>
      <p>El plazo general del <em>EU Settlement Scheme</em> terminó el 30 de junio de 2021, pero el sistema sigue vivo: se admiten solicitudes tardías con motivos razonables, los <strong>familiares que se reúnen</strong> con un ciudadano de la UE que ya tiene estatus pueden solicitarlo, y quien tiene <em>pre-settled status</em> pasa a <em>settled</em> al cumplir cinco años de residencia continuada. En los dos primeros casos el Home Office pide pruebas de la relación familiar, y ahí aparecen los documentos españoles: el certificado de matrimonio o de pareja de hecho, las partidas de nacimiento y, si la relación tenía que existir antes del 31 de diciembre de 2020, documentos que lo acrediten con fecha. Para el paso de pre-settled a settled las pruebas de residencia suelen ser británicas (nóminas, HMRC, contratos de alquiler) y no se traducen; el Home Office, además, amplía el estatus automáticamente y convierte a <em>settled</em> a quien puede comprobar con sus propios datos.</p>
      <p>Aquí la jurada compensa casi siempre: el certificado de matrimonio que subes al EUSS es el mismo que necesitarás para inscribir el matrimonio en el consulado de España o para una herencia, y una sola traducción jurada te sirve para todos.</p>

      <h2>Nacionalidad británica por naturalización</h2>
      <p>La naturalización (formulario AN) exige, en resumen, cinco años de residencia (tres si estás casado o casada con ciudadano británico), <em>settled status</em> o <em>indefinite leave to remain</em>, el examen <em>Life in the UK</em>, un nivel B1 de inglés y buena conducta. Los documentos que un solicitante español suele tener que traducir son:</p>
      <ul>
        <li>el <strong>certificado de matrimonio</strong> español, si solicitas por la vía del cónyuge;</li>
        <li>las <strong>partidas de nacimiento</strong> de los hijos, si los registras a la vez como ciudadanos británicos (formulario MN1);</li>
        <li>una <strong>partida de nacimiento propia</strong> o un certificado de cambio de nombre, si tus documentos muestran nombres o apellidos distintos (muy habitual con los dos apellidos españoles);</li>
        <li>en algunos casos, la <strong>titulación universitaria</strong> cursada en inglés, para acreditar el idioma sin examen.</li>
      </ul>
      <p>El Home Office no pide certificado de antecedentes penales español para la naturalización: consulta directamente su base de datos y te pide declarar cualquier condena. Un aviso que no es de traducción pero conviene saber: quien adquiere otra nacionalidad viviendo fuera de España puede tener que declarar en el consulado su voluntad de conservar la española; pregúntalo en tu consulado.</p>

      <h2>Tabla resumen: documento, trámite, tipo de traducción y precio</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento español</th><th>Trámite habitual</th><th>Certificada o jurada</th><th>Precio de la jurada</th></tr></thead>
        <tbody>
          <tr><td>Certificado de matrimonio / pareja de hecho</td><td>Family visa, EUSS (familiares), naturalización por cónyuge</td><td>Jurada</td><td>${eur("certificado-matrimonio")}</td></tr>
          <tr><td>Partida de nacimiento</td><td>Hijos dependientes, EUSS, registro de hijos (MN1)</td><td>Jurada</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Certificado de antecedentes penales</td><td>Skilled Worker en sanidad, educación y servicios sociales</td><td>Jurada</td><td>${eur("antecedentes-penales")}</td></tr>
          <tr><td>Título universitario</td><td>Skilled Worker, estudiante, nivel de inglés</td><td>Jurada o certificada</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Nóminas y certificado de empresa</td><td>Requisito económico del Family visa</td><td>Certificada suele bastar</td><td>${eur("certificado-empresa")}</td></tr>
          <tr><td>Extractos bancarios, contratos, cartas</td><td>Requisito económico, alojamiento</td><td>Certificada suele bastar</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
          <tr><td>Sentencias (divorcio, custodia)</td><td>Family visa, hijos</td><td>Jurada</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
        </tbody>
      </table></div>
      <p>Precios del <a href="/precios">catálogo</a> por documento estándar de una página; los documentos largos se presupuestan al verlos. Si me envías el expediente completo, te doy un único precio y una única fecha.</p>

      <h2>Cómo lo hago para que el UKVI no ponga pegas</h2>
      <ol>
        <li><strong>Me envías los documentos escaneados</strong> por WhatsApp, email o el <a href="/documentos">catálogo</a>, completos y legibles.</li>
        <li><strong>Te digo en menos de 2 horas laborables</strong> qué necesita traducción, si te conviene jurada o certificada en cada caso, un precio cerrado y una fecha de entrega por escrito.</li>
        <li><strong>Traduzco y certifico</strong> cada documento con la fórmula que exige el UKVI, mis datos de contacto en la propia certificación y, en la jurada, mi sello y firma electrónica.</li>
        <li><strong>Recibes el PDF firmado</strong> en el día para los certificados breves. Súbelo tal cual a la plataforma del Home Office: reescanearlo rompe la firma electrónica. Si un trámite pide papel, envío el original por mensajería al Reino Unido; el coste del transportista va en el presupuesto.</li>
      </ol>
      <p>Si lo que tienes es un documento británico que necesitas presentar en España (una partida de nacimiento del GRO, un certificado de la policía, un <em>grant of probate</em>), el camino es el inverso y ahí sí es obligatoria la jurada: lo cuento en la guía para <a href="/traduccion-jurada-britanicos-espana">británicos en España</a>. Y si dudas de la validez de una traducción que ya te han entregado, revisa <a href="/blog/como-saber-si-una-traduccion-jurada-es-valida">cómo saber si una traducción jurada es válida</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20preparo%20un%20tr%C3%A1mite%20con%20el%20Home%20Office%20y%20necesito%20traducir%20documentos">Escríbeme por WhatsApp con tu lista de documentos</a>
        y te confirmo qué se traduce, jurada o certificada, precio cerrado y plazo en menos de 2 horas. También puedes ver la página de
        <a href="/traductor-jurado-ingles">traductora jurada de inglés</a>.
      </p>
    `,
    faq: [
      {
        q: "¿El Home Office exige traducción jurada?",
        a: "No. Pide una certified translation: traducción completa con la confirmación del traductor de que es fiel al original, la fecha, su nombre completo, su firma y sus datos de contacto. La traducción jurada española cumple esos requisitos y añade el nombramiento oficial del MAEC.",
      },
      {
        q: "Entonces, ¿cuándo me conviene la jurada en lugar de la certificada?",
        a: "Cuando el documento también va a servir en España (certificados de nacimiento, matrimonio o pareja de hecho), cuando es un documento judicial o de antecedentes penales, cuando un solicitor o tribunal pide una sworn u official translation, o en un recurso. Para extractos bancarios, nóminas o cartas que solo se usan en el Reino Unido, la certificada suele bastar.",
      },
      {
        q: "¿Necesito apostillar los documentos españoles para el Home Office?",
        a: "Como regla general, no. El Home Office trabaja con copias digitales y le basta la traducción. Solo hace falta apostilla si otra autoridad del proceso, por ejemplo un tribunal o un registro británico, la exige expresamente.",
      },
      {
        q: "¿Puedo subir la traducción en PDF con firma electrónica a la plataforma del UKVI?",
        a: "Sí. Sube el PDF exactamente como te lo envío, sin imprimirlo ni reescanearlo, para que la firma electrónica siga siendo verificable. Si un trámite concreto pide papel, te envío el original por mensajería al Reino Unido.",
      },
      {
        q: "¿Cuánto cuesta traducir los documentos para un visado de pareja?",
        a: `El certificado de matrimonio cuesta ${eur("certificado-matrimonio")}, cada partida de nacimiento ${eur("partida-nacimiento")} y el certificado de empresa o nómina ${eur("certificado-empresa")}, con entrega en el día (hasta 10 páginas). Los extractos y contratos se presupuestan al verlos; con el expediente completo te doy un único precio cerrado en menos de 2 horas.`,
      },
    ],
  },

  {
    slug: "estudiar-en-reino-unido-traduccion-expediente",
    metaDescription:
      "Estudiar en Reino Unido: qué documentos españoles piden las universidades y el Home Office para Erasmus, UCAS, máster y visado, y cuáles se traducen.",
    translationOf: "studying-in-the-uk-from-spain-documents-sworn-translation",
    title: "Estudiar en Reino Unido: qué documentos necesitas traducir (Erasmus, grado y máster)",
    excerpt:
      "Qué documentos españoles piden las universidades británicas y el Home Office según tu caso: intercambio o Erasmus, grado por UCAS, máster y visado de estudiante. Cuáles se traducen de forma jurada, cuáles no hace falta traducir y precios reales por documento.",
    date: "2026-09-03",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["academico", "reino-unido", "precios"],
    readingTime: "8 min",
    image: "/fotos/blog/estudiar-en-reino-unido-traduccion-expediente.webp",
    alt: "Edificio de piedra cubierto de hiedra de Christ Church, en Oxford: estudiar en una universidad del Reino Unido",
    html: `
      <p>Para estudiar en el Reino Unido necesitas traducir al inglés, con una <em>certified translation</em>, los documentos académicos y de identidad que estén en español: para un <strong>grado</strong>, el título de Bachiller y las notas de Bachillerato y EBAU; para un <strong>máster</strong>, el <a href="/traduccion-jurada-titulo-universitario">título universitario</a> y el expediente académico; para un <strong>intercambio o Erasmus</strong>, casi nada, porque tu universidad española emite los certificados en inglés; y para el <strong>visado de estudiante</strong>, además, los justificantes económicos si están en español. La traducción jurada española cumple los requisitos británicos de <em>certified translation</em> con holgura. El título universitario cuesta <strong>${eur("titulo-universitario")}</strong> y se entrega en el día; el expediente se presupuesta al verlo. Soy Elena Peñaranda, traductora jurada de inglés nº 7310 del MAEC, y cada verano traduzco expedientes de estudiantes que se van a Reino Unido; esto es lo que les explico antes de empezar.</p>

      <h2>Primero, ¿en qué caso estás?</h2>
      <p>Los cuatro caminos hacia una universidad británica piden documentos distintos, y traducir de más es tan habitual como traducir de menos. Localízate en la tabla y ve al apartado que te corresponde.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Tu caso</th><th>Quién te pide los documentos</th><th>Qué se suele traducir</th><th>Visado</th></tr></thead>
        <tbody>
          <tr><td>Intercambio, Erasmus o convenio bilateral (uno o dos cuatrimestres)</td><td>Tu universidad española y la de acogida</td><td>Normalmente nada: expediente y acuerdo de aprendizaje en inglés</td><td>No, si son menos de 6 meses (solo la ETA); visado de estudiante si son más</td></tr>
          <tr><td>Grado (undergraduate) por UCAS</td><td>Cada universidad, al hacerte la oferta</td><td>Título de Bachiller, notas de Bachillerato y EBAU</td><td>Sí: visado de estudiante</td></tr>
          <tr><td>Máster o doctorado (postgraduate)</td><td>La universidad, en la solicitud y en la matrícula</td><td>Título universitario y expediente académico</td><td>Sí: visado de estudiante</td></tr>
          <tr><td>Curso corto de idioma o verano</td><td>La escuela</td><td>Rara vez algo</td><td>No, hasta 6 meses (ETA)</td></tr>
        </tbody>
      </table></div>

      <h2>Erasmus e intercambios: lo que casi nunca hace falta traducir</h2>
      <p>Desde el Brexit el Reino Unido no forma parte de Erasmus+, así que los intercambios con universidades británicas se hacen mediante <strong>convenios bilaterales</strong> y programas propios de cada universidad; hay un acuerdo político para que el Reino Unido vuelva a asociarse al programa a partir de 2027, pero hasta que exista la convocatoria, quien manda es tu oficina de relaciones internacionales. En cualquiera de esas modalidades la documentación circula entre universidades: el <em>learning agreement</em> se firma en inglés y la certificación académica la emite tu universidad española, casi siempre con versión en inglés. Si tu facultad solo la expide en español, la de acogida te pedirá una traducción, y ahí sí entro yo; pero pregunta antes, porque muchas la sacan bilingüe sin coste.</p>
      <p>Si la estancia es de <strong>menos de seis meses</strong>, entras como visitante: desde abril de 2025 los ciudadanos españoles necesitan la <strong>ETA</strong> (autorización electrónica de viaje), que se pide por internet y no exige traducir nada. Si supera los seis meses, necesitas el visado de estudiante del apartado siguiente aunque sea un intercambio.</p>

      <h2>Grado: título de Bachiller, notas y EBAU</h2>
      <p>La solicitud se presenta por <strong>UCAS</strong> con las notas declaradas por ti; los documentos los pide después <strong>cada universidad</strong>, normalmente al hacerte la oferta condicional y otra vez, ya definitivos, al matricularte. Para un estudiante español lo habitual es:</p>
      <ul>
        <li><strong>Título de Bachiller</strong> (o el resguardo de haberlo solicitado, si aún no lo tienes).</li>
        <li><strong>Certificación académica de Bachillerato</strong>, con las notas de los dos cursos.</li>
        <li><strong>Tarjeta o certificado de calificaciones de la EBAU</strong> (PAU o EvAU según la comunidad), que es lo que convierte la oferta condicional en firme.</li>
        <li>Certificado de inglés (IELTS, Cambridge o el que acepte esa universidad). Ya está en inglés: no se traduce.</li>
      </ul>
      <p>Cada universidad publica sus requisitos de traducción, y todos se parecen: traducción completa, hecha por un traductor profesional, con su nombre, firma, fecha y datos de contacto. La traducción jurada española lleva todo eso y, además, mi nombramiento verificable en el <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">listado del MAEC</a>. Un consejo que ahorra dinero: envía primero solo lo que pida la oferta condicional y deja las notas definitivas de la EBAU para julio; se traducen en el día y no te frenan la matrícula.</p>

      <h2>Máster y doctorado: título y expediente</h2>
      <p>Aquí los dos protagonistas son el <strong><a href="/traduccion-jurada-titulo-universitario">título universitario</a></strong> y el <strong>expediente académico</strong> (la certificación académica personal con todas las asignaturas, créditos y notas). Tres detalles que cambian el presupuesto:</p>
      <ul>
        <li>Si aún no tienes el título físico, sirve el <strong>certificado supletorio</strong> o el resguardo de pago de las tasas: lo traduzco igual y la universidad lo acepta como provisional.</li>
        <li>Muchas universidades españolas emiten la certificación académica <strong>en inglés</strong> o el <strong>Suplemento Europeo al Título</strong> bilingüe. Si el tuyo está en inglés, no necesitas traducirlo; me lo mandas y te lo confirmo antes de cobrarte nada.</li>
        <li>Las <strong>cartas de recomendación</strong> las escriben tus profesores directamente en inglés en la plataforma de la universidad; si alguna está en español, se traduce como documento suelto.</li>
      </ul>
      <p>El título universitario de una página tiene precio fijo, <strong>${eur("titulo-universitario")}</strong>. El expediente depende del número de páginas y asignaturas, así que te doy <strong>precio cerrado en menos de 2 horas</strong> al verlo, sin tarifas por palabra. Explico el detalle en <a href="/blog/cuanto-cuesta-traducir-titulo-universitario">cuánto cuesta traducir un título universitario</a>.</p>

      <h2>El visado de estudiante y los documentos económicos</h2>
      <p>Si el curso dura más de seis meses necesitas el <strong>Student visa</strong>, que se solicita con el <strong>CAS</strong> (el número de confirmación que te envía la universidad una vez aceptada la plaza). El Home Office pide, además del pasaporte y el CAS, pruebas de que puedes pagar la matrícula y mantenerte durante el curso, y aquí es donde aparecen los documentos en español:</p>
      <ul>
        <li><strong>Extractos bancarios</strong> de los últimos meses (el dinero debe llevar un mínimo de 28 días en la cuenta). Si el banco no te los da en inglés, se traducen.</li>
        <li>Si el dinero está en la cuenta de tus padres: <strong>carta de consentimiento</strong> firmada por ellos, tu <a href="/traduccion-jurada-partida-nacimiento">partida de nacimiento</a> para acreditar el parentesco (<strong>${eur("partida-nacimiento")}</strong>) y, a veces, sus <a href="/traduccion-jurada-certificado-empresa">nóminas o certificado de empresa</a> (<strong>${eur("certificado-empresa")}</strong>).</li>
        <li>Si eres menor de 18 años, la carta de consentimiento de tus padres y la partida de nacimiento son obligatorias.</li>
        <li>El <strong>pasaporte español</strong> no se traduce: es plurilingüe.</li>
      </ul>
      <p>El Home Office exige que toda traducción incluya la confirmación del traductor de que es fiel al original, la fecha, su nombre completo y firma y sus datos de contacto. Mi certificación jurada lo lleva todo, y añado mis datos de contacto en la propia certificación para que el revisor no tenga que buscarlos. Si tu expediente incluye además documentos para un familiar o una pareja, te interesa la guía sobre <a href="/blog/traduccion-jurada-visado-reino-unido">traducción jurada para el Home Office</a>.</p>

      <h2>Tabla de documentos y precios</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento</th><th>Para qué</th><th>¿Se traduce?</th><th>Precio de la traducción jurada</th></tr></thead>
        <tbody>
          <tr><td>Título de Bachiller</td><td>Grado (oferta y matrícula)</td><td>Sí</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
          <tr><td>Notas de Bachillerato y EBAU</td><td>Grado</td><td>Sí</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
          <tr><td>Título universitario (1 página)</td><td>Máster y doctorado</td><td>Sí</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Expediente académico</td><td>Máster, doctorado e intercambios</td><td>Solo si tu universidad no lo emite en inglés</td><td>${eur("expediente-academico")}</td></tr>
          <tr><td>Partida de nacimiento</td><td>Visado (fondos de los padres, menores)</td><td>Sí</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Nóminas o certificado de empresa de los padres</td><td>Visado (fondos)</td><td>Sí, si están en español</td><td>${eur("certificado-empresa")}</td></tr>
          <tr><td>Extractos bancarios</td><td>Visado (fondos)</td><td>Sí, si el banco no los da en inglés</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
          <tr><td>Pasaporte</td><td>Todo</td><td>No</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>Todos los precios son los del <a href="/precios">catálogo</a>: por documento, con certificación, firma y sello, PDF firmado electrónicamente y copia sellada del original. Si envías el lote completo (título + expediente + partida), te doy un único precio cerrado y una única fecha.</p>

      <h2>¿Necesito apostillar algo?</h2>
      <p>Para las universidades británicas y para el visado de estudiante, <strong>no</strong>: les basta la traducción. La <a href="/blog/que-es-la-apostilla-de-la-haya">apostilla de La Haya</a> aparece en el camino de vuelta, cuando terminas y quieres <a href="/blog/homologacion-titulo-universitario-extranjero-espana">homologar o pedir la equivalencia del título británico en España</a>. Si una universidad concreta te pide algo distinto, su lista de requisitos manda: envíamela y la revisamos juntas.</p>

      <h2>Cómo lo hacemos y en qué plazos</h2>
      <ol>
        <li><strong>Me envías los documentos escaneados</strong> por WhatsApp, email o el <a href="/documentos">catálogo</a>: PDF o foto nítida, con sellos y firmas legibles (en <a href="/blog/como-escanear-bien-documentos-con-el-movil">cómo escanear bien con el móvil</a> tienes los trucos).</li>
        <li><strong>Te confirmo en menos de 2 horas laborables</strong> qué necesita traducción de verdad, un precio cerrado y una fecha de entrega por escrito.</li>
        <li><strong>Traduzco, certifico, firmo y sello</strong> cada documento, con las asignaturas, notas y nombres escritos igual en todos.</li>
        <li><strong>Recibes el PDF firmado electrónicamente</strong> en el día para los documentos breves; el expediente, en la fecha acordada. Súbelo tal cual a la plataforma de la universidad o del visado: si lo reescaneas, la firma electrónica deja de verificarse. Si te piden papel, lo envío por mensajería.</li>
      </ol>
      <p>Calendario realista: entre enero y abril se presentan las solicitudes y suele bastar el expediente provisional; en junio y julio llegan las notas definitivas; en agosto y septiembre, la matrícula y el visado. La traducción nunca es el cuello de botella, pero en agosto se acumulan los expedientes: si puedes, tradúcelo en julio.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20me%20voy%20a%20estudiar%20a%20Reino%20Unido%20y%20necesito%20traducir%20mi%20expediente">Envíame tu expediente por WhatsApp</a>
        y te digo qué hace falta traducir y cuánto cuesta en menos de 2 horas. También puedes ver la
        <a href="/traduccion-jurada-titulo-universitario">ficha del título universitario</a> o la página de
        <a href="/traductor-jurado-ingles">traductora jurada de inglés</a>.
      </p>
    `,
    faq: [
      {
        q: "¿Las universidades británicas exigen traducción jurada o les vale una traducción certificada?",
        a: "Piden una certified translation: traducción completa hecha por un traductor profesional, con su nombre, firma, fecha y datos de contacto. La traducción jurada española cumple esos requisitos y añade un nombramiento oficial que cualquiera puede comprobar en el listado del MAEC.",
      },
      {
        q: "¿Tengo que traducir el expediente si mi universidad lo emite en inglés?",
        a: "No. Si la certificación académica o el Suplemento Europeo al Título están en inglés emitidos por tu universidad, se aceptan tal cual. Mándamelos antes de encargar nada y te lo confirmo sin coste.",
      },
      {
        q: "¿Cuánto cuesta traducir el título y el expediente para un máster en Reino Unido?",
        a: `El título universitario de una página cuesta ${eur("titulo-universitario")} y se entrega en el día. El expediente académico se presupuesta al verlo, con precio cerrado en menos de 2 horas, porque depende del número de páginas y asignaturas.`,
      },
      {
        q: "¿Necesito visado para un Erasmus o un intercambio en Reino Unido?",
        a: "Si la estancia dura menos de seis meses, no: entras como visitante con la ETA, la autorización electrónica que los españoles necesitan desde abril de 2025. Si dura más, necesitas el visado de estudiante con el CAS de la universidad británica.",
      },
      {
        q: "¿Hay que apostillar el título o las notas para estudiar en Reino Unido?",
        a: "No. Ni las universidades ni el Home Office piden apostilla para estos documentos; basta la traducción. La apostilla se necesita en el sentido contrario, cuando vuelves con un título británico y quieres homologarlo en España.",
      },
    ],
  },

  {
    slug: "cuanto-tarda-una-traduccion-jurada",
    metaDescription:
      "Plazos reales de una traducción jurada por tipo de documento, qué la retrasa (escaneos, apostillas, sellos) y cómo funcionan las urgencias.",
    title: "¿Cuánto tarda una traducción jurada? Plazos reales por tipo de documento",
    excerpt:
      "Plazos reales, no promesas: cuánto tarda cada tipo de documento, qué cosas retrasan una traducción jurada (escaneos, apostillas, sellos) y cómo funcionan las urgencias.",
    date: "2026-09-17",
    updated: "2026-09-17",
    author: "Elena Peñaranda Ortega",
    tags: ["plazos", "consejos"],
    readingTime: "5 min",
    image: "/fotos/blog/cuanto-tarda-una-traduccion-jurada.webp",
    alt: "Agenda abierta con un bolígrafo y un reloj de mesa al fondo: plazos de entrega de una traducción jurada",
    html: `
      <p>"¿Para cuándo la tendría?" es, con diferencia, la pregunta que más recibo. Y merece una respuesta honesta, no un "¡ya mismo!" comercial. Estos son mis plazos reales por tipo de documento, qué cosas los alargan y cómo funcionan las urgencias de verdad.</p>

      <h2>¿Cuánto tarda cada documento?</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento</th><th>Plazo habitual</th></tr></thead>
        <tbody>
          <tr><td><a href="/traduccion-jurada-permiso-conducir">Permiso de conducir</a>, DNI, pasaporte</td><td>En el día</td></tr>
          <tr><td><a href="/traduccion-jurada-partida-nacimiento">Certificados</a> (nacimiento, matrimonio, penales)</td><td>En el día (hasta 10 págs.)</td></tr>
          <tr><td><a href="/traduccion-jurada-titulo-universitario">Título universitario</a></td><td>En el día (hasta 10 págs.)</td></tr>
          <tr><td>Expediente académico</td><td>En el día hasta 10 páginas; más, en 24 h</td></tr>
          <tr><td><a href="/traduccion-jurada-contrato-escritura">Contratos y escrituras</a></td><td>En el día hasta 10 páginas; más, en 24 h</td></tr>
          <tr><td>Expedientes completos (herencias, visados)</td><td>En el día hasta 10 páginas; más, en 24 h</td></tr>
        </tbody>
      </table></div>
      <p>El plazo cuenta desde que confirmas el presupuesto, y el presupuesto lo tienes en <strong>menos de 2 horas</strong> en horario laboral. La entrega digital (PDF firmado) llega al momento de terminar; el papel, si lo quieres, al día siguiente por mensajería.</p>

      <h2>¿Qué cosas retrasan una traducción jurada?</h2>
      <ul>
        <li><strong>Escaneos ilegibles.</strong> La causa nº 1. Si no distingo un sello o una cifra, tengo que parar y preguntarte. Un buen escaneo (o una foto bien hecha, <a href="/blog/como-escanear-bien-documentos-con-el-movil">aquí te cuento cómo</a>) ahorra un día entero.</li>
        <li><strong>La apostilla que llega tarde.</strong> La traducción incluye la apostilla, así que no puedo cerrar el documento hasta que la tengas. Pide la apostilla primero y la traducción después.</li>
        <li><strong>Sellos, manuscritos y notas marginales.</strong> Todo lo que aparece en el documento se traduce o se describe — un certificado antiguo lleno de sellos manuscritos lleva más tiempo que uno recién impreso.</li>
        <li><strong>Documentos que llegan por goteo.</strong> Si el expediente son cinco documentos, enviarlos juntos me deja organizarlos como un solo encargo, con coherencia y mejor precio.</li>
      </ul>

      <h2>¿Y si lo necesito para ya?</h2>
      <p>Un documento de hasta 10 páginas sale en el día sin recargo, uno de 11 a 30 páginas, en 24 horas, y los expedientes más largos, en la fecha que te confirmo por escrito. Si lo necesitas antes, escríbeme: según el volumen puede llevar un recargo de urgencia de hasta el 30 %, y te confirmo el importe exacto por escrito antes de empezar. Lo que no hago es prometer plazos imposibles: si no llego, te lo diré claramente y buscaremos la alternativa real — entrega por fases, priorizar el documento que abre el trámite, o confirmar con el organismo si acepta la presentación parcial.</p>

      <h2>La regla de oro</h2>
      <p>Traduce cuando tengas el documento definitivo (¡y apostillado, si toca!), pero pide presupuesto en cuanto sepas qué te van a pedir: así el hueco en calendario queda reservado y los plazos dejan de ser una incógnita.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20necesito%20una%20traducci%C3%B3n%20jurada%20y%20quiero%20saber%20el%20plazo%20real">Pregúntame el plazo de tu documento por WhatsApp</a> — respuesta en menos de 2 horas, con fecha concreta.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-digital-firma-electronica",
    metaDescription:
      "Traducción jurada en PDF con firma electrónica: el MAEC la avala y la administración la acepta. Cómo se verifica y cuándo pueden pedirte papel.",
    title: "¿Es válida una traducción jurada en PDF con firma digital?",
    excerpt:
      "Sí: el MAEC avaló la firma electrónica del traductor jurado y la administración la acepta. Cómo se verifica un PDF firmado, cuándo pueden pedirte papel y qué no debes hacer con el archivo.",
    date: "2026-10-01",
    updated: "2026-10-01",
    author: "Elena Peñaranda Ortega",
    tags: ["validez", "consejos"],
    readingTime: "5 min",
    image: "/fotos/blog/traduccion-jurada-digital-firma-electronica.webp",
    alt: "Mano con un lápiz digital sobre la pantalla de una tableta, como al firmar electrónicamente una traducción jurada en PDF",
    html: `
      <p>Todavía me lo preguntan cada semana: <em>"¿seguro que el PDF vale? ¿No necesito el papel con el sello en tinta?"</em>. La respuesta corta: el PDF con firma electrónica <strong>vale</strong>, y hoy es la forma habitual de entregar y presentar traducciones juradas. La respuesta larga, con sus matices, es esta.</p>

      <h2>¿Qué dice la normativa?</h2>
      <p>La Oficina de Interpretación de Lenguas del Ministerio de Asuntos Exteriores — el organismo que regula a los traductores jurados — lo avaló expresamente en su <strong>aviso de 6 de abril de 2020</strong>: las traducciones juradas <strong>firmadas electrónicamente</strong> por el traductor tienen la misma validez que las firmadas en tinta, con base en el artículo 10 de la Ley 39/2015, de Procedimiento Administrativo Común, y siempre que se cumplan los requisitos de certificación, sello y firma. Desde entonces, la administración electrónica española (extranjería, universidades, registros) las acepta de forma generalizada.</p>

      <h2>¿Cómo se comprueba que mi PDF es auténtico?</h2>
      <p>Un PDF firmado electrónicamente lleva un certificado digital incrustado. Cualquier funcionario (o tú misma) puede verificarlo en segundos: al abrirlo en Adobe Reader aparece el panel de firmas con el titular y la fecha, y plataformas oficiales como VALIDe permiten validar el archivo. Además, mi número de acreditación (7310) figura en el <a href="/traduccion-jurada-validez-oficial">listado público del MAEC</a>, de modo que la cadena completa — traductora habilitada + firma verificable — se comprueba sin llamar a nadie.</p>

      <h2>¿Cuándo pueden pedirme papel?</h2>
      <p>Cada vez menos, pero ocurre: algunos registros civiles pequeños, ciertos trámites presenciales y organismos extranjeros concretos siguen pidiendo el original físico. No es un problema: la misma traducción se imprime, se firma y sella en tinta y viaja por mensajería. En <a href="/como-funciona">mi proceso</a> el papel no cuesta más por ser papel — solo se añade el envío — y si me dices desde el principio ante qué organismo va el documento, preparo las dos versiones de una vez.</p>

      <h2>Los tres errores que rompen un PDF firmado</h2>
      <ol>
        <li><strong>Imprimirlo y reescanearlo.</strong> El escaneo es una foto: la firma electrónica desaparece. Presenta el archivo original.</li>
        <li><strong>Editarlo o unirlo a otros PDF.</strong> Cualquier modificación invalida la firma. Si el organismo quiere un solo archivo, pregúntame y preparo la entrega como la necesiten.</li>
        <li><strong>Reenviar versiones antiguas.</strong> Guarda el PDF definitivo que te entrego y usa siempre ese: es el que lleva la firma válida.</li>
      </ol>

      <h2>En resumen</h2>
      <p>PDF firmado digitalmente: válido, verificable y más rápido — llega en el momento en que termino la traducción. Papel: disponible siempre que lo necesites, sin recargo por el trabajo. Y si un funcionario duda de la validez de la firma electrónica, el propio panel de firmas del PDF y el listado del MAEC responden por mí.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Jurada%20Express,%20necesito%20una%20traducci%C3%B3n%20jurada%20en%20PDF%20firmado%20digitalmente">Pide tu traducción jurada digital por WhatsApp</a>
        o consulta <a href="/como-funciona">cómo funciona el proceso completo</a>.
      </p>
    `,
  },


// Puedes duplicar este objeto para añadir nuevos posts:
  // {
  //   slug: "otro-articulo",
  //   title: "Título del artículo",
  //   excerpt: "Resumen corto del artículo...",
  //   date: "2025-10-25",
  //   readingTime: "3 min",
  //   image: "/hero.jpg",
  //   html: `
  //     <p>Contenido del artículo en HTML...</p>
  //   `,
  // },
  // ---------------------------------------------------------------------
  // Encargo internacional (septiembre-noviembre de 2026): 3 posts ES.
  // Fuente: docs/BRIEF-INTERNACIONAL-2026-09.md (puntos 0.4, 0.5 y 0.6).
  // Sin cifras de ingresos, tasas ni plazos administrativos: cambian cada
  // año y se remiten al consulado o a un abogado de extranjería.
  // ---------------------------------------------------------------------
  {
    slug: "documentos-visado-nomada-digital-apostilla-traduccion-jurada",
    metaDescription:
      "Visado de nómada digital para España, documento a documento: cuáles llevan apostilla, cuáles traducción jurada y en qué orden para que no lo devuelvan.",
    translationOf: "spain-digital-nomad-visa-documents-apostille-sworn-translation",
    title: "Documentos para el visado de nómada digital: cuáles necesitan apostilla y traducción jurada",
    excerpt:
      "La lista completa del expediente de nómada digital para España, documento a documento: cuáles llevan apostilla, cuáles traducción jurada y en qué orden se hace todo para que el consulado no lo devuelva.",
    date: "2026-09-22",
    updated: "2026-09-22",
    author: "Elena Peñaranda Ortega",
    tags: ["nomada-digital", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/documentos-visado-nomada-digital-apostilla-traduccion-jurada.webp",
    alt: "Portátil en la mesa de un balcón con el mar al fondo: teletrabajar desde España con el visado de nómada digital",
    html: `
      <p>El visado de nómada digital (la autorización de residencia para teletrabajo internacional que creó la Ley 28/2022) es el expediente con más documentos de los que traduzco. Vienen de dos o tres países distintos, los emiten administraciones, empresas, bancos y universidades, y casi todos tienen que llegar al consulado o a la UGE en español. Esta guía va documento a documento: cuál necesita apostilla, cuál necesita <a href="/traduccion-jurada-visado-nomada-digital">traducción jurada</a> y en qué orden se prepara todo.</p>

      <h2>¿Por qué se deniegan o se devuelven tantos expedientes?</h2>
      <p>Casi nunca por el fondo del caso. Los motivos que veo cada semana son tres: un documento sin apostilla, una traducción simple donde se exigía jurada y un lote incompleto que obliga a empezar de nuevo. Los tres se evitan antes de presentar nada, con una revisión de la lista y con un solo traductor que aplique los mismos criterios a todo el expediente (nombres, fechas y terminología escritos igual en cada documento).</p>
      <p>Una advertencia antes de seguir: los requisitos económicos, las tasas y los plazos de resolución los fija la administración y cambian cada año. No los encontrarás en este artículo a propósito. Confírmalos con el consulado, con la UGE o con un abogado de extranjería; de los documentos, las apostillas y la traducción me ocupo yo.</p>

      <h2>¿Qué documentos llevan apostilla y traducción jurada?</h2>
      <ul>
        <li><strong>Certificado de antecedentes penales</strong> del país o países donde has vivido los últimos años (FBI o estado en Estados Unidos, ACRO en Reino Unido, MEA y policía en India). <em>Apostilla: sí. Traducción jurada: sí.</em> Suele tener validez limitada, así que pide primero la cita y después el certificado. Más detalle en la <a href="/traduccion-jurada-certificado-penales">ficha del certificado de antecedentes penales</a>.</li>
        <li><strong>Contrato de trabajo o carta del empleador extranjero</strong> que confirme puesto, salario, antigüedad y autorización expresa para teletrabajar desde España. Si eres autónomo, contratos con clientes extranjeros. <em>Apostilla: no suele pedirse. Traducción jurada: sí.</em></li>
        <li><strong>Certificado del registro mercantil</strong> (certificate of incorporation, good standing o equivalente) que acredite que la empresa lleva al menos un año de actividad. <em>Apostilla: habitualmente sí. Traducción jurada: sí.</em></li>
        <li><strong>Título universitario o de posgrado</strong>, o cartas de empleadores anteriores que acrediten tres años de experiencia. <em>Apostilla: sí en el título; en las cartas, según consulado. Traducción jurada: sí.</em> Ver la <a href="/traduccion-jurada-titulo-universitario">ficha del título universitario</a>.</li>
        <li><strong>Justificantes de ingresos</strong>: nóminas, extractos bancarios, facturas, declaraciones fiscales. <em>Apostilla: no. Traducción jurada: sí</em> (a veces basta con los últimos meses).</li>
        <li><strong>Certificado de cobertura de Seguridad Social</strong> del país de origen (A1 en Reino Unido, certificate of coverage de la SSA en Estados Unidos) o compromiso de alta en España. <em>Apostilla: no. Traducción jurada: sí.</em></li>
        <li><strong>Seguro médico</strong> con cobertura en España. <em>Traducción jurada: sí, si la póliza no está en español.</em></li>
        <li><strong>Para familiares</strong>: certificado de matrimonio o de pareja y partidas de nacimiento de los hijos. <em>Apostilla: sí. Traducción jurada: sí.</em></li>
        <li><strong>Pasaporte</strong>: se aporta copia y no suele necesitar traducción.</li>
      </ul>

      <h2>¿En qué orden se hace: apostilla o traducción?</h2>
      <p>Siempre primero la apostilla. Es una hoja o una pegatina que se añade al original en el país que lo emitió, y forma parte del documento: también se traduce. Si me envías un certificado sin apostillar y el consulado la exige, te lo digo antes de empezar para que no pagues dos veces. Si tienes dudas sobre qué es exactamente, te lo explico en <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya y cuándo la necesitas</a>.</p>

      <h2>¿Cómo se envía un expediente completo?</h2>
      <ol>
        <li>Reúne todo en <strong>una sola carpeta</strong> (Drive, Dropbox, WeTransfer o adjuntos) con tu apellido.</li>
        <li>Escanea cada documento completo, apostilla y reverso incluidos. Una foto nítida del móvil vale.</li>
        <li>Nombra los archivos con orden: <em>01-antecedentes-penales.pdf</em>, <em>02-contrato.pdf</em>… Te devuelvo las traducciones con la misma numeración y un índice.</li>
        <li>Dime en qué consulado presentas la solicitud (o si es ante la UGE) y la fecha de tu cita.</li>
      </ol>
      <p>Con eso te contesto en menos de 2 horas laborables con la revisión de la lista, el precio cerrado del lote y un único plazo de entrega por escrito. Los documentos de hasta 10 páginas salen en el día; un expediente completo de 11 a 30 páginas, en 24 horas, y los más largos, en la fecha que te confirmo por escrito. Si vienes de <a href="/traduccion-jurada-estados-unidos">Estados Unidos</a> o de <a href="/traduccion-jurada-india">India</a>, tienes una guía propia con las particularidades de tu país.</p>

      <h2>¿Vale la traducción en PDF para el consulado?</h2>
      <p>Para la presentación telemática, sí: cada traducción lleva mi firma electrónica, verificable con un clic, y mi sello de traductora jurada nº 7310, comprobable en el listado oficial del Ministerio de Asuntos Exteriores. Si tu consulado exige papel, te envío los originales sellados por mensajería a España o a tu país.</p>
      <p>
        ¿Estás preparando el expediente? Mándame tu lista por
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20estoy%20preparando%20el%20expediente%20del%20visado%20de%20n%C3%B3mada%20digital%20y%20quiero%20saber%20qu%C3%A9%20documentos%20necesitan%20traducci%C3%B3n%20jurada">WhatsApp</a>
        y te digo qué falta y qué lleva apostilla, sin compromiso.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-o-certificada-uscis-espana",
    metaDescription:
      "Traducción jurada o certificada para USCIS: qué exige 8 CFR § 103.2(b)(3), qué exige España con firma y sello del MAEC y cuándo necesitas las dos.",
    translationOf: "sworn-vs-certified-translation-uscis-spain",
    title: "Traducción jurada o traducción certificada: qué pide USCIS y qué pide España",
    excerpt:
      "No son lo mismo: USCIS exige una certified translation al inglés con certificación del traductor (8 CFR § 103.2(b)(3)) y España exige una traducción jurada con firma y sello del MAEC. Cuál necesitas, qué lleva cada una y cuándo hacen falta las dos.",
    date: "2026-10-13",
    updated: "2026-10-13",
    author: "Elena Peñaranda Ortega",
    tags: ["uscis", "validez", "estados-unidos"],
    readingTime: "6 min",
    image: "/fotos/blog/traduccion-jurada-o-certificada-uscis-espana.webp",
    alt: "Estatua de la Libertad con los rascacielos de Manhattan al fondo, para la traducción certificada que pide USCIS",
    html: `
      <p>Cada semana me llegan dos preguntas parecidas desde los dos lados del Atlántico. Desde Estados Unidos: <em>"¿Tu traducción jurada vale para USCIS?"</em>. Desde España: <em>"Me han hecho una certified translation en Nueva York, ¿la acepta extranjería?"</em>. La respuesta a las dos es que son documentos distintos, para organismos distintos, y que conviene saber cuál necesitas antes de encargar nada.</p>

      <h2>¿Qué es una traducción jurada en España?</h2>
      <p>Es la traducción firmada y sellada por un traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores, Unión Europea y Cooperación. El nombramiento tiene un número (el mío es el 7310) que cualquier funcionario puede comprobar en el listado público del Ministerio. Lleva una certificación en español, firma y sello en cada página, y es lo que exigen extranjería, el registro civil, las universidades, las notarías y los consulados de España para cualquier documento que no esté en español. Su validez la explico con detalle en <a href="/traduccion-jurada-validez-oficial">validez oficial de la traducción jurada</a>.</p>

      <h2>¿Qué es una certified translation para USCIS?</h2>
      <p>La norma estadounidense es corta: el 8 CFR § 103.2(b)(3) exige que todo documento en idioma extranjero que se presente ante USCIS vaya acompañado de una <strong>traducción completa al inglés</strong> y de una <strong>certificación del traductor</strong> en la que declara que la traducción es completa y exacta y que es competente para traducir de ese idioma al inglés. No se exige notario ni una acreditación concreta: basta la certificación firmada, fechada y con datos de contacto, una por documento. Lo cuento con más detalle en la página de <a href="/traduccion-certificada-uscis">traducción certificada para USCIS</a>.</p>

      <h2>¿En qué se diferencian exactamente?</h2>
      <table>
        <thead>
          <tr><th></th><th>Traducción jurada (España)</th><th>Certified translation (EEUU)</th></tr>
        </thead>
        <tbody>
          <tr><td>Quién la firma</td><td>Traductor jurado nombrado por el MAEC</td><td>Cualquier traductor competente que firme la certificación</td></tr>
          <tr><td>Para quién</td><td>Organismos españoles y consulados de España</td><td>USCIS, tribunales, universidades y empleadores de EEUU</td></tr>
          <tr><td>Qué lleva</td><td>Certificación en español, firma y sello en cada página</td><td>Traducción íntegra al inglés + certificado firmado y fechado</td></tr>
          <tr><td>Notario</td><td>No</td><td>No (USCIS no lo exige)</td></tr>
          <tr><td>Dirección habitual</td><td>Inglés → español</td><td>Español → inglés</td></tr>
        </tbody>
      </table>

      <h2>¿Acepta USCIS una traducción hecha en España?</h2>
      <p>Sí. Lo que revisa USCIS es la certificación, no el lugar donde se hizo la traducción. Una traducción certificada preparada desde Murcia es tan válida como una hecha en Miami, siempre que sea completa (sellos, apostillas y notas manuscritas incluidos) y lleve la certificación con firma, fecha y contacto. Mi condición de traductora jurada del MAEC no es un requisito para USCIS, pero añade una credencial verificable que los oficiales entienden.</p>

      <h2>¿Acepta España una certified translation hecha en Estados Unidos?</h2>
      <p>En general, no. Extranjería, el registro civil o el consulado piden traducción jurada por traductor nombrado por el Ministerio español (o legalizada por vía consular, que es más lenta y cara). Si ya tienes una certified translation de tu certificado de nacimiento estadounidense, lo normal es que tengas que volver a traducirlo como jurada. Si me lo envías con la apostilla, sale en el día.</p>

      <h2>¿Y si presento el mismo documento en los dos países?</h2>
      <p>Pasa más de lo que parece: una pareja hispano-estadounidense que se casa en España y después pide la green card, o un español que solicita la nacionalidad estadounidense y a la vez mantiene trámites en el registro civil español. En esos casos preparo las dos versiones a la vez, con los mismos criterios (mismos nombres, fechas y términos), para que ningún oficial encuentre discrepancias entre una y otra. Si vives en Estados Unidos, en la <a href="/traduccion-jurada-estados-unidos">guía para clientes de Estados Unidos</a> tienes el detalle de apostillas, huso horario y pago con tarjeta estadounidense.</p>

      <h2>¿Qué documentos españoles se traducen más para USCIS?</h2>
      <p>Certificados de nacimiento (literal o extracto) para peticiones familiares, green card y naturalización; certificados de matrimonio, sentencias de divorcio y certificados de defunción; certificados de antecedentes penales del Ministerio de Justicia; títulos y expedientes académicos para visados de trabajo o de estudios; extractos bancarios, certificados de empresa y nóminas como prueba de medios; y escrituras, poderes y contratos. Cada uno lleva su propia hoja de certificación, y todos los sellos, apostillas y anotaciones manuscritas aparecen en la versión inglesa: una traducción para USCIS tiene que ser completa, no un resumen.</p>

      <h2>Resumen en tres líneas</h2>
      <ol>
        <li>Trámite en España → traducción jurada (firma y sello del MAEC).</li>
        <li>Trámite ante USCIS → certified translation al inglés con certificación firmada, sin notario.</li>
        <li>Los dos → las dos versiones a la vez, con un solo traductor.</li>
      </ol>
      <p>
        ¿No sabes cuál te piden? Mándame el documento y el nombre del trámite por
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20no%20s%C3%A9%20si%20necesito%20traducci%C3%B3n%20jurada%20o%20certificada%20para%20USCIS%3A%20te%20env%C3%ADo%20el%20documento%20y%20el%20tr%C3%A1mite">WhatsApp</a>
        y te lo confirmo con precio cerrado en menos de 2 horas.
      </p>
    `,
  },

  {
    slug: "documentos-indios-visado-espana-apostilla-mea",
    metaDescription:
      "Documentos indios para el visado de España: qué pide el Consulado, cómo funciona la apostilla del MEA y por qué deben llegar en inglés antes de traducir.",
    translationOf: "indian-documents-spanish-visa-mea-apostille-sworn-translation",
    title: "Documentos indios para un visado de España: apostilla del MEA y traducción jurada",
    excerpt:
      "Guía para solicitantes de India: qué documentos pide el Consulado de España (nacimiento, matrimonio, PCC, títulos, cartas de empleador), cómo funciona la apostilla del Ministry of External Affairs y por qué los certificados deben llegar en inglés antes de la traducción jurada al español.",
    date: "2026-11-04",
    updated: "2026-11-04",
    author: "Elena Peñaranda Ortega",
    tags: ["india", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/documentos-indios-visado-espana-apostilla-mea.webp",
    alt: "Edificio del Secretariado en Nueva Delhi reflejado en el agua, sede del Gobierno indio que apostilla los documentos a través del MEA",
    html: `
      <p>India es, después de Reino Unido y Estados Unidos, el país desde el que más consultas recibo: estudiantes que van a un máster en España, ingenieros con contrato, familias que se reagrupan y cada vez más teletrabajadores que piden el <a href="/traduccion-jurada-visado-nomada-digital">visado de nómada digital</a>. Todos se encuentran con la misma cadena de trámites: atestación, apostilla del MEA y traducción jurada al español. Esta guía explica la cadena en orden y qué documentos la recorren.</p>

      <h2>¿Qué documentos indios pide el Consulado de España?</h2>
      <p>Depende del visado, pero la lista se repite:</p>
      <ul>
        <li><strong>Birth certificate</strong> de la municipal corporation o del registrar, para reagrupación, matrimonio y nacionalidad.</li>
        <li><strong>Marriage certificate</strong>, con los sellos del registrar.</li>
        <li><strong>Police clearance certificate (PCC)</strong> de la oficina de pasaportes o de la policía estatal, para casi todos los visados de larga duración.</li>
        <li><strong>Títulos, mark sheets y transcripts</strong> para el visado de estudios, la homologación y la colegiación profesional.</li>
        <li><strong>Cartas de empleador y de experiencia</strong> para visados de trabajo, tarjeta azul y nómada digital.</li>
        <li><strong>Extractos bancarios, ITR y Form 16</strong> como justificantes económicos.</li>
        <li><strong>Affidavits</strong> ante notario cuando falta un certificado o hay que declarar algo (un cambio de nombre, por ejemplo).</li>
      </ul>
      <p>Todos ellos, si no están en español, se presentan con traducción jurada. En la página de <a href="/traduccion-jurada-india">traducción jurada de documentos de India</a> tienes la tabla completa con apostilla sí o no para cada uno.</p>

      <h2>¿Cómo funciona la apostilla del MEA?</h2>
      <p>India forma parte del Convenio de La Haya, así que sus documentos públicos se legalizan con apostilla y no con legalización consular. La emite el <strong>Ministry of External Affairs</strong> (MEA) del Gobierno de India a través de sus centros de recogida y de agencias autorizadas. Antes de la apostilla, la mayoría de los documentos pasan por una atestación previa: la del departamento de educación del estado para los títulos, la del Home Department para los certificados personales o la de la cámara de comercio para los documentos comerciales. La apostilla es una pegatina con código QR que se pega al documento y que forma parte de él: también se traduce.</p>

      <h2>¿Por qué el documento tiene que estar en inglés?</h2>
      <p>Porque yo traduzco del inglés al español, no del hindi, el marathi, el tamil, el gujarati o el bengalí. La mayoría de los documentos indios se emiten en inglés o en versión bilingüe y con esos trabajo directamente. Si el tuyo está solo en lengua regional, necesitas primero una versión inglesa oficial: la del propio organismo emisor o la de un traductor reconocido en India, con su sello. Esa versión, apostillada, es la que traduzco al español. Es un paso más, pero evita que el consulado rechace una traducción hecha "de oídas" sobre un original que no puedo leer.</p>

      <h2>¿En qué orden se hace todo?</h2>
      <ol>
        <li>Consigue el documento original (o la versión inglesa oficial, si está en lengua regional).</li>
        <li>Atestación previa del departamento que corresponda.</li>
        <li>Apostilla del MEA.</li>
        <li>Escaneo completo del documento con la apostilla y traducción jurada al español.</li>
      </ol>
      <p>Si me envías un documento sin apostilla y el consulado la exige, te lo digo antes de empezar. Tienes más sobre la apostilla en general en <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya</a>.</p>

      <h2>¿Cuánto tarda y cómo se paga desde India?</h2>
      <p>Un documento de hasta 10 páginas está traducido en el día; un expediente completo de visado de estudios (con transcripts largos) de 11 a 30 páginas, en 24 horas (con más, en la fecha que te confirmo por escrito). Atiendo todos los días, sábados y domingos incluidos, de 9:00 a 23:00, hora peninsular española, entre 3 horas y media y 4 horas y media por detrás de India: si me escribes a media mañana, te contesto a primera hora de mi jornada, y lo que llega de noche lo contesto antes de las 9:00. El pago es con tarjeta india (Visa, Mastercard o RuPay internacional) a través de Stripe, en euros; si tu tarjeta tiene bloqueados los pagos internacionales, actívalos en la app del banco antes de pagar. Recibes un PDF firmado digitalmente, válido para el consulado y para la plataforma de visados; si te exigen papel, lo envío por mensajería a India.</p>

      <h2>¿Y los documentos españoles para usarlos en India?</h2>
      <p>El camino inverso también existe: certificados españoles de nacimiento o matrimonio, títulos, antecedentes penales o documentos de empresa que hay que presentar ante una administración, universidad o empleador en India. Los traduzco al inglés con mi firma y sello, y cuando el organismo indio lo pide, el original se apostilla antes en España.</p>
      <p>
        ¿Tienes tu lista de documentos? Envíamela por
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20escribo%20desde%20India%3A%20necesito%20traducci%C3%B3n%20jurada%20al%20espa%C3%B1ol%20de%20mis%20documentos%20%28en%20ingl%C3%A9s%2C%20con%20apostilla%20del%20MEA%29%20para%20el%20Consulado%20de%20Espa%C3%B1a">WhatsApp</a>
        y te digo qué necesita apostilla y cuánto cuesta el lote completo.
      </p>
    `,
  },

  {
    slug: "traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia",
    metaDescription:
      "Traducción jurada para emigrar desde España: qué exigen UKVI, Irish Immigration, IRCC y Home Affairs, cuándo hace falta la apostilla y en qué orden.",
    translationOf: "sworn-translations-leaving-spain-uk-ireland-canada-australia",
    title: "Traducción jurada para irse de España: qué piden Reino Unido, Irlanda, Canadá y Australia",
    excerpt:
      "Si emigras desde España, tus certificados, títulos y antecedentes penales tienen que llegar en inglés. Qué exige cada país a una traducción hecha fuera (UKVI, Irish Immigration, IRCC y Home Affairs), cuándo hace falta la apostilla española y en qué orden hacerlo.",
    date: "2026-11-18",
    updated: "2026-11-18",
    author: "Elena Peñaranda Ortega",
    tags: ["emigrar", "reino-unido", "irlanda", "canada", "australia", "apostilla"],
    readingTime: "7 min",
    image: "/fotos/blog/traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia.webp",
    alt: "Ala de un avión sobre un mar de nubes vista desde la ventanilla, camino de una nueva vida fuera de España",
    html: `
      <p>La mayoría de mis clientes vienen a España. Pero cada semana traduzco también en el otro sentido: españoles y residentes en España que se van a trabajar, estudiar o vivir a Reino Unido, Irlanda, Canadá o Australia y que necesitan sus documentos en inglés. Los cuatro países hablan inglés, los cuatro piden traducciones, y ninguno tiene el mismo sistema de traductores jurados que España. Esta guía resume qué exige cada uno a una traducción hecha desde aquí, con la fuente oficial enlazada, y en qué orden conviene hacerlo todo.</p>

      <h2>Qué tienen en común los cuatro</h2>
      <ul>
        <li><strong>Ningún documento en español se acepta sin traducción</strong> al inglés (Irlanda admite también el irlandés; Canadá, el francés).</li>
        <li><strong>La traducción tiene que ser completa</strong>, con sellos, apostilla y anotaciones incluidas, e ir acompañada de una declaración del traductor con su nombre, firma, fecha y datos de contacto.</li>
        <li><strong>La apostilla, si se pide, se pone sobre el original español</strong> antes de traducir, porque también se traduce. En España la emiten los colegios notariales (documentos notariales), los tribunales superiores de justicia (documentos judiciales) y el Ministerio de Justicia y las delegaciones del Gobierno (el resto). Tienes el detalle en <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya</a>.</li>
        <li><strong>Los documentos se repiten</strong>: <a href="/traduccion-jurada-partida-nacimiento">certificado de nacimiento</a>, <a href="/traduccion-jurada-certificado-matrimonio">de matrimonio</a>, <a href="/traduccion-jurada-certificado-penales">de antecedentes penales</a>, <a href="/traduccion-jurada-titulo-universitario">título y expediente académico</a>, vida laboral, nóminas y cartas de empleador.</li>
      </ul>
      <p>Mi traducción jurada al inglés lleva de serie todo lo que piden: certificación de exactitud, firma, sello con el nº 7310 del MAEC, fecha y mis datos de contacto. Lo que cambia entre países es la letra pequeña.</p>

      <h2>Reino Unido: "certified translation" para el UKVI</h2>
      <p>UK Visas and Immigration exige que cualquier documento que no esté en inglés o galés se presente con una traducción certificada que incluya la confirmación del traductor de que es una traducción fiel del original, la fecha, su nombre completo y firma y sus datos de contacto. La traducción jurada española cumple ese requisito tal cual, sin notario. La apostilla solo se pide para determinados documentos y trámites: confírmalo en la guía del visado concreto. Tengo un artículo específico sobre <a href="/blog/traduccion-jurada-visado-reino-unido">el visado del Reino Unido</a> y una página para <a href="/traduccion-jurada-britanicos-espana">británicos que hacen el camino contrario</a>.</p>

      <h2>Irlanda: "full and certified translation" para Immigration Service Delivery</h2>
      <p>Irlanda no tiene traductores jurados. Immigration Service Delivery pide una traducción completa y certificada al inglés o al irlandés en la que el traductor confirma que es fiel al original e indica sus datos de contacto (<a href="https://www.irishimmigration.ie/how-to-make-a-certified-translation-of-a-document/" target="_blank" rel="noopener noreferrer">fuente oficial: irishimmigration.ie</a>). Universidades, empleadores y el HSE aplican el mismo criterio. Como Irlanda y España son Estados de la UE, muchos documentos públicos (nacimiento, matrimonio, antecedentes penales) pueden presentarse sin apostilla con el impreso multilingüe del Reglamento (UE) 2016/1191, aunque no todos los organismos lo aceptan en lugar de la traducción: pregúntalo antes. Más detalle en la <a href="/traduccion-jurada-irlanda">guía de Irlanda</a>.</p>

      <h2>Canadá: traductor certificado o affidavit para IRCC</h2>
      <p>Immigration, Refugees and Citizenship Canada admite documentos en inglés o en francés. Todo lo demás se presenta con su traducción y, si el traductor <strong>no es miembro en activo de una asociación canadiense de traductores certificados</strong>, con un affidavit en el que jura ante una autoridad competente que domina los dos idiomas y que la traducción es exacta, más una copia certificada del original. Ni familiares ni representantes del solicitante pueden traducir (<a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: idioma de los documentos</a> · <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: qué es un affidavit de traducción</a>). Mi nombramiento del MAEC no es una membresía de asociación canadiense, así que para IRCC hay que contar con el affidavit; universidades, colegios profesionales y empleadores suelen conformarse con la traducción certificada. Lo explico paso a paso en la <a href="/traduccion-jurada-canada">guía de Canadá</a>.</p>

      <h2>Australia: traducciones hechas fuera de Australia para Home Affairs</h2>
      <p>El Department of Home Affairs pide traducciones al inglés de todo lo que esté en otro idioma. Si la traducción se hace dentro de Australia, el traductor debe estar acreditado por NAATI; si se hace fuera, como es el caso desde España, no hace falta NAATI, pero la traducción debe indicar el nombre completo, la dirección, el teléfono y las cualificaciones y experiencia del traductor en el idioma de origen (<a href="https://immi.homeaffairs.gov.au/help-text/evidence/Pages/et-h0012.aspx" target="_blank" rel="noopener noreferrer">Home Affairs: evidencia y traducciones</a>). Mi certificación incluye todos esos datos. Para la homologación de títulos y la colegiación profesional cada organismo evaluador tiene sus normas: consúltalas antes de encargar. Tienes la <a href="/traduccion-jurada-australia">guía de Australia</a> completa.</p>

      <h2>En qué orden hacerlo</h2>
      <ol>
        <li><strong>Pide la lista de documentos</strong> al organismo de destino (visado, universidad, colegio profesional, empleador) y comprueba para cuáles exige apostilla y para cuáles copia certificada o affidavit.</li>
        <li><strong>Consigue los originales actualizados</strong>: los certificados del Registro Civil y de antecedentes penales caducan a efectos de muchos trámites, así que pídelos con el visado a la vista.</li>
        <li><strong>Apostilla lo que lo necesite</strong> antes de traducir.</li>
        <li><strong>Escanéalo todo</strong> completo, apostilla incluida, y envíamelo por WhatsApp o por el formulario. Te doy un presupuesto cerrado en menos de 2 horas laborables y un único plazo para el lote.</li>
        <li><strong>Recibes el PDF firmado</strong> en el día para un documento de hasta 10 páginas, con la certificación adaptada al país. Si te piden papel, lo envío por mensajería.</li>
      </ol>

      <h2>Cuánto margen dejar</h2>
      <p>No te doy plazos de las administraciones extranjeras, porque cambian y dependen de cada oficina. Lo que sí controlo es mi parte: la traducción de un expediente completo de emigración está lista en el día hasta 10 páginas y en 24 horas si es más largo, y con los lotes urgentes trabajo como cuento en <a href="/traduccion-jurada-urgente-grandes-volumenes">urgentes y grandes volúmenes</a>. Lo que más retrasa un expediente no es la traducción, sino descubrir tarde que un certificado necesitaba apostilla.</p>
      <p>
        ¿Te vas? Envíame la lista de documentos por
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20me%20voy%20de%20Espa%C3%B1a%20y%20necesito%20traducir%20mis%20documentos%20al%20ingl%C3%A9s%20%28te%20digo%20el%20pa%C3%ADs%20y%20el%20tr%C3%A1mite%29">WhatsApp</a>
        y te digo qué apostillar, qué traducir y cuánto cuesta el lote completo.
      </p>
    `,
  },


  // ---------------------------------------------------------------------
  // SEO Fase 2 (septiembre de 2026): artículos de fondo con FAQ propia.
  // El campo `faq` lo pinta app/(es)/blog/[slug]/page.js y genera FAQPage.
  // Precios: solo los de content/documents.js.
  // ---------------------------------------------------------------------
  {
    slug: "como-saber-si-una-traduccion-jurada-es-valida",
    metaDescription:
      "Traducción jurada válida: los puntos que comprueba un funcionario (nombramiento del MAEC, firma, sello, certificación y fecha) y cómo verificarlos.",
    translationOf: "how-to-check-sworn-translation-valid-spain",
    title: "Cómo saber si una traducción jurada es válida en España (y qué hacer si te entregan una que no lo es)",
    excerpt:
      "Los cinco puntos que comprueba un funcionario en una traducción jurada: nombramiento del MAEC, listado oficial, firma, sello, certificación y fecha. Cómo verificarlos tú mismo, los errores típicos de algunas agencias y qué hacer si el organismo la rechaza.",
    date: "2026-09-26",
    updated: "2026-09-26",
    author: "Elena Peñaranda Ortega",
    tags: ["validez", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/como-saber-si-una-traduccion-jurada-es-valida.webp",
    alt: "Sello de caucho con mango de madera sobre un texto legal impreso, como el sello que valida una traducción jurada",
    html: `
      <p>Una traducción jurada es válida en España cuando la ha hecho y firmado un <strong>traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores, Unión Europea y Cooperación (MAEC)</strong> para ese idioma, y lleva su <strong>certificación, firma, sello y fecha</strong>, con una copia del documento original adjunta. Nada más y nada menos. No la hace válida el papel timbrado, ni el logotipo de una agencia, ni un notario, ni la palabra «certificada». Si alguna de esas piezas falta, el organismo puede rechazarla, y lo hace con más frecuencia de la que se cree. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y en este artículo te enseño a comprobar en cinco minutos si la traducción que tienes delante pasará el filtro.</p>

      <h2>1. Quién puede firmar una traducción jurada en España</h2>
      <p>En España la única figura habilitada es el <strong>traductor-intérprete jurado</strong>, un título que concede el MAEC a través de la Oficina de Interpretación de Lenguas, bien por examen, bien por reconocimiento de una cualificación de otro Estado de la UE. Cada nombramiento es para un idioma concreto y lleva un <strong>número de traductor jurado</strong>. El mío es el 7310, para inglés: puedo certificar traducciones del inglés al español y del español al inglés, y ninguna otra combinación.</p>
      <p>Esto tiene dos consecuencias prácticas. La primera: una agencia no es traductora jurada. Puede intermediar, pero la traducción la firma una persona con nombre, apellidos y número, y esa persona responde legalmente de cada frase. La segunda: un traductor jurado de francés no puede firmar una traducción del inglés, aunque hable inglés perfectamente. Es un error más frecuente de lo que parece cuando el encargo pasa por varias manos.</p>

      <h2>2. Cómo comprobar el nombramiento en el listado oficial</h2>
      <p>El MAEC publica el <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">listado oficial de traductores-intérpretes jurados</a>, y es exactamente lo que consulta un funcionario cuando duda. Busca el nombre que aparece en el sello y comprueba tres cosas: que <strong>figura</strong>, que el <strong>idioma</strong> coincide con el de tu documento y que el <strong>número</strong> es el mismo que el del sello. Si el nombre no está, o está para otro idioma, la traducción no es jurada por mucho que lo diga el encabezado.</p>
      <p>Un matiz honesto: el listado se actualiza periódicamente y puede haber nombramientos muy recientes que tarden unas semanas en aparecer. Si el traductor te dice que acaba de ser nombrado, pídele el número de su título; con ese dato el organismo puede verificarlo. En mi caso no hay duda posible: llevo años en el listado y cualquiera puede comprobarlo.</p>

      <h2>3. Qué tiene que llevar la traducción, página por página</h2>
      <p>La normativa vigente (Real Decreto 724/2020 y la orden que regula el sello y la certificación) fija un formato bastante estricto. Esto es lo que debe aparecer:</p>
      <ul>
        <li><strong>La certificación final</strong>, con la fórmula oficial: el traductor, identificado con nombre y número, certifica que la que antecede es traducción fiel y completa al idioma de destino de un documento redactado en el idioma de origen, y lo firma en un lugar y una fecha concretos.</li>
        <li><strong>La firma</strong> del traductor, manuscrita en papel o electrónica en PDF, junto a la certificación.</li>
        <li><strong>El sello</strong>, con el nombre completo, la mención «Traductor/a-Intérprete Jurado/a de [idioma]» y el número de nombramiento. Ni dirección ni logotipos: el modelo oficial es sobrio y no admite adornos.</li>
        <li><strong>La fecha</strong> de la certificación, que es la que el organismo tomará como fecha de la traducción.</li>
        <li><strong>Una copia del documento original</strong>, sellada y fechada, unida a la traducción. El traductor certifica la traducción de <em>ese</em> documento en concreto, no de un texto abstracto; sin la copia, el funcionario no puede saber qué se ha traducido.</li>
        <li><strong>Todo el contenido</strong>: sellos, apostilla, firmas, notas manuscritas y anotaciones marginales. Lo que no se traduce se describe entre corchetes («[sello ilegible]», «[firma]»). Una traducción jurada nunca resume ni omite.</li>
      </ul>
      <p>Si quieres verlo aplicado a un caso concreto, en la ficha de <a href="/traduccion-jurada-validez-oficial">validez oficial de la traducción jurada</a> explico cómo se comprueba ante ministerios, universidades y consulados.</p>

      <h2>4. Firma digital: sí, vale, y así se verifica</h2>
      <p>Desde 2020 la Oficina de Interpretación de Lenguas admite que la traducción jurada se firme <strong>electrónicamente</strong> y se entregue en PDF, y la administración lo acepta de forma generalizada para presentación telemática. La firma digital no sustituye al sello y a la certificación: los acompaña. El PDF debe llevar la certificación, la imagen del sello y la fecha, y además la firma electrónica del traductor incrustada en el archivo.</p>
      <p>Para verificarla, abre el PDF en un lector que muestre el panel de firmas (Adobe Acrobat Reader lo hace) y comprueba que la firma es válida, que el nombre del firmante es el del traductor y que el documento <strong>no se ha modificado</strong> después de firmarse. Si el PDF es solo una imagen escaneada de una firma, sin firma electrónica detrás, es una copia digital de una traducción en papel: puede servir si el organismo acepta copias, pero no es una traducción firmada digitalmente. Trato el tema a fondo en <a href="/blog/traduccion-jurada-digital-firma-electronica">traducción jurada digital y firma electrónica</a>.</p>

      <h2>Tabla: válida frente a rechazable</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Qué comprobar</th><th>Traducción válida</th><th>Señal de alarma</th></tr></thead>
        <tbody>
          <tr><td>Quién firma</td><td>Traductor-intérprete jurado del MAEC, con nombre y número</td><td>Sello de agencia, «traductor certificado», notario o firma sin número</td></tr>
          <tr><td>Listado oficial</td><td>Aparece con ese idioma y ese número</td><td>No aparece, o aparece para otro idioma</td></tr>
          <tr><td>Certificación</td><td>Fórmula oficial, lugar y fecha</td><td>Falta, está en otro idioma o dice «traducción certificada»</td></tr>
          <tr><td>Sello</td><td>Nombre, idioma y número; sobrio</td><td>Logotipos, dirección, sin número o de otro idioma</td></tr>
          <tr><td>Copia del original</td><td>Adjunta, sellada y fechada</td><td>Solo se entrega la traducción</td></tr>
          <tr><td>Contenido</td><td>Completo: sellos, apostilla, notas</td><td>Falta la apostilla o hay párrafos «no relevantes» omitidos</td></tr>
          <tr><td>Firma digital</td><td>Firma electrónica válida en el PDF</td><td>Imagen de una firma pegada, sin firma electrónica</td></tr>
        </tbody>
      </table></div>

      <h2>5. Errores típicos que veo en traducciones de algunas agencias</h2>
      <p>No todas las agencias trabajan mal; muchas subcontratan a traductores jurados serios y entregan un producto impecable. Pero cuando un cliente me trae una traducción rechazada, casi siempre es por uno de estos motivos:</p>
      <ol>
        <li><strong>La firma un traductor no jurado</strong> y la agencia «certifica» con su propio sello. En Reino Unido o Estados Unidos eso es una traducción certificada y vale; en España, no.</li>
        <li><strong>El traductor es jurado de otro idioma.</strong> Suele pasar con documentos bilingües o con expedientes de varios países que se reparten sin cuidado.</li>
        <li><strong>Se ha traducido una versión y se ha sellado otra</strong>: el cliente envía un borrador, luego el documento definitivo con apostilla, y la traducción no incluye la apostilla.</li>
        <li><strong>Falta la copia del original</strong>, o se adjunta sin sellar. Es el defecto más fácil de subsanar y el más habitual.</li>
        <li><strong>La firma electrónica no es del traductor</strong>, sino de la agencia, o el PDF se ha «aplanado» después de firmarlo y la firma aparece como inválida.</li>
        <li><strong>Traducción de una traducción</strong>: el documento original está en hindi o en árabe, alguien lo tradujo al inglés y la traducción jurada se hace desde ese inglés. Para muchos organismos, no vale.</li>
      </ol>
      <p>Si tienes dudas sobre qué tipo de traducción te están vendiendo, en <a href="/blog/traduccion-jurada-vs-traduccion-certificada">traducción jurada frente a traducción certificada</a> explico las diferencias con calma.</p>

      <h2>6. Qué hacer si el organismo la rechaza</h2>
      <p>Primero, <strong>pide el motivo por escrito</strong>. «No es válida» no es un motivo; «falta la copia del original» o «el traductor no figura en el listado» sí. Con el motivo delante, hay tres escenarios:</p>
      <ul>
        <li><strong>Defecto subsanable con el mismo traductor</strong> (falta la copia, falta una página, la apostilla no se tradujo). Contacta con el traductor jurado que firmó: tiene la obligación profesional de entregar una traducción completa y normalmente lo arregla sin coste o por un importe pequeño.</li>
        <li><strong>El traductor no es jurado o no lo es de ese idioma.</strong> No hay arreglo posible sobre esa traducción; hace falta una nueva. Reclama a quien te la vendió, guardando el rechazo por escrito como prueba.</li>
        <li><strong>El funcionario se equivoca.</strong> Ocurre, sobre todo con la firma electrónica. Aporta el enlace al listado del MAEC y, si es un PDF, el informe de validación de la firma. Si insiste en papel, el traductor puede enviarte el original en papel por mensajería; en mi caso, el precio de la traducción es el mismo, solo se añade el envío.</li>
      </ul>
      <p>Y si necesitas rehacerla, no partas de cero a ciegas: envíame el documento original y el escrito de rechazo, te digo en menos de 2 horas qué falló y te doy precio cerrado. Los certificados habituales (nacimiento, matrimonio, antecedentes penales) están <a href="/precios">desde 35 €</a> y se entregan en el día (hasta 10 páginas).</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20me%20han%20rechazado%20una%20traducci%C3%B3n%20jurada%20y%20quiero%20saber%20qu%C3%A9%20ha%20fallado">Escríbeme por WhatsApp</a>
        con el documento y el motivo del rechazo, o consulta la página de
        <a href="/traductor-jurado-ingles">traductora jurada de inglés</a> para saber cómo trabajo.
      </p>
    `,
    faq: [
      {
        q: "¿Cómo compruebo que un traductor jurado existe de verdad?",
        a: "Busca su nombre en el listado oficial de traductores-intérpretes jurados del MAEC y comprueba que el idioma y el número coinciden con los del sello. Es la misma comprobación que hace la administración.",
      },
      {
        q: "¿Una traducción jurada en PDF con firma digital vale igual que en papel?",
        a: "Sí. La Oficina de Interpretación de Lenguas admite la firma electrónica desde 2020 y la administración la acepta para presentación telemática. Si un organismo concreto exige papel, el traductor puede enviarte el original.",
      },
      {
        q: "¿Caduca una traducción jurada?",
        a: "No. Lo que puede caducar es el documento original: los certificados de antecedentes penales o de empadronamiento suelen tener una vigencia limitada a efectos del trámite, así que revisa la del original antes de traducir.",
      },
      {
        q: "¿Puede una agencia certificar una traducción jurada con su sello?",
        a: "No. En España solo certifica el traductor-intérprete jurado nombrado por el MAEC, con su firma, su sello y su número. El sello de una agencia no añade validez.",
      },
      {
        q: "Me han rechazado la traducción, ¿tengo que pagar otra completa?",
        a: "Depende del motivo. Si es un defecto de forma (falta la copia del original, una página o la apostilla), el mismo traductor jurado debería subsanarlo. Si quien la firmó no es traductor jurado de ese idioma, hace falta una traducción nueva y conviene reclamar a quien te la vendió.",
      },
    ],
  },

  {
    slug: "nacionalidad-espanola-residencia-documentos-reino-unido-eeuu-india",
    metaDescription:
      "Nacionalidad española por residencia: qué documentos del Reino Unido, Estados Unidos o India se traducen, qué apostilla lleva cada uno y en qué orden.",
    translationOf: "sworn-translations-spanish-citizenship-residence-uk-us-india",
    title: "Documentos traducidos para la nacionalidad española por residencia: guía para ciudadanos de Reino Unido, EE. UU. e India",
    excerpt:
      "Qué documentos de tu país de origen necesitas traducir para la nacionalidad española por residencia, qué apostilla lleva cada uno y en qué orden hacerlo, con las particularidades del Reino Unido, Estados Unidos e India y precios reales.",
    date: "2026-09-26",
    updated: "2026-09-26",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "apostilla", "reino-unido", "estados-unidos", "india"],
    readingTime: "8 min",
    image: "/fotos/blog/nacionalidad-espanola-residencia-documentos-reino-unido-eeuu-india.webp",
    alt: "Casa de la Panadería y estatua ecuestre de la Plaza Mayor de Madrid, para la nacionalidad española por residencia de ciudadanos extranjeros",
    html: `
      <p>Para la nacionalidad española por residencia necesitas, como mínimo, dos documentos de tu país de origen con <strong>apostilla y traducción jurada</strong>: el <a href="/traduccion-jurada-partida-nacimiento">certificado de nacimiento</a> y el <a href="/traduccion-jurada-certificado-penales">certificado de antecedentes penales</a>. Si estás casado o casada, casi siempre también el <a href="/traduccion-jurada-certificado-matrimonio">certificado de matrimonio</a>. La traducción jurada de cada uno de estos certificados cuesta <strong>desde 35 €</strong> y se entrega <strong>en el día</strong> en PDF firmado digitalmente, válido para la presentación telemática. Soy Elena Peñaranda, traductora jurada de inglés nº 7310 del MAEC, y preparo estos expedientes cada semana para clientes británicos, estadounidenses e indios; esta guía es lo que les cuento antes de empezar.</p>

      <p>Un aviso antes de seguir: los años de residencia exigidos, las tasas, los exámenes del Instituto Cervantes y el estado de tu expediente los fija el Ministerio de Justicia y los conoce mejor tu abogado o el propio portal de trámites. Yo me ocupo de la parte documental: qué traducir, qué apostillar y en qué orden, para que no te devuelvan el expediente por un papel.</p>

      <h2>Qué documentos extranjeros pide el expediente</h2>
      <p>La solicitud de nacionalidad por residencia se presenta por vía telemática y combina documentos españoles (que no se traducen) con documentos de tu país de origen (que sí). Los extranjeros que se piden con carácter general son:</p>
      <ul>
        <li><strong>Certificado de nacimiento</strong> del país de origen, literal o completo, legalizado con apostilla y con traducción jurada.</li>
        <li><strong>Certificado de antecedentes penales</strong> del país de origen, apostillado y traducido. Si has vivido en otros países en los últimos años, también el de esos países.</li>
        <li><strong>Certificado de matrimonio</strong>, si solicitas por estar casado o casada con ciudadano español, o si tu estado civil consta en el expediente.</li>
        <li>En algunos casos, <strong>certificados de nacimiento de los hijos</strong> y documentación del cónyuge.</li>
      </ul>
      <p>El resto (empadronamiento, tarjeta de residencia, exámenes DELE y CCSE, justificantes) se emite en España y en español, así que no me hace falta verlo. Tienes la lista general, sin distinguir por país, en <a href="/blog/documentos-traducidos-nacionalidad-espanola-residencia">qué documentos traducir para la nacionalidad por residencia</a>.</p>

      <h2>Apostilla primero, traducción después</h2>
      <p>El orden importa, y es el motivo número uno por el que se rehacen traducciones: la <a href="/blog/que-es-la-apostilla-de-la-haya">apostilla de La Haya</a> se pone en el documento original, en el país que lo emitió, y la traducción jurada debe incluirla. Si me envías el certificado sin apostilla y la consigues después, la traducción ya entregada no la recoge y habría que ampliarla. Así que: pide el certificado, apostíllalo y, con las dos cosas en la mano, escanéalo todo y me lo envías. Reino Unido, Estados Unidos e India están en el Convenio de La Haya; ninguno de los tres necesita legalización consular.</p>

      <h2>Reino Unido</h2>
      <p>Los clientes británicos son los que más expedientes de nacionalidad me encargan, y sus documentos son los más previsibles:</p>
      <ul>
        <li><strong>Certificado de nacimiento</strong>: se pide una copia certificada reciente a la General Register Office (Inglaterra y Gales), a National Records of Scotland o a GRONI (Irlanda del Norte). Conviene el certificado completo (con datos de los padres), no la versión corta.</li>
        <li><strong>Antecedentes penales</strong>: el <strong>ACRO Police Certificate</strong>, no el DBS, que es para empleadores. Llega en papel por correo.</li>
        <li><strong>Apostilla</strong>: la emite la Legalisation Office del FCDO sobre cada documento por separado. Desde el Brexit los documentos británicos ya no se benefician de la exención de apostilla del Reglamento (UE) 2016/1191.</li>
        <li><strong>Matrimonio</strong>: certificado de la GRO o del registro local, apostillado igual.</li>
      </ul>
      <p>Detalle que ahorra disgustos: el ACRO tiene una vigencia práctica corta a ojos de la administración española, así que pídelo cuando ya tengas el resto del expediente listo. Todo lo específico de este perfil está en la guía para <a href="/traduccion-jurada-britanicos-espana">británicos en España</a>.</p>

      <h2>Estados Unidos</h2>
      <p>Aquí la trampa es que hay <strong>dos niveles de apostilla</strong>, y elegir mal el nivel obliga a repetir:</p>
      <ul>
        <li><strong>Certificado de nacimiento</strong>: lo emite la oficina de registros vitales del <em>estado</em> (o del condado, según el caso) y lo apostilla el <strong>Secretary of State de ese estado</strong>. Una apostilla federal no sirve para un documento estatal.</li>
        <li><strong>Antecedentes penales</strong>: para la nacionalidad se pide el certificado federal, el <strong>FBI Identity History Summary</strong> (a veces llamado <em>FBI background check</em>), y lo apostilla el <strong>U.S. Department of State</strong> (Office of Authentications), porque es un documento federal. Algunos solicitantes aportan además el certificado estatal de su estado de residencia; confírmalo con tu abogado.</li>
        <li><strong>Matrimonio</strong>: certificado del condado o del estado, apostilla del Secretary of State correspondiente.</li>
      </ul>
      <p>Los certificados de nacimiento estadounidenses varían muchísimo de un estado a otro (formato, campos, sellos en relieve), y los traduzco tal como vienen, incluidos los textos legales al dorso. Cómo pagar con tarjeta estadounidense, horarios y el resto de detalles están en la guía para <a href="/traduccion-jurada-estados-unidos">clientes en Estados Unidos</a>.</p>

      <h2>India</h2>
      <p>Con la India el punto delicado no es la apostilla, que es única y sencilla, sino el <strong>documento de origen</strong>:</p>
      <ul>
        <li><strong>Certificado de nacimiento</strong>: lo emite la municipalidad o el registro civil local, a menudo en el idioma del estado (hindi, tamil, maratí…) o bilingüe. Para que yo pueda hacer la traducción jurada, el certificado tiene que estar <strong>en inglés emitido por la autoridad</strong>, no traducido al inglés por un tercero: una traducción jurada de una traducción suele rechazarse. Si tu certificado está solo en idioma local, pide a la municipalidad una versión en inglés o busca un traductor jurado de ese idioma.</li>
        <li><strong>Antecedentes penales</strong>: el <strong>Police Clearance Certificate (PCC)</strong> que expide la Regional Passport Office a través de Passport Seva, en inglés.</li>
        <li><strong>Apostilla</strong>: la emite el <strong>Ministry of External Affairs (MEA)</strong>, normalmente previa autenticación del documento por el estado emisor y a través de las agencias de externalización autorizadas. La apostilla del MEA es una pegatina con código, y la traduzco como parte del documento.</li>
        <li><strong>Matrimonio</strong>: certificado del registrador de matrimonios del estado, en inglés, con apostilla del MEA.</li>
      </ul>
      <p>La guía para <a href="/traduccion-jurada-india">clientes de la India</a> tiene el detalle de nombres con una sola palabra, fechas y grafías, que en la nacionalidad conviene que coincidan al milímetro con el pasaporte y el NIE.</p>

      <h2>Tabla resumen por país</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento</th><th>Reino Unido</th><th>Estados Unidos</th><th>India</th><th>Traducción jurada</th></tr></thead>
        <tbody>
          <tr><td>Nacimiento</td><td>GRO / NRS / GRONI, certificado completo. Apostilla FCDO</td><td>Registro vital del estado. Apostilla del Secretary of State</td><td>Municipalidad, en inglés. Apostilla MEA</td><td>Desde 35 €, en el día</td></tr>
          <tr><td>Antecedentes penales</td><td>ACRO Police Certificate. Apostilla FCDO</td><td>FBI Identity History Summary. Apostilla del Department of State</td><td>PCC de Passport Seva. Apostilla MEA</td><td>Desde 35 €, en el día</td></tr>
          <tr><td>Matrimonio (si aplica)</td><td>GRO o registro local. Apostilla FCDO</td><td>Condado o estado. Apostilla del Secretary of State</td><td>Registrador de matrimonios. Apostilla MEA</td><td>Desde 35 €, en el día</td></tr>
        </tbody>
      </table></div>

      <h2>Cómo lo preparo yo y qué recibes</h2>
      <ol>
        <li><strong>Escaneas cada documento completo</strong>, apostilla incluida, y me lo envías por WhatsApp o por el formulario. Mejor todo junto, aunque sean tres o cuatro archivos.</li>
        <li><strong>Te confirmo en menos de 2 horas laborables</strong> qué documentos necesitan traducción, un precio cerrado para el lote y una única fecha de entrega.</li>
        <li><strong>Traduzco el expediente de una vez</strong>, con los nombres, las fechas y los términos escritos igual en todos los documentos. Un mismo apellido escrito de dos formas en dos certificados es motivo de requerimiento.</li>
        <li><strong>Recibes los PDF firmados digitalmente</strong>, con mi certificación, sello y firma electrónica, listos para adjuntar en la plataforma telemática. Si el Registro Civil o tu abogado quieren papel, envío los originales por mensajería.</li>
      </ol>
      <p>Si quieres saber cómo se comprueba que una traducción jurada es válida antes de subirla, lo explico en <a href="/blog/como-saber-si-una-traduccion-jurada-es-valida">cómo saber si una traducción jurada es válida en España</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20estoy%20preparando%20mi%20expediente%20de%20nacionalidad%20por%20residencia%20y%20necesito%20traducir%20mis%20certificados">Envíame tus certificados por WhatsApp</a>
        y te digo qué traducir, qué apostillar y cuánto cuesta el lote completo. También puedes ver todos los
        <a href="/precios">precios</a> o la página de <a href="/traductor-jurado-ingles">traductora jurada de inglés</a>.
      </p>
    `,
    faq: [
      {
        q: "¿Tengo que traducir el pasaporte para la nacionalidad?",
        a: "Normalmente no: el pasaporte se aporta en copia completa y no se exige traducción jurada. Si tu abogado o el Registro Civil te la pidieran expresamente, se traduce igual que cualquier documento.",
      },
      {
        q: "¿La traducción jurada incluye la apostilla o se paga aparte?",
        a: "La incluye. La apostilla forma parte del documento y se traduce con él; cuando viene en la misma página o adherida al certificado no tiene coste adicional.",
      },
      {
        q: "¿Puedo presentar la traducción en PDF con firma digital?",
        a: "Sí. La solicitud es telemática y el PDF firmado electrónicamente por traductor jurado se acepta. Si más adelante el Registro Civil pide el original en papel, te lo envío por mensajería.",
      },
      {
        q: "Mi certificado de nacimiento indio está en hindi, ¿me lo traduces?",
        a: "Solo estoy habilitada para inglés. Si el certificado está en hindi u otro idioma local, pide a la municipalidad una versión en inglés emitida por la propia autoridad o acude a un traductor jurado de ese idioma; una traducción jurada hecha desde una traducción no oficial suele rechazarse.",
      },
      {
        q: "¿Cuánto tardan las traducciones del expediente completo?",
        a: "Cada certificado habitual (nacimiento, penales, matrimonio) se entrega en el día. Si me envías los tres o cuatro documentos juntos, te doy una única fecha para el lote, normalmente dentro de ese mismo plazo.",
      },
    ],
  },


  {
    slug: "traduccion-jurada-canada-ircc-express-entry-estudios-reagrupacion",
    metaDescription:
      "Traducción jurada para Canadá: qué exige IRCC (traductor certificado o affidavit) y qué se traduce para Express Entry, estudios y patrocinio familiar.",
    translationOf: "certified-translations-ircc-canada-from-spain",
    title: "Traducción jurada para Canadá (IRCC): Express Entry, estudios y reagrupación",
    excerpt:
      "Qué exige IRCC a una traducción (traductor certificado o affidavit, copia del original), cómo lo cumple una traducción jurada española y qué documentos se traducen para Express Entry, el permiso de estudios y el patrocinio familiar. Precios reales por documento.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["canada", "extranjeria", "validez"],
    readingTime: "9 min",
    image: "/fotos/blog/traduccion-jurada-canada-ircc-express-entry-estudios-reagrupacion.webp",
    alt: "Parlamento de Canadá en Ottawa con la Torre de la Paz tras una pradera, para las traducciones que pide el IRCC",
    html: `
      <p>Immigration, Refugees and Citizenship Canada (<strong>IRCC</strong>) acepta documentos en inglés o en francés. Todo lo que esté en español se presenta con una <strong>traducción completa</strong> y, si quien la firma no es un <em>certified translator</em> canadiense (miembro en activo de una asociación provincial de traductores), con un <strong>affidavit</strong> del traductor en el que jura que domina los dos idiomas y que la traducción es exacta, además de una copia del documento original. Mi traducción jurada al inglés lleva de serie la certificación de exactitud, mi nombre, mi firma, mi sello con el nº 7310 del MAEC, la fecha y mis datos de contacto; lo que no puedo garantizarte es que tu oficina de IRCC equipare un nombramiento oficial del Estado español a la afiliación canadiense, así que si tu programa exige el affidavit, lo resolvemos antes de empezar. Los certificados habituales (antecedentes penales, nacimiento, matrimonio) cuestan <strong>desde ${MIN_PRICE} €</strong> y se entregan en el día (hasta 10 páginas). Soy Elena Peñaranda, traductora jurada de inglés, y esta guía recoge lo que explico a quien prepara Express Entry, un permiso de estudios o el patrocinio de un familiar desde España.</p>

      <h2>Qué exige exactamente IRCC en una traducción</h2>
      <p>El Centro de ayuda de IRCC lo resume en tres piezas para cualquier documento que no esté en inglés o francés:</p>
      <ul>
        <li>la <strong>traducción</strong> al inglés o al francés, completa, de un traductor que no sea el propio solicitante ni un familiar ni su representante;</li>
        <li>un <strong>affidavit</strong> de quien hizo la traducción, si no es un <em>certified translator</em> (miembro en activo de una asociación provincial o territorial de traductores canadienses, como ATIO en Ontario, OTTIAQ en Quebec o STIBC en Columbia Británica). El affidavit se jura ante un notario o un <em>commissioner of oaths</em> del país donde se hizo la traducción;</li>
        <li>cuando el programa lo indique, una <strong>copia certificada del original</strong> del que se ha traducido.</li>
      </ul>
      <p>Las fuentes son las páginas oficiales <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: idioma de los documentos</a> e <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: qué es un affidavit de traducción</a>. Fíjate en lo que <strong>no</strong> pide: apostilla. IRCC trabaja con copias digitales y con la traducción; la <a href="/blog/que-es-la-apostilla-de-la-haya">apostilla</a> solo aparece si otra autoridad del proceso (una universidad, un colegio profesional, un organismo de evaluación de credenciales) la exige por su cuenta.</p>

      <h2>Cómo lo cumple una traducción jurada española (y dónde está el matiz)</h2>
      <p>Una traducción jurada del MAEC es una traducción certificada en el sentido más fuerte que existe en España: la firma una persona nombrada por el Ministerio de Asuntos Exteriores, con número comprobable en el <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">listado oficial</a>, y lleva certificación, firma, sello, fecha y una copia sellada del original. Para IRCC añado mis datos de contacto en la propia certificación y una declaración expresa de competencia en ambos idiomas y de exactitud, que es el contenido del affidavit.</p>
      <p>El matiz es de forma: IRCC define <em>certified translator</em> como miembro de una asociación canadiense, y mi nombramiento es un título oficial del Estado español, no una afiliación. En la práctica muchos solicitantes presentan traducciones oficiales de su país sin incidencias, pero la norma escrita habla de traductor certificado <strong>o</strong> affidavit, y prefiero decírtelo antes que descubrirlo con un requerimiento. Si tu oficina o tu asesor de inmigración piden el affidavit, mi declaración se jura ante notario en España y te doy su coste con el presupuesto, antes de cobrar nada. Lo mismo cuento en la página para <a href="/traduccion-jurada-canada">clientes con trámites entre Canadá y España</a>.</p>

      <h2>Express Entry: qué documentos españoles se traducen</h2>
      <p>Express Entry (Federal Skilled Worker, Canadian Experience Class, Federal Skilled Trades y las nominaciones provinciales) es el expediente que más traduzco para Canadá. Los documentos en español que aparecen casi siempre:</p>
      <ul>
        <li><strong><a href="/traduccion-jurada-certificado-penales">Certificado de antecedentes penales</a></strong> del Ministerio de Justicia, para cada país en el que hayas vivido seis meses seguidos o más desde los 18 años. Traducción jurada: <strong>${eur("antecedentes-penales")}</strong>.</li>
        <li><strong><a href="/traduccion-jurada-titulo-universitario">Título universitario</a> y expediente académico</strong> para la evaluación de credenciales (ECA) de WES, ICAS, IQAS o el organismo de tu profesión. Cada evaluador tiene su propio procedimiento (WES, por ejemplo, pide que la universidad le envíe directamente la certificación académica) y exige traducción cuando los documentos no están en inglés o francés. Título: <strong>${eur("titulo-universitario")}</strong>; expediente: ${eur("expediente-academico")}.</li>
        <li><strong><a href="/traduccion-jurada-certificado-empresa">Cartas de referencia laboral, certificados de empresa y contratos</a></strong> que acreditan la experiencia declarada, con funciones, fechas, horas y salario. Certificado de empresa o nómina: <strong>${eur("certificado-empresa")}</strong>; cartas y contratos, presupuesto al verlos.</li>
        <li><strong><a href="/traduccion-jurada-certificado-matrimonio">Certificado de matrimonio</a></strong> o inscripción de pareja de hecho, y <strong><a href="/traduccion-jurada-partida-nacimiento">partidas de nacimiento</a></strong> de los hijos que te acompañan: <strong>${eur("certificado-matrimonio")}</strong> y <strong>${eur("partida-nacimiento")}</strong> cada una.</li>
        <li><strong>Justificantes de fondos</strong>: cartas del banco con saldo medio de seis meses. Muchos bancos las emiten en inglés; si la tuya está en español, se traduce.</li>
      </ul>
      <p>El examen de idioma (IELTS, CELPIP, TEF) y el reconocimiento médico con un <em>panel physician</em> ya se hacen en inglés o francés: no se traduce nada. La vida laboral de la Seguridad Social se puede pedir en inglés desde la propia sede electrónica; compruébalo antes de traducirla.</p>

      <h2>Permiso de estudios</h2>
      <p>Para estudiar en Canadá necesitas la carta de aceptación de una institución designada (DLI), la carta de atestación provincial que gestiona la propia institución para la mayoría de los programas y pruebas de fondos, además del expediente que te pidió la universidad al admitirte:</p>
      <ul>
        <li><strong>Títulos y expedientes</strong> de Bachillerato o de universidad, según el programa. La admisión los pide traducidos; IRCC, después, suele quedarse con la carta de aceptación.</li>
        <li><strong>Fondos</strong>: certificado de inversión garantizada (GIC) o extractos bancarios; si el dinero es de tus padres, carta de apoyo y partida de nacimiento para acreditar el parentesco.</li>
        <li>Para menores, <strong>declaración de custodio</strong> en Canadá y consentimiento de los padres.</li>
        <li><strong>Antecedentes penales</strong> solo si IRCC te los pide expresamente.</li>
      </ul>

      <h2>Reagrupación familiar: patrocinio de cónyuge, pareja, hijos y padres</h2>
      <p>En Canadá la reagrupación es un <em>sponsorship</em>: el residente o ciudadano canadiense patrocina y el familiar solicita. El expediente gira en torno a la <strong>prueba de la relación</strong>, y ahí los documentos españoles pesan:</p>
      <ul>
        <li><strong>Cónyuge</strong>: certificado literal de matrimonio del Registro Civil. El libro de familia ayuda, pero IRCC entiende mejor el certificado.</li>
        <li><strong>Pareja de hecho o <em>common-law</em></strong>: certificado del registro de parejas de hecho y pruebas de convivencia de al menos un año (empadronamiento conjunto, contrato de alquiler, facturas), que se traducen cuando estén en español.</li>
        <li><strong>Hijos dependientes</strong>: partidas de nacimiento y, si hay custodia compartida o un progenitor que no viaja, sentencia o consentimiento.</li>
        <li><strong>Padres y abuelos</strong>: partidas de nacimiento que enlacen a patrocinador y patrocinado.</li>
        <li><strong>Antecedentes penales</strong> del familiar patrocinado, de cada país en el que haya vivido seis meses o más desde los 18.</li>
        <li><strong>Sentencias de divorcio</strong> o certificados de defunción de matrimonios anteriores, cuando existan.</li>
      </ul>

      <h2>Tabla: documento, trámite, apostilla, affidavit y precio</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento español</th><th>Trámite habitual</th><th>¿Apostilla?</th><th>¿Affidavit?</th><th>Traducción jurada</th></tr></thead>
        <tbody>
          <tr><td>Certificado de antecedentes penales</td><td>Express Entry, patrocinio, estudios (si lo piden)</td><td>No para IRCC</td><td>Solo si tu oficina lo exige</td><td>${eur("antecedentes-penales")}</td></tr>
          <tr><td>Título universitario</td><td>ECA (WES, ICAS…), estudios</td><td>Según el evaluador</td><td>Según el evaluador</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Expediente académico</td><td>ECA, admisión universitaria</td><td>Según el evaluador</td><td>Según el evaluador</td><td>${eur("expediente-academico")}</td></tr>
          <tr><td>Certificado de matrimonio / pareja de hecho</td><td>Express Entry (cónyuge), patrocinio</td><td>No para IRCC</td><td>Solo si tu oficina lo exige</td><td>${eur("certificado-matrimonio")}</td></tr>
          <tr><td>Partida de nacimiento</td><td>Hijos, patrocinio de padres</td><td>No para IRCC</td><td>Solo si tu oficina lo exige</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Certificado de empresa, nóminas, cartas de referencia</td><td>Experiencia laboral</td><td>No</td><td>Solo si tu oficina lo exige</td><td>${eur("certificado-empresa")} (cartas: presupuesto)</td></tr>
          <tr><td>Extractos y cartas bancarias</td><td>Fondos</td><td>No</td><td>Solo si tu oficina lo exige</td><td>Presupuesto cerrado en menos de 2 h</td></tr>
        </tbody>
      </table></div>
      <p>Precios del <a href="/precios">catálogo</a> por documento estándar de una página; los documentos largos se presupuestan al verlos. Con el expediente completo te doy un único precio cerrado y una única fecha.</p>

      <h2>Cómo lo hacemos, paso a paso</h2>
      <ol>
        <li><strong>Me envías los documentos escaneados</strong> por WhatsApp, email o la <a href="/documentos">calculadora del catálogo</a>, completos y legibles, y me dices el programa (Express Entry, estudios, patrocinio) y, si lo sabes, qué formato acepta tu oficina.</li>
        <li><strong>En menos de 2 horas laborables</strong> te confirmo qué se traduce, si conviene affidavit y su coste, un precio cerrado y una fecha por escrito.</li>
        <li><strong>Traduzco al inglés, certifico, firmo y sello</strong> cada documento, con mis datos de contacto y la declaración de competencia y exactitud en la certificación; los nombres y las fechas quedan iguales en todos.</li>
        <li><strong>Recibes el PDF firmado electrónicamente</strong> en el día para los certificados breves; súbelo tal cual al portal de IRCC, sin reescanearlo. Si hace falta affidavit notarial o papel, lo enviamos por mensajería a Canadá con el coste del transportista en el presupuesto.</li>
      </ol>
      <p>Si tu caso es el contrario, documentos canadienses para un trámite en España, la <a href="/traduccion-jurada-canada">guía para Canadá</a> explica la apostilla de Global Affairs Canada y la traducción jurada al español. Y para comparar con lo que piden Reino Unido, Irlanda y Australia, tienes <a href="/blog/traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia">traducción jurada para irse de España</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20preparo%20un%20tr%C3%A1mite%20con%20IRCC%20%28Canad%C3%A1%29%20y%20necesito%20traducir%20mis%20documentos%20al%20ingl%C3%A9s">Escríbeme por WhatsApp con tu lista de documentos y tu programa</a>
        y te digo qué se traduce, si hace falta affidavit, precio cerrado y plazo. También puedes ver la página de
        <a href="/traductor-jurado-ingles">traductora jurada de inglés</a>.
      </p>
    `,
    faq: [
      {
        q: "¿IRCC acepta una traducción jurada española sin affidavit?",
        a: "La norma de IRCC habla de traductor certificado canadiense o, en su defecto, affidavit del traductor. Mi traducción jurada lleva certificación, firma, sello del MAEC, fecha, datos de contacto y declaración de competencia y exactitud; muchos solicitantes la presentan sin incidencias, pero no puedo garantizar que tu oficina la equipare a un certified translator. Si te exigen el affidavit, lo juro ante notario en España y te doy el coste antes de empezar.",
      },
      {
        q: "¿Hay que apostillar los documentos españoles para IRCC?",
        a: "No, como regla general: IRCC trabaja con copias digitales y con la traducción. La apostilla solo hace falta si otra entidad del proceso, como un organismo de evaluación de credenciales o una universidad, la exige por su cuenta.",
      },
      {
        q: "¿Qué certificado de antecedentes penales pide Express Entry?",
        a: "El certificado de antecedentes penales del Ministerio de Justicia, de cada país en el que hayas vivido seis meses seguidos o más desde los 18 años, traducido al inglés. Pídelo cuando el resto del expediente esté listo, porque IRCC quiere certificados recientes.",
      },
      {
        q: "¿Puedo usar la misma traducción para WES y para IRCC?",
        a: "Sí, siempre que WES no te pida un formato distinto. El título y el expediente traducidos sirven para la evaluación de credenciales y después para el expediente de Express Entry; te entrego el PDF firmado, que puedes reutilizar sin coste.",
      },
      {
        q: "¿Cuánto cuesta traducir los documentos para patrocinar a mi pareja?",
        a: `El certificado de matrimonio cuesta ${eur("certificado-matrimonio")}, cada partida de nacimiento ${eur("partida-nacimiento")} y el certificado de antecedentes penales ${eur("antecedentes-penales")}, con entrega en el día (hasta 10 páginas). Las pruebas de convivencia (empadronamiento, contratos, facturas) se presupuestan al verlas.`,
      },
    ],
  },
  {
    slug: "homologar-titulo-india-espana-apostilla-mea-traduccion-jurada",
    metaDescription:
      "Homologar un título de India en España: qué vía te corresponde, qué pide el Ministerio, cómo obtener la apostilla del MEA y qué lleva traducción jurada.",
    translationOf: "indian-degree-recognition-spain-mea-apostille-sworn-translation",
    title: "Homologar un título de la India en España: documentos, apostilla MEA y traducción jurada",
    excerpt:
      "Homologación, equivalencia o acceso a la universidad: qué vía te corresponde con un título indio, qué documentos pide el Ministerio, cómo se obtiene la apostilla del MEA y qué traduzco de forma jurada al español. Orden correcto, errores habituales y precios reales.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["india", "academico", "apostilla"],
    readingTime: "9 min",
    image: "/fotos/blog/homologar-titulo-india-espana-apostilla-mea-traduccion-jurada.webp",
    alt: "Edificio de un campus universitario de la India tras una gran pradera, para la homologación de un título indio en España",
    html: `
      <p>Para que un título universitario de la India valga en España hay que pedir su <strong>homologación</strong> (si da acceso a una profesión regulada, como medicina, enfermería, ingeniería o arquitectura) o su <strong>equivalencia</strong> a nivel de Grado o Máster (para el resto), ante el Ministerio competente en universidades, con tres documentos apostillados por el <strong>Ministry of External Affairs (MEA)</strong> de la India y traducidos de forma jurada al español: el <a href="/traduccion-jurada-titulo-universitario">título</a> (<em>degree certificate</em>), el expediente completo (<em>consolidated marksheet</em> o <em>transcript</em>) y, en la homologación, el plan de estudios. La traducción jurada del título cuesta <strong>${eur("titulo-universitario")}</strong> y se entrega en el día; el expediente se presupuesta al verlo. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y cada mes traduzco expedientes de universidades indias para este trámite; esta es la guía que doy a mis clientes antes de empezar.</p>

      <p>Un aviso honesto: la resolución (si te homologan, qué equivalencia te conceden y cuánto tarda) la decide el Ministerio, y los plazos reales se miden en meses. Yo me ocupo de que la parte documental llegue bien a la primera: apostilla correcta, traducción completa y coherente, y ningún requerimiento por un papel.</p>

      <h2>Homologación, equivalencia o acceso: cuál te corresponde</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Quieres…</th><th>Vía</th><th>Ante quién</th><th>Documentos indios</th></tr></thead>
        <tbody>
          <tr><td>Ejercer una profesión regulada (médico, enfermera, ingeniero, arquitecto, farmacéutico, abogado…)</td><td><strong>Homologación</strong> a un título español concreto</td><td>Ministerio competente en universidades (sede electrónica)</td><td>Título, expediente completo, plan de estudios, acreditación del derecho a ejercer en India si la tienes</td></tr>
          <tr><td>Que tu título cuente como Grado o Máster para trabajar en una profesión no regulada, opositar o seguir estudiando</td><td><strong>Equivalencia</strong> a nivel académico y rama</td><td>El mismo Ministerio</td><td>Título y expediente completo</td></tr>
          <tr><td>Entrar en una universidad española con estudios de secundaria (Class XII)</td><td>Homologación del bachillerato y acreditación para el acceso</td><td>Ministerio de Educación y UNEDasiss</td><td>Certificados de Class X y XII con marksheets</td></tr>
          <tr><td>Hacer un máster en España con tu bachelor indio</td><td>Admisión directa (sin homologar) si la universidad lo acepta</td><td>La universidad</td><td>Lo que pida la universidad: título y transcript traducidos</td></tr>
        </tbody>
      </table></div>
      <p>La homologación y la equivalencia de títulos universitarios se rigen por el Real Decreto 889/2022. Para un máster español muchas universidades admiten un bachelor extranjero sin homologar; pregúntalo antes de iniciar un trámite que puede tardar meses. La guía general, sin distinguir por país, está en <a href="/blog/homologacion-titulo-universitario-extranjero-espana">homologar un título universitario extranjero en España</a>.</p>

      <h2>Qué documentos indios pide el Ministerio</h2>
      <ul>
        <li><strong>Degree certificate</strong> (el título definitivo, expedido en la convocation). El <em>provisional certificate</em> sirve para empezar la solicitud si el definitivo tarda, pero el Ministerio querrá el título final; tradúcelos los dos si tienes ambos.</li>
        <li><strong>Consolidated marksheet o transcript</strong> con todas las asignaturas, semestres, notas y, a ser posible, créditos u horas. Si tu universidad solo emite marksheets por semestre, pide la consolidada: la traducción sale más limpia y el Ministerio la entiende mejor.</li>
        <li><strong>Syllabus o plan de estudios</strong> sellado por la universidad, solo para la homologación a profesión regulada: el Ministerio compara contenidos y horas con el título español.</li>
        <li><strong>Acreditación del ejercicio profesional en India</strong> cuando exista (registro en el National Medical Council, el Bar Council, el Pharmacy Council…), para las profesiones reguladas.</li>
        <li><strong>Pasaporte</strong> (no se traduce) y justificante de la tasa.</li>
      </ul>
      <p>Dos particularidades indias que conviene prever: los nombres de una sola palabra y el campo <em>father's name</em>, que traduzco tal cual sin inventar apellidos, y las calificaciones en porcentaje, CGPA o <em>division</em>, que reproduzco literalmente y con su escala; la conversión a la escala española la hace el Ministerio, no la traductora. Un bachelor de tres años (BA, BSc, BCom) y uno de cuatro (BTech, BE) no siempre reciben la misma equivalencia; se resuelve caso por caso.</p>

      <h2>La apostilla del MEA, paso a paso</h2>
      <p>La India forma parte del Convenio de La Haya, así que sus documentos se legalizan con <a href="/blog/que-es-la-apostilla-de-la-haya">apostilla</a>, no por vía consular. Para los documentos académicos el circuito es:</p>
      <ol>
        <li><strong>Verificación previa</strong> por la universidad que expidió el título y, según el estado, atestación del departamento de educación o de recursos humanos (HRD) estatal.</li>
        <li><strong>Apostilla del MEA</strong>, que se solicita a través de los centros de recogida y las agencias de externalización autorizadas por el Ministerio: una pegatina con código QR que se adhiere al documento y forma parte de él.</li>
        <li>Un documento, una apostilla: el título y el transcript se apostillan por separado.</li>
      </ol>
      <p>Importante: <strong>primero la apostilla y después la traducción</strong>. La apostilla se traduce como parte del documento; si me envías el título sin ella y la consigues después, hay que ampliar la traducción. El procedimiento del MEA para el resto de documentos (nacimiento, matrimonio, PCC) lo cuento en <a href="/blog/documentos-indios-visado-espana-apostilla-mea">documentos indios para un visado de España</a>.</p>

      <h2>Qué traduzco y cuánto cuesta</h2>
      <p>Traduzco del inglés al español los documentos emitidos en inglés por la universidad india, apostilla incluida. Si tu título está solo en hindi u otra lengua regional, necesitas antes la versión inglesa oficial de la propia universidad (la mayoría la emite); no traduzco a partir de traducciones no oficiales, porque el Ministerio las rechaza.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento</th><th>¿Apostilla MEA?</th><th>Traducción jurada</th><th>Plazo</th></tr></thead>
        <tbody>
          <tr><td>Degree certificate (1 página)</td><td>Sí</td><td>${eur("titulo-universitario")}</td><td>En el día (hasta 10 págs.)</td></tr>
          <tr><td>Provisional certificate</td><td>Sí, si lo presentas</td><td>${eur("titulo-universitario")}</td><td>En el día (hasta 10 págs.)</td></tr>
          <tr><td>Consolidated marksheet / transcript</td><td>Sí</td><td>${eur("expediente-academico")}</td><td>Fecha cerrada con el presupuesto</td></tr>
          <tr><td>Syllabus / plan de estudios</td><td>Normalmente basta el sello de la universidad; confírmalo</td><td>Presupuesto cerrado en menos de 2 h</td><td>Según extensión</td></tr>
          <tr><td>Certificado de registro profesional</td><td>Sí</td><td>Presupuesto cerrado en menos de 2 h</td><td>En el día (hasta 10 págs.)</td></tr>
          <tr><td>Pasaporte</td><td>No</td><td>No se traduce</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>Precios del <a href="/precios">catálogo</a> por documento estándar de una página. El plan de estudios puede tener decenas de páginas: lo presupuesto al verlo, y si el Ministerio solo exige las asignaturas de tu especialidad, te lo digo para no traducir de más. Qué incluye el precio del título lo explico en <a href="/blog/cuanto-cuesta-traducir-titulo-universitario">cuánto cuesta traducir un título universitario</a>.</p>

      <h2>En qué orden hacerlo (y los errores que veo cada mes)</h2>
      <ol>
        <li><strong>Reúne los originales definitivos</strong>: degree certificate, consolidated marksheet y, si vas a homologar, el syllabus sellado.</li>
        <li><strong>Apostilla del MEA</strong> en cada documento, con la verificación previa que exija tu estado.</li>
        <li><strong>Escanea todo</strong>, apostillas incluidas, y me lo envías por WhatsApp, email o la calculadora de la web; te doy precio cerrado y fecha en menos de 2 horas.</li>
        <li><strong>Traducción jurada</strong> del lote, con nombres, fechas y asignaturas idénticos en todos los documentos; PDF firmado electrónicamente para la sede.</li>
        <li><strong>Solicitud en la sede electrónica</strong> del Ministerio, pago de la tasa y espera. Si llega un requerimiento, me lo reenvías y lo resolvemos.</li>
      </ol>
      <p>Los errores más frecuentes: traducir antes de apostillar; presentar solo el título sin el expediente completo; enviar marksheets sueltas de cada semestre con nombres escritos de forma distinta; y traducir el título a partir de una versión en hindi con una traducción no oficial al inglés. Todos se evitan con el orden de arriba.</p>
      <p>Si vives en la India y el título es solo una parte de tu expediente (visado de estudios, nómada digital, reagrupación), en la guía para <a href="/traduccion-jurada-india">clientes de la India</a> tienes el cuadro completo de documentos, apostillas y pago con tarjeta india.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20quiero%20homologar%20mi%20t%C3%ADtulo%20de%20la%20India%20en%20Espa%C3%B1a%20y%20necesito%20traducci%C3%B3n%20jurada">Envíame tu título y tu transcript por WhatsApp</a>
        y te digo qué apostillar, qué traducir y cuánto cuesta el lote. También puedes ver la página de
        <a href="/traductor-jurado-ingles">traductora jurada de inglés</a>.
      </p>
    `,
    faq: [
      {
        q: "¿Homologación o equivalencia para mi título indio?",
        a: "Homologación si vas a ejercer una profesión regulada en España (medicina, enfermería, ingeniería, arquitectura, farmacia, abogacía…): equivale tu título a uno español concreto. Equivalencia si tu profesión no está regulada o quieres opositar o seguir estudiando: reconoce el nivel (Grado o Máster) y la rama. Para un máster español, pregunta primero a la universidad: muchas admiten el bachelor sin homologar.",
      },
      {
        q: "¿Necesito apostillar el título con el MEA antes de traducirlo?",
        a: "Sí. La apostilla del MEA se adhiere al documento y se traduce como parte de él. Si traduces antes de apostillar, la traducción no recoge la apostilla y hay que ampliarla. Primero la apostilla, después la traducción jurada.",
      },
      {
        q: "Mi título está en hindi, ¿me lo traduces?",
        a: "Solo estoy habilitada para inglés. Pide a tu universidad la versión inglesa oficial del título y del transcript (la mayoría la expide), apostíllala y la traduzco al español. Una traducción jurada hecha desde una traducción no oficial al inglés suele rechazarse.",
      },
      {
        q: "¿Sirve el provisional certificate para empezar?",
        a: "Sirve para iniciar la solicitud, pero el Ministerio pedirá el degree certificate definitivo. Si ya tienes los dos, tradúcelos juntos: la traducción del título cuesta lo mismo y te ahorras un requerimiento.",
      },
      {
        q: "¿Cuánto cuesta traducir el título y el transcript para la homologación?",
        a: `El título universitario de una página cuesta ${eur("titulo-universitario")} y se entrega en el día. El transcript o consolidated marksheet depende del número de páginas y asignaturas, así que te doy precio cerrado en menos de 2 horas al verlo. Con el lote completo, un único precio y una única fecha.`,
      },
    ],
  },
  // Expedientes de visado (19/11/2026): content/posts-expedientes.js
  ...POSTS_EXPEDIENTES_ES,
  {
    slug: "visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada",
    metaDescription:
      "Visado no lucrativo para España: qué documentos llevan apostilla y traducción jurada, cuáles no y los plazos de validez que marca cada consulado.",
    translationOf: "spain-non-lucrative-visa-apostille-sworn-translation",
    title: "Visado no lucrativo para España: qué documentos llevan apostilla y traducción jurada",
    excerpt:
      "Antecedentes penales, certificado médico, extractos bancarios y seguro: qué hay que apostillar, qué hay que traducir y qué acepta cada consulado sin traducción. Con los plazos de validez que publican Londres, Washington, Los Ángeles, Miami y Boston.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "apostilla", "estados-unidos", "reino-unido"],
    readingTime: "7 min",
    image: "/fotos/blog/visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada.webp",
    alt: "Plaza de Sevilla con una fuente y naranjos, el tipo de vida que busca quien pide el visado no lucrativo para España",
    html: `
      <p>El visado de residencia no lucrativa es el que piden quienes quieren vivir en España sin trabajar aquí: jubilados británicos, parejas estadounidenses con ahorros, familias que se toman un año. La lista de documentos es corta, pero casi todos los rechazos que veo vienen de lo mismo: un certificado sin apostillar, una traducción hecha antes de la apostilla o un papel que ha caducado mientras se preparaba el resto. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y traduzco expedientes de este visado cada semana. Aquí explico qué lleva apostilla, qué lleva traducción jurada y qué puedes ahorrarte.</p>
      <p>La lista completa, documento por documento, la tienes en mi <a href="/documentos-visado-no-lucrativo-espana">guía de documentos para el visado no lucrativo</a>. Este artículo se centra en la apostilla y la traducción.</p>

      <h2>La regla que aplican todos los consulados</h2>
      <p>Los consulados de España en Nueva York, Londres y Los Ángeles la publican con las mismas palabras: «Todos los documentos extranjeros deben presentarse legalizados o apostillados, y en caso de estar confeccionados en idioma distinto al español, acompañados de la correspondiente traducción». De ahí salen dos preguntas para cada papel: si es un documento público extranjero, necesita apostilla; si está en inglés, necesita traducción. Luego cada consulado añade sus excepciones, y ahí está el ahorro.</p>

      <h2>Antecedentes penales: apostilla y traducción siempre</h2>
      <p>Es el documento que no admite atajos. En Estados Unidos los consulados piden el certificado del FBI. Nueva York lo dice así: «son válidos los registros emitidos por el FBI. No se aceptarán verificaciones de antecedentes de la policía local ni de la policía estatal». Washington tampoco acepta los estatales. Al ser un documento federal, la apostilla la pone el Departamento de Estado, y Los Ángeles avisa de que una apostilla local no vale. En Reino Unido, el consulado de Londres pide el certificado ACRO.</p>
      <p>En cuanto al plazo, Londres, Los Ángeles, Washington, Miami y Boston coinciden: el certificado no puede tener más de seis meses. Y todos exigen traducción al español. El orden correcto lo explico en el artículo sobre <a href="/blog/antecedentes-penales-fbi-visado-espana-apostilla-traduccion">el certificado del FBI, su apostilla y su traducción</a>.</p>

      <h2>Certificado médico: depende de cómo lo redactes</h2>
      <p>Tiene que decir que no padeces enfermedades con repercusiones graves para la salud pública según el Reglamento Sanitario Internacional de 2005, y los consulados que he consultado lo quieren con menos de tres meses (90 días en Los Ángeles y Washington). Con la traducción hay margen. Washington y Los Ángeles publican un modelo bilingüe y dicen expresamente que, si lo usas, no hace falta traducirlo. Londres pide traducción jurada y, además, la apostilla de La Haya sobre el certificado. En las páginas de los consulados de Estados Unidos no he encontrado que exijan apostilla para el certificado médico.</p>
      <p>El texto exacto y los errores habituales están en <a href="/blog/certificado-medico-visado-espana-que-debe-decir-traduccion">qué tiene que decir el certificado médico</a>.</p>

      <h2>Medios económicos: lo que más varía</h2>
      <p>Hay que acreditar el 400 % del IPREM para el titular y un 100 % más por cada familiar. El consulado de Washington publica la cuenta para 2026: con un IPREM de 600 € al mes, son 28.800 € al año para el solicitante y 7.200 € por cada familiar a cargo.</p>
      <p>Con la traducción de los extractos bancarios cada consulado va por su lado. Washington pide los de los últimos tres meses de todas las cuentas y aclara que no hace falta traducirlos; lo que sí quiere traducido es el certificado del banco y los documentos de la pensión o de los ingresos periódicos. Boston tampoco pide traducir los extractos. Londres y Miami no publican ninguna excepción, así que allí rige la regla general. Lo cuento con detalle en <a href="/blog/extractos-bancarios-nominas-declaraciones-renta-visado-traduccion">extractos bancarios, nóminas y declaraciones de la renta</a>.</p>

      <h2>Seguro médico</h2>
      <p>Si contratas el seguro con una aseguradora española, el certificado viene en español y no hay nada que traducir. Si la póliza es extranjera y el certificado está en inglés, se le aplica la regla general. Los consulados de Estados Unidos exigen que el seguro no tenga copagos ni franquicias; Londres acepta también el formulario S1 de los pensionistas británicos una vez registrado.</p>

      <h2>Partidas de matrimonio y de nacimiento</h2>
      <p>Solo hacen falta si te acompañan tu cónyuge o tus hijos. Llevan apostilla y traducción jurada, y aquí la trampa es la fecha: Los Ángeles y Miami las quieren expedidas en los últimos seis meses; Boston, en los últimos doce, salvo la de nacimiento. Una partida de matrimonio de hace veinte años, por muy original que sea, puede no servir. Pide una copia certificada nueva antes de apostillar.</p>

      <h2>¿Se traduce la apostilla?</h2>
      <p>Washington, Miami y Boston lo resuelven en una frase: la traducción no necesita apostilla y la apostilla no necesita traducción. Londres dice que no hay que traducirla si uno de los idiomas en que está expedida es el español. No he visto ningún consulado que la exija traducida, pero si tu oficina te la pide, la incluyo. En los documentos con precio fijo no cambia el importe.</p>
      <p>Otro detalle de Londres: la apostilla tiene que legalizar la firma de quien expide el certificado (el médico colegiado, el funcionario de policía), no la de un notario o un solicitor que haya compulsado una copia.</p>

      <h2>El orden que evita repetir trabajo</h2>
      <ol>
        <li>Pide los certificados con fecha reciente.</li>
        <li>Apostilla cada uno en el país que lo emitió.</li>
        <li>Mándame los documentos ya apostillados, escaneados por las dos caras.</li>
        <li>Presenta el original con su apostilla y mi traducción jurada.</li>
      </ol>
      <p>Si traduces antes de apostillar y luego el consulado quiere la apostilla en la traducción, hay que ampliarla. Un caso habitual: una pareja de Florida traduce sus certificados del FBI en cuanto los recibe y pide la apostilla después; cuando llega, cinco semanas más tarde, el certificado médico está a punto de cumplir los tres meses. Empezar por la apostilla federal, que es lo más lento, y dejar el médico para el final suele cuadrar mejor las fechas.</p>

      <h2>Cuánto cuesta traducir el expediente</h2>
      <p>El lote típico de un solicitante (antecedentes, certificado médico y partida de nacimiento o matrimonio) entra en el Spain Visa Pack: hasta ${pack("visa").documents} documentos y ${pack("visa").pages} páginas por ${pack("visa").price} €. Para dos adultos está el Family Pack, ${pack("visa-family").price} €. Si los documentos sueltos suman menos, pagas la suma. Y si además hay que traducir extractos o pólizas largas, lo presupuesto como <a href="/traduccion-jurada-expediente-completo-visado">expediente completo</a>. Hasta ${SAME_DAY_MAX_PAGES} páginas lo entrego en el día.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20estoy%20preparando%20el%20visado%20no%20lucrativo%20y%20quiero%20presupuesto%20para%20la%20traducci%C3%B3n%20jurada">Escríbeme por WhatsApp</a> con los documentos y el consulado donde tienes la cita, o mira antes la página de <a href="/traduccion-jurada-visados-espana">traducción jurada para visados de España</a>.</p>
    `,
    faq: [
      {
        q: "¿Qué documentos del visado no lucrativo necesitan apostilla?",
        a: "Los documentos públicos extranjeros: el certificado de antecedentes penales y, si te acompaña la familia, las partidas de matrimonio y de nacimiento. El consulado de Londres también exige la apostilla en el certificado médico. Los extractos bancarios no son documentos públicos; consulta en tu consulado cómo los quiere.",
      },
      {
        q: "¿Hay que traducir los extractos bancarios?",
        a: "Depende del consulado. Washington y Boston publican que los extractos de los últimos tres meses no necesitan traducción. Londres y Miami no hacen esa excepción, así que se aplica la regla general de traducir lo que no esté en español.",
      },
      {
        q: "¿Cuánto tiempo valen los antecedentes penales para el visado?",
        a: "Los consulados de Londres, Los Ángeles, Washington, Miami y Boston piden que el certificado no tenga más de seis meses en el momento de presentar la solicitud. El certificado médico es más corto: tres meses.",
      },
      {
        q: "¿Puede traducir los documentos un traductor de mi país?",
        a: "Los consulados de Los Ángeles y Washington remiten al buscador de traductores-intérpretes jurados del Ministerio de Asuntos Exteriores español. Una traducción jurada firmada por un traductor nombrado por ese Ministerio es válida en España por sí misma, también para la renovación posterior en la oficina de extranjería.",
      },
      {
        q: "¿En cuánto tiempo tengo las traducciones?",
        a: `Hasta ${SAME_DAY_MAX_PAGES} páginas, en el día si recibo los documentos antes de las ${SAME_DAY_CUTOFF.es}. De ${SAME_DAY_MAX_PAGES + 1} a ${OVER_LIMIT_MAX_PAGES} páginas, en ${OVER_LIMIT_HOURS} horas.`,
      },
    ],
  },
  {
    slug: "antecedentes-penales-fbi-visado-espana-apostilla-traduccion",
    metaDescription:
      "Certificado del FBI para un visado español: primero el certificado, después la apostilla del Departamento de Estado y al final la traducción jurada.",
    translationOf: "fbi-background-check-spanish-visa-apostille-translation-order",
    title: "Antecedentes penales del FBI para un visado español: apostilla del Departamento de Estado y traducción jurada, en qué orden",
    excerpt:
      "El certificado del FBI es un documento federal: lo apostilla el Departamento de Estado, no la Secretary of State de tu estado. El orden correcto, lo que tarda cada paso según las páginas oficiales y cómo encajarlo en los seis meses de validez.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["estados-unidos", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/antecedentes-penales-fbi-visado-espana-apostilla-traduccion.webp",
    alt: "Huella dactilar en blanco y negro, como las que se toman para pedir el certificado de antecedentes penales del FBI",
    html: `
      <p>El orden es este: primero pides el certificado al FBI, después lo apostilla el Departamento de Estado en Washington y, con la apostilla ya puesta, se hace la traducción jurada al español. Cambiar el orden es el error que más veo en expedientes de visado de clientes estadounidenses, y casi siempre cuesta semanas. Soy Elena Peñaranda, traductora jurada de inglés nº 7310. Te cuento cada paso con los datos que publican el FBI, el Departamento de Estado y los consulados de España, consultados en diciembre de 2026.</p>

      <h2>Por qué el del FBI y no el de tu estado</h2>
      <p>Porque lo dicen los consulados. El de Nueva York: «son válidos los registros emitidos por el FBI. No se aceptarán verificaciones de antecedentes de la policía local ni de la policía estatal». El de Washington tampoco admite certificados estatales o locales. El documento se llama Identity History Summary y es el que hay que presentar para el visado no lucrativo, el de nómada digital, el de estudios de larga duración y la reagrupación.</p>
      <p>Washington, Miami y Boston añaden algo que se olvida a menudo: si en los últimos cinco años has vivido seis meses o más en otro país, también piden el certificado de ese país.</p>

      <h2>Paso 1: pedir el certificado</h2>
      <p>El FBI ofrece tres vías: por internet, por correo o a través de un <em>channeler</em> autorizado. La tasa es de 18 dólares por persona y el propio FBI avisa de que no se puede pagar más por ir más rápido. Si lo pides por internet y te toman las huellas electrónicamente en una oficina de correos participante, el resultado llega en unas 48 horas. Si mandas la tarjeta de huellas por correo, el FBI habla de hasta 15 días desde que la recibe.</p>
      <p>Los channelers solo pueden tramitar solicitudes de ciudadanos estadounidenses o residentes permanentes que estén en Estados Unidos, y pueden cobrar un suplemento. Si ya vives fuera, tu vía es la del FBI directamente.</p>

      <h2>Paso 2: la apostilla federal</h2>
      <p>Aquí está la confusión. Una partida de nacimiento de Texas la apostilla la Secretary of State de Texas. El certificado del FBI lo emite el Departamento de Justicia, es un documento federal, y la apostilla la pone la Office of Authentications del Departamento de Estado. El consulado de Los Ángeles lo deja claro: tiene que llevar la apostilla federal y una apostilla local no es válida.</p>
      <p>El FBI no apostilla. Lo que dice en su página es que puedes enviar el documento autenticado por el FBI al Departamento de Estado para pedir la apostilla. Se solicita con el formulario DS-4194 y cuesta 20 dólares por documento. Los plazos que publica hoy el Departamento de Estado: cinco semanas desde que lo reciben si lo mandas por correo y siete días hábiles si lo entregas en persona en su oficina de Washington, de lunes a jueves a primera hora y sin cita. Esos plazos cambian a lo largo del año, así que míralos en su página antes de calcular fechas.</p>
      <p>Dos avisos oficiales más. El Departamento de Estado pide que no lleves el original a un notario. Y el consulado de Washington no acepta el certificado si está alterado o dañado, y pone un ejemplo muy concreto: el daño de quitarle las grapas. Cuando te llegue con la apostilla grapada, no lo desmontes para escanearlo. Hazle una foto página a página.</p>
      <p>Qué documentos van al Departamento de Estado y cuáles a cada estado lo explico en <a href="/blog/apostilla-estados-unidos-secretary-of-state-departamento-de-estado">apostilla en Estados Unidos: Secretary of State o Departamento de Estado</a>.</p>

      <h2>Paso 3: la traducción jurada</h2>
      <p>Con el certificado apostillado en la mano, me lo envías escaneado o fotografiado completo. Lo traduzco al español, lo certifico con mi firma y sello y te lo devuelvo en PDF con firma electrónica. El certificado del FBI tiene precio fijo: ${eur("antecedentes-penales")}, y lo entrego en el día si llega antes de las ${SAME_DAY_CUTOFF.es}.</p>
      <p>Sobre si hay que traducir también la apostilla: Washington, Miami y Boston publican que la apostilla no necesita traducción. Si tu consulado o, más adelante, tu oficina de extranjería la quiere traducida, la incluyo y el precio fijo no cambia.</p>
      <p>Hay quien me pregunta si puede traducir primero para ganar tiempo. Se puede, pero no lo recomiendo. La traducción jurada va unida a una copia del documento que se ha traducido; si ese documento todavía no lleva la apostilla, mi certificación se refiere a un documento distinto del que vas a presentar.</p>

      <h2>Cómo encajarlo en los seis meses</h2>
      <p>Los consulados de Londres, Los Ángeles, Washington, Miami y Boston piden que el certificado de antecedentes no tenga más de seis meses al presentar la solicitud. El reloj empieza el día que el FBI lo emite, no el día de la apostilla. Si la apostilla por correo tarda cinco semanas, has gastado más de un mes de esos seis antes de tener nada que presentar.</p>
      <p>Un caso habitual: una profesora de Ohio que pide el certificado en enero «para ir adelantando», deja la apostilla para marzo y consigue cita consular en julio. El certificado cumple los seis meses unos días antes de la cita y hay que empezar de nuevo. Lo razonable es pedir el certificado cuando ya tengas una idea de la fecha de la cita, mandarlo a apostillar el mismo día que llega y dejar la traducción, que es cuestión de horas, para el final.</p>

      <h2>Si el visado es para toda la familia</h2>
      <p>Cada adulto necesita su certificado, su apostilla y su traducción. Dos certificados del FBI, los certificados médicos y el certificado de matrimonio entran en el Spain Visa Family Pack (${pack("visa-family").price} €, hasta ${pack("visa-family").documents} documentos y ${pack("visa-family").pages} páginas). Una sola persona con antecedentes, certificado médico y partida suele encajar en el Spain Visa Pack, ${pack("visa").price} €.</p>
      <p>En la página de <a href="/traduccion-jurada-antecedentes-fbi">traducción jurada del certificado del FBI</a> tienes un ejemplo de cómo queda la traducción, y en la de <a href="/traduccion-jurada-visados-espana">visados de España</a>, el resto de documentos. Cuando tengas el certificado apostillado, <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20tengo%20mi%20certificado%20del%20FBI%20apostillado%20y%20necesito%20la%20traducci%C3%B3n%20jurada">mándamelo por WhatsApp</a> o súbelo en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Quién apostilla el certificado del FBI?",
        a: "La Office of Authentications del Departamento de Estado de EE. UU., porque es un documento federal. La Secretary of State de tu estado no puede apostillarlo, y los consulados de España no aceptan una apostilla estatal sobre este certificado.",
      },
      {
        q: "¿Puedo presentar un certificado de la policía estatal en lugar del FBI?",
        a: "Los consulados de Nueva York y Washington publican que no aceptan certificados de la policía estatal ni local. Piden el del FBI.",
      },
      {
        q: "¿Cuánto tarda la apostilla del Departamento de Estado?",
        a: "Según su página, a diciembre de 2026: cinco semanas desde la recepción si se envía por correo y siete días hábiles si se entrega en persona en Washington. Compruébalo antes de planificar, porque los plazos cambian.",
      },
      {
        q: "¿Qué validez tiene el certificado del FBI para el visado?",
        a: "Los consulados consultados (Londres, Los Ángeles, Washington, Miami y Boston) piden que el certificado de antecedentes penales no tenga más de seis meses en la fecha de la solicitud.",
      },
      {
        q: "¿Cuánto cuesta la traducción jurada del certificado del FBI?",
        a: `${eur("antecedentes-penales")}, IVA incluido, con la apostilla incluida si hay que traducirla. Se entrega en el día si lo recibo antes de las ${SAME_DAY_CUTOFF.es}.`,
      },
    ],
  },
  {
    slug: "certificado-medico-visado-espana-que-debe-decir-traduccion",
    metaDescription:
      "Certificado médico para el visado español: la frase exacta sobre el Reglamento Sanitario Internacional de 2005, quién lo firma y cuándo hay que traducirlo.",
    translationOf: "medical-certificate-spanish-visa-wording-translation",
    title: "Certificado médico para el visado español: qué tiene que decir y cómo se traduce",
    excerpt:
      "La frase que exigen los consulados, quién puede firmarlo, cuánto tiempo vale y en qué casos te ahorras la traducción con el modelo bilingüe. Con el texto literal que publican Londres, Washington y Miami.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "estados-unidos", "reino-unido"],
    readingTime: "6 min",
    image: "/fotos/blog/certificado-medico-visado-espana-que-debe-decir-traduccion.webp",
    alt: "Estetoscopio junto a un cuaderno con notas manuscritas en la mesa de un médico, para el certificado médico del visado español",
    html: `
      <p>El certificado médico es el documento más corto del expediente de visado y el que más veces hay que repetir. Ocupa media página, pero si no dice exactamente lo que el consulado espera, no sirve. Me llegan cada mes certificados perfectamente correctos desde el punto de vista médico («el paciente goza de buena salud») que el consulado no admite porque les falta una frase. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y esto es lo que tiene que decir, quién lo firma y cuándo hay que traducirlo.</p>

      <h2>La frase que no puede faltar</h2>
      <p>Los consulados de España piden un certificado médico que acredite que el solicitante «no padece enfermedades que puedan tener repercusiones graves para la salud pública de conformidad con el Reglamento Sanitario Internacional de 2005». La referencia al Reglamento Sanitario Internacional de 2005 es lo que el funcionario busca. Un certificado que diga que estás sano, que no tienes enfermedades contagiosas o que eres apto para viajar no la sustituye.</p>
      <p>El consulado de Londres publica el texto en los dos idiomas:</p>
      <ul>
        <li>En inglés: «This health certificate states that Mr./Mrs. (…) does not suffer from any of the diseases that may have serious public health repercussions in accordance with what is stipulated by the International Health Regulations of 2005».</li>
        <li>En español: «Este certificado médico acredita que el Sr./Sra. (…) no padece ninguna de las enfermedades que pueden tener repercusiones para la salud pública graves, de conformidad con lo dispuesto en el reglamento sanitario internacional de 2005».</li>
      </ul>
      <p>Miami y Washington usan una redacción casi idéntica. Mi consejo es que lleves a la consulta la frase impresa, tal como la publica tu consulado, y le pidas al médico que la copie sin cambiar nada. Los médicos tienden a mejorar el texto, y cada mejora es un riesgo.</p>

      <h2>Quién lo firma y qué debe llevar</h2>
      <p>Tiene que firmarlo un médico. El consulado de Washington lo precisa: un Doctor (Physician), no un Nurse Practitioner ni un Physician Assistant. Londres pide un médico colegiado (registered medical practitioner). En Estados Unidos es un punto delicado, porque en muchas consultas quien te atiende y firma los papeles es precisamente un nurse practitioner.</p>
      <p>El certificado debe ir en papel con membrete o llevar el sello del centro, con la firma del médico. En el modelo bilingüe de Washington son obligatorios el sello del centro médico, la firma y el número de licencia del médico, y avisan de que sin sello el modelo no es válido.</p>

      <h2>Cuánto tiempo vale</h2>
      <p>Poco. Londres lo quiere expedido dentro de los tres meses anteriores a la solicitud; Los Ángeles y Washington, dentro de los 90 días; Miami y Boston, con no más de tres meses. Es bastante menos que los seis meses de los antecedentes penales, así que el certificado médico debería ser lo último que pidas. He visto expedientes con todo listo en los que el certificado médico caducó esperando la apostilla de otro documento.</p>

      <h2>¿Hay que traducirlo?</h2>
      <p>Depende de cómo esté redactado y de tu consulado.</p>
      <p>Si usas el modelo bilingüe del consulado, no. Los Ángeles y Washington publican un modelo en inglés y español y dicen expresamente que, si se usa, no hace falta traducción. Miami enlaza uno parecido. Es la opción más barata y la que recomiendo cuando tu médico acepta rellenarlo.</p>
      <p>Si el médico lo expide en inglés en su propio papel, sí. Los Ángeles: si está en inglés, se requiere traducción al español. Miami pide que lo traduzca un traductor jurado o certificado. Londres exige traducción jurada al español y no ofrece modelo, solo el texto.</p>
      <p>Hay médicos que no firman un texto en un idioma que no entienden, y hacen bien. En ese caso el certificado sale en inglés, con la frase exacta, y yo lo traduzco. Un certificado médico de una página cuesta ${MIN_DOC_PRICE} € y lo entrego el mismo día. Tienes más detalles en la ficha de <a href="/traduccion-jurada-certificado-medico">traducción jurada de certificado médico</a>.</p>

      <h2>¿Y la apostilla?</h2>
      <p>Aquí Londres va por libre: exige que el certificado médico lleve la apostilla de La Haya (salvo los expedidos en España) y solo admite certificados emitidos en el Reino Unido o en España. La apostilla, además, tiene que legalizar la firma del médico, no la de un notario que haya compulsado una copia.</p>
      <p>En las páginas del visado no lucrativo de Los Ángeles, Washington, Miami y Boston no aparece ninguna exigencia de apostilla para el certificado médico. No puedo asegurarte que ningún consulado de Estados Unidos la pida, así que confírmalo en la página del tuyo o por correo antes de la cita.</p>

      <h2>Los errores que más se repiten</h2>
      <ul>
        <li>Falta la mención al Reglamento Sanitario Internacional de 2005.</li>
        <li>Lo firma un nurse practitioner o un physician assistant.</li>
        <li>No lleva sello ni membrete, o falta el número de licencia en el modelo bilingüe.</li>
        <li>Se pidió demasiado pronto y supera los tres meses el día de la cita.</li>
        <li>El médico rellena solo la parte inglesa del modelo bilingüe y tacha la española.</li>
        <li>El nombre no coincide con el del pasaporte: falta el segundo nombre o se usa el apellido de casada.</li>
      </ul>
      <p>Un caso habitual: una jubilada de Arizona que trae un certificado de su médico de siempre, en papel con membrete, que dice que «está en excelente estado de salud y no presenta enfermedades transmisibles». El consulado se lo devuelve. No hace falta otra revisión, solo que el médico vuelva a emitirlo con la frase del Reglamento. Y como es un documento nuevo, también hay que traducirlo de nuevo, salvo que esta vez use el modelo bilingüe.</p>

      <h2>Para qué visados se pide</h2>
      <p>Para el no lucrativo, el de estudios de larga duración, el de reagrupación familiar y el de familiares de españoles, entre otros. El resto de documentos de cada uno están en la página de <a href="/traduccion-jurada-visados-espana">traducción jurada para visados de España</a>, y si el tuyo es el no lucrativo, en <a href="/blog/visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada">qué documentos llevan apostilla y traducción jurada</a>.</p>
      <p>Si ya tienes el certificado, <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20necesito%20la%20traducci%C3%B3n%20jurada%20de%20un%20certificado%20m%C3%A9dico%20para%20un%20visado">mándame una foto por WhatsApp</a> antes de ir al consulado. Le echo un vistazo y te digo si lleva la frase, sin compromiso. Si prefieres subirlo con el resto del expediente, hazlo en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Qué tiene que decir el certificado médico para el visado de España?",
        a: "Que el solicitante no padece ninguna enfermedad que pueda tener repercusiones graves para la salud pública de conformidad con el Reglamento Sanitario Internacional de 2005. Sin esa referencia, los consulados no lo admiten.",
      },
      {
        q: "¿Puedo evitar la traducción del certificado médico?",
        a: "Sí, si tu consulado publica un modelo bilingüe y tu médico lo rellena. Los Ángeles y Washington indican que con su modelo no hace falta traducción. Londres no ofrece modelo y pide traducción jurada.",
      },
      {
        q: "¿Cuánto tiempo es válido el certificado médico?",
        a: "Tres meses o 90 días antes de la solicitud, según el consulado (Londres, Los Ángeles, Washington, Miami y Boston). Pídelo al final, cuando el resto del expediente esté listo.",
      },
      {
        q: "¿El certificado médico necesita apostilla?",
        a: "El consulado de Londres la exige para los certificados expedidos en el Reino Unido. En las páginas del visado no lucrativo de los consulados de Estados Unidos que he consultado no se menciona. Confírmalo con tu consulado.",
      },
      {
        q: "¿Cuánto cuesta traducir un certificado médico?",
        a: `Un certificado de una página cuesta ${MIN_DOC_PRICE} €, IVA incluido, y se entrega en el día. Si forma parte de un expediente de visado, suele salir mejor dentro del Spain Visa Pack.`,
      },
    ],
  },
  {
    slug: "extractos-bancarios-nominas-declaraciones-renta-visado-traduccion",
    metaDescription:
      "Extractos bancarios, nóminas y tax returns para un visado español: qué consulados los aceptan sin traducir y cuándo basta una traducción jurada parcial.",
    translationOf: "bank-statements-payslips-tax-returns-spanish-visa-translation",
    title: "Extractos bancarios, nóminas y declaraciones de la renta para un visado: ¿hay que traducirlo todo?",
    excerpt:
      "Los documentos económicos son los más largos del expediente y los que más encarecen la traducción. Qué consulados aceptan los extractos en inglés, qué quieren traducido de verdad y cómo funciona una traducción jurada parcial.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "precios", "nomada-digital", "estados-unidos"],
    readingTime: "7 min",
    image: "/fotos/blog/extractos-bancarios-nominas-declaraciones-renta-visado-traduccion.webp",
    alt: "Formularios 1040 de la declaración de la renta estadounidense junto a un móvil con la calculadora, documentos económicos de un visado español",
    html: `
      <p>No, no siempre hay que traducirlo todo. Depende del consulado, y la diferencia en dinero es grande: tres meses de extractos de dos cuentas pueden ser cuarenta páginas, y una declaración de la renta estadounidense completa, otras tantas. Antes de presupuestar un expediente con mucha documentación económica siempre pregunto lo mismo: en qué consulado presentas. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y aquí explico lo que publican los consulados, a diciembre de 2026, y cómo decidir qué traducir.</p>

      <h2>La regla general y sus excepciones</h2>
      <p>La norma de partida es la misma en todas partes: los documentos extranjeros que no estén en español se presentan con traducción. Lo que cambia es que algunos consulados eximen expresamente a los extractos bancarios y a las declaraciones de impuestos, y otros no dicen nada, con lo que la regla general se les aplica.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Consulado (visado)</th><th>Extractos bancarios</th><th>Otros documentos económicos</th></tr></thead>
        <tbody>
          <tr><td>Washington (no lucrativo)</td><td>Últimos 3 meses de todas las cuentas. No hace falta traducirlos.</td><td>Certificado del banco y documentos de pensión o ingresos periódicos: con traducción oficial o jurada. Última declaración de impuestos: sin traducción.</td></tr>
          <tr><td>Boston (no lucrativo)</td><td>Últimos 3 meses. No hace falta traducirlos.</td><td>Para no jubilados, declaraciones del IRS de los últimos 3 años, sin traducción.</td></tr>
          <tr><td>Los Ángeles (no lucrativo)</td><td>Últimos 3 meses. Sin excepción publicada.</td><td>Última declaración de impuestos. Se aplica la regla general de traducción.</td></tr>
          <tr><td>Los Ángeles (estudios)</td><td>Tres últimos extractos mensuales. No hace falta traducirlos.</td><td></td></tr>
          <tr><td>Londres y Miami (no lucrativo)</td><td>Sin excepción publicada: regla general.</td><td>Londres pide documentos originales y sellados.</td></tr>
        </tbody>
      </table></div>
      <p>Dos advertencias sobre esta tabla. La primera: la página de Boston dice en un sitio que los extractos no necesitan traducción y en otro que todos los requisitos obligatorios, incluidos los medios económicos, deben estar traducidos. Si presentas allí, pregunta por correo y guarda la respuesta. La segunda: estas páginas se actualizan sin avisar. Mira la de tu consulado la semana en que vayas a encargar la traducción.</p>

      <h2>Lo que casi siempre hay que traducir</h2>
      <p>Aunque los extractos se libren, hay documentos económicos que el consulado sí lee, y los quiere en español:</p>
      <ul>
        <li>El certificado del banco. Washington pide uno con el nombre y la dirección del banco, la identificación de la cuenta, la fecha de apertura, el saldo a 31 de diciembre y el saldo medio de los últimos doce meses, y lo exige con traducción oficial o jurada. Es una página. Compensa mucho más que traducir los extractos.</li>
        <li>La carta de la pensión o de la Seguridad Social, y cualquier documento de rentas periódicas.</li>
        <li>El certificado de la empresa o el contrato, en el visado de teletrabajo. Washington lo pide en español o acompañado de traducción.</li>
      </ul>

      <h2>Nóminas</h2>
      <p>Para el visado de teletrabajo de carácter internacional (el de nómada digital) hay que acreditar ingresos de al menos el 200 % del salario mínimo. El consulado de Washington publica la cuenta para 2026: con un salario mínimo de 1.221 €, son 2.442 € al mes, más 916 € por el primer familiar y 306 € por cada uno de los siguientes. Londres admite cualquier medio de prueba: contrato, extractos, nóminas.</p>
      <p>Ninguna de las páginas que he consultado da una regla específica sobre la traducción de las nóminas, así que les corresponde la general. Lo que suelo proponer es traducir el certificado de la empresa, que recoge el puesto, la antigüedad y el salario anual, y las tres últimas nóminas. Si pides el visado ya en España, ante la Unidad de Grandes Empresas, toda la documentación en inglés va con traducción jurada; lo explico en la página del <a href="/traduccion-jurada-visado-nomada-digital">visado de nómada digital</a>.</p>

      <h2>Declaraciones de la renta</h2>
      <p>Washington pide copia de la última declaración y Boston las de los tres últimos años para quien no está jubilado; los dos dicen que no hace falta traducirlas. Los Ángeles pide la última y no publica excepción. Una declaración estadounidense completa, con sus anexos, puede pasar de treinta páginas. Antes de traducirla entera, pregunta al consulado si le basta el formulario 1040 principal. No he encontrado ninguna página oficial que lo resuelva, y por eso no te lo doy como regla.</p>

      <h2>Cuándo basta una traducción parcial</h2>
      <p>Una traducción jurada puede ser parcial: traduzco las páginas o los apartados que necesitas y lo hago constar en la certificación, con una nota que indica qué partes del documento no se han traducido. Lo que no puedo hacer es resumir, ni presentar como completa una traducción que no lo es.</p>
      <p>Que el organismo la acepte es otra cuestión, y no hay ninguna norma publicada que lo garantice: ni las páginas de los consulados ni la orden que regula la firma de las traducciones juradas (Orden AUC/213/2025) hablan de traducciones parciales. Por eso mi criterio es este:</p>
      <ul>
        <li>Si el consulado dice que los extractos no se traducen, no los traduzcas.</li>
        <li>Si no dice nada y son muchas páginas, pregunta por escrito si aceptan la traducción de las páginas de resumen (titular, número de cuenta, saldo inicial y final de cada mes) con los extractos completos adjuntos en inglés.</li>
        <li>Si te dicen que no, o no contestan y la cita es pronto, se traduce todo. Un requerimiento cuesta más tiempo que la traducción.</li>
      </ul>
      <p>Un caso habitual: un matrimonio de Chicago con tres cuentas y una cartera de inversión, 62 páginas de extractos en total. Su consulado confirmó por correo que bastaba con el certificado del banco traducido y los extractos en inglés. Acabaron traduciendo cuatro páginas.</p>

      <h2>Cuánto cuesta lo que sí hay que traducir</h2>
      <p>Un certificado de empresa o una nómina tienen precio fijo: ${eur("certificado-empresa")}. Los extractos y las declaraciones van por página, a ${PRICE_PER_PAGE} €. Cuando el conjunto pasa de diez páginas lo presupuesto como expediente completo, con un solo precio cerrado: ${FILE_MID_PER_PAGE} € por página de ${FILE_MID_MIN_PAGES} a ${FILE_MID_MAX_PAGES} páginas y ${FILE_PER_PAGE} € por página de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX}. Los ejemplos están en <a href="/traduccion-jurada-expediente-completo-visado">expediente completo de visado</a> y el resto de tarifas, en <a href="/precios">precios</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20tengo%20extractos%20y%20documentos%20econ%C3%B3micos%20para%20un%20visado%20y%20no%20s%C3%A9%20qu%C3%A9%20hay%20que%20traducir">Mándame los documentos por WhatsApp</a> y dime el consulado. Te digo qué traduciría y qué no, con el precio cerrado de cada opción, antes de que decidas. También puedes subirlos en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Hay que traducir los extractos bancarios para el visado no lucrativo?",
        a: "Depende del consulado. Washington y Boston publican que los extractos de los últimos tres meses no necesitan traducción. Los Ángeles, Londres y Miami no publican esa excepción para el no lucrativo, así que se aplica la regla general de traducir lo que no está en español.",
      },
      {
        q: "¿Cuántos meses de extractos piden?",
        a: "Tres meses en todos los consulados que indican una cifra (Washington, Boston y Los Ángeles). Washington los pide de todas las cuentas.",
      },
      {
        q: "¿Existe la traducción jurada parcial?",
        a: "Sí. Traduzco solo las páginas o apartados que necesitas y la certificación indica que la traducción es parcial y qué se ha omitido. Si el organismo la acepta depende de él: conviene confirmarlo por escrito antes.",
      },
      {
        q: "¿Tengo que traducir mi tax return completo?",
        a: "Washington y Boston indican que las declaraciones de impuestos no necesitan traducción. Si tu consulado no dice nada, pregunta si le basta el formulario principal antes de traducir todos los anexos.",
      },
      {
        q: "¿Cuánto cuesta traducir extractos bancarios?",
        a: `${PRICE_PER_PAGE} € por página como documento suelto. Dentro de un expediente completo de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX} páginas, ${FILE_PER_PAGE} € por página; de ${FILE_MID_MIN_PAGES} a ${FILE_MID_MAX_PAGES} páginas, ${FILE_MID_PER_PAGE} € por página.`,
      },
    ],
  },
  {
    slug: "partida-nacimiento-literal-o-extracto-cual-pedir",
    metaDescription:
      "Partida de nacimiento literal o en extracto: diferencias, cuál pedir para España, USCIS, Reino Unido e Irlanda y cómo se traduce cada una.",
    translationOf: "spanish-birth-certificate-literal-or-extract-which-one",
    title: "Partida de nacimiento literal o en extracto: cuál pedir para España y para USCIS",
    excerpt:
      "El Registro Civil expide dos tipos de certificado de nacimiento y no sirven igual para todo. Qué dice cada uno, cuál piden fuera y cuál conviene traducir.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["certificados", "estados-unidos", "reino-unido", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/partida-nacimiento-literal-o-extracto-cual-pedir.webp",
    alt: "Pies de un recién nacido envueltos en una manta blanca, imagen para la guía sobre la partida de nacimiento literal o en extracto",
    html: `
      <p>Pide el literal. Si solo vas a leer una línea de este artículo, que sea esa. El extracto vale para algunos trámites, pero el literal vale para todos, se pide igual y traducirlo cuesta lo mismo. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y traduzco partidas de nacimiento casi todas las semanas, en los dos sentidos: españolas que van a Estados Unidos, Reino Unido o Irlanda, y extranjeras que vienen a un registro o a una oficina de Extranjería en España.</p>

      <h2>Qué diferencia hay</h2>
      <p>El Ministerio de Justicia lo define así: el certificado literal es una copia literal de la inscripción de nacimiento, con todos los datos de identidad y del hecho del nacimiento. El certificado en extracto es un resumen de esa información.</p>
      <p>El extracto, a su vez, puede ser de tres clases. El ordinario se expide en castellano. El bilingüe se expide en castellano y en la lengua cooficial de la comunidad autónoma. El internacional o plurilingüe se expide en el idioma oficial de los países que ratificaron el Convenio de Viena de 8 de septiembre de 1976.</p>
      <p>Lo que hace distinto al literal son las notas marginales. Si te cambiaste el orden de los apellidos, si hubo una adopción o una rectificación, todo eso consta al margen de la inscripción, y el literal lo reproduce. Un resumen puede no recogerlo.</p>

      <h2>Cómo se pide</h2>
      <p>Los dos se piden igual: por internet en la sede electrónica del Ministerio de Justicia, en persona en el Registro Civil o por correo. Al pedirlo eliges el tipo. El certificado electrónico, con código seguro de verificación, solo está disponible cuando la inscripción es posterior a 1950 y el registro está informatizado; si no, te lo envían por correo y tarda más. Ese PDF con código de verificación lo puedo traducir directamente, sin esperar ningún papel.</p>

      <h2>Para Estados Unidos y USCIS</h2>
      <p>El Departamento de Estado, en su ficha de documentos civiles de España, dice que hay dos tipos de certificado de nacimiento del Registro Civil, el extracto y el literal, y que los dos son válidos porque los dos contienen la información exigida. No he encontrado en USCIS ninguna instrucción que exija uno u otro. Lo que sí exige es la traducción: cada certificado de nacimiento extranjero debe ir con una traducción certificada al inglés, y la norma (8 CFR 103.2(b)(3)) pide que sea completa, que el traductor certifique que es exacta y que declare su competencia en los dos idiomas.</p>
      <p>Entonces, ¿por qué recomiendo el literal si el extracto vale? Porque la traducción tiene que ser completa en los dos casos y, si después te piden acreditar un cambio de apellidos o la filiación con más detalle, el literal ya lo trae. Un caso habitual: una clienta de Valencia casada con un estadounidense tenía en casa un extracto de 2011. El abogado de inmigración prefirió el literal porque ella había invertido el orden de sus apellidos y solo constaba en la nota marginal. Lo pidió por la sede electrónica y traduje ese.</p>
      <p>La traducción para USCIS lleva su propia certificación en inglés, que no es exactamente la fórmula de la traducción jurada española. Lo explico en <a href="/traduccion-certificada-uscis">traducción certificada para USCIS</a> y en el artículo sobre <a href="/blog/traduccion-jurada-o-certificada-uscis-espana">traducción jurada o certificada</a>.</p>

      <h2>Para Reino Unido e Irlanda</h2>
      <p>En Reino Unido existen dos certificados propios: el corto, que solo lleva los datos del bebé, y el completo, que incluye los de los padres. Para un pasaporte británico, la oficina de pasaportes pide el completo. Si presentas una partida española en un trámite británico de nacionalidad o de pasaporte, el equivalente es el literal.</p>
      <p>Ni Reino Unido, ni Irlanda, ni Estados Unidos son parte del convenio de los certificados plurilingües, así que yo no contaría con ese formato para ninguno de los tres. Irlanda tiene una ventaja distinta: como Estado miembro de la UE aplica el Reglamento 2016/1191, que suprime la apostilla para los certificados de nacimiento entre países de la Unión. Si vas a Irlanda, mira también la página de <a href="/traduccion-jurada-irlanda">traducción jurada para Irlanda</a>.</p>

      <h2>Cuando el certificado es extranjero y el trámite es en España</h2>
      <p>La pregunta se repite al revés. Estados Unidos y Reino Unido también tienen versiones cortas y largas, y para España conviene siempre la larga. En una reagrupación familiar o en una nacionalidad lo que la Administración necesita ver es la filiación, y en el certificado corto británico los padres no aparecen.</p>
      <p>El resto de requisitos son los de cualquier documento extranjero. Para la nacionalidad por residencia, el Ministerio de Justicia pide la certificación de nacimiento "debidamente traducida y legalizada", que en países del Convenio de La Haya quiere decir con apostilla. En los visados, los consulados de Los Ángeles y Miami piden que los certificados civiles de los familiares se hayan expedido en los últimos seis meses. Explico la apostilla en <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya</a>.</p>

      <h2>Cuánto cuesta traducirla</h2>
      <p>Lo mismo en los dos casos: ${eur("partida-nacimiento")}, precio fijo por el documento completo con su apostilla, hasta ${FIXED_PRICE_MAX_PAGES} páginas. Una partida literal moderna ocupa una o dos. Las antiguas manuscritas, de libro, a veces son más largas o cuesta leerlas, y esas las miro antes de dar precio. Tienes el detalle en la ficha de <a href="/traduccion-jurada-partida-nacimiento">traducción jurada de partida de nacimiento</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20necesito%20traducir%20una%20partida%20de%20nacimiento">Envíame la partida por WhatsApp</a>, o una foto si todavía no tienes el PDF, y te confirmo si es la que te sirve antes de traducir nada. También puedes subirla en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿USCIS acepta la partida de nacimiento española en extracto?",
        a: "Según la ficha de documentos civiles de España del Departamento de Estado, tanto el extracto como el literal son válidos. Aun así recomiendo el literal, porque recoge las notas marginales (cambios de apellidos, rectificaciones) y evita tener que pedir otro certificado más adelante.",
      },
      {
        q: "¿El certificado plurilingüe me ahorra la traducción?",
        a: "Está pensado para los países que ratificaron el Convenio de Viena de 1976. Estados Unidos, Reino Unido e Irlanda no son parte, así que para esos destinos pide el literal y tradúcelo.",
      },
      {
        q: "¿Puedo traducir el certificado electrónico con CSV?",
        a: "Sí. El PDF de la sede electrónica con código seguro de verificación es un certificado válido y lo traduzco a partir de ese archivo.",
      },
      {
        q: "¿Cuánto cuesta la traducción jurada de una partida de nacimiento?",
        a: `${eur("partida-nacimiento")}, sea literal o en extracto, con la apostilla incluida si la lleva, hasta ${FIXED_PRICE_MAX_PAGES} páginas.`,
      },
      {
        q: "Mi partida es antigua y manuscrita. ¿Sirve?",
        a: "Para traducirla, sí, siempre que se lea. Lo que puede exigir el organismo es que el certificado sea reciente: los consulados de Los Ángeles y Miami, por ejemplo, piden certificados civiles expedidos en los últimos seis meses.",
      },
    ],
  },
  {
    slug: "apostilla-estados-unidos-secretary-of-state-departamento-de-estado",
    metaDescription:
      "Apostilla en Estados Unidos: qué documentos apostilla el Secretary of State de cada estado y cuáles el Departamento de Estado, con tasas y plazos.",
    translationOf: "us-apostille-secretary-of-state-or-department-of-state",
    title: "Apostilla en Estados Unidos: Secretary of State o Departamento de Estado según el documento",
    excerpt:
      "En Estados Unidos no hay una única oficina de apostillas. Depende de quién firmó el documento. Cómo saber adónde enviar cada papel, qué cuesta y qué errores retrasan un expediente.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["apostilla", "estados-unidos", "extranjeria"],
    readingTime: "7 min",
    image: "/fotos/blog/apostilla-estados-unidos-secretary-of-state-departamento-de-estado.webp",
    alt: "Vista aérea del capitolio del estado de Washington en Olympia, sede de un Secretary of State que apostilla documentos estatales",
    html: `
      <p>La apostilla la pone la autoridad de quien firmó el documento. Con eso se resuelve casi todo: un documento firmado por un funcionario federal se apostilla en el Departamento de Estado, en Washington, y uno expedido por un estado, en ese estado. Enviarlo a la oficina equivocada es el error que más veo en expedientes que vienen de Estados Unidos, y cuesta semanas. Soy Elena Peñaranda, traductora jurada de inglés nº 7310. Traduzco cada semana documentos estadounidenses con apostilla y he visto bastantes devueltos por este motivo.</p>

      <h2>Qué va al Departamento de Estado</h2>
      <p>La Office of Authentications del Departamento de Estado apostilla documentos firmados por un funcionario federal, un cónsul estadounidense o un notario militar. Su página pone estos ejemplos:</p>
      <ul>
        <li>el certificado de antecedentes del FBI y los documentos de tribunales federales (Departamento de Justicia);</li>
        <li>el certificado de naturalización (Seguridad Nacional);</li>
        <li>el certificado de residencia fiscal del IRS;</li>
        <li>documentos de la Seguridad Social, de la oficina de personal federal o de la oficina de patentes.</li>
      </ul>
      <p>Se pide con el formulario DS-4194 y cuesta 20 dólares por documento. Los plazos que publica: unas cinco semanas por correo desde que lo reciben, o siete días hábiles si lo entregas en persona en su oficina de Washington (600 19th Street NW), de lunes a jueves entre las 7:30 y las 9:00. Hay una vía de emergencia en el día para casos muy concretos. Una advertencia que repiten: no lleves el documento federal a un notario. Tiene que llegar con la firma original del organismo.</p>
      <p>Para un visado español, el documento federal de casi todos los expedientes es el del FBI. Explico el orden completo en <a href="/blog/antecedentes-penales-fbi-visado-espana-apostilla-traduccion">antecedentes del FBI para un visado</a>.</p>

      <h2>Qué va al estado</h2>
      <p>Todo lo que expide un estado o un condado: partidas de nacimiento, certificados de matrimonio y de defunción, sentencias de divorcio de tribunales estatales, títulos y expedientes académicos legalizados ante notario, poderes y declaraciones juradas. El consulado de España en Miami lo resume igual: los documentos federales, en el Departamento de Estado; los estatales, en la Secretaría de Estado del estado que los emitió.</p>
      <p>Cuenta el lugar donde se expidió el documento, no donde vives ahora. Si te casaste en Nevada y después te mudaste a Oregón, el certificado de matrimonio va a Nevada. Una familia que ha vivido en tres estados puede acabar tratando con tres oficinas, cada una con su formulario, su tasa y su dirección postal.</p>
      <p>En la mayoría de estados la oficina es el Secretary of State. Hay excepciones que constan en el listado de autoridades de la Conferencia de La Haya: en Alaska, Hawái y Utah apostilla el Lieutenant Governor; en Georgia, la autoridad de los secretarios judiciales (GSCCCA); en Nueva Jersey, la División de Hacienda. En Washington D. C. se ocupa la oficina de notarios y autenticaciones del distrito.</p>
      <p>Las tasas son bajas. Estas son las que publican cinco oficinas, a diciembre de 2026:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Oficina</th><th>Tasa por apostilla</th></tr></thead>
        <tbody>
          <tr><td>California</td><td>20 $ (más 6 $ de gestión si vas en persona)</td></tr>
          <tr><td>Texas</td><td>15 $</td></tr>
          <tr><td>Washington D. C.</td><td>15 $</td></tr>
          <tr><td>Nueva York</td><td>10 $</td></tr>
          <tr><td>Florida</td><td>10 $ (20 $ si el documento lo certifica un tribunal)</td></tr>
        </tbody>
      </table></div>

      <h2>El paso previo que nadie espera</h2>
      <p>Algunos estados no apostillan directamente la firma de un registrador local. Antes hay que pasar por el condado.</p>
      <p>En California, una partida de nacimiento o de defunción firmada por el responsable de salud del condado o por el registrador local necesita primero la certificación del secretario del condado. En Nueva York ocurre lo mismo con los certificados expedidos por registros locales. Los de la ciudad de Nueva York son el caso más enrevesado: la partida de nacimiento o de defunción se pide con una carta de ejemplificación y pasa por el secretario del condado de Nueva York antes de ir al Departamento de Estado del estado.</p>
      <p>Un caso habitual: una clienta nacida en Brooklyn envió su partida directamente a Albany. Se la devolvieron tres semanas después porque le faltaban los dos pasos anteriores. Con la cita del consulado ya fijada, tuvo que pedir un certificado nuevo y empezar otra vez.</p>

      <h2>Documentos firmados ante notario</h2>
      <p>La copia de un título, una declaración jurada o un poder se apostillan en el estado donde el notario tiene su nombramiento, que no siempre coincide con el estado donde vives. La oficina de Washington D. C. lo advierte expresamente: los documentos notarizados van al estado del notario. En Nueva York, además, la firma del notario la certifica antes el secretario del condado.</p>

      <h2>Lo que España espera recibir</h2>
      <p>Como Estados Unidos y España son parte del Convenio de La Haya, la apostilla sustituye a la legalización consular: no hace falta ningún sello más. El consulado de Miami añade dos precisiones. La apostilla no caduca por sí misma, pero sigue la validez del documento que acompaña, de modo que un certificado del FBI de hace ocho meses está caducado para un visado aunque su apostilla sea perfecta. Y una fotocopia apostillada no sustituye al original.</p>
      <p>Después va la traducción jurada, siempre en este orden: primero la apostilla, luego la traducción, porque traduzco el documento con su apostilla y las dos cosas quedan en el mismo PDF firmado. Los consulados de Washington, Miami y Boston lo dicen con una frase que conviene recordar: la traducción no necesita apostilla y la apostilla no necesita traducción aparte. La traducción de un traductor jurado nombrado por el Ministerio de Asuntos Exteriores es válida en España sin más trámites.</p>
      <p>Si aún no sabes bien qué es una apostilla, empieza por <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya</a>. Si ya la tienes, en <a href="/traduccion-jurada-estados-unidos">traducción jurada de documentos de Estados Unidos</a> están los documentos que más traduzco y sus precios; una partida de nacimiento con su apostilla, por ejemplo, son ${eur("partida-nacimiento")}.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20tengo%20documentos%20de%20Estados%20Unidos%20con%20apostilla%20para%20traducir">Envíame los documentos por WhatsApp</a> cuando tengas las apostillas, o antes si quieres que te diga a qué oficina va cada uno. El presupuesto llega cerrado en menos de dos horas. También puedes subirlos en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Quién apostilla el certificado de antecedentes del FBI?",
        a: "El Departamento de Estado, en Washington, porque es un documento federal. Se solicita con el formulario DS-4194 y cuesta 20 dólares por documento. Un Secretary of State estatal no puede apostillarlo.",
      },
      {
        q: "¿Dónde apostillo una partida de nacimiento de Estados Unidos?",
        a: "En el estado que la expidió, normalmente en la oficina del Secretary of State. En California y Nueva York puede hacer falta antes la certificación del secretario del condado.",
      },
      {
        q: "¿Cuánto tarda la apostilla del Departamento de Estado?",
        a: "Su página indica unas cinco semanas por correo desde la recepción y siete días hábiles con entrega en persona en Washington. Conviene comprobar los plazos actuales antes de enviar nada.",
      },
      {
        q: "¿La apostilla caduca?",
        a: "No tiene fecha de caducidad propia, pero sigue la validez del documento. Si el consulado pide un certificado de antecedentes de menos de seis meses, cuenta la fecha del certificado.",
      },
      {
        q: "¿Hay que traducir la apostilla?",
        a: "Se traduce junto con el documento, dentro de la misma traducción jurada. No hace falta una traducción separada, y la traducción no lleva apostilla.",
      },
    ],
  },
  {
    slug: "reagrupacion-familiar-tarjeta-familiar-ciudadano-ue-documentos-traducir",
    metaDescription:
      "Reagrupación familiar, familiares de españoles y tarjeta de familiar de ciudadano de la UE: qué documentos extranjeros hay que traducir y apostillar.",
    translationOf: "family-reunification-eu-family-card-spain-documents-translation",
    title: "Reagrupación familiar y tarjeta de familiar de ciudadano de la UE: qué documentos extranjeros hay que traducir",
    excerpt:
      "Tres procedimientos distintos para traer o regularizar a tu familia en España, y un requisito común: probar el parentesco con documentos extranjeros apostillados y traducidos. Qué pide cada uno.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "certificados", "apostilla"],
    readingTime: "8 min",
    image: "/fotos/blog/reagrupacion-familiar-tarjeta-familiar-ciudadano-ue-documentos-traducir.webp",
    alt: "Dos adultos y un niño caminan de espaldas por una pista de montaña, imagen para la guía de documentos de reagrupación familiar en España",
    html: `
      <p>En los tres procedimientos de familia de Extranjería lo que se traduce es, sobre todo, la prueba del parentesco: certificados de matrimonio, de nacimiento y, a veces, de antecedentes penales y médicos. Lo que cambia de uno a otro es quién es el familiar que ya está en España. De eso depende el formulario, la oficina y la lista de papeles. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y este artículo ordena lo que publican el Ministerio de Inclusión y los consulados, a diciembre de 2026, sobre los documentos en inglés que acaban pasando por mis manos.</p>

      <h2>Primero, saber cuál de los tres es el tuyo</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Quién vive ya en España</th><th>Procedimiento</th><th>Formulario</th></tr></thead>
        <tbody>
          <tr><td>Un extranjero no comunitario con residencia</td><td>Reagrupación familiar (Real Decreto 1155/2024, arts. 65 a 68)</td><td>EX-02</td></tr>
          <tr><td>Un español</td><td>Residencia de familiares de personas con nacionalidad española (arts. 93 a 98)</td><td>EX-24</td></tr>
          <tr><td>Un ciudadano de la UE, del EEE o de Suiza</td><td>Tarjeta de residencia de familiar de ciudadano de la Unión (Real Decreto 240/2007)</td><td>EX-19</td></tr>
        </tbody>
      </table></div>
      <p>Un matiz que confunde a muchas parejas: el familiar de un español usa el EX-19 solo si ese español ha ejercido antes la libre circulación, es decir, si ha vivido en otro país de la Unión. Si no, le corresponde el EX-24.</p>

      <h2>Reagrupación familiar</h2>
      <p>Tiene dos fases. El residente presenta la solicitud en la Oficina de Extranjería de su provincia y, una vez concedida, el familiar pide el visado en el consulado en el plazo de dos meses. En el visado se aportan, según la hoja informativa del Ministerio, los originales que acreditan el vínculo familiar, un certificado de antecedentes penales de los países donde haya residido en los últimos cinco años (si es mayor de edad penal) y un certificado médico.</p>
      <p>El consulado de Londres detalla qué entiende por prueba del vínculo: certificado de matrimonio, prueba del divorcio si hubo un matrimonio anterior, certificado de pareja registrada y partidas de nacimiento de los hijos.</p>

      <h2>Familiares de españoles</h2>
      <p>Es la figura nueva del reglamento de 2024. Cubre al cónyuge o pareja registrada, a la pareja estable no registrada que pueda acreditar al menos doce meses de convivencia y a los hijos menores de 26 años, entre otros. La autorización dura cinco años y el trámite es gratuito. Si el familiar está fuera de España pide un visado, y el consulado de Londres exige para él un certificado de antecedentes penales de los últimos seis meses (el de ACRO, en el caso británico) y un certificado médico de menos de tres meses.</p>

      <h2>Tarjeta de familiar de ciudadano de la Unión</h2>
      <p>Se pide ya en España, en la Oficina de Extranjería o en la comisaría de policía, dentro de los tres meses siguientes a la entrada. La documentación gira en torno al vínculo: el certificado de matrimonio o de pareja registrada, las partidas de nacimiento y, para los hijos mayores de 21 años y los ascendientes, la prueba de que viven a cargo del ciudadano de la Unión.</p>

      <h2>La regla de traducción, con sus palabras</h2>
      <p>Las hojas informativas del Ministerio de Inclusión repiten la misma fórmula. Los documentos de otros países deben estar traducidos al castellano o a la lengua cooficial del territorio donde se presente la solicitud, y legalizados o apostillados salvo que un convenio los exima. Sobre quién traduce, la hoja de reagrupación dice "traductor jurado", y la del régimen comunitario precisa que valen las traducciones de un traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores o las hechas o asumidas por un consulado. Una traducción hecha por un traductor no jurado, o por un servicio de traducción certificada extranjero, no entra en esa lista.</p>
      <p>Para documentos de Estados Unidos o de Reino Unido hace falta la apostilla de La Haya. Para los de otro Estado miembro de la UE, no: el Reglamento (UE) 2016/1191 suprimió la apostilla en los certificados de nacimiento, matrimonio y defunción entre países de la Unión y creó unos impresos multilingües que los acompañan. Irlanda entra en ese grupo. Reino Unido, desde el Brexit, no.</p>

      <h2>Qué suelo traducir en estos expedientes</h2>
      <ul>
        <li>Certificado de matrimonio, con su apostilla. Es el documento central cuando se reagrupa al cónyuge.</li>
        <li>Partidas de nacimiento de los hijos, en versión completa, porque lo que se prueba es la filiación. Lo explico en <a href="/blog/partida-nacimiento-literal-o-extracto-cual-pedir">partida literal o extracto</a>.</li>
        <li>Sentencia de divorcio o certificado de defunción del cónyuge anterior, si hubo otro matrimonio.</li>
        <li>Certificado de antecedentes penales. El del FBI tiene su propio recorrido, que cuento en <a href="/blog/antecedentes-penales-fbi-visado-espana-apostilla-traduccion">este artículo</a>.</li>
        <li>Certificado médico, cuando lo pide el visado.</li>
        <li>Pruebas de dependencia económica de hijos mayores o de padres: transferencias, certificados de ingresos.</li>
      </ul>
      <p>Un caso habitual: una enfermera estadounidense con residencia en Madrid reagrupa a su marido y a dos hijos. Certificado de matrimonio de Ohio, dos partidas de nacimiento y el certificado del FBI del marido, todo apostillado. Son cuatro documentos de una o dos páginas, a ${eur("certificado-matrimonio")} cada uno: ${4 * priceOf("certificado-matrimonio")} € en total.</p>

      <h2>Lo que no he podido confirmar</h2>
      <p>Las hojas informativas no fijan una antigüedad máxima para los certificados de matrimonio y de nacimiento en estos tres procedimientos. Algunas oficinas la aplican en la práctica y algunos consulados la publican para otros visados, así que pregunta en la tuya antes de pedir los certificados. Si te contestan por escrito, mejor.</p>

      <h2>Precios y plazos</h2>
      <p>Un certificado de matrimonio o una partida de nacimiento con su apostilla cuestan ${eur("certificado-matrimonio")} cada uno, y el de antecedentes penales, ${eur("antecedentes-penales")}. Si el expediente tiene muchas páginas, lo presupuesto como <a href="/traduccion-jurada-expediente-completo-visado">expediente completo</a>. Las traducciones de hasta ${SAME_DAY_MAX_PAGES} páginas las entrego el mismo día si me llegan antes de las ${SAME_DAY_CUTOFF.es}. Hay más contexto sobre estos trámites en <a href="/blog/traduccion-jurada-tramites-extranjeria">traducción jurada para trámites de extranjería</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20estoy%20preparando%20un%20expediente%20de%20familia%20para%20Extranjer%C3%ADa%20y%20necesito%20traducir%20documentos">Escríbeme por WhatsApp</a> con los documentos y el procedimiento que vas a pedir. Te digo cuáles necesitan traducción y te paso un precio cerrado. También puedes subirlos en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Qué documentos hay que traducir para la reagrupación familiar?",
        a: "Los que prueban el parentesco (certificado de matrimonio, partidas de nacimiento, sentencia de divorcio si hubo matrimonio anterior) y, en la fase de visado, el certificado de antecedentes penales y el certificado médico, cuando no estén en castellano.",
      },
      {
        q: "¿Vale una traducción certificada hecha en Estados Unidos o Reino Unido?",
        a: "Las hojas informativas del Ministerio de Inclusión admiten la traducción de un traductor-intérprete jurado nombrado por el Ministerio de Asuntos Exteriores o la realizada o asumida por un consulado. Una traducción certificada extranjera no está en esa lista.",
      },
      {
        q: "¿Mi certificado de matrimonio necesita apostilla?",
        a: "Si es de un país del Convenio de La Haya que no pertenece a la UE, como Estados Unidos o Reino Unido, sí. Entre Estados miembros de la UE, el Reglamento 2016/1191 la suprime para los certificados de matrimonio, nacimiento y defunción.",
      },
      {
        q: "Soy española y mi marido es estadounidense. ¿EX-19 o EX-24?",
        a: "El EX-24, salvo que hayas ejercido la libre circulación viviendo en otro país de la UE. En ese caso se aplica el régimen comunitario y el EX-19.",
      },
      {
        q: "¿Cuánto cuesta traducir los documentos de una familia?",
        a: `Un certificado de matrimonio, una partida de nacimiento o un certificado de antecedentes penales, ${eur("certificado-matrimonio")} cada uno, con su apostilla, hasta ${FIXED_PRICE_MAX_PAGES} páginas. Los expedientes de más de diez páginas tienen precio de expediente completo.`,
      },
    ],
  },
  {
    slug: "herencias-internacionales-testamentos-certificados-defuncion-traduccion-jurada",
    metaDescription:
      "Herencias con bienes o herederos en el extranjero: qué testamentos, certificados de defunción y declaraciones de herederos necesitan traducción jurada.",
    translationOf: "cross-border-inheritance-spain-wills-death-certificates-translation",
    title: "Herencias con bienes o herederos en el extranjero: testamentos, certificados de defunción y declaraciones de herederos",
    excerpt:
      "Cuando el fallecido, los herederos o los bienes están en países distintos, la herencia se tramita con documentos de dos sistemas jurídicos. Cuáles hay que traducir, en qué sentido y con qué formalidades.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["certificados", "apostilla", "reino-unido", "estados-unidos"],
    readingTime: "8 min",
    image: "/fotos/blog/herencias-internacionales-testamentos-certificados-defuncion-traduccion-jurada.webp",
    alt: "Antiguo libro de registro encuadernado con una pluma encima, imagen para la guía de traducción jurada de testamentos y documentos de herencia",
    html: `
      <p>En una herencia internacional se traduce en los dos sentidos. Si el fallecido era extranjero y dejó un piso o una cuenta en España, el notario español necesita en castellano el certificado de defunción y el título sucesorio de su país. Si era español y dejó bienes o herederos fuera, son el testamento y la declaración de herederos españoles los que viajan en inglés. Soy Elena Peñaranda, traductora jurada de inglés nº 7310. De los encargos que recibo, estos son los que llegan en peor momento para el cliente, así que procuro que al menos el papeleo esté claro.</p>

      <h2>Los documentos españoles de toda herencia</h2>
      <p>Antes de repartir nada, en España se piden dos certificados al Ministerio de Justicia. El de actos de última voluntad dice si la persona otorgó testamento y ante qué notario. El de contratos de seguros de cobertura de fallecimiento dice si tenía seguros de vida. Los puede pedir cualquier persona interesada, con el modelo 790 y una tasa de 3,86 € cada uno, pero no antes de quince días hábiles desde el fallecimiento.</p>
      <p>Aquí aparece la primera traducción. Si la persona murió fuera de España, el Ministerio pide el certificado de defunción extranjero "debidamente legalizado y traducido". En la práctica: un <em>death certificate</em> británico o estadounidense, con su apostilla y su traducción jurada.</p>
      <p>Si no hay testamento, los herederos se determinan con una declaración de herederos abintestato, que se tramita ante notario con el certificado de defunción, el de últimas voluntades, el libro de familia y dos testigos.</p>

      <h2>Qué ley se aplica</h2>
      <p>Desde el 17 de agosto de 2015 rige el Reglamento (UE) 650/2012. Su regla general es que la herencia se rige por la ley del país donde el fallecido tenía su residencia habitual. La excepción: cualquier persona puede elegir en vida la ley de su nacionalidad, y tiene que hacerlo de forma expresa en un testamento u otra disposición por causa de muerte. Por eso los testamentos de británicos residentes en España suelen incluir una cláusula de elección de ley, y esa cláusula hay que traducirla con cuidado.</p>
      <p>El reglamento creó también el certificado sucesorio europeo, que acredita a herederos y albaceas en los demás Estados miembros. Dinamarca e Irlanda quedaron fuera y Reino Unido no participó, de modo que para bienes en Irlanda o en Reino Unido no sirve. Tampoco regula los impuestos.</p>

      <h2>Fallecido extranjero con bienes en España</h2>
      <p>Lo que suelo traducir al castellano para la notaría, el banco o el Registro de la Propiedad:</p>
      <ul>
        <li>el certificado de defunción;</li>
        <li>el testamento extranjero, si lo hay;</li>
        <li>el documento que en su país acredita quién administra o recibe la herencia. En Inglaterra y Gales es el <em>grant of probate</em> si hay testamento y las <em>letters of administration</em> si no lo hay. En Estados Unidos lo expide un tribunal de sucesiones (<em>probate court</em>);</li>
        <li>a veces, certificados de matrimonio o de nacimiento que prueban el parentesco de los herederos.</li>
      </ul>
      <p>No he encontrado una página oficial que enumere los requisitos de cada uno de estos documentos. Se les aplica la regla general de cualquier documento público extranjero que se presenta en España: apostilla del país de origen y traducción al castellano. Qué documentos exactos quiere ver lo decide el notario que lleva la herencia, y conviene preguntárselo antes de pedir copias y apostillas, porque varía según el caso.</p>
      <p>Un caso habitual: dos hermanos de Leeds heredan de su madre un apartamento en la Costa Blanca. La notaría les pidió el certificado de defunción, el testamento inglés y el <em>grant of probate</em>, los tres con apostilla. Eran catorce páginas: ${filePrice(14)} € por todo, con un solo precio y una sola fecha.</p>

      <h2>Fallecido español con bienes o herederos fuera</h2>
      <p>En sentido contrario traduzco al inglés el certificado de defunción, el de últimas voluntades, la copia autorizada del testamento, el acta de declaración de herederos y, cuando ya se ha firmado, la escritura de aceptación y adjudicación de herencia. Los documentos notariales los apostilla el colegio notarial, y los certificados del Registro Civil o del Ministerio siguen su propia vía de apostilla. Lo explico en <a href="/blog/escrituras-poderes-notariales-espanoles-eeuu-reino-unido">escrituras y poderes españoles para Estados Unidos o Reino Unido</a>.</p>
      <p>Para Reino Unido tengo un dato concreto: los formularios de <em>probate</em> publicados en GOV.UK indican que un certificado de defunción extranjero debe presentarse traducido, y el de solicitud con testamento (PA1P) habla de una traducción oficial. La traducción jurada lleva mi certificación, mi firma y mi sello, y si el despacho británico necesita una fórmula adicional en inglés, la añado.</p>

      <h2>Los plazos que aprietan</h2>
      <p>El impuesto no espera a que terminen las traducciones. Para los no residentes, la Agencia Tributaria fija el plazo del modelo 650 en seis meses desde el fallecimiento. Si la herencia tributa en una comunidad autónoma, consulta su plazo con tu gestor o tu abogado. Con apostillas extranjeras de por medio, seis meses pasan rápido. Yo empezaría por pedir los certificados y las apostillas la misma semana en que la notaría te confirme la lista.</p>

      <h2>Cuánto cuesta</h2>
      <p>Un certificado de defunción con su apostilla ocupa una o dos páginas y cuesta el mínimo por documento, ${MIN_DOC_PRICE} €. Los testamentos, los <em>grants</em> y las escrituras van por página, a ${PRICE_PER_PAGE} €, y cuando el conjunto pasa de diez páginas lo presupuesto como expediente completo, con un solo precio cerrado: ${FILE_MID_PER_PAGE} € por página de ${FILE_MID_MIN_PAGES} a ${FILE_MID_MAX_PAGES} páginas y ${FILE_PER_PAGE} € por página de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX}. Tienes más detalle en la ficha de <a href="/traduccion-jurada-testamento-herencia">testamentos y documentos de herencia</a> y en <a href="/precios">precios</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20necesito%20traducir%20documentos%20de%20una%20herencia">Envíame los documentos por WhatsApp</a>, o reenvíame la lista que te ha dado la notaría, y te digo el precio cerrado y el plazo. También puedes subirlos en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Hay que traducir un certificado de defunción extranjero para una herencia en España?",
        a: "Sí. Para pedir el certificado de actos de última voluntad, el Ministerio de Justicia exige el certificado de defunción extranjero debidamente legalizado y traducido, y la notaría lo pedirá igual.",
      },
      {
        q: "¿Sirve en España un testamento otorgado en Reino Unido o Estados Unidos?",
        a: "El Reglamento (UE) 650/2012 permite que la herencia se rija por la ley de la nacionalidad si el testador la eligió expresamente. Para usarlo ante un notario español, el testamento y el documento sucesorio de su país se presentan con apostilla y traducción jurada. Qué documentos concretos hacen falta lo decide el notario.",
      },
      {
        q: "¿El certificado sucesorio europeo vale en Reino Unido o en Irlanda?",
        a: "No. Irlanda y Dinamarca quedaron fuera del reglamento y Reino Unido no participó. Para bienes en esos países hay que seguir su procedimiento propio, con los documentos españoles traducidos.",
      },
      {
        q: "¿Cuánto tiempo hay para presentar el impuesto de sucesiones?",
        a: "Para no residentes, la Agencia Tributaria fija seis meses desde el fallecimiento para el modelo 650. Consulta con tu asesor el plazo de tu caso.",
      },
      {
        q: "¿Cuánto cuesta traducir los documentos de una herencia?",
        a: `Un certificado de defunción, ${MIN_DOC_PRICE} €. Testamentos y escrituras, ${PRICE_PER_PAGE} € por página. Como expediente completo, ${FILE_MID_PER_PAGE} € por página de ${FILE_MID_MIN_PAGES} a ${FILE_MID_MAX_PAGES} páginas y ${FILE_PER_PAGE} € por página de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX}.`,
      },
    ],
  },
  {
    slug: "escrituras-poderes-notariales-espanoles-eeuu-reino-unido",
    metaDescription:
      "Escrituras y poderes notariales españoles para Estados Unidos o Reino Unido: copia autorizada, apostilla del colegio notarial y traducción al inglés.",
    translationOf: "spanish-notarial-deeds-powers-of-attorney-us-uk",
    title: "Escrituras y poderes notariales españoles para usar en Estados Unidos o Reino Unido",
    excerpt:
      "Un poder o una escritura firmados ante notario en España necesitan tres cosas para servir fuera: la copia correcta, la apostilla y una traducción al inglés que el destinatario acepte. En qué orden y con qué pegas.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["apostilla", "reino-unido", "estados-unidos", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/escrituras-poderes-notariales-espanoles-eeuu-reino-unido.webp",
    alt: "Manos de una mujer presionando un sello notarial de relieve sobre un documento, imagen para la guía de escrituras y poderes españoles en el extranjero",
    html: `
      <p>El orden es este: copia autorizada, apostilla, traducción jurada. Quien se salta el primero paga los otros dos dos veces. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y traduzco al inglés poderes, escrituras de compraventa, de herencia y de constitución de sociedades para personas que tienen que presentarlos ante un banco, un abogado o un registro de Estados Unidos o de Reino Unido.</p>

      <h2>Copia autorizada, no copia simple</h2>
      <p>De cada escritura el notario puede expedir dos tipos de copia. La copia autorizada es un documento público: va firmada por el notario y tiene el mismo valor que la escritura original, que se queda en su protocolo. La copia simple no lleva firma y solo sirve para informarse del contenido.</p>
      <p>Fuera de España necesitas la autorizada. Es la que acredita un poder, según el Consejo General del Notariado, y es la única que se puede apostillar, porque la apostilla certifica una firma y la copia simple no la tiene. Me llegan copias simples para traducir con bastante frecuencia. Puedo traducirlas, pero aviso siempre: si el destinatario pide el documento apostillado, habrá que repetir la traducción sobre la copia autorizada, que lleva otro pie, otros sellos y la apostilla.</p>

      <h2>La apostilla la pone el colegio notarial</h2>
      <p>Estados Unidos y Reino Unido son parte del Convenio de La Haya, así que basta la apostilla, sin legalización consular. El Ministerio de Justicia indica que la apostilla de los documentos notariales corresponde únicamente a los colegios notariales, de modo que no hay que ir al Tribunal Superior ni al Ministerio. Lo habitual es que la notaría la tramite si se lo pides al firmar. Cualquier destinatario puede comprobar una apostilla española en el registro electrónico del Ministerio (eregister.justicia.es) con el código que figura en ella.</p>
      <p>Después traduzco el conjunto: la escritura y su apostilla en una sola traducción jurada, firmada electrónicamente. Si necesitas la base, está en <a href="/blog/que-es-la-apostilla-de-la-haya">qué es la apostilla de La Haya</a>.</p>

      <h2>¿Aceptarán fuera una traducción jurada española?</h2>
      <p>Ni Estados Unidos ni Reino Unido tienen traductores jurados. Tampoco he encontrado ninguna autoridad de esos países que mencione por su nombre a los traductores nombrados por el Ministerio de Asuntos Exteriores español. Lo que sí publican es qué debe llevar una traducción para que la acepten, y la traducción jurada lo cumple.</p>
      <p>En Reino Unido, la guía del Gobierno sobre traducciones certificadas pide que el traductor confirme por escrito que es una traducción fiel y exacta del documento original, con la fecha, su nombre completo y sus datos de contacto. El Registro de la Propiedad de Inglaterra y Gales, en su guía sobre poderes, pide una traducción certificada cuando el poder está en otro idioma.</p>
      <p>En Estados Unidos no existe una norma única. Para inmigración, el reglamento federal (8 CFR 103.2(b)(3)) exige una traducción completa al inglés con una certificación del traductor sobre su exactitud y su competencia. Los bancos, las aseguradoras y los tribunales estatales tienen cada uno su criterio. Mi certificación incluye mi nombre, mi número de traductora jurada, la fecha, la firma y el sello, y puedo añadir la fórmula en inglés que te pidan. Para USCIS uso directamente la suya; está explicado en <a href="/traduccion-certificada-uscis">traducción certificada para USCIS</a>.</p>
      <p>Mi consejo es práctico: pregunta al destinatario, por correo, qué requisitos tiene la traducción, y reenvíame su respuesta. Un caso habitual: una clienta de Alicante tenía que cerrar la cuenta de su padre en un banco de Florida. El banco pedía el poder con apostilla y una traducción con declaración de exactitud firmada. Como lo supimos antes de empezar, salió bien a la primera.</p>

      <h2>El poder consular no es un atajo para Reino Unido</h2>
      <p>Los cónsules españoles ejercen funciones notariales, y un español residente fuera puede otorgar en el consulado un poder para usarlo en España. Al revés no funciona. El consulado de España en Londres lo advierte en mayúsculas en su página: los poderes otorgados en el consulado no tienen validez en Reino Unido. Si el poder va a usarse allí, lo normal es otorgarlo ante un notario español y apostillarlo, o ante un profesional británico con sus propias formalidades. Tu abogado británico te dirá cuál prefiere.</p>

      <h2>Y cuando el documento viene de allí</h2>
      <p>El camino inverso es más frecuente de lo que parece: un poder firmado en Estados Unidos para vender un piso en España. Según los consulados españoles, puede otorgarse en inglés ante un notario estadounidense, pero debe apostillarlo el Secretary of State del estado donde ese notario está nombrado y hay que traducirlo al español. En <a href="/blog/apostilla-estados-unidos-secretary-of-state-departamento-de-estado">la guía de la apostilla en Estados Unidos</a> explico a qué oficina va cada documento. El notario español que vaya a usar el poder puede tener exigencias propias sobre su contenido, así que enséñale el borrador antes de firmar.</p>

      <h2>Cuánto cuesta la traducción</h2>
      <p>Las escrituras van por página: ${PRICE_PER_PAGE} € por página, con un mínimo de ${MIN_DOC_PRICE} € por documento. Un poder con su apostilla suele ocupar varias páginas. Una escritura de compraventa o de herencia puede pasar de veinte, y entonces aplico el precio de expediente completo: ${FILE_PER_PAGE} € por página de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX} páginas. Si el plazo aprieta, la urgencia añade un ${URGENCY_PCT} %. El detalle está en la ficha de <a href="/traduccion-jurada-contrato-escritura">contratos y escrituras</a> y en <a href="/precios">precios</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20necesito%20traducir%20al%20ingl%C3%A9s%20una%20escritura%20o%20un%20poder%20notarial">Envíame la escritura por WhatsApp</a>, aunque sea la copia simple, para darte el precio cerrado mientras la notaría prepara la copia autorizada y la apostilla. También puedes subirla en <a href="/documentos">la página de documentos</a>.</p>
    `,
    faq: [
      {
        q: "¿Puedo apostillar una copia simple de una escritura?",
        a: "No. La apostilla certifica la firma del notario y la copia simple no va firmada. Hay que pedir una copia autorizada.",
      },
      {
        q: "¿Quién apostilla una escritura o un poder notarial español?",
        a: "El colegio notarial. El Ministerio de Justicia indica que la apostilla de documentos notariales corresponde únicamente a los colegios de notarios. La notaría suele encargarse si se lo pides.",
      },
      {
        q: "¿Aceptan en Reino Unido o Estados Unidos una traducción jurada española?",
        a: "Ninguno de los dos países tiene traductores jurados, y cada organismo fija sus requisitos. La guía del Gobierno británico pide una declaración de fidelidad con fecha, nombre y datos de contacto del traductor, y USCIS una certificación de exactitud y competencia. La traducción jurada incluye esos datos; conviene confirmar con el destinatario si quiere una fórmula concreta.",
      },
      {
        q: "¿Sirve en Reino Unido un poder otorgado en el consulado de España en Londres?",
        a: "No. El propio consulado advierte de que los poderes otorgados allí no tienen validez en Reino Unido: son para surtir efecto en España.",
      },
      {
        q: "¿Cuánto cuesta traducir un poder notarial al inglés?",
        a: `${PRICE_PER_PAGE} € por página, con un mínimo de ${MIN_DOC_PRICE} € por documento. Las escrituras largas, de ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX} páginas, salen a ${FILE_PER_PAGE} € por página.`,
      },
    ],
  },
  {
    slug: "cuanto-cuesta-traduccion-jurada-ingles-2027",
    metaDescription: `Precio de una traducción jurada de inglés en 2027: desde ${MIN_PRICE} € por documento, packs de visado desde ${pack("visa").price} € y expedientes completos a precio cerrado.`,
    translationOf: "sworn-english-translation-cost-spain-2027",
    title: "Cuánto cuesta una traducción jurada de inglés en 2027: precio por documento, packs y expedientes completos",
    excerpt:
      "Mis tarifas tal como las publico: precio fijo por documento, precio por página para los largos, packs por trámite y expedientes completos de visado. Con ejemplos de lo que acaba pagando un cliente.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["precios", "consejos"],
    readingTime: "6 min",
    image: "/fotos/blog/cuanto-cuesta-traduccion-jurada-ingles-2027.webp",
    alt: "Billetes de euro sobre una calculadora, junto a un teclado: calcular el precio de una traducción jurada de inglés",
    html: `
      <p>La pregunta que más me hacen por WhatsApp es cuánto cuesta. La respuesta corta: una traducción jurada de inglés cuesta desde <strong>${MIN_PRICE} € por documento</strong>, IVA incluido, y el precio de un encargo concreto depende de qué documento sea y de cuántas páginas tenga. Soy Elena Peñaranda, traductora jurada de inglés nº 7310, y aquí van mis tarifas como las aplico, sin letra pequeña. Son las mismas que aparecen en la <a href="/precios">página de precios</a>; si alguna cambia durante 2027, la cifra que vale es la de esa página.</p>

      <h2>Documentos con precio fijo</h2>
      <p>Los certificados que traduzco a diario tienen un precio cerrado por documento, no por palabra ni por página:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Documento</th><th>Precio, IVA incluido</th></tr></thead>
        <tbody>
          <tr><td>Partida de nacimiento</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Certificado de matrimonio</td><td>${eur("certificado-matrimonio")}</td></tr>
          <tr><td>Certificado de antecedentes penales</td><td>${eur("antecedentes-penales")}</td></tr>
          <tr><td>Permiso de conducir</td><td>${eur("permiso-conducir")}</td></tr>
          <tr><td>Certificado de empresa o nómina</td><td>${eur("certificado-empresa")}</td></tr>
          <tr><td>Título universitario de una página</td><td>${eur("titulo-universitario")}</td></tr>
        </tbody>
      </table></div>
      <p>Ese precio cubre el documento completo hasta ${FIXED_PRICE_MAX_PAGES} páginas, con la apostilla incluida si la lleva. Cuando pasa de ahí, cada página de más son ${PRICE_PER_PAGE} €. Una partida de nacimiento británica con su apostilla, que son dos caras, cuesta ${eur("partida-nacimiento")}. Una partida literal española de cuatro páginas, ${priceOf("partida-nacimiento") + 2 * PRICE_PER_PAGE} €.</p>

      <h2>Documentos largos: precio por página</h2>
      <p>Contratos, escrituras, expedientes académicos, sentencias, extractos bancarios o informes médicos no tienen precio fijo porque no hay dos iguales. Van a <strong>${PRICE_PER_PAGE} € por página</strong>, con un mínimo de ${MIN_DOC_PRICE} € por documento. Una página es una cara del original, tenga mucho o poco texto. Un contrato de alquiler de 12 páginas sale por ${12 * PRICE_PER_PAGE} €.</p>
      <p>Antes de aceptar nada te doy el precio cerrado por escrito. Me mandas el documento escaneado o en foto, cuento las páginas y en menos de 2 horas tienes la cifra y la fecha de entrega. Si luego resulta que el documento tenía más texto del que parecía, el precio no se mueve.</p>

      <h2>Packs por trámite</h2>
      <p>Quien prepara un visado no traduce un documento, traduce cuatro o cinco. Para esos casos tengo paquetes con precio cerrado:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Pack</th><th>Qué cubre</th><th>Precio</th></tr></thead>
        <tbody>
          <tr><td>Spain Visa Pack</td><td>Hasta ${pack("visa").documents} documentos y ${pack("visa").pages} páginas</td><td>${pack("visa").price} €</td></tr>
          <tr><td>Spain Visa Family Pack</td><td>Hasta ${pack("visa-family").documents} documentos y ${pack("visa-family").pages} páginas, dos adultos</td><td>${pack("visa-family").price} €</td></tr>
          <tr><td>Digital Nomad Visa Pack</td><td>Hasta ${pack("nomad").documents} documentos y ${pack("nomad").pages} páginas</td><td>${pack("nomad").price} €</td></tr>
          <tr><td>Pack Irlanda / Reino Unido</td><td>Hasta ${pack("ireland-uk").documents} documentos y ${pack("ireland-uk").pages} páginas</td><td>${pack("ireland-uk").price} €</td></tr>
          <tr><td>Driving Licence Pack</td><td>Hasta ${pack("driving").documents} documentos y ${pack("driving").pages} páginas</td><td>${pack("driving").price} €</td></tr>
        </tbody>
      </table></div>
      <p>El Spain Visa Pack está pensado para el certificado del FBI o de antecedentes, el certificado médico y la partida de nacimiento o de matrimonio. Por separado, esos documentos pueden llegar a ${pack("visa").separately.upTo} €. Y hay una regla que aplico siempre: si tus documentos sueltos suman menos que el pack, pagas la suma. El pack nunca te sale más caro. En la página de <a href="/traduccion-jurada-visados-espana">traducción jurada para visados de España</a> explico cada paquete documento a documento.</p>

      <h2>Expedientes completos de visado</h2>
      <p>Hay expedientes que no caben en un pack: el del nómada digital con contrato, extractos de tres meses y título, o el de una familia con tres hijos. Para esos el precio se calcula por el expediente entero:</p>
      <ul>
        <li>De ${FILE_MID_MIN_PAGES} a ${FILE_MID_MAX_PAGES} páginas: ${FILE_MID_PER_PAGE} € por página, nunca más de ${FILE_MID_CAP} €.</li>
        <li>De ${FILE_PER_PAGE_MIN} a ${FILE_PER_PAGE_MAX} páginas: ${FILE_PER_PAGE} € por página. Son ${filePrice(20)} € por 20 páginas, ${filePrice(25)} € por 25 y ${filePrice(30)} € por 30.</li>
        <li>Más de ${FILE_PER_PAGE_MAX} páginas: precio cerrado por todo el expediente, que te doy en menos de 2 horas.</li>
      </ul>
      <p>Treinta páginas a ${PRICE_PER_PAGE} € serían ${30 * PRICE_PER_PAGE} €; como expediente completo son ${filePrice(30)} €. Los detalles y varios ejemplos están en la página de <a href="/traduccion-jurada-expediente-completo-visado">expediente completo de visado</a>.</p>

      <h2>Qué incluye el precio y qué va aparte</h2>
      <p>El precio incluye la traducción, mi certificación con firma y sello, la copia del original unida a la traducción y el PDF con firma electrónica, que es lo que hoy aceptan la mayoría de organismos. También el IVA. Se paga con tarjeta a través de Stripe.</p>
      <p>Van aparte dos cosas. La primera es la copia en papel: si el organismo la exige, te la mando por mensajería y el coste del envío aparece en el presupuesto antes de que aceptes. La segunda es la urgencia. El plazo normal no lleva recargo: en el día hasta ${SAME_DAY_MAX_PAGES} páginas si recibo el documento antes de las ${SAME_DAY_CUTOFF.es}, y en ${OVER_LIMIT_HOURS} horas de ${SAME_DAY_MAX_PAGES + 1} a ${OVER_LIMIT_MAX_PAGES} páginas. Si necesitas un expediente largo antes de ese plazo, puede llevar un recargo de hasta el ${URGENCY_PCT} %, que te confirmo por escrito antes de empezar. Los plazos por tipo de documento están en <a href="/blog/cuanto-tarda-una-traduccion-jurada">cuánto tarda una traducción jurada</a>.</p>
      <p>La apostilla no la tramito yo ni está en el precio: la pone la autoridad del país que emitió el documento. Lo que sí hago es traducirla cuando acompaña al documento.</p>

      <h2>Tres encargos y lo que cuestan</h2>
      <p>Un caso habitual es el de una pareja estadounidense que pide el visado no lucrativo con dos certificados del FBI, dos certificados médicos y el certificado de matrimonio, cada uno con su apostilla. Son cinco documentos para dos adultos, que es justo lo que cubre el Spain Visa Family Pack: ${pack("visa-family").price} € como máximo. Si al contar páginas la suma de los documentos sueltos queda por debajo, pagan la suma.</p>
      <p>Otro: una enfermera española que se va a Irlanda y necesita en inglés el título, el expediente académico, los antecedentes penales, el certificado de delitos de naturaleza sexual y dos referencias de sus hospitales. Para eso está el Pack Irlanda / Reino Unido, ${pack("ireland-uk").price} €.</p>
      <p>Y el más sencillo: un británico que canjea su permiso en la DGT y solo necesita el carné por las dos caras. ${eur("permiso-conducir")}, entregado el mismo día. Si además le piden el certificado de la DVLA, el Driving Licence Pack cubre los dos por ${pack("driving").price} €.</p>

      <h2>Cómo saber tu precio hoy</h2>
      <p>Mándame los documentos por <a href="https://wa.me/34685891214?text=Hola%20Elena%2C%20quiero%20saber%20cu%C3%A1nto%20cuesta%20la%20traducci%C3%B3n%20jurada%20de%20mis%20documentos">WhatsApp</a> o súbelos en <a href="/documentos">la página de documentos</a>, y dime para qué organismo son. Atiendo todos los días de 9:00 a 23:00 y respondo en menos de 2 horas con precio cerrado y fecha. Si me escribes de noche, tienes la respuesta antes de las 9:00.</p>
    `,
    faq: [
      {
        q: "¿La traducción jurada se cobra por palabra?",
        a: `No. Los certificados habituales tienen precio fijo por documento (desde ${MIN_PRICE} €) y los documentos largos van a ${PRICE_PER_PAGE} € por página, con un mínimo de ${MIN_DOC_PRICE} € por documento. Antes de aceptar tienes el precio cerrado por escrito.`,
      },
      {
        q: "¿Traducir la apostilla se paga aparte?",
        a: `En los documentos con precio fijo, no: el precio cubre el documento completo con su apostilla hasta ${FIXED_PRICE_MAX_PAGES} páginas. En los documentos que van por página, la apostilla cuenta como una página más si hay que traducirla.`,
      },
      {
        q: "¿Cuesta más del español al inglés que del inglés al español?",
        a: "No. La tarifa es la misma en los dos sentidos.",
      },
      {
        q: "¿Hay recargo por urgencia?",
        a: `En el plazo normal no: hasta ${SAME_DAY_MAX_PAGES} páginas se entregan en el día sin recargo. Solo si necesitas un volumen grande antes del plazo normal puede aplicarse un recargo de hasta el ${URGENCY_PCT} %, que te confirmo por escrito antes de empezar.`,
      },
      {
        q: "¿El precio incluye el IVA y la copia en papel?",
        a: "El IVA sí está incluido. La entrega normal es un PDF con firma electrónica. Si necesitas la traducción en papel, el coste de la mensajería se indica en el presupuesto.",
      },
    ],
  },
];

// Helpers sencillos
export function getAllPosts() {
  // Ordena por fecha descendente
  return posts.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug);
}

