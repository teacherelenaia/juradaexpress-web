// app/en/blog/[slug]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPostsEn, getPostEnBySlug } from "../../../../content/posts.en";
import { getPostBySlug } from "../../../../content/posts";
import { WHATSAPP_URL_EN } from "../../../../content/site";
import { FILE_ROUTE, FILE_WHATSAPP_URL, FILE_WHATSAPP_LABEL } from "../../../../content/expediente";
import { personRef, ORGANIZATION_ID } from "../../../../content/persona";

const BASE = "https://juradaexpress.es";

// Paired Spanish article (`translationOf` field), only if it really exists
// in content/posts.js: feeds hreflang and the visible link.
function spanishVersion(post) {
  return post.translationOf ? getPostBySlug(post.translationOf) || null : null;
}

export async function generateStaticParams() {
  return getAllPostsEn().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const post = getPostEnBySlug(params.slug);
  if (!post) return {};
  const es = spanishVersion(post);
  // Meta description: own field (110–155 chars); `excerpt` stays as the
  // visible summary and is the fallback.
  const description = post.metaDescription || post.excerpt;
  return {
    title: post.title,
    description,
    alternates: {
      canonical: `${BASE}/en/blog/${post.slug}`,
      ...(es
        ? {
            languages: {
              es: `${BASE}/blog/${es.slug}`,
              en: `${BASE}/en/blog/${post.slug}`,
              "x-default": `${BASE}/blog/${es.slug}`,
            },
          }
        : {}),
    },
    openGraph: {
      title: post.title,
      description,
      url: `${BASE}/en/blog/${post.slug}`,
      siteName: "Jurada Express",
      type: "article",
      locale: "en_GB",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      authors: [post.author || "Elena Peñaranda Ortega"],
      images: post.image
        ? [
            {
              url: `${BASE}${post.image}`,
              width: 1200,
              height: 630,
              alt: post.alt || post.title,
            },
          ]
        : undefined,
    },
    // twitter:image with the same image as og:image (no image: layout default).
    ...(post.image
      ? {
          twitter: {
            card: "summary_large_image",
            title: post.title,
            description,
            images: [`${BASE}${post.image}`],
          },
        }
      : {}),
  };
}

function relatedPosts(post) {
  const others = getAllPostsEn().filter((p) => p.slug !== post.slug);
  const tags = new Set(post.tags || []);
  return others
    .map((p) => ({
      p,
      score: (p.tags || []).filter((t) => tags.has(t)).length,
    }))
    .sort(
      (a, b) => b.score - a.score || new Date(b.p.date) - new Date(a.p.date)
    )
    .slice(0, 2)
    .map(({ p }) => p);
}

export default function BlogPostPage({ params }) {
  const post = getPostEnBySlug(params.slug);
  if (!post) notFound();
  const related = relatedPosts(post);
  const es = spanishVersion(post);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <Link href="/en" className="link-crumb">
          Home
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <Link href="/en/blog" className="link-crumb">
          Blog
        </Link>{" "}
        <span aria-hidden="true">/</span>{" "}
        <span className="text-slate-700">{post.title}</span>
      </nav>

      <h1 className="font-display text-balance mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-slate-900 md:text-4xl">
        {post.title}
      </h1>

      <div className="mt-3 text-sm text-slate-500">
        {post.author || "Elena Peñaranda Ortega"} ·{" "}
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </time>{" "}
        · {post.readingTime}
        {post.updated && post.updated !== post.date ? (
          <>
            {" "}
            · Updated on{" "}
            <time dateTime={post.updated}>
              {new Date(post.updated).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </>
        ) : null}
      </div>

      {es && (
        <p className="mt-3 text-sm text-slate-600">
          <a href={`/blog/${es.slug}`} hrefLang="es" lang="es" className="link">
            Leer este artículo en español
          </a>
        </p>
      )}

      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt={post.alt || post.title}
          width="1200"
          height="630"
          className="mt-6 aspect-[1200/630] w-full rounded-xl object-cover shadow"
        />
      )}

      <article
        className="prose prose-slate mt-8"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {/* Article FAQ (optional `faq` field in content/posts.en.js) */}
      {post.faq?.length > 0 && !post.faqInBody && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-4 divide-y divide-stone-200 rounded-xl bg-white ring-1 ring-stone-200">
            {post.faq.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="cursor-pointer font-medium text-slate-900">
                  {f.q}
                </summary>
                <p className="mt-2 max-w-[68ch] text-sm text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* Final CTA. `cta: "expediente"` → full-visa-file WhatsApp and a link
          to its page (content/posts-expedientes.js). */}
      {post.cta === "expediente" ? (
        <div className="mt-12 rounded-xl bg-brand-navy p-6 text-white md:p-8" data-surface="navy">
          <h2 className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-white">
            Got the whole file?
          </h2>
          <p className="mt-2 text-brand-navy-100">
            Send it with your consulate&apos;s checklist and you get one closed
            price and one delivery date, in writing.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={FILE_WHATSAPP_URL.en}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              {FILE_WHATSAPP_LABEL.en}
            </a>
            <a href={FILE_ROUTE.en} className="btn btn-outline-light">
              Full visa file prices
            </a>
          </div>
        </div>
      ) : (
      <div className="mt-12 rounded-xl bg-brand-navy p-6 text-white md:p-8" data-surface="navy">
        <h2 className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-white">
          Does your document need a sworn translation?
        </h2>
        <p className="mt-2 text-brand-navy-100">
          Send me a scan and you'll have a fixed quote and a real delivery
          time within 2 working hours.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="/en/documentos" className="btn btn-light">
            Request a quote
          </a>
          <a
            href={WHATSAPP_URL_EN}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            WhatsApp
          </a>
        </div>
      </div>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-slate-900">
            Related articles
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/en/blog/${r.slug}`}
                  className="block h-full rounded-xl bg-white p-5 no-underline ring-1 ring-stone-200"
                >
                  <span className="font-medium text-brand-navy">{r.title}</span>
                  <span className="mt-2 block text-sm text-slate-500">
                    {new Date(r.date).toLocaleDateString("en-GB")} ·{" "}
                    {r.readingTime}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": `${BASE}/en/blog/${post.slug}#article`,
                headline: post.title,
                description: post.excerpt,
                url: `${BASE}/en/blog/${post.slug}`,
                datePublished: post.date,
                dateModified: post.updated || post.date,
                inLanguage: "en",
                image: post.image ? `${BASE}${post.image}` : undefined,
                // Author: the shared Person entity (content/persona.js, full
                // entity in the footer), referenced by @id.
                author: personRef("en"),
                publisher: {
                  "@type": "Organization",
                  "@id": ORGANIZATION_ID,
                  name: "Jurada Express",
                  url: `${BASE}/`,
                  logo: {
                    "@type": "ImageObject",
                    url: `${BASE}/logo.svg`,
                  },
                },
                mainEntityOfPage: {
                  "@type": "WebPage",
                  "@id": `${BASE}/en/blog/${post.slug}`,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: `${BASE}/en`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blog",
                    item: `${BASE}/en/blog`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: post.title,
                    item: `${BASE}/en/blog/${post.slug}`,
                  },
                ],
              },
              ...(post.faq?.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: post.faq.map((f) => ({
                        "@type": "Question",
                        name: f.q,
                        acceptedAnswer: { "@type": "Answer", text: f.a },
                      })),
                    },
                  ]
                : []),
            ],
          }),
        }}
      />
    </main>
  );
}
