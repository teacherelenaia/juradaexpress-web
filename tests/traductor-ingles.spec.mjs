// tests/traductor-ingles.spec.mjs
//
// Página «Traductor jurado de inglés online» en ES y EN
// (content/servicios/traductor-jurado-ingles.js, 10/10/2026): los datos
// que los motores de respuesta extraen de la competencia tienen que estar
// en texto plano y en el JSON-LD. Comprueba que las dos páginas cargan con
// su H1 y que aparecen el IVA incluido, la firma electrónica cualificada,
// la hora de corte (18:00 en ES, 6 pm en EN; content/site.js →
// SAME_DAY_CUTOFF), el precio por página y la ficha de la traductora;
// y que el JSON-LD parsea y contiene Service con provider Person (nº 7310),
// OfferCatalog con un Offer por documento y otro por página
// (UnitPriceSpecification), HowTo con 4 pasos y FAQPage.
//
//   npm test                       (levanta next dev en el puerto 3311)
import { test, expect } from "@playwright/test";

const PAGES = [
  {
    path: "/traductor-jurado-ingles",
    h1: "Traductor jurado de inglés online: traducción jurada español-inglés con validez oficial",
    texts: [
      "IVA incluido",
      "firma electrónica cualificada",
      "Orden AUC/213/2025",
      "18:00",
      "20 € por página, mínimo 35 €",
      "mínimo 35 € por documento",
      "No cobro por palabra",
      "Datos de la traductora jurada",
      "Qué incluye el precio y qué no",
      "¿Varios documentos o un expediente de visado entero? Un solo precio cerrado por todo.",
      "Ver precios del expediente completo",
    ],
    unit: "página",
    reviewsHref: "/#opiniones",
  },
  {
    path: "/en/sworn-english-translator",
    h1: "Sworn English translator online: officially valid Spanish-English sworn translation",
    texts: [
      "VAT included",
      "qualified electronic signature",
      "Order AUC/213/2025",
      "6 pm",
      "€20 per page, minimum €35",
      "minimum €35 per document",
      "I do not charge per word",
      "About the sworn translator",
      "What the price includes and what it does not",
      "Several documents or a whole visa file? One closed price for all of it.",
      "See full visa file prices",
    ],
    unit: "page",
    reviewsHref: "/en#opiniones",
  },
];

for (const p of PAGES) {
  test(`${p.path}: textos extraíbles y JSON-LD`, async ({ page }) => {
    const res = await page.goto(p.path);
    expect(res.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(p.h1);

    const main = page.locator("main");
    for (const text of p.texts) await expect(main).toContainText(text);

    // Ficha de la traductora: enlace al buscador STIJ del MAEC.
    await expect(
      main.locator('dl a[href*="exteriores.gob.es"][href*="Buscador-STIJ"]')
    ).toHaveCount(1);

    // Reseñas junto a las garantías (14/11/2026, reseñas unificadas Google +
    // Trustpilot): el total enlaza a la sección de opiniones de la portada,
    // no a Google Maps (content/reviews.js → REVIEW_TEXT.href).
    await expect(
      main.locator(`header a[href="${p.reviewsHref}"]`)
    ).toHaveCount(1);
    // La ficha de Google y el perfil de Trustpilot siguen enlazados en la
    // ficha de la traductora.
    await expect(main.locator('dl a[href*="google.com/maps"]')).toHaveCount(1);
    await expect(main.locator('dl a[href*="trustpilot.com"]')).toHaveCount(1);

    // JSON-LD de la página.
    const scripts = await main
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(scripts.length).toBeGreaterThan(0);
    const graph = scripts.flatMap((s) => JSON.parse(s)["@graph"] || []);

    const service = graph.find((n) => n["@type"] === "Service");
    expect(service).toBeTruthy();
    expect(service.provider["@type"]).toBe("Person");
    expect(service.provider.identifier).toBe("7310");
    expect(service.provider.hasCredential.url).toContain("Buscador-STIJ");
    expect(service.offers.priceSpecification.minPrice).toBe(35);

    const catalog = service.hasOfferCatalog;
    expect(catalog["@type"]).toBe("OfferCatalog");
    const offers = catalog.itemListElement;
    expect(offers.length).toBeGreaterThanOrEqual(6);
    for (const o of offers) {
      expect(o["@type"]).toBe("Offer");
      expect(o.priceCurrency).toBe("EUR");
      expect(typeof o.price).toBe("number");
    }
    const perPage = offers.find(
      (o) => o.priceSpecification["@type"] === "UnitPriceSpecification"
    );
    expect(perPage.price).toBe(20);
    expect(perPage.description).toContain("35");
    expect(perPage.priceSpecification.unitText).toBe(p.unit);
    expect(perPage.priceSpecification.valueAddedTaxIncluded).toBe(true);

    const howTo = graph.find((n) => n["@type"] === "HowTo");
    expect(howTo.step.length).toBe(4);
    expect(howTo.totalTime).toBe("PT24H");

    const faq = graph.find((n) => n["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(8);
  });
}

// Landing de anuncios EN (15/10/2026): la entradilla es corta, pero el
// párrafo largo que citan ChatGPT y Perplexity sigue entero en el HTML
// (sección «overview»), y la cabecera lleva los precios y los dos botones.
test("/en/sworn-english-translator: entradilla corta, párrafo largo y precios en la cabecera", async ({ page }) => {
  const res = await page.goto("/en/sworn-english-translator");
  const html = await res.text();
  expect(
    html.includes(
      "I translate, sign and stamp documents from English into Spanish and from Spanish into English so that they are accepted by any official body: Spanish immigration offices, the Civil Registry, universities, notaries, the Home Office, USCIS or IRCC. Everything happens online: you send me a scan, I send you a fixed quote within 2 working hours"
    )
  ).toBe(true);
  expect(html.includes("The most common documents cost from €35, VAT included; long documents are €20 per page with a minimum of €35 per document.")).toBe(true);

  const header = page.locator("main header");
  await expect(header).toContainText("Send me a photo of your document");
  const chips = header.locator('[data-track-section="cabecera_precios"]');
  await expect(chips).toContainText("Birth certificate €35");
  await expect(chips).toContainText("Driving licence €40");
  await expect(chips).toContainText("Long documents €20/page (min. €35)");
  await expect(chips).toContainText("VAT included");
  await expect(chips.locator('a[href="/en/precios"]')).toHaveText("All prices");
  await expect(header.locator('a[href^="https://wa.me/"]')).toHaveText(
    "Send a photo on WhatsApp · price in 2 h"
  );
  await expect(header.locator('a[href="#calculadora"]')).toHaveText("Get a quote online");
  await expect(page.locator("#calculadora")).toHaveCount(1);
});
