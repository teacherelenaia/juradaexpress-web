# Créditos de imágenes

Registro de origen y licencia de las fotografías de `public/`. Las fotos de stock se usan bajo licencia libre (Unsplash License / Pexels License), que permite el uso comercial sin atribución obligatoria; se documenta aquí el origen por transparencia y para poder sustituirlas.

## Encargo internacional (septiembre de 2026)

Durante este encargo Unsplash y Pexels no eran accesibles desde el entorno de Claude Code (política de red del entorno), así que **no se descargaron fotos nuevas**. Las imágenes nuevas (doce en las fases 1-3 y nueve más en la FASE 2B) son **recortes propios** de fotografías con licencia libre que ya estaban en el repositorio desde encargos anteriores, generados con `scripts/crop-image.mjs` (Chromium/canvas, JPEG, todas < 150 KB). Ninguna página ni post nuevo repite un recorte. Se evitaron banderas y monumentos en las páginas de Estados Unidos e India, como pedía el brief.

### Páginas de servicio (FASE 1 y 2)

| Archivo nuevo | Recorte de | Uso | Peso |
|---|---|---|---|
| `public/fotos/expediente-nomada.jpg` (900×1200) | `public/blog/real-consejos.jpg` | Home, sección "¿Vas a pedir el visado de nómada digital?" (ES/EN) | 86 KB |
| `public/fotos/expediente-documentos.jpg` (1200×800) | `public/blog/real-consejos.jpg` | `/traduccion-jurada-visado-nomada-digital` y `/en/sworn-translation-spain-digital-nomad-visa` | 78 KB |
| `public/fotos/certificacion-firma.jpg` (1200×900) | `public/fotos/foto-firma.jpg` | `/traduccion-certificada-uscis` y `/en/certified-translation-uscis` | 85 KB |
| `public/fotos/pasaporte-eeuu.jpg` (1200×900) | `public/blog/post-property.jpg` | `/traduccion-jurada-estados-unidos` y `/en/sworn-translation-usa-spain` | 37 KB |
| `public/fotos/estudiante-portatil.jpg` (1200×900) | `public/academicos.jpg` | `/traduccion-jurada-india` y `/en/sworn-translation-india-spain` | 111 KB |
| `public/fotos/acuerdo-empresa.jpg` (1200×900) | `public/mercantiles.jpg` | `/traduccion-jurada-urgente-grandes-volumenes` y `/en/urgent-sworn-translation-large-projects` | 46 KB |

### Blog (FASE 3)

| Archivo nuevo | Recorte de | Post | Peso |
|---|---|---|---|
| `public/blog/post-nomada-digital.jpg` | `public/fotos/foto-documentos.jpg` | `/blog/documentos-visado-nomada-digital-apostilla-traduccion-jurada` | 71 KB |
| `public/blog/post-digital-nomad-visa.jpg` | `public/blog/real-consejos.jpg` | `/en/blog/spain-digital-nomad-visa-documents-apostille-sworn-translation` | 78 KB |
| `public/blog/post-uscis-jurada-certificada.jpg` | `public/fotos/foto-firma.jpg` | `/blog/traduccion-jurada-o-certificada-uscis-espana` | 46 KB |
| `public/blog/post-sworn-vs-certified.jpg` | `public/docs-real.jpg` | `/en/blog/sworn-vs-certified-translation-uscis-spain` | 88 KB |
| `public/blog/post-india-mea.jpg` | `public/academicos.jpg` | `/blog/documentos-indios-visado-espana-apostilla-mea` | 79 KB |
| `public/blog/post-indian-documents.jpg` | `public/blog/real-apostilla.jpg` | `/en/blog/indian-documents-spanish-visa-mea-apostille-sworn-translation` | 131 KB |

### Hub por países, Irlanda, Canadá, Australia y sustitución de banderas (FASE 2B)

El brief pedía sustituir la foto de la bandera británica de la home por una imagen de documentos/escritorio y comprobar que ninguna otra página usara banderas como imagen principal. Se eliminó `public/fotos/foto-bandera-uk.jpg` (ya no lo usa ninguna página) y se sustituyeron las dos imágenes de bandera del blog. Las páginas de británicos (`/traduccion-jurada-britanicos-espana` y su versión EN) no tienen imagen. Las nueve imágenes siguientes son también recortes propios de fotos con licencia libre del repositorio (`scripts/crop-image.mjs`, JPEG < 150 KB).

