// app/lib/paymentOrigin.js
//
// Línea «Origen del cliente» del correo «Pago recibido» (14/11/2026) y
// origen de los pagos del resumen semanal.
//
// Cómo se casa un pago con su origen (09/12/2026):
//
//  1. Referencia JX. Se recorren los datos adicionales (metadata) del
//     Payment Link, de la sesión de Checkout y del PaymentIntent, y
//     `client_reference_id`. Vale el primer valor que contenga algo con la
//     forma JX-XXXXXX, se llame como se llame el campo (ref, ref_whatsapp,
//     referencia, whatsapp…) y aunque vaya dentro de un texto más largo. Si
//     aparecen varios códigos distintos, manda el del campo `ref`. Con el
//     código se busca su atribución en refs/ (app/lib/contactLog.js),
//     guardada en el momento del aviso de WhatsApp.
//
//  2. Correo de la calculadora. Si el pago no trae código (campo vacío,
//     «sin-ref» o «calculadora») o el código no está entre los avisos
//     guardados, se busca una solicitud de la calculadora del mismo correo
//     en los 30 días anteriores (findCalcOrigin, por la huella del correo)
//     y se usa su origen. El correo lo dice: «(por el correo de la
//     calculadora)».
//
// Nada de esto puede parar el aviso de pago: cualquier fallo o tardanza de
// la búsqueda deja la línea como «sin referencia».
import { originSummary } from "./adsCampaign";
import { REF_RE } from "./contactLog";

const JX_ANY = /(?<![A-Za-z0-9])JX-[A-Za-z0-9]{6}(?![A-Za-z0-9])/gi;

const codesIn = (value) => (String(value ?? "").match(JX_ANY) || []).map((c) => c.toUpperCase());

const metaOf = (obj) => (obj && typeof obj === "object" && obj.metadata) || {};

/**
 * Referencia de un pago. `paymentLink` y `paymentIntent` son los objetos de
 * Stripe (no los id); si faltan, se mira solo lo que haya.
 * Devuelve { code, field, raw }: `code` es la referencia JX ("" si no hay),
 * `field` el campo donde estaba y `raw` el valor de `ref` tal cual (para
 * distinguir «sin-ref», «calculadora» u otro texto cuando no hay código).
 */
export function findPaymentRef({ session, paymentLink, paymentIntent } = {}) {
  const entries = [];
  for (const obj of [paymentLink, session, paymentIntent]) {
    for (const [field, value] of Object.entries(metaOf(obj))) entries.push({ field, value });
  }
  if (session && session.client_reference_id) {
    entries.push({ field: "client_reference_id", value: session.client_reference_id });
  }
  const isRef = (e) => /^ref$/i.test(e.field);
  const found = [];
  for (const e of entries) {
    const codes = codesIn(e.value);
    if (codes.length) found.push({ field: e.field, code: codes[0], isRef: isRef(e) });
  }
  const rawEntry = entries.find((e) => isRef(e) && String(e.value ?? "").trim());
  const raw = rawEntry ? String(rawEntry.value).trim() : "";
  if (!found.length) return { code: "", field: "", raw };
  const distinct = new Set(entries.flatMap((e) => codesIn(e.value)));
  const pick = (distinct.size > 1 && found.find((f) => f.isRef)) || found[0];
  return { code: pick.code, field: pick.field, raw };
}

const summaryOf = (record) =>
  originSummary(record.origen || "web", {
    campaign: record.campana || "",
    keyword: record.palabraClave || "",
  });

/**
 * Texto de la línea a partir de la referencia y del registro encontrado
 * (o null). Sin E/S. `field`: campo donde venía la referencia; `calc`:
 * solicitud de la calculadora del mismo correo (o null).
 */
