// ---------------------------------------------------------------------------
// Cabeceras de seguridad (29/12/2026)
// ---------------------------------------------------------------------------
// Strict-Transport-Security no se declara aquí: Vercel ya la envía en todas
// las respuestas (max-age=63072000) y repetirla la duplicaría o la pisaría.
//
// La CSP sale como Content-Security-Policy-Report-Only: el navegador avisa
// en consola de lo que bloquearía, pero no bloquea nada. Cuando lleve un
// tiempo sin infracciones se cambia el nombre de la cabecera a
// Content-Security-Policy y entra en vigor.
//
// 'unsafe-inline' en script-src y style-src es necesario: el App Router de
// Next inyecta scripts en línea para hidratar, y next/script (gtag) y
// next/font generan scripts y estilos en línea. Quitarlo exige nonces por
// petición (middleware), que vuelven dinámicas todas las páginas.
//
// Orígenes externos, por qué está cada uno:
//   Google Tag / GA4 ...... www.googletagmanager.com (gtag.js),
//                           *.google-analytics.com, *.analytics.google.com
//   Google Ads ............ www.googleadservices.com, *.g.doubleclick.net,
//                           td.doubleclick.net (iframe), www.google.com y
//                           dominios regionales, pagead2.googlesyndication.com
//   Formulario de pedido .. api.web3forms.com (DocumentCatalog)
//   Subida de documentos .. vercel.com/api/blob y *.blob.vercel-storage.com
//                           (@vercel/blob/client en QuoteCalculator)
//   Vercel Analytics ...... mismo origen (/_vercel/insights)
//   Fuentes ............... mismo origen (next/font/local)
//   Stripe ................ sin origen en la CSP: el pago es una redirección
//                           a checkout.stripe.com / buy.stripe.com, y la
//                           navegación no la limita ninguna directiva usada.
//   Solo en preview ....... vercel.live (barra de comentarios de Vercel)
const GOOGLE_REGIONAL = [
  "https://www.google.com",
  "https://google.com",
  "https://www.google.es",
  "https://www.google.co.uk",
  "https://www.google.ie",
];
const IS_PREVIEW = process.env.VERCEL_ENV === "preview";
const CSP = [
  ["default-src", "'self'"],
  [
    "script-src",
    "'self'",
    "'unsafe-inline'",
    "https://www.googletagmanager.com",
    "https://www.googleadservices.com",
    "https://googleads.g.doubleclick.net",
    "https://pagead2.googlesyndication.com",
    "https://www.google.com",
    ...(IS_PREVIEW ? ["https://vercel.live"] : []),
  ],
  ["style-src", "'self'", "'unsafe-inline'", ...(IS_PREVIEW ? ["https://vercel.live"] : [])],
  // https: completo en imágenes: los píxeles de Google Ads salen por
  // www.google.<dominio del país del visitante> y no se pueden enumerar.
  ["img-src", "'self'", "data:", "blob:", "https:"],
  ["font-src", "'self'", "data:", ...(IS_PREVIEW ? ["https://vercel.live", "https://assets.vercel.com"] : [])],
  [
    "connect-src",
    "'self'",
    "https://www.googletagmanager.com",
    "https://*.google-analytics.com",
    "https://*.analytics.google.com",
    "https://www.googleadservices.com",
    "https://*.g.doubleclick.net",
    "https://pagead2.googlesyndication.com",
    ...GOOGLE_REGIONAL,
    "https://api.web3forms.com",
    "https://vercel.com",
    "https://*.blob.vercel-storage.com",
    ...(IS_PREVIEW ? ["https://vercel.live", "wss://ws-us3.pusher.com"] : []),
  ],
  [
    "frame-src",
    "'self'",
    "https://www.googletagmanager.com",
    "https://td.doubleclick.net",
    ...(IS_PREVIEW ? ["https://vercel.live"] : []),
  ],
  ["media-src", "'self'"],
  ["worker-src", "'self'", "blob:"],
  ["manifest-src", "'self'"],
  ["frame-ancestors", "'self'"],
  ["base-uri", "'self'"],
  ["object-src", "'none'"],
]
  .map((d) => d.join(" "))
  .join("; ");

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  { key: "Content-Security-Policy-Report-Only", value: CSP },
];

/** @type {import("next").NextConfig} */
const nextConfig = {
  // Carpeta de salida. Solo la cambia el proyecto «produccion» de Playwright
  // (tests/eventos-vercel.spec.mjs), que construye en .next-test para no
  // pisar la carpeta .next que usa `next dev` en paralelo. Sin la variable,
  // .next como siempre (Vercel, npm run build, npm start).
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    // AVIF primero, WebP como respaldo. next/image negocia por Accept.
    formats: ["image/avif", "image/webp"],
  },
  // IndexNow (10/10/2026): el protocolo exige un archivo /<clave>.txt en la
  // raíz del host. Con INDEXNOW_KEY definida en el build (Vercel), esa URL
  // se reescribe a app/indexnow-key/route.js, que responde la clave en
  // texto plano. Sin la variable no se añade nada y nada se rompe.
  async headers() {
    return [{ source: "/(.*)", headers: SECURITY_HEADERS }];
  },
  async rewrites() {
    const key = process.env.INDEXNOW_KEY;
    if (!key || !/^[A-Za-z0-9-]{8,128}$/.test(key)) return [];
    return [{ source: `/${key}.txt`, destination: "/indexnow-key" }];
  },
};

export default nextConfig;