| Archivo nuevo | Recorte de | Uso | Peso |
|---|---|---|---|
| `public/fotos/escritorio-documentos.jpg` (1200×900) | `public/docs-real.jpg` | Home ES/EN, sección para británicos (sustituye a `foto-bandera-uk.jpg`) | 113 KB |
| `public/fotos/paises-documentos.jpg` (1200×675) | `public/fotos/foto-documentos.jpg` | `/traduccion-jurada-por-paises` y `/en/sworn-translation-spain-by-country` | 73 KB |
| `public/fotos/irlanda-despacho.jpg` (1200×900) | `public/fotos/proceso-despacho.jpg` | `/traduccion-jurada-irlanda` y `/en/sworn-translation-ireland-spain` | 60 KB |
| `public/fotos/canada-firma.jpg` (1200×900) | `public/fotos/foto-firma.jpg` | `/traduccion-jurada-canada` y `/en/sworn-translation-canada-spain` | 57 KB |
| `public/fotos/australia-viaje.jpg` (1200×900) | `public/blog/post-escanear.jpg` | `/traduccion-jurada-australia` y `/en/sworn-translation-australia-spain` | 84 KB |
| `public/blog/post-conducir.jpg` (sustituido) | `public/fotos/foto-documentos.jpg` | `/blog/traduccion-jurada-permiso-conducir` (antes: bandera) | 71 KB |
| `public/blog/post-visado-uk.jpg` (sustituido) | `public/blog/real-consejos.jpg` | `/blog/traduccion-jurada-visado-reino-unido` (antes: bandera) | 72 KB |
| `public/blog/post-irse-de-espana.jpg` | `public/blog/real-apostilla.jpg` | `/blog/traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia` | 134 KB |
| `public/blog/post-leaving-spain.jpg` | `public/docs-real.jpg` | `/en/blog/sworn-translations-leaving-spain-uk-ireland-canada-australia` | 82 KB |

Origen de los archivos base: fotografías de stock con licencia libre incorporadas al repositorio en encargos anteriores (agosto de 2026 y anteriores). [[COMPLETAR: URL de origen en Unsplash/Pexels de `real-consejos.jpg`, `foto-firma.jpg`, `foto-documentos.jpg`, `post-property.jpg`, `academicos.jpg`, `mercantiles.jpg`, `docs-real.jpg`, `real-apostilla.jpg`, `proceso-despacho.jpg` y `post-escanear.jpg`, si Elena o el autor del rediseño de agosto las conservan]]

## Blog: una foto por artículo (diciembre de 2026)

Ninguna entrada del blog repite imagen. Cada artículo tiene su foto en `public/fotos/blog/<slug>.webp` (WebP, 1200 × 630, menos de 150 KB); la pareja ES/EN de un mismo artículo comparte archivo, con el slug español. `scripts/check-blog-images.mjs` lo comprueba antes de cada build. La carpeta `public/blog/` se ha eliminado.

Fotos nuevas, todas de Unsplash (Unsplash License: uso comercial sin atribución obligatoria), descargadas y recortadas el 11/12/2026:

