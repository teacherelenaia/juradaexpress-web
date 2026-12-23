// app/api/stripe-webhook/route.js
//
// Aviso a Elena de cada pago (04/10/2026). Stripe llama a esta ruta cuando
// se completa un pago (checkout.session.completed y, para métodos de pago
// diferidos, checkout.session.async_payment_succeeded). Vale para los pagos
// del catálogo/calculadora de la web y también para los Payment Links que
// Elena envía a mano. Se manda un email con Resend a QUOTE_TO_EMAIL
// (info@juradaexpress.es) con el cliente, lo pagado y el enlace al pago en
// Stripe; «Responder» contesta directamente al cliente.
//
// Redirección de los Payment Links (02/11/2026): con `payment_link.created`
// se pone a cada enlace nuevo la redirección a /gracias o /en/thank-you
// (regla en app/lib/paymentLinkRedirect.mjs) para que el cliente vuelva a la
// web y cuente la conversión de Google Ads. Este evento no manda correo.
//
// Origen del cliente (14/11/2026): si el pago trae en los datos adicionales
// `ref` con una referencia JX, el correo dice de qué aviso viene
// («Origen del cliente: Google Ads · EN · sworn translator spain»), con la
// atribución guardada en refs/ (app/lib/paymentOrigin.js).
// Desde el 09/12/2026 la referencia JX se busca en los datos adicionales
// del Payment Link, de la sesión y del PaymentIntent y en
// client_reference_id, en cualquier campo; y si no hay, se busca una
// solicitud de la calculadora del mismo correo en los 30 días anteriores.
// Toda esa búsqueda (leer de Stripe y del almacén) tiene 6 segundos en
// conjunto; si falla o se agotan, el correo sale igual con «sin referencia
// (no se ha podido buscar)». La función tiene 30 s (maxDuration).
//
// Requiere en Vercel: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET (whsec_… del
// endpoint creado en Stripe), RESEND_API_KEY, QUOTE_FROM_EMAIL y,
// opcionalmente, QUOTE_TO_EMAIL.
import Stripe from "stripe";
import { NextResponse } from "next/server";
import { ensurePaymentLinkRedirect } from "../../lib/paymentLinkRedirect.mjs";
import { paymentOriginLine, ORIGIN_NOT_SEARCHED } from "../../lib/paymentOrigin";
import { loadRef, findCalcOrigin } from "../../lib/contactLog";

export const runtime = "nodejs";
// Margen para leer los conceptos, buscar el origen (6 s como mucho) y
// mandar el correo.
export const maxDuration = 30;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const PAID_EVENTS = new Set([
  "checkout.session.completed",
  "checkout.session.async_payment_succeeded",
]);

function money(amount, currency) {
  if (amount == null) return "(importe no disponible)";
  try {
    return new Intl.NumberFormat("es-ES", {
      style: "currency",
      currency: String(currency || "eur").toUpperCase(),
    }).format(amount / 100);
  } catch {
    return `${(amount / 100).toFixed(2)} ${String(currency || "").toUpperCase()}`;
  }
}

function formatAddress(a) {
  if (!a) return "";
  return [a.line1, a.line2, [a.postal_code, a.city].filter(Boolean).join(" "), a.state, a.country]
    .filter(Boolean)
    .join(", ");
}

async function sendEmail({ subject, text, replyTo }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  const to = process.env.QUOTE_TO_EMAIL || "info@juradaexpress.es";
  if (!apiKey || !from) throw new Error("email-not-configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text,
    }),
  });
  if (!res.ok) throw new Error(`resend-${res.status}`);
}

