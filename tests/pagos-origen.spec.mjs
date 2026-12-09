// tests/pagos-origen.spec.mjs
//
// Origen de los pagos (09/12/2026): referencia JX en cualquier campo de los
// datos adicionales y, si no hay, solicitud de la calculadora del mismo
// correo. Pruebas de funciones con un almacén simulado: sin servidor, sin
// Stripe y sin mandar ningún correo.
//
//   npx playwright test tests/pagos-origen.spec.mjs
import { test, expect } from "@playwright/test";
import { findPaymentRef, originLineFor, paymentOriginLine, resolvePaymentOrigin } from "../app/lib/paymentOrigin.js";
import { findCalcOrigin, personHash } from "../app/lib/contactLog.js";
import { previousWeek, summarizePayments, summaryText } from "../app/lib/weeklySummary.js";

// ─── Almacén simulado ───────────────────────────────────────────────────

const REFS = {
  "JX-W9YT3I": { ref: "JX-W9YT3I", origen: "google_ads", campana: "ES", palabraClave: "traducción jurada español inglés" },
  "JX-AAAAA1": { ref: "JX-AAAAA1", origen: "chatgpt" },
};

const calc = (day, time, email, rest) => ({
  pathname: `contactos/${day}/calculadora-${Math.random().toString(36).slice(2, 10)}.json`,
  data: { canal: "calculadora", fecha: `${day}T${time}:00.000Z`, ref: "", persona: personHash(email), ...rest },
});

const CONTACTS = [
  calc("2026-11-25", "10:00", "ana@example.com", { origen: "google_ads", campana: "EN", palabraClave: "sworn translation spain" }),
  // Volvió sin anuncio días después: manda la solicitud que vino del anuncio.
  calc("2026-12-01", "09:00", "ana@example.com", { origen: "web" }),
  calc("2026-12-02", "09:00", "luis@example.com", { origen: "web" }),
  // Fuera de plazo (más de 30 días antes del pago).
  calc("2026-10-20", "09:00", "marta@example.com", { origen: "google_ads", campana: "ES", palabraClave: "traductor jurado" }),
  // Un WhatsApp del mismo día: no se mira.
  { pathname: "contactos/2026-12-02/whatsapp-JX-AAAAA1.json", data: { canal: "whatsapp", ref: "JX-AAAAA1", origen: "chatgpt" } },
];

function fakeStore() {
  const reads = [];
  return {
    reads,
    listAll: async (prefix) => CONTACTS.filter((b) => b.pathname.startsWith(prefix)),
    readJson: async (p) => {
      reads.push(p);
      return CONTACTS.find((b) => b.pathname === p)?.data || null;
    },
  };
}

const io = (store = fakeStore()) => ({
  loadRef: async (code) => REFS[code] || null,
  findCalcOrigin: (email, opts) => findCalcOrigin(email, { ...opts, store }),
});

const PAID = new Date("2026-12-08T12:00:00Z");

// ─── 1. Referencia JX en cualquier campo ────────────────────────────────

test("referencia: cualquier campo, dentro de un texto, y en los tres objetos de Stripe", () => {
  expect(findPaymentRef({ session: { metadata: { ref_whatsapp: "JX-W9YT3I" } } })).toMatchObject({
    code: "JX-W9YT3I",
    field: "ref_whatsapp",
  });
  expect(findPaymentRef({ session: { metadata: { whatsapp: "cliente de Ad ref.: jx-w9yt3i, urgente" } } }).code).toBe("JX-W9YT3I");
  expect(findPaymentRef({ session: { metadata: {} }, paymentIntent: { metadata: { referencia: "JX-W9YT3I" } } }).code).toBe("JX-W9YT3I");
  expect(findPaymentRef({ session: { metadata: {} }, paymentLink: { metadata: { nota: "(JX-W9YT3I)" } } }).code).toBe("JX-W9YT3I");
  expect(findPaymentRef({ session: { client_reference_id: "JX-W9YT3I" } })).toMatchObject({
    code: "JX-W9YT3I",
    field: "client_reference_id",
  });
  // Sin código: se conserva el valor de `ref`.
  expect(findPaymentRef({ session: { metadata: { ref: "calculadora" } } })).toEqual({ code: "", field: "", raw: "calculadora" });
  expect(findPaymentRef({ session: { metadata: { origen: "web" } } })).toEqual({ code: "", field: "", raw: "" });
  expect(findPaymentRef({ session: { payment_intent: "pi_123", payment_link: "plink_123" } }).code).toBe("");
  // No vale algo que solo se parece (7 caracteres, o sin el guion).
  expect(findPaymentRef({ session: { metadata: { ref: "JX-ABCDEFG", otro: "JXW9YT3I" } } }).code).toBe("");
});

