// tests/blog-imagenes.spec.mjs
//
// Imágenes del blog (11/12/2026): ningún artículo repite foto y cada uno
// lleva la suya como portada, og:image y twitter:image.
//   - scripts/check-blog-images.mjs pasa (es lo mismo que frena el build).
//   - En el HTML servido (solo peticiones HTTP), la portada de cada artículo carga (no hay imagen
//     rota) y og:image / twitter:image apuntan a la foto del artículo.
//   - /blog y /en/blog no muestran dos tarjetas con la misma foto.
//
//   npm test -- blog-imagenes
import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";

test("el script de imágenes del blog pasa", () => {
  const out = execFileSync("node", ["scripts/check-blog-images.mjs"], { encoding: "utf8" });
  expect(out).toContain("ninguna repetida");
});

for (const index of ["/blog", "/en/blog"]) {
  // Solo peticiones HTTP (sin navegador): se lee el HTML servido.
  test(`${index}: una foto distinta por artículo, og y twitter propias, sin imágenes rotas`, async ({ request }) => {
    test.setTimeout(180_000);
    const list = await (await request.get(index)).text();
    const cards = [...list.matchAll(/<a[^>]+href="(\/(?:en\/)?blog\/[^"]+)"[^>]*><img[^>]+src="([^"]+)"/g)].map(
      (m) => ({ href: m[1], src: m[2] })
    );
    expect(cards.length).toBeGreaterThan(5);
    const srcs = cards.map((c) => c.src);
    expect(new Set(srcs).size).toBe(srcs.length);

    for (const card of cards) {
      const html = await (await request.get(card.href)).text();
      const og = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
      const tw = html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1];
      expect(og, card.href).toBe(`https://juradaexpress.es${card.src}`);
      expect(tw, card.href).toBe(og);
      expect(html, card.href).toContain('<meta property="og:image:height" content="630"');
      const img = await request.get(card.src);
      expect(img.status(), card.src).toBe(200);
      expect(img.headers()["content-type"]).toContain("image/webp");
    }
  });
}
