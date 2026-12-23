// scripts/check-blog-images.mjs
//
// Comprueba las imágenes del blog (content/posts.js, content/posts.en.js y
// content/posts-expedientes.js)
// y falla (exit 1) si alguna regla no se cumple. Se ejecuta sola antes de
// cada build (`prebuild` en package.json), así que repetir una imagen o
// dejar una ruta rota impide publicar.
//
//   node scripts/check-blog-images.mjs      (o `npm run check:blog-images`)
//
// Reglas:
//   1. Todo artículo tiene `image` y `alt`, la imagen vive en
//      public/fotos/blog/ y el archivo existe.
//   2. El archivo se llama como el slug del artículo: <slug>.webp. Un
//      artículo con versión en el otro idioma (`translationOf`) comparte la
//      imagen con su pareja, y el archivo lleva el slug español.
//   3. Ningún archivo se usa en más de un artículo. La única excepción es
//      esa pareja ES/EN, que es el mismo artículo en dos idiomas.
//   4. Cada archivo es WebP de 1200 × 630 px y pesa 150 KB o menos.
//   5. No hay dos archivos distintos que sean la misma foto: se comparan por
//      hash (MD5) y por similitud visual (dHash de 64 bits) entre sí y con
//      el resto de imágenes de public/ (portada y landings).
//   6. Ninguna página fuera del blog usa una imagen de public/fotos/blog/,
//      y en esa carpeta no quedan archivos sin artículo.
//
// Límite conocido de la regla 5: el dHash detecta la misma foto
// recomprimida, redimensionada o con otro formato, pero no dos recortes
// muy distintos de una misma foto. Al añadir una foto, comprueba a ojo que
// no sale ya en la web y anota su origen en docs/CREDITOS-IMAGENES.md.
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, relative, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const BLOG_DIR = "/fotos/blog/";
const WIDTH = 1200;
const HEIGHT = 630;
const MAX_BYTES = 150 * 1024;
// Distancia de Hamming máxima entre dos dHash de 64 bits para considerar
// que dos archivos son la misma foto.
const SAME_PHOTO_DISTANCE = 10;

const errors = [];
const fail = (msg) => errors.push(msg);

// --- 1. Artículos -----------------------------------------------------------
// Se leen los campos del archivo fuente (posts.js importa sin extensión y
// Node no puede cargarlo directamente). Cada artículo empieza en su línea
// `slug:` y los campos van a un nivel de sangría (4 espacios).
function readPosts(file, lang) {
  const src = readFileSync(join(ROOT, file), "utf8");
  const starts = [...src.matchAll(/^ {4}slug:\s*"([^"]+)"/gm)];
  return starts.map((m, i) => {
    const chunk = src.slice(m.index, starts[i + 1]?.index ?? src.length);
    const field = (name) =>
      chunk.match(new RegExp(`^ {4}${name}:\\s*(?:"((?:[^"\\\\]|\\\\.)*)"|'((?:[^'\\\\]|\\\\.)*)')`, "m"));
    const value = (name) => {
      const f = field(name);
      return f ? (f[1] ?? f[2]) : null;
    };
    return {
      lang,
      file,
      slug: m[1],
      image: value("image"),
      alt: value("alt"),
      translationOf: value("translationOf"),
    };
  });
}