test("referencia: con varios códigos distintos manda el de `ref`", () => {
  const session = { metadata: { ref_whatsapp: "JX-AAAAA1", ref: "JX-W9YT3I" } };
  expect(findPaymentRef({ session })).toMatchObject({ code: "JX-W9YT3I", field: "ref" });
  // Sin campo `ref`, el primero: Payment Link, sesión, PaymentIntent.
  expect(
    findPaymentRef({
      session: { metadata: { whatsapp: "JX-AAAAA1" } },
      paymentLink: { metadata: { referencia: "JX-W9YT3I" } },
    }).code
  ).toBe("JX-W9YT3I");
  // `ref` sin código (sin-ref) no tapa el código de otro campo.
  expect(findPaymentRef({ session: { metadata: { ref: "sin-ref", ref_whatsapp: "JX-W9YT3I" } } }).code).toBe("JX-W9YT3I");
});

test("pago pi_3UicMe2LAlOs0o3g0oJuCig2 (ref_whatsapp: JX-W9YT3I) → Google Ads · ES", async () => {
  const session = {
    id: "cs_test_simulada",
    payment_intent: "pi_3UicMe2LAlOs0o3g0oJuCig2",
    metadata: { ref_whatsapp: "JX-W9YT3I" },
  };
  const res = await resolvePaymentOrigin({ session, email: "cliente@example.com", when: PAID, io: io() });
  expect(res.via).toBe("ref");
  expect(res.line).toBe(
    "Origen del cliente: Google Ads · ES · traducción jurada español inglés (JX-W9YT3I, en «ref_whatsapp»)"
  );
  // Lo mismo si el dato está solo en el PaymentIntent.
  const fromPi = await resolvePaymentOrigin({
    session: { metadata: {} },
    paymentIntent: { id: "pi_3UicMe2LAlOs0o3g0oJuCig2", metadata: { ref_whatsapp: "JX-W9YT3I" } },
    io: io(),
  });
  expect(fromPi.line).toContain("Google Ads · ES · traducción jurada español inglés");
  // Con `ref`, la línea de siempre.
  expect(originLineFor("JX-W9YT3I", REFS["JX-W9YT3I"], { field: "ref" })).toBe(
    "Origen del cliente: Google Ads · ES · traducción jurada español inglés (JX-W9YT3I)"
  );
});

// ─── 2. Correo de la calculadora ────────────────────────────────────────

test("pago con ref: calculadora y solicitud previa de Google Ads → ese origen", async () => {
  for (const metadata of [{ ref: "calculadora" }, { ref: "sin-ref" }, {}]) {
    const res = await resolvePaymentOrigin({
      session: { metadata },
      email: " Ana@Example.com ",
      when: PAID,
      io: io(),
    });
    expect(res.via).toBe("calculadora");
    expect(res.line).toBe(
      "Origen del cliente: Google Ads · EN · sworn translation spain (por el correo de la calculadora)"
    );
  }
});

test("calculadora: solo el mismo correo, 30 días atrás y antes del pago", async () => {
  const store = fakeStore();
  expect((await findCalcOrigin("luis@example.com", { before: PAID, store })).origen).toBe("web");
  // Solo se leen solicitudes de la calculadora, no los WhatsApp.
  expect(store.reads.some((p) => p.includes("whatsapp-"))).toBe(false);
  expect(await findCalcOrigin("marta@example.com", { before: PAID, store })).toBeNull();
  expect(await findCalcOrigin("nadie@example.com", { before: PAID, store })).toBeNull();
  expect(await findCalcOrigin("", { before: PAID, store })).toBeNull();
  // Una solicitud posterior al pago no cuenta.
  expect(await findCalcOrigin("ana@example.com", { before: new Date("2026-11-24T12:00:00Z"), store })).toBeNull();
  // Código JX que no está guardado: se intenta por el correo y se dice.
  const res = await resolvePaymentOrigin({
    session: { metadata: { ref: "JX-ZZZZZZ" } },
    email: "ana@example.com",
    when: PAID,
    io: io(),
  });
  expect(res.line).toBe(
    "Origen del cliente: Google Ads · EN · sworn translation spain (por el correo de la calculadora; JX-ZZZZZZ no aparece entre los avisos guardados)"
  );
});