export function originLineFor(ref, record, { field = "", calc = null } = {}) {
  const r = String(ref || "").trim();
  const up = r.toUpperCase();
  const isCode = REF_RE.test(up);
  if (isCode && record) {
    const where = field && !/^ref$/i.test(field) ? `${up}, en «${field}»` : up;
    return `Origen del cliente: ${summaryOf(record)} (${where})`;
  }
  if (calc) {
    const note = isCode ? `; ${up} no aparece entre los avisos guardados` : "";
    return `Origen del cliente: ${summaryOf(calc)} (por el correo de la calculadora${note})`;
  }
  if (!r) return "Origen del cliente: sin referencia (el pago no trae «ref»)";
  if (/^sin[-_ ]?ref$/i.test(r)) return "Origen del cliente: sin referencia (ref: sin-ref)";
  if (/^calculadora$/i.test(r)) return "Origen del cliente: calculadora de la web (ref: calculadora, sin referencia de anuncio)";
  if (!isCode) return `Origen del cliente: referencia «${r}» no reconocida`;
  return `Origen del cliente: ${up} no aparece entre los avisos guardados`;
}

async function safe(fn) {
  try {
    return (await fn()) || null;
  } catch {
    return null;
  }
}

/**
 * Origen de un pago: referencia JX → refs/; si no, correo → solicitud de la
 * calculadora. `io`: { loadRef(code), findCalcOrigin(email, { before }) }.
 * Nunca lanza; si la búsqueda falla o pasa de `timeoutMs`, devuelve lo que
 * se sabe sin ella.
 * Devuelve { ref, code, field, record, calc, via, line }; `via` es "ref",
 * "calculadora" o "".
 */
export async function resolvePaymentOrigin({
  session,
  paymentLink,
  paymentIntent,
  email = "",
  when = new Date(),
  io = {},
  timeoutMs = 0,
} = {}) {
  let found = { code: "", field: "", raw: "" };
  try {
    found = findPaymentRef({ session, paymentLink, paymentIntent });
  } catch {
    // sin referencia
  }
  const ref = found.code || found.raw;
  const result = (record, calc) => ({
    ref,
    code: found.code,
    field: found.field,
    record,
    calc,
    via: record ? "ref" : calc ? "calculadora" : "",
    line: originLineFor(ref, record, { field: found.field, calc }),
  });
  const lookup = (async () => {
    const record = found.code && io.loadRef ? await safe(() => io.loadRef(found.code)) : null;
    if (record) return result(record, null);
    const calc =
      email && io.findCalcOrigin ? await safe(() => io.findCalcOrigin(email, { before: when })) : null;
    return result(null, calc);
  })().catch(() => result(null, null));
  if (!timeoutMs) return lookup;
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(result(null, null)), timeoutMs);
  });
  try {
    return await Promise.race([lookup, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

export const ORIGIN_NOT_SEARCHED = "Origen del cliente: sin referencia (no se ha podido buscar)";

/**
 * Línea «Origen del cliente» del correo de pago con un presupuesto de tiempo
 * único para TODA la búsqueda: leer de Stripe el PaymentIntent y el Payment
 * Link (io.getPaymentIntent / io.getPaymentLink, con el id) y buscar en el
 * almacén (io.loadRef / io.findCalcOrigin). Nunca lanza: si algo falla sin
 * remedio o se agotan `budgetMs`, devuelve «sin referencia (no se ha
 * podido buscar)» y el correo sale igual.
 */
export async function paymentOriginLine({ session, email = "", when = new Date(), io = {}, budgetMs = 6000 } = {}) {
  const stripeObject = (value, fetchIt) => {
    if (typeof value !== "string") return Promise.resolve(value || null);
    if (!fetchIt) return Promise.resolve(null);
    return Promise.resolve()
      .then(() => fetchIt(value))
      .catch(() => null);
  };
  const work = (async () => {
    const [paymentIntent, paymentLink] = await Promise.all([
      stripeObject(session && session.payment_intent, io.getPaymentIntent),
      stripeObject(session && session.payment_link, io.getPaymentLink),
    ]);
    const res = await resolvePaymentOrigin({ session, paymentIntent, paymentLink, email, when, io });
    return res.line;
  })().catch(() => ORIGIN_NOT_SEARCHED);
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(ORIGIN_NOT_SEARCHED), budgetMs);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