// content/posts-expedientes.js guarda en un mismo archivo los artículos de
// los dos idiomas y escribe los slugs como SLUGS.<clave>.<idioma>. Se
// resuelven con el mapa SLUGS del propio archivo; el que apunta a
// STATEMENTS_SLUG se lee de content/expediente.js.
const EXTRA_FILE = "content/posts-expedientes.js";
function readSlugMap() {
  const src = readFileSync(join(ROOT, EXTRA_FILE), "utf8");
  const block = src.match(/export const SLUGS = \{([\s\S]*?)\n\};/);
  const map = {};
  if (!block) return map;
  const pair = (text) => {
    const esSlug = text.match(/es:\s*"([^"]+)"/);
    const enSlug = text.match(/en:\s*"([^"]+)"/);
    return esSlug && enSlug ? { es: esSlug[1], en: enSlug[1] } : null;
  };
  for (const m of block[1].matchAll(/^ {2}(\w+):\s*(\{[^}]*\}|\w+)/gm)) {
    if (m[2].startsWith("{")) {
      map[m[1]] = pair(m[2]);
    } else {
      const ref = readFileSync(join(ROOT, "content/expediente.js"), "utf8").match(
        new RegExp(`export const ${m[2]} = \\{([^}]*)\\}`)
      );
      map[m[1]] = ref ? pair(ref[1]) : null;
    }
  }
  return map;
}
function readExtraPosts() {
  const src = readFileSync(join(ROOT, EXTRA_FILE), "utf8");
  const slugs = readSlugMap();
  const resolve = (key, lang) => {
    const slug = slugs[key]?.[lang];
    if (!slug) fail(`${EXTRA_FILE}: no se puede resolver SLUGS.${key}.${lang}.`);
    return slug ?? `SLUGS.${key}.${lang}`;
  };
  const starts = [...src.matchAll(/^ {4}slug:\s*SLUGS\.(\w+)\.(es|en),/gm)];
  return starts.map((m, i) => {
    const chunk = src.slice(m.index, starts[i + 1]?.index ?? src.length);
    const text = (name) => chunk.match(new RegExp(`^ {4}${name}:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "m"))?.[1] ?? null;
    const pairRef = chunk.match(/^ {4}translationOf:\s*SLUGS\.(\w+)\.(es|en),/m);
    return {
      lang: m[2],
      file: EXTRA_FILE,
      slug: resolve(m[1], m[2]),
      image: text("image"),
      alt: text("alt"),
      translationOf: pairRef ? resolve(pairRef[1], pairRef[2]) : null,
    };
  });
}
const extra = readExtraPosts();
if (extra.length === 0) fail(`No se han podido leer los artículos de ${EXTRA_FILE}.`);

const es = [...readPosts("content/posts.js", "es"), ...extra.filter((p) => p.lang === "es")];
const en = [...readPosts("content/posts.en.js", "en"), ...extra.filter((p) => p.lang === "en")];
const posts = [...es, ...en];
if (es.length === 0 || en.length === 0) {
  fail("No se han podido leer los artículos de content/posts.js o content/posts.en.js.");
}

// Clave de artículo: una pareja ES/EN cuenta como un solo artículo y se
// identifica por el slug español.
const esBySlug = new Map(es.map((p) => [p.slug, p]));
const enBySlug = new Map(en.map((p) => [p.slug, p]));
function articleKey(p) {
  if (p.lang === "es") return p.slug;
  const pair = p.translationOf ? esBySlug.get(p.translationOf) : null;
  if (p.translationOf && !pair) {
    fail(`[en] ${p.slug}: translationOf apunta a «${p.translationOf}», que no existe en content/posts.js.`);
  }
  return pair ? pair.slug : p.slug;
}
for (const p of es) {
  if (p.translationOf && !enBySlug.has(p.translationOf)) {
    fail(`[es] ${p.slug}: translationOf apunta a «${p.translationOf}», que no existe en content/posts.en.js.`);
  }
}

const usedBy = new Map(); // ruta de imagen -> Set de claves de artículo
for (const p of posts) {
  const id = `[${p.lang}] ${p.slug}`;
  if (!p.image) {
    fail(`${id}: no tiene imagen (campo image).`);
    continue;
  }
  if (!p.alt || p.alt.trim().length < 15) {
    fail(`${id}: falta el alt de la imagen o es demasiado corto.`);
  }
  if (!p.image.startsWith(BLOG_DIR)) {
    fail(`${id}: la imagen ${p.image} no está en public${BLOG_DIR}.`);
  }
  const key = articleKey(p);
  const expected = `${BLOG_DIR}${key}.webp`;
  if (p.image !== expected) {
    fail(`${id}: la imagen debe llamarse como el slug del artículo (${expected}) y es ${p.image}.`);
  }
  if (!existsSync(join(PUBLIC, p.image))) {
    fail(`${id}: imagen rota, no existe public${p.image}.`);
  }
  if (!usedBy.has(p.image)) usedBy.set(p.image, new Set());
  usedBy.get(p.image).add(key);
}

// --- 3. Un archivo, un artículo ---------------------------------------------
for (const [image, keys] of usedBy) {
  if (keys.size > 1) {
    fail(`La imagen ${image} se usa en ${keys.size} artículos distintos: ${[...keys].join(", ")}.`);
  }
}

// --- 6. Carpeta del blog: sin huérfanas ni usos fuera del blog --------------
const blogFolder = join(PUBLIC, BLOG_DIR);
const blogFiles = existsSync(blogFolder) ? readdirSync(blogFolder).map((f) => `${BLOG_DIR}${f}`) : [];
for (const f of blogFiles) {
  if (!usedBy.has(f)) fail(`public${f} no lo usa ningún artículo: bórralo o asígnalo a uno.`);
}

function walk(dir, exts, out = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, exts, out);
    else if (exts.includes(extname(name).toLowerCase())) out.push(full);
  }
  return out;
}
const POST_FILES = new Set(["content/posts.js", "content/posts.en.js", EXTRA_FILE]);
for (const full of [...walk(join(ROOT, "app"), [".js", ".jsx", ".mjs"]), ...walk(join(ROOT, "content"), [".js", ".mjs"])]) {
  const rel = relative(ROOT, full).split("\\").join("/");
  if (POST_FILES.has(rel)) continue;
  const m = readFileSync(full, "utf8").match(/\/fotos\/blog\/[\w.-]+/);
  if (m) fail(`${rel} usa ${m[0]}: las fotos de public${BLOG_DIR} son solo de su artículo.`);
}

// --- 4 y 5. Formato, peso y fotos repetidas ---------------------------------
const md5 = (file) => createHash("md5").update(readFileSync(file)).digest("hex");
const allImages = walk(PUBLIC, [".jpg", ".jpeg", ".png", ".webp", ".avif"]).map((full) => ({
  full,
  rel: "/" + relative(PUBLIC, full).split("\\").join("/"),
}));
const isBlog = (img) => img.rel.startsWith(BLOG_DIR);

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.warn("Aviso: sharp no está instalado; se omiten las comprobaciones de tamaño y de similitud visual.");
}

async function dHash(file) {
  const { data } = await sharp(file)
    .greyscale()
    .resize(9, 8, { fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let bits = "";
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) bits += data[y * 9 + x] < data[y * 9 + x + 1] ? "1" : "0";
  }
  return bits;
}
const distance = (a, b) => {
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d;
};

for (const img of allImages) {
  img.md5 = md5(img.full);
  if (sharp) {
    try {
      img.hash = await dHash(img.full);
      if (isBlog(img)) {
        const meta = await sharp(img.full).metadata();
        if (meta.format !== "webp") fail(`public${img.rel}: debe ser WebP y es ${meta.format}.`);
        if (meta.width !== WIDTH || meta.height !== HEIGHT) {
          fail(`public${img.rel}: debe medir ${WIDTH} × ${HEIGHT} px y mide ${meta.width} × ${meta.height}.`);
        }
      }
    } catch (e) {
      if (isBlog(img)) fail(`public${img.rel}: no se puede leer la imagen (${e.message}).`);
    }
  }
  if (isBlog(img)) {
    const size = statSync(img.full).size;
    if (size > MAX_BYTES) fail(`public${img.rel}: pesa ${Math.round(size / 1024)} KB (máximo 150 KB).`);
  }
}

// Cada foto del blog contra las demás del blog y contra el resto de public/.
for (const a of allImages.filter(isBlog)) {
  for (const b of allImages) {
    if (a === b) continue;
    if (isBlog(b) && a.rel > b.rel) continue; // cada par del blog, una vez
    if (a.md5 === b.md5) {
      fail(`public${a.rel} y public${b.rel} son el mismo archivo (mismo hash).`);
    } else if (a.hash && b.hash && distance(a.hash, b.hash) <= SAME_PHOTO_DISTANCE) {
      fail(`public${a.rel} y public${b.rel} parecen la misma foto (distancia visual ${distance(a.hash, b.hash)}).`);
    }
  }
}

// --- Resultado ---------------------------------------------------------------
if (errors.length) {
  console.error(`\nImágenes del blog: ${errors.length} problema(s)\n`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  console.error("\nCada artículo necesita su propia foto en public/fotos/blog/<slug>.webp (1200 × 630, WebP, ≤ 150 KB).\n");
  process.exit(1);
}
console.log(
  `Imágenes del blog: ${posts.length} entradas (${es.length} ES, ${en.length} EN), ${usedBy.size} fotos, ninguna repetida.`
);