| Archivo (`public/fotos/blog/`) | Autor | Foto en Unsplash |
|---|---|---|
| `antecedentes-penales-fbi-visado-espana-apostilla-traduccion.webp` | [Immo Wegmann](https://unsplash.com/@tinkerman) | https://unsplash.com/photos/black-and-white-round-textile-5PqBCWUtYbo |
| `apostilla-estados-unidos-secretary-of-state-departamento-de-estado.webp` | [Nils Huenerfuerst](https://unsplash.com/@nhuenerfuerst) | https://unsplash.com/photos/an-aerial-view-of-a-large-building-with-a-dome-4yOv4654c1k |
| `buying-property-in-spain-documents-translation.webp` | [John Fornander](https://unsplash.com/@johnfo) | https://unsplash.com/photos/modern-white-villa-with-swimming-pool-tVzyDSV84w8 |
| `certificado-medico-visado-espana-que-debe-decir-traduccion.webp` | [Abdulai Sayni](https://unsplash.com/@abdulaisayni80) | https://unsplash.com/photos/a-notebook-with-a-stethoscope-on-top-of-it-next-to-a-laptop-u2EjDa_hYJI |
| `como-escanear-bien-documentos-con-el-movil.webp` | [Kelly Sikkema](https://unsplash.com/@kellysikkema) | https://unsplash.com/photos/person-writing-on-white-paper-ia1p6fqftnQ |
| `como-pedir-presupuesto-rapido.webp` | [Jakub Żerdzicki](https://unsplash.com/@jakubzerdzicki) | https://unsplash.com/photos/office-desk-with-smartphone-and-financial-charts-heiYgqp0Tsk |
| `como-saber-si-una-traduccion-jurada-es-valida.webp` | [Markus Spiske](https://unsplash.com/@markusspiske) | https://unsplash.com/photos/rubber-stamp-on-legal-document-7PMGUqYQpYc |
| `cuanto-cuesta-traduccion-jurada-ingles-2027.webp` | [Jakub Żerdzicki](https://unsplash.com/@jakubzerdzicki) | https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-pile-of-money-QgXJUf6-cv8 |
| `cuanto-cuesta-traducir-expediente-completo-visado-espana.webp` | [Cht Gsml](https://unsplash.com/@karepesinde) | https://unsplash.com/photos/desk-with-calculator-binders-notebook-and-glasses--6LEDthF1AI |
| `cuanto-tarda-una-traduccion-jurada.webp` | [Cabri Caldwell](https://unsplash.com/@minimizethenorganize) | https://unsplash.com/photos/an-open-planner-with-a-pen-on-a-wooden-desk-7ja5zM7PBu8 |
| `documentos-indios-visado-espana-apostilla-mea.webp` | [Zoshua Colah](https://unsplash.com/@zoshuacolah) | https://unsplash.com/photos/grand-building-reflected-in-a-calm-pool-of-water-h3GRyo_jkzU |
| `documentos-para-casarse-en-espana-con-extranjero.webp` | [Sandy Millar](https://unsplash.com/@sandym10) | https://unsplash.com/photos/two-gold-colored-rings-on-paper-YeJWDWeIZho |
| `documentos-traducidos-nacionalidad-espanola-residencia.webp` | [JD-Photos](https://unsplash.com/@jd_photo) | https://unsplash.com/photos/a-large-beautiful-building-stands-on-a-street-FzutkBUDkZY |
| `documentos-visado-estudiante-espana-traduccion-jurada.webp` | [Element5 Digital](https://unsplash.com/@element5digital) | https://unsplash.com/photos/woman-wearing-blue-denim-jacket-holding-book-jCIMcOpFHig |
| `documentos-visado-nomada-digital-apostilla-traduccion-jurada.webp` | [Ostap Senyuk](https://unsplash.com/@kintecus) | https://unsplash.com/photos/macbook-pro-on-white-table-pPKBLaQ4iY8 |
| `escrituras-poderes-notariales-espanoles-eeuu-reino-unido.webp` | [Stephen Goldberg](https://unsplash.com/@stevgol) | https://unsplash.com/photos/woman-in-white-shirt-holding-pen-writing-on-white-paper-LBLc9M1YrwQ |
| `estudiar-en-reino-unido-traduccion-expediente.webp` | [Claire Smith](https://unsplash.com/@clairity12) | https://unsplash.com/photos/a-large-stone-building-with-a-clock-on-the-front-of-it-6Yk-snRJBCw |
| `extractos-bancarios-nominas-declaraciones-renta-visado-traduccion.webp` | [Kelly Sikkema](https://unsplash.com/@kellysikkema) | https://unsplash.com/photos/tax-forms-and-calculator-on-a-desk-QDwagaLNco4 |
| `hay-que-traducir-extractos-bancarios-visado-espana.webp` | [Camilo Rueda López](https://unsplash.com/@kozumel) | https://unsplash.com/photos/a-close-up-of-a-stack-of-papers-3CLPBgNuX40 |
| `herencias-internacionales-testamentos-certificados-defuncion-traduccion-jurada.webp` | [camera obscura](https://unsplash.com/@cameraobscura2000) | https://unsplash.com/photos/a-close-up-of-an-old-open-ledger-with-handwritten-notes-rvVhr2LngP4 |
| `homologacion-titulo-universitario-extranjero-espana.webp` | [Josip Ivanković](https://unsplash.com/@piak) | https://unsplash.com/photos/stone-cloister-with-central-lawn-gNtmkFrDaQ4 |
| `homologar-titulo-india-espana-apostilla-mea-traduccion-jurada.webp` | [Shashank Raghuvanshi](https://unsplash.com/@bleevious) | https://unsplash.com/photos/a-large-white-building-sitting-on-top-of-a-lush-green-field-PJHeL-Cy8rM |
| `nacionalidad-espanola-residencia-documentos-reino-unido-eeuu-india.webp` | [Diego Allen](https://unsplash.com/@dalleng) | https://unsplash.com/photos/a-statue-of-a-man-on-a-horse-in-front-of-a-building-Q4u6tfETF_A |
| `partida-nacimiento-literal-o-extracto-cual-pedir.webp` | [Marcel Fagin](https://unsplash.com/@fagin) | https://unsplash.com/photos/baby-covered-with-white-blanket-OUYg0Q3ec-Y |
| `profesional-altamente-cualificado-uge-documentos-traduccion-jurada.webp` | [Vitaly Gariev](https://unsplash.com/@silverkblack) | https://unsplash.com/photos/woman-working-on-a-laptop-in-a-modern-office-WrlIRaC9t-A |
| `reagrupacion-familiar-tarjeta-familiar-ciudadano-ue-documentos-traducir.webp` | [Alberto Casetta](https://unsplash.com/@acasetta) | https://unsplash.com/photos/man-woman-and-child-walking-together-along-dirt-road-REKXJ7JhwiI |
| `sworn-translation-nie-tie-spain.webp` | [Andreas Strandman](https://unsplash.com/@strandman) | https://unsplash.com/photos/white-concrete-building-during-daytime-GKar2kB3ZHk |
| `traduccion-jurada-canada-ircc-express-entry-estudios-reagrupacion.webp` | [Benoit Debaix](https://unsplash.com/@benoit1974) | https://unsplash.com/photos/brown-concrete-building-under-cloudy-sky-during-daytime-ReUoz0CwfGo |
| `traduccion-jurada-digital-firma-electronica.webp` | [Dose Media](https://unsplash.com/@dose) | https://unsplash.com/photos/person-holding-white-stylus-pen-3R3sNikjVnA |
| `traduccion-jurada-o-certificada-uscis-espana.webp` | [Pierre Blaché](https://unsplash.com/@pierre9x6) | https://unsplash.com/photos/statue-of-liberty-and-manhattan-skyline-VMNG8BYFQfs |
| `traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia.webp` | [Johny Goerend](https://unsplash.com/@johnygoerend) | https://unsplash.com/photos/white-and-black-airplane-wing-over-white-clouds-during-daytime-KB9r_hTzyeQ |
| `traduccion-jurada-permiso-conducir.webp` | [Tim Foster](https://unsplash.com/@timberfoster) | https://unsplash.com/photos/person-driving-car-near-vehicle-under-nimbus-cloudes-TW-rxLXqJUs |
| `traduccion-jurada-tramites-extranjeria.webp` | [Global Residence Index](https://unsplash.com/@globalresidenceindex) | https://unsplash.com/photos/passport-with-many-travel-stamps-LPdaW746WAw |
| `traduccion-jurada-visado-reino-unido.webp` | [Liliana Moraru](https://unsplash.com/@liliana_mv) | https://unsplash.com/photos/a-large-building-with-a-flag-on-top-VoJCFqBKy00 |
| `traduccion-jurada-vs-traduccion-certificada.webp` | [Waldemar Brandt](https://unsplash.com/@waldemarbrandt67w) | https://unsplash.com/photos/open-dictionary-U3Ptj3jafX8 |
| `visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada.webp` | [Aswin](https://unsplash.com/@drag88) | https://unsplash.com/photos/a-charming-european-square-with-a-fountain-and-colorful-buildings--IBt1-2177Q |

Dos artículos conservan su foto de antes, que no se repetía en ningún otro sitio, convertida al formato nuevo: `cuanto-cuesta-traducir-titulo-universitario.webp` (antes `public/blog/real-academico.jpg`) y `que-es-la-apostilla-de-la-haya.webp` (antes `public/blog/real-apostilla.jpg`). Su URL de origen sigue pendiente, como las del resto de fotos base de arriba.

## Cómo sustituir una imagen

1. Descarga la foto nueva de Unsplash o Pexels (licencia libre) y anota aquí su URL.
2. Recorta y comprime con `node scripts/crop-image.mjs <entrada> <salida.jpg> <x> <y> <ancho> <alto> <anchoSalida> [calidad]` o con la herramienta que prefieras (< 150 KB).
3. Sustituye el archivo en `public/fotos/` manteniendo el nombre, o cambia la ruta en `content/servicios/*.js` (`image.src`) y `app/(es)/page.js` / `app/en/page.js`. Las fotos del blog van en `public/fotos/blog/<slug>.webp` (1200 × 630, WebP): `node scripts/check-blog-images.mjs` avisa si falta alguna, si se repite o si no cumple el formato.