test("pago sin código y sin solicitud previa → sin referencia", async () => {
  const none = await resolvePaymentOrigin({ session: { metadata: {} }, email: "nadie@example.com", when: PAID, io: io() });
  expect(none.via).toBe("");
  expect(none.line).toBe("Origen del cliente: sin referencia (el pago no trae «ref»)");
  const sinRef = await resolvePaymentOrigin({ session: { metadata: { ref: "sin-ref" } }, email: "", when: PAID, io: io() });
  expect(sinRef.line).toBe("Origen del cliente: sin referencia (ref: sin-ref)");
  const calcOnly = await resolvePaymentOrigin({ session: { metadata: { ref: "calculadora" } }, email: "nadie@example.com", when: PAID, io: io() });
  expect(calcOnly.line).toContain("calculadora de la web (ref: calculadora");
});

test("si la búsqueda falla o no contesta, hay línea igualmente (el correo sale)", async () => {
  const broken = {
    loadRef: async () => {
      throw new Error("blob caído");
    },
    findCalcOrigin: async () => {
      throw new Error("blob caído");
    },
  };
  const res = await resolvePaymentOrigin({ session: { metadata: { ref: "JX-W9YT3I" } }, email: "ana@example.com", io: broken });
  expect(res.line).toBe("Origen del cliente: JX-W9YT3I no aparece entre los avisos guardados");
  const hung = { loadRef: () => new Promise(() => {}), findCalcOrigin: () => new Promise(() => {}) };
  const t0 = Date.now();
  const slow = await resolvePaymentOrigin({ session: { metadata: {} }, email: "ana@example.com", io: hung, timeoutMs: 100 });
  expect(Date.now() - t0).toBeLessThan(2000);
  expect(slow.line).toContain("sin referencia");
  // Datos raros de Stripe: tampoco lanza.
  const odd = await resolvePaymentOrigin({ session: null, paymentIntent: "pi_123", paymentLink: 7, io: io() });
  expect(odd.line).toContain("sin referencia");
});

test("correo de pago: 6 s para toda la búsqueda (Stripe y almacén); agotados, «no se ha podido buscar»", async () => {
  const NOT_SEARCHED = "Origen del cliente: sin referencia (no se ha podido buscar)";
  const session = { payment_intent: "pi_3UicMe2LAlOs0o3g0oJuCig2", payment_link: "plink_1", metadata: {} };
  const never = () => new Promise(() => {});
  const stripeOk = {
    getPaymentIntent: async (id) => ({ id, metadata: { ref_whatsapp: "JX-W9YT3I" } }),
    getPaymentLink: async (id) => ({ id, metadata: {} }),
  };
  // Dentro de plazo: lee el PaymentIntent y el Payment Link y resuelve.
  expect(await paymentOriginLine({ session, email: "x@example.com", when: PAID, io: { ...stripeOk, ...io() } })).toBe(
    "Origen del cliente: Google Ads · ES · traducción jurada español inglés (JX-W9YT3I, en «ref_whatsapp»)"
  );
  // Stripe no contesta.
  let t0 = Date.now();
  expect(
    await paymentOriginLine({ session, email: "ana@example.com", when: PAID, io: { ...io(), getPaymentIntent: never, getPaymentLink: never }, budgetMs: 150 })
  ).toBe(NOT_SEARCHED);
  expect(Date.now() - t0).toBeLessThan(1500);
  // Stripe contesta pero el almacén no.
  t0 = Date.now();
  expect(
    await paymentOriginLine({ session, email: "ana@example.com", when: PAID, io: { ...stripeOk, loadRef: never, findCalcOrigin: never }, budgetMs: 150 })
  ).toBe(NOT_SEARCHED);
  expect(Date.now() - t0).toBeLessThan(1500);
  // El plazo es de las dos cosas juntas: Stripe 100 ms + almacén 100 ms no caben en 150 ms.
  const wait = (ms, value) => new Promise((r) => setTimeout(() => r(value), ms));
  const slow = {
    getPaymentIntent: (id) => wait(100, { id, metadata: { ref: "JX-W9YT3I" } }),
    getPaymentLink: () => wait(100, null),
    loadRef: (code) => wait(100, REFS[code]),
  };
  expect(await paymentOriginLine({ session, when: PAID, io: slow, budgetMs: 150 })).toBe(NOT_SEARCHED);
  expect(await paymentOriginLine({ session, when: PAID, io: slow, budgetMs: 2000 })).toContain("Google Ads · ES");
  // Si Stripe falla (sin colgarse), se sigue con lo que trae la sesión.
  const failing = { ...io(), getPaymentIntent: async () => { throw new Error("stripe"); }, getPaymentLink: async () => { throw new Error("stripe"); } };
  expect(await paymentOriginLine({ session: { ...session, metadata: { ref: "JX-AAAAA1" } }, when: PAID, io: failing })).toBe(
    "Origen del cliente: ChatGPT (JX-AAAAA1)"
  );
  // Por defecto, 6 segundos.
  expect(paymentOriginLine.toString()).toContain("budgetMs = 6000");
});