export async function POST(req) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "webhook-not-configured" }, { status: 500 });
  }

  // La firma se comprueba sobre el cuerpo SIN parsear.
  const raw = await req.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, req.headers.get("stripe-signature"), secret);
  } catch {
    return NextResponse.json({ error: "bad-signature" }, { status: 400 });
  }

  if (event.type === "payment_link.created") {
    const link = event.data.object;
    try {
      // Se lee el enlace actual (no la foto del evento): si es un reintento
      // o Elena ya le ha puesto otra redirección, no se toca.
      const current = await stripe.paymentLinks.retrieve(link.id);
      const result = await ensurePaymentLinkRedirect(stripe, current);
      if (result.changed) console.log(`stripe-webhook: ${link.id} → ${result.url} (${result.reason})`);
      return NextResponse.json({ received: true, payment_link: link.id, ...result });
    } catch (err) {
      console.error("stripe-webhook payment_link error:", link?.id, err?.message);
      // 500 → Stripe reintenta; al reintentar, si ya tiene redirect no se toca.
      return NextResponse.json({ error: "payment-link-update-failed" }, { status: 500 });
    }
  }

  if (!PAID_EVENTS.has(event.type)) {
    return NextResponse.json({ received: true, ignored: event.type });
  }

  const session = event.data.object;
  // Con métodos diferidos (transferencia, etc.) «completed» llega antes de
  // cobrar: solo se avisa cuando está pagado.
  if (session.payment_status !== "paid") {
    return NextResponse.json({ received: true, pending: session.payment_status });
  }

  let items = [];
  try {
    const li = await stripe.checkout.sessions.listLineItems(session.id, { limit: 50 });
    items = li.data.map(
      (i) => `  - ${i.description || "(sin descripción)"} × ${i.quantity} · ${money(i.amount_total, i.currency)}`
    );
  } catch {
    items = ["  (no se han podido leer los conceptos; míralos en Stripe)"];
  }

  const c = session.customer_details || {};
  const email = c.email || session.customer_email || "";
  const name = c.name || "";
  const phone = c.phone || "";
  const meta = Object.entries(session.metadata || {}).map(([k, v]) => `  ${k}: ${v}`);
  const origin = session.payment_link ? "Payment Link enviado a mano" : "web (catálogo / calculadora)";
  const paymentUrl = session.payment_intent
    ? `https://dashboard.stripe.com/payments/${session.payment_intent}`
    : `https://dashboard.stripe.com/checkout/sessions/${session.id}`;
  // Origen del cliente: referencia JX (en la sesión, el Payment Link o el
  // PaymentIntent) → aviso guardado en refs/; si no, solicitud de la
  // calculadora del mismo correo (app/lib/paymentOrigin.js). Nada de esto
  // puede parar el correo: leer de Stripe y buscar en el almacén tienen 6 s
  // en conjunto; pasado ese tiempo sale «sin referencia (no se ha podido
  // buscar)».
  const quick = { timeout: 5000, maxNetworkRetries: 0 };
  let originLine = ORIGIN_NOT_SEARCHED;
  try {
    originLine = await paymentOriginLine({
      session,
      email,
      when: new Date((session.created || Date.now() / 1000) * 1000),
      io: {
        getPaymentIntent: (id) => stripe.paymentIntents.retrieve(id, {}, quick),
        getPaymentLink: (id) => stripe.paymentLinks.retrieve(id, {}, quick),
        loadRef,
        findCalcOrigin,
      },
      budgetMs: 6000,
    });
  } catch (err) {
    console.error("stripe-webhook origin error:", err?.message);
  }

  const when = new Date((session.created || Date.now() / 1000) * 1000).toLocaleString("es-ES", {
    timeZone: "Europe/Madrid",
  });

  const lines = [
    "Nuevo pago recibido en Jurada Express. Ponte con el encargo.",
    "",
    `Importe: ${money(session.amount_total, session.currency)}`,
    `Fecha: ${when}`,
    `Origen: ${origin}`,
    originLine,
    "",
    "Conceptos:",
    ...items,
    "",
    "Cliente:",
    `  Nombre: ${name || "(no indicado)"}`,
    `  Email: ${email || "(no indicado)"}`,
    `  Teléfono: ${phone || "(no indicado)"}`,
    formatAddress(c.address) ? `  Dirección: ${formatAddress(c.address)}` : null,
    meta.length ? "" : null,
    meta.length ? "Datos adicionales:" : null,
    ...meta,
    "",
    "Si el cliente aún no ha enviado el documento, respóndele a este email (va directo a él) o escríbele por WhatsApp.",
    "",
    `Ver el pago en Stripe: ${paymentUrl}`,
  ].filter((l) => l !== null);

  const firstItem = items[0] ? items[0].replace(/^\s*-\s*/, "").split(" × ")[0] : "pedido";
  const subject = `Pago recibido · ${money(session.amount_total, session.currency)} · ${firstItem} · ${
    name || email || "cliente"
  }`;

  try {
    await sendEmail({ subject, text: lines.join("\n"), replyTo: email || undefined });
  } catch (err) {
    console.error("stripe-webhook email error:", err?.message);
    // 500 → Stripe reintenta el aviso durante varios días.
    return NextResponse.json({ error: "email-failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true, emailed: true });
}