// ─── 3. Resumen semanal ─────────────────────────────────────────────────

test("resumen semanal: «con ref» incluye los casados por campo o por correo", async () => {
  const store = fakeStore();
  const cache = new Map();
  const shared = {
    loadRef: async (code) => REFS[code] || null,
    findCalcOrigin: (email, opts) => findCalcOrigin(email, { ...opts, store, cache }),
  };
  const sessions = [
    { amount: 4500, currency: "eur", email: "x@example.com", session: { metadata: { ref_whatsapp: "JX-W9YT3I" } } },
    { amount: 6000, currency: "usd", email: "ana@example.com", session: { metadata: { ref: "calculadora" } } },
    { amount: 3500, currency: "eur", email: "ana@example.com", session: { metadata: {} } },
    { amount: 3500, currency: "eur", email: "luis@example.com", session: { metadata: { ref: "sin-ref" } } },
    { amount: 3500, currency: "eur", email: "nadie@example.com", session: { metadata: { ref: "calculadora" } } },
    { amount: 9000, currency: "eur", email: "nadie@example.com", session: { metadata: {} } },
    { amount: 2000, currency: "eur", email: "", session: { metadata: { ref: "sin-ref" } } },
  ];
  const payments = await Promise.all(
    sessions.map(async (s) => {
      const res = await resolvePaymentOrigin({ session: s.session, email: s.email, when: PAID, io: shared });
      return { amount: s.amount, currency: s.currency, ref: res.ref, origin: res.record || res.calc, via: res.via };
    })
  );
  // Los días de contactos se leen una vez para todos los pagos.
  expect(new Set(store.reads).size).toBe(store.reads.length);

  const sum = summarizePayments(payments);
  expect(sum.withoutRef).toBe(2);
  expect(sum.withRef).toBe(5);
  const text = summaryText({
    week: previousWeek(new Date("2026-12-12T07:30:00Z")),
    contacts: { whatsapp: 0, calculadora: 0, people: 0, byOrigin: { google_ads: { whatsapp: 0, calculadora: 0, campaigns: {} }, chatgpt: { whatsapp: 0, calculadora: 0 }, web: { whatsapp: 0, calculadora: 0 } } },
    payments: sum,
  });
  expect(text).toContain("\nPAGOS CON REF\n");
  expect(text).toContain("Google Ads · ES · traducción jurada español inglés: 1 · 45,00 €");
  expect(text).toContain("Google Ads · EN · sworn translation spain: 2 · 35,00 € · 60,00 $");
  expect(text).toContain("Calculadora (sin referencia de anuncio): 2 · 70,00 €");
  expect(text).toContain("\nPagos sin ref: 2\n");
  expect(text).not.toMatch(/p-[0-9a-f]{12}|@/);
});
