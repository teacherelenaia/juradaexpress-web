// content/posts.en.js
// English blog posts (/en/blog). Same shape as content/posts.js. The
// optional `translationOf` field is the slug of the same article in Spanish
// (content/posts.js): the blog templates emit hreflang es/en/x-default and
// a visible link, and the sitemap adds the language alternates. Prices
// quoted in recent posts ALWAYS come from content/documents.js
// (eur(id) / MIN_PRICE) so they never drift from the catalogue.
import { DOCUMENTS, MIN_PRICE } from "./documents";
import { POSTS_EXPEDIENTES_EN } from "./posts-expedientes";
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
import { toUsd } from "./usd";

const priceOf = (id) => DOCUMENTS.find((d) => d.id === id)?.price ?? null;
const eur = (id) =>
  priceOf(id) != null ? `€${priceOf(id)}` : "fixed quote within 2 hours";
const pack = (id) => getPack(id);
const URGENCY_PCT = Math.round(URGENCY_SURCHARGE * 100);

export const postsEn = [
  {
    slug: "sworn-translation-nie-tie-spain",
    metaDescription:
      "Sworn translation for your NIE or TIE: which documents Spanish immigration offices ask for, when the apostille applies, what it costs and how fast it is.",
    title: "Sworn translation for your NIE/TIE application in Spain: what British citizens need",
    excerpt:
      "Which documents Spanish immigration offices ask for, when the apostille applies, what a sworn translation costs and how fast you can have it — from someone who prepares these files every week.",
    date: "2026-08-27",
    updated: "2026-08-27",
    author: "Elena Peñaranda Ortega",
    tags: ["reino-unido", "extranjeria"],
    readingTime: "5 min",
    image: "/fotos/blog/sworn-translation-nie-tie-spain.webp",
    alt: "Cobbled lane between whitewashed houses in the old town of Altea, on Spain's Costa Blanca, where many British residents apply for a NIE or TIE",
    html: `
      <p>If you're British and settling in Spain, the NIE and the TIE are your first serious encounter with Spanish bureaucracy. The offices are strict about paperwork, and the phrase you'll keep meeting is <strong>"traducción jurada"</strong> — sworn translation. Here's what your file will actually need, based on the applications I prepare every week.</p>

      <h2>Which documents will the extranjería office ask for?</h2>
      <p>It varies by office and by the type of residency you're applying for, but the usual suspects are:</p>
      <ul>
        <li><strong>ACRO Police Certificate</strong> — the UK criminal record check, required for most first-time residency applications.</li>
        <li><strong>Birth certificate</strong> — especially for family applications and children.</li>
        <li><strong>Marriage certificate</strong> — if you're applying as a spouse or family member.</li>
        <li>Occasionally, <strong>proof of income</strong>: pension letters, payslips or HMRC documents.</li>
      </ul>
      <p>Every document issued in English must be presented with a sworn translation into Spanish, signed and stamped by a translator appointed by Spain's Ministry of Foreign Affairs. That's what I do — my accreditation number (7310) is on the Ministry's public register, which is exactly what the immigration officer checks.</p>

      <h2>Do my UK documents need an apostille?</h2>
      <p>For the <strong>ACRO certificate: yes</strong> — immigration offices consistently ask for it. You get it from the FCDO Legalisation Office, and it's worth knowing that the EU regulation that exempts many public documents from apostilles no longer covers UK documents since Brexit. Birth and marriage certificates: it depends on the office, so check your appointment letter — and if in doubt, send it to me and I'll tell you. The order matters: <strong>apostille first, then translation</strong>, because the apostille page gets translated too (at no extra cost when it's part of the same document).</p>

      <h2>How much does it cost and how fast is it?</h2>
      <p>Standard certificates — ACRO, birth, marriage — are translated from <strong>€35 each</strong>, delivered <strong>the same day</strong> as a digitally signed PDF that's valid for online submission. If your office wants paper, I courier the original anywhere in Spain. For a complete file (say, ACRO + birth certificate + a pension letter), send everything together: you'll get one fixed quote within 2 hours, and the translations come back consistent with each other — same spelling of names, same terminology — which examiners notice.</p>

      <h2>Three mistakes that delay NIE/TIE files</h2>
      <ol>
        <li><strong>Translating before apostilling.</strong> The translation must include the apostille, so get the apostille first.</li>
        <li><strong>Letting the ACRO expire.</strong> Most offices want it less than 3 months old. Book your appointment first, then order the certificate.</li>
        <li><strong>Blurry photos.</strong> A clear scan of every page — stamps and apostille included — saves a full day of back-and-forth.</li>
      </ol>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Jurada%20Express,%20I%27m%20applying%20for%20my%20NIE%2FTIE%20and%20need%20sworn%20translations">Send me your document list on WhatsApp</a>
        and I'll confirm what needs translating, the fixed price and the delivery date within 2 working hours. There's also a full
        <a href="/en/sworn-translation-british-residents-spain">guide for British residents in Spain</a>, procedure by procedure.
      </p>
    `,
  },

  {
    slug: "buying-property-in-spain-documents-translation",
    metaDescription:
      "Sworn translation when buying property in Spain: power of attorney, NIE paperwork, bank documents and the deed, and what the notary handles differently.",
    title: "Buying property in Spain: which documents need a sworn translation",
    excerpt:
      "Power of attorney, NIE paperwork, bank documents, the deed itself: what actually needs a sworn translation when you buy a Spanish property, and what the notary handles differently.",
    date: "2026-09-09",
    updated: "2026-09-09",
    author: "Elena Peñaranda Ortega",
    tags: ["reino-unido", "consejos"],
    readingTime: "5 min",
    image: "/fotos/blog/buying-property-in-spain-documents-translation.webp",
    alt: "Modern white villa with a terrace and swimming pool, the kind of property foreign buyers purchase in Spain",
    html: `
      <p>Buying a home in Spain involves a notary, a bank, the tax office and sometimes a land registry — and each of them has opinions about paperwork. The good news: far fewer documents need a sworn translation than buyers fear. The trick is knowing which ones do. Here's the honest map, from the purchases I've translated for.</p>

      <h2>What will the notary ask to have translated?</h2>
      <p>The Spanish notary works in Spanish, so any <strong>foreign public document</strong> that forms part of the purchase needs a sworn translation. In practice that usually means:</p>
      <ul>
        <li><strong>Power of attorney (POA)</strong> — if you sign from the UK through a representative, the POA granted before a UK notary needs an <strong>apostille and a sworn translation</strong>. This is the single most common document I translate for property purchases.</li>
        <li><strong>Civil status documents</strong> — occasionally a <a href="/en/sworn-translation-british-residents-spain">marriage certificate</a> is needed to establish the matrimonial property regime.</li>
        <li><strong>Probate documents</strong> — if the purchase (or sale) stems from an inheritance, the UK grant of probate needs apostille + sworn translation.</li>
      </ul>
      <p>The <strong>deed of sale itself (escritura)</strong> is drafted in Spanish by the notary. You don't need a sworn translation of it to buy — though many buyers order an informative translation afterwards to know exactly what they signed, which I'm happy to do as a standard (non-sworn, cheaper) translation.</p>

      <h2>What about the bank and the mortgage?</h2>
      <p>If you're financing with a Spanish bank, they'll assess your UK income: <strong>payslips, employer letters, tax returns, bank statements</strong>. Banks generally require official translations of these — and a sworn translation is exactly that. Send the whole set together: one fixed quote, consistent terminology, and the mortgage adviser gets a tidy file instead of a drip of PDFs.</p>

      <h2>Does everything need an apostille?</h2>
      <p>No — and this is where buyers overspend. The apostille applies to <strong>public documents</strong>: notarised POAs, court documents, civil status certificates. Private documents — bank statements, payslips, reservation contracts between private parties — don't get apostilled; they're simply translated. When someone tells you to "apostille everything", check first: it's often half the cost for the same legal effect.</p>

      <h2>When should you order the translations?</h2>
      <p>The POA is the time-critical one: UK notary → FCDO apostille → sworn translation → Spanish notary, and the chain takes longer than any single step. Start it as soon as completion dates are discussed. Bank documents can go in parallel; certificates keep in mind they're often required recent. Documents of up to 10 pages are delivered <strong>the same day</strong>; for a full purchase file you'll get a fixed quote and exact delivery date within 2 hours of sending it.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Jurada%20Express,%20I%27m%20buying%20a%20property%20in%20Spain%20and%20need%20sworn%20translations">Tell me where you are in the purchase on WhatsApp</a>
        and I'll tell you exactly which documents need a sworn translation — and which don't, so you don't pay for paperwork nobody will read.
      </p>
    `,
  },
  // ---------------------------------------------------------------------
  // International brief (September-November 2026): 3 EN posts.
  // Source: docs/BRIEF-INTERNACIONAL-2026-09.md (points 0.4, 0.5 and 0.6).
  // No income thresholds, fees or processing times: they change yearly and
  // are referred to the consulate or an immigration lawyer.
  // ---------------------------------------------------------------------
  {
    slug: "spain-digital-nomad-visa-documents-apostille-sworn-translation",
    metaDescription:
      "Spain digital nomad visa documents, one by one: which need an apostille, which need a sworn translation into Spanish and the order to do everything in.",
    translationOf: "documentos-visado-nomada-digital-apostilla-traduccion-jurada",
    title: "Spain digital nomad visa documents: which need an apostille and a sworn translation",
    excerpt:
      "The full document list for Spain's digital nomad visa, one by one: which need an apostille, which need a sworn translation into Spanish, and the order to do everything so the consulate does not send the file back.",
    date: "2026-09-24",
    updated: "2026-09-24",
    author: "Elena Peñaranda Ortega",
    tags: ["nomada-digital", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/documentos-visado-nomada-digital-apostilla-traduccion-jurada.webp",
    alt: "Laptop on a balcony table with the sea in the distance, working remotely from Spain on a digital nomad visa",
    html: `
      <p>Spain's digital nomad visa (the international remote work residence permit created by Law 28/2022) is the file with the most documents I translate. They come from two or three countries, they are issued by public bodies, employers, banks and universities, and almost all of them have to reach the consulate or the UGE in Spanish. This guide goes document by document: which needs an apostille, which needs a <a href="/en/sworn-translation-spain-digital-nomad-visa">sworn translation</a>, and the order in which everything is prepared.</p>

      <h2>Why are so many files refused or sent back?</h2>
      <p>Hardly ever because of the merits of the case. The reasons I see every week are three: a document without an apostille, a plain translation where a sworn one was required, and an incomplete batch that forces you to start again. All three are avoided before anything is submitted, with a review of the list and with a single translator applying the same criteria to the whole file (names, dates and terminology written identically in every document).</p>
      <p>One warning before we go on: income thresholds, fees and processing times are set by the Spanish administration and change every year. You will not find them in this article, on purpose. Confirm them with the consulate, the UGE or an immigration lawyer; I take care of the documents, the apostilles and the translation.</p>

      <h2>Which documents need an apostille and a sworn translation?</h2>
      <ul>
        <li><strong>Criminal record certificate</strong> from the country or countries where you have lived in recent years (FBI or state level in the US, ACRO in the UK, MEA and police in India). <em>Apostille: yes. Sworn translation: yes.</em> It is usually valid for a limited time, so book your appointment first and order the certificate second.</li>
        <li><strong>Employment contract or letter from your foreign employer</strong> confirming position, salary, length of service and express authorisation to work remotely from Spain. If you are self-employed, contracts with foreign clients. <em>Apostille: not usually. Sworn translation: yes.</em></li>
        <li><strong>Company registration certificate</strong> (certificate of incorporation, good standing or equivalent) proving at least one year of activity. <em>Apostille: usually yes. Sworn translation: yes.</em></li>
        <li><strong>University or postgraduate degree</strong>, or letters from previous employers proving three years of experience. <em>Apostille: yes for the degree; letters depend on the consulate. Sworn translation: yes.</em></li>
        <li><strong>Proof of income</strong>: payslips, bank statements, invoices, tax returns. <em>Apostille: no. Sworn translation: yes</em> (recent months are often enough).</li>
        <li><strong>Social security coverage certificate</strong> from your home country (UK A1, US SSA certificate of coverage) or a commitment to register in Spain. <em>Apostille: no. Sworn translation: yes.</em></li>
        <li><strong>Health insurance</strong> with cover in Spain. <em>Sworn translation: yes, if the policy is not in Spanish.</em></li>
        <li><strong>For family members</strong>: marriage or partnership certificate and children's birth certificates. <em>Apostille: yes. Sworn translation: yes.</em></li>
        <li><strong>Passport</strong>: a copy is submitted and it does not usually need translating.</li>
      </ul>

      <h2>Which comes first, the apostille or the translation?</h2>
      <p>Always the apostille. It is a page or a sticker added to the original in the country that issued it, and it is part of the document: it gets translated too. If you send me a certificate without an apostille and the consulate requires one, I tell you before I start so you do not pay twice.</p>

      <h2>How do you send a complete file?</h2>
      <ol>
        <li>Put everything in <strong>one folder</strong> (Drive, Dropbox, WeTransfer or attachments) named with your surname.</li>
        <li>Scan every document in full, apostille and back page included. A sharp phone photo is fine.</li>
        <li>Name the files in order: <em>01-criminal-record.pdf</em>, <em>02-contract.pdf</em>… I return the translations with the same numbering and an index.</li>
        <li>Tell me which consulate you are applying at (or whether you are filing with the UGE) and your appointment date.</li>
      </ol>
      <p>With that I reply within 2 working hours with the review of the list, a fixed price for the batch and a single delivery deadline in writing. Documents of up to 10 pages are delivered the same day; a complete file of 11 to 30 pages, within 24 hours, and longer files on the date I confirm in writing. If you are coming from the <a href="/en/sworn-translation-usa-spain">United States</a> or from <a href="/en/sworn-translation-india-spain">India</a>, you have a guide of your own with the particulars of your country.</p>

      <h2>Is the PDF translation accepted by the consulate?</h2>
      <p>For online submission, yes: every translation carries my electronic signature, verifiable in one click, and my stamp as sworn translator no. 7310, which can be checked on the official register of Spain's Ministry of Foreign Affairs. If your consulate insists on paper, I courier the stamped originals to Spain or to your country.</p>
      <p>
        Preparing your file? Send me your list on
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20my%20file%20for%20Spain%27s%20digital%20nomad%20visa%20and%20I%27d%20like%20to%20know%20which%20documents%20need%20a%20sworn%20translation">WhatsApp</a>
        and I will tell you what is missing and what needs an apostille, with no obligation.
      </p>
    `,
  },

  {
    slug: "sworn-vs-certified-translation-uscis-spain",
    metaDescription:
      "Sworn or certified translation: USCIS wants a certified translation under 8 CFR § 103.2(b)(3), Spain a sworn one. Which you need and when you need both.",
    translationOf: "traduccion-jurada-o-certificada-uscis-espana",
    title: "Sworn vs certified translation: what USCIS requires and what Spain requires",
    excerpt:
      "They are not the same: USCIS requires a certified translation into English with the translator's certification (8 CFR § 103.2(b)(3)) and Spain requires a sworn translation signed and stamped by a Ministry-appointed translator. Which one you need, what each carries and when you need both.",
    date: "2026-10-15",
    updated: "2026-10-15",
    author: "Elena Peñaranda Ortega",
    tags: ["uscis", "validez", "estados-unidos"],
    readingTime: "6 min",
    image: "/fotos/blog/traduccion-jurada-o-certificada-uscis-espana.webp",
    alt: "Statue of Liberty with the Lower Manhattan skyline behind it, for certified translations filed with USCIS",
    html: `
      <p>Every week I get two similar questions from opposite sides of the Atlantic. From the United States: <em>"Is your sworn translation valid for USCIS?"</em>. From Spain: <em>"I had a certified translation done in New York, will the immigration office accept it?"</em>. The answer to both is that they are different documents, for different authorities, and it pays to know which one you need before ordering anything.</p>

      <h2>What is a sworn translation in Spain?</h2>
      <p>It is a translation signed and stamped by a sworn translator-interpreter appointed by Spain's Ministry of Foreign Affairs, European Union and Cooperation. The appointment has a number (mine is 7310) that any official can check on the Ministry's public register. It carries a certification in Spanish, a signature and a stamp on every page, and it is what the immigration office, the civil registry, universities, notaries and Spanish consulates require for any document that is not in Spanish.</p>

      <h2>What is a certified translation for USCIS?</h2>
      <p>The US rule is short: 8 CFR § 103.2(b)(3) requires any foreign-language document submitted to USCIS to be accompanied by a <strong>full English translation</strong> and a <strong>certification by the translator</strong> stating that the translation is complete and accurate and that they are competent to translate from that language into English. No notary is required and no specific accreditation either: a signed, dated certification with contact details, one per document, is enough. I explain it in more detail on the <a href="/en/certified-translation-uscis">certified translation for USCIS</a> page.</p>

      <h2>How exactly do they differ?</h2>
      <table>
        <thead>
          <tr><th></th><th>Sworn translation (Spain)</th><th>Certified translation (USA)</th></tr>
        </thead>
        <tbody>
          <tr><td>Who signs it</td><td>A sworn translator appointed by the Spanish Ministry</td><td>Any competent translator who signs the certification</td></tr>
          <tr><td>Who it is for</td><td>Spanish bodies and Spanish consulates</td><td>USCIS, courts, universities and employers in the US</td></tr>
          <tr><td>What it carries</td><td>Certification in Spanish, signature and stamp on every page</td><td>Full English translation + signed and dated certificate</td></tr>
          <tr><td>Notary</td><td>No</td><td>No (USCIS does not require it)</td></tr>
          <tr><td>Usual direction</td><td>English → Spanish</td><td>Spanish → English</td></tr>
        </tbody>
      </table>

      <h2>Does USCIS accept a translation made in Spain?</h2>
      <p>Yes. What USCIS checks is the certification, not where the translation was produced. A certified translation prepared from Murcia is as valid as one made in Miami, as long as it is complete (stamps, apostilles and handwritten notes included) and carries the certification with signature, date and contact details. My appointment as a sworn translator is not a USCIS requirement, but it adds a verifiable credential that officers understand.</p>

      <h2>Does Spain accept a certified translation made in the United States?</h2>
      <p>In general, no. The immigration office, the civil registry or the consulate require a sworn translation by a translator appointed by the Spanish Ministry (or a consular legalisation, which is slower and more expensive). If you already have a certified translation of your US birth certificate, you will most likely have to have it translated again as a sworn translation. Send it to me with the apostille and it is ready the same day.</p>

      <h2>What if I submit the same document in both countries?</h2>
      <p>It happens more often than you would think: a Spanish-American couple who marry in Spain and then apply for a green card, or a Spaniard applying for US citizenship while keeping paperwork going at the Spanish civil registry. In those cases I prepare both versions at the same time, with the same criteria (same names, dates and terms), so that no officer finds discrepancies between one and the other. If you live in the US, the <a href="/en/sworn-translation-usa-spain">guide for clients in the United States</a> covers apostilles, time zones and payment with a US card.</p>

      <h2>Which Spanish documents are most often translated for USCIS?</h2>
      <p>Birth certificates (full or extract) for family petitions, green cards and naturalisation; marriage certificates, divorce decrees and death certificates; criminal record certificates from the Spanish Ministry of Justice; degrees and academic transcripts for work or study visas; bank statements, employer certificates and payslips as proof of means; and deeds, powers of attorney and contracts. Each one comes with its own certification page, and every stamp, apostille and handwritten note appears in the English version: a USCIS translation has to be complete, not a summary.</p>

      <h2>Summary in three lines</h2>
      <ol>
        <li>Procedure in Spain → sworn translation (Ministry signature and stamp).</li>
        <li>Procedure before USCIS → certified translation into English with a signed certification, no notary.</li>
        <li>Both → both versions at once, from a single translator.</li>
      </ol>
      <p>
        Not sure which one you are being asked for? Send me the document and the name of the procedure on
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20not%20sure%20whether%20I%20need%20a%20sworn%20translation%20for%20Spain%20or%20a%20certified%20translation%20for%20USCIS%3A%20here%20is%20the%20document%20and%20the%20procedure">WhatsApp</a>
        and I will confirm it with a fixed price within 2 hours.
      </p>
    `,
  },

  {
    slug: "indian-documents-spanish-visa-mea-apostille-sworn-translation",
    metaDescription:
      "Indian documents for a Spanish visa: what the consulate asks for, how the MEA apostille works and why certificates must be in English before translation.",
    translationOf: "documentos-indios-visado-espana-apostilla-mea",
    title: "Indian documents for a Spanish visa: MEA apostille and sworn translation",
    excerpt:
      "A guide for applicants from India: which documents the Spanish consulate asks for (birth, marriage, PCC, degrees, employer letters), how the Ministry of External Affairs apostille works and why certificates must be in English before the sworn translation into Spanish.",
    date: "2026-11-06",
    updated: "2026-11-06",
    author: "Elena Peñaranda Ortega",
    tags: ["india", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/documentos-indios-visado-espana-apostilla-mea.webp",
    alt: "Secretariat Building in New Delhi reflected in water, seat of the Indian government whose MEA apostilles documents for Spain",
    html: `
      <p>After the United Kingdom and the United States, India is the country I receive most enquiries from: students heading to a master's degree in Spain, engineers with a contract, families reuniting and, increasingly, remote workers applying for the <a href="/en/sworn-translation-spain-digital-nomad-visa">digital nomad visa</a>. They all meet the same chain of steps: attestation, MEA apostille and sworn translation into Spanish. This guide explains the chain in order and which documents go through it.</p>

      <h2>Which Indian documents does the Spanish consulate ask for?</h2>
      <p>It depends on the visa, but the list repeats itself:</p>
      <ul>
        <li><strong>Birth certificate</strong> from the municipal corporation or the registrar, for family reunification, marriage and citizenship.</li>
        <li><strong>Marriage certificate</strong>, with the registrar's stamps.</li>
        <li><strong>Police clearance certificate (PCC)</strong> from the passport office or the state police, for almost every long-stay visa.</li>
        <li><strong>Degrees, mark sheets and transcripts</strong> for the student visa, recognition of qualifications and professional registration.</li>
        <li><strong>Employer and experience letters</strong> for work visas, the EU Blue Card and the digital nomad visa.</li>
        <li><strong>Bank statements, ITR and Form 16</strong> as proof of funds.</li>
        <li><strong>Affidavits</strong> before a notary when a certificate is missing or something has to be declared (a change of name, for example).</li>
      </ul>
      <p>All of them, if they are not in Spanish, are submitted with a sworn translation. The <a href="/en/sworn-translation-india-spain">sworn translation of Indian documents</a> page has the full table with apostille yes or no for each one.</p>

      <h2>How does the MEA apostille work?</h2>
      <p>India is party to the Hague Convention, so its public documents are legalised with an apostille rather than consular legalisation. It is issued by the <strong>Ministry of External Affairs</strong> (MEA) of the Government of India through its collection centres and authorised outsourcing agencies. Before the apostille, most documents go through prior attestation: the state education department for degrees, the Home Department for personal certificates or the chamber of commerce for commercial documents. The apostille is a sticker with a QR code attached to the document, and it is part of it: it gets translated too.</p>

      <h2>Why does the document have to be in English?</h2>
      <p>Because I translate from English into Spanish, not from Hindi, Marathi, Tamil, Gujarati or Bengali. Most Indian documents are issued in English or in a bilingual version, and I work with those directly. If yours is only in a regional language, you first need an official English version: from the issuing body itself or from a recognised translator in India, with their seal. That apostilled version is what I translate into Spanish. It is one more step, but it prevents the consulate rejecting a translation made "by ear" from an original I cannot read.</p>

      <h2>In what order is everything done?</h2>
      <ol>
        <li>Obtain the original document (or the official English version, if it is in a regional language).</li>
        <li>Prior attestation by the relevant department.</li>
        <li>MEA apostille.</li>
        <li>Complete scan of the document with the apostille, and sworn translation into Spanish.</li>
      </ol>
      <p>If you send me a document without an apostille and the consulate requires one, I tell you before I start.</p>

      <h2>How long does it take, and how do you pay from India?</h2>
      <p>A document of up to 10 pages is translated the same day; a complete student visa file (with long transcripts) of 11 to 30 pages, within 24 hours (longer files, on the date I confirm in writing). I work every day, weekends included, from 9:00 to 23:00 mainland Spain time, three and a half to four and a half hours behind India: if you message me mid-morning, I reply at the start of my working day, and anything sent overnight gets a reply before 9:00. Payment is with your Indian card (Visa, Mastercard or international RuPay) through Stripe, in euros; if international payments are blocked on your card, enable them in your banking app before paying. You receive a digitally signed PDF, valid for the consulate and for the visa platform; if paper is required, I courier it to India.</p>

      <h2>And Spanish documents for use in India?</h2>
      <p>The reverse route exists too: Spanish birth or marriage certificates, degrees, criminal record certificates or company documents to be presented to an authority, university or employer in India. I translate them into English with my signature and stamp, and when the Indian body requires it, the original is apostilled first in Spain.</p>
      <p>
        Have your document list ready? Send it to me on
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20writing%20from%20India%3A%20I%20need%20sworn%20Spanish%20translations%20of%20my%20documents%20%28in%20English%2C%20with%20MEA%20apostille%29%20for%20the%20Spanish%20consulate">WhatsApp</a>
        and I will tell you what needs an apostille and what the complete batch costs.
      </p>
    `,
  },

  {
    slug: "sworn-translations-leaving-spain-uk-ireland-canada-australia",
    metaDescription:
      "Sworn translations for leaving Spain: what UKVI, Irish Immigration, IRCC and Home Affairs require, when the Spanish apostille is needed and in what order.",
    translationOf: "traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia",
    title: "Sworn translations for leaving Spain: what the UK, Ireland, Canada and Australia ask for",
    excerpt:
      "If you are emigrating from Spain, your certificates, degrees and criminal record checks must arrive in English. What each country requires of a translation done abroad (UKVI, Irish Immigration, IRCC and Home Affairs), when the Spanish apostille is needed and in what order to do it.",
    date: "2026-11-20",
    updated: "2026-11-20",
    author: "Elena Peñaranda Ortega",
    tags: ["emigrating", "united-kingdom", "ireland", "canada", "australia", "apostille"],
    readingTime: "7 min",
    image: "/fotos/blog/traduccion-jurada-para-irse-de-espana-reino-unido-irlanda-canada-australia.webp",
    alt: "Aircraft wing above a sea of clouds seen from the cabin window, on the way to a new life outside Spain",
    html: `
      <p>Most of my clients are coming to Spain. But every week I also translate in the other direction: Spaniards and residents of Spain leaving to work, study or live in the United Kingdom, Ireland, Canada or Australia who need their documents in English. All four countries speak English, all four ask for translations, and none of them has the same sworn translator system as Spain. This guide summarises what each one requires of a translation done from here, with the official source linked, and the order in which to do everything.</p>

      <h2>What the four have in common</h2>
      <ul>
        <li><strong>No Spanish-language document is accepted without a translation</strong> into English (Ireland also accepts Irish; Canada, French).</li>
        <li><strong>The translation must be complete</strong>, stamps, apostille and annotations included, and come with a statement from the translator giving their name, signature, date and contact details.</li>
        <li><strong>The apostille, where required, goes on the Spanish original</strong> before translating, because it is translated too. In Spain it is issued by the notarial colleges (notarial documents), the high courts of justice (court documents) and the Ministry of Justice and government delegations (everything else). Details in <a href="/blog/que-es-la-apostilla-de-la-haya">what an apostille is</a> (guide in Spanish).</li>
        <li><strong>The documents repeat</strong>: birth certificate, marriage certificate, criminal record certificate, degree and academic transcript, employment history (vida laboral), payslips and employer letters.</li>
      </ul>
      <p>My sworn translation into English comes with everything they ask for as standard: a statement of accuracy, signature, seal with MAEC number 7310, date and my contact details. What changes between countries is the small print.</p>

      <h2>United Kingdom: a "certified translation" for UKVI</h2>
      <p>UK Visas and Immigration requires any document not in English or Welsh to be submitted with a certified translation that includes the translator's confirmation that it is an accurate translation of the original, the date, their full name and signature and their contact details. A Spanish sworn translation meets that requirement as it is, with no notary. An apostille is only required for certain documents and procedures: check the guidance for your specific visa. There is also a page for <a href="/en/sworn-translation-british-residents-spain">British residents making the opposite journey</a>.</p>

      <h2>Ireland: a "full and certified translation" for Immigration Service Delivery</h2>
      <p>Ireland has no sworn translators. Immigration Service Delivery asks for a full and certified translation into English or Irish in which the translator confirms it is accurate and gives their contact details (<a href="https://www.irishimmigration.ie/how-to-make-a-certified-translation-of-a-document/" target="_blank" rel="noopener noreferrer">official source: irishimmigration.ie</a>). Universities, employers and the HSE apply the same criterion. As Ireland and Spain are both EU Member States, many public documents (birth, marriage, criminal record) can be presented without an apostille using the multilingual standard form under Regulation (EU) 2016/1191, although not every body accepts it instead of a translation: ask first. More in the <a href="/en/sworn-translation-ireland-spain">Ireland guide</a>.</p>

      <h2>Canada: certified translator or affidavit for IRCC</h2>
      <p>Immigration, Refugees and Citizenship Canada accepts documents in English or French. Everything else is submitted with its translation and, if the translator <strong>is not a member in good standing of a Canadian association of certified translators</strong>, with an affidavit in which they swear before a competent authority that they are proficient in both languages and that the translation is accurate, plus a certified copy of the original. Neither family members nor the applicant's representatives may translate (<a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: language of documents</a> · <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: what is an affidavit for a translation</a>). My MAEC appointment is not a Canadian association membership, so for IRCC you should plan for the affidavit; universities, professional bodies and employers are usually satisfied with the certified translation. Step by step in the <a href="/en/sworn-translation-canada-spain">Canada guide</a>.</p>

      <h2>Australia: translations done outside Australia for Home Affairs</h2>
      <p>The Department of Home Affairs requires English translations of anything in another language. If the translation is done inside Australia, the translator must be NAATI-accredited; if it is done outside, as it is from Spain, NAATI is not required, but the translation must show the translator's full name, address, phone number and their qualifications and experience in the source language (<a href="https://immi.homeaffairs.gov.au/help-text/evidence/Pages/et-h0012.aspx" target="_blank" rel="noopener noreferrer">Home Affairs: evidence and translations</a>). My certification includes all of those details. For degree recognition and professional registration, each assessing body has its own rules: check them before ordering. The full <a href="/en/sworn-translation-australia-spain">Australia guide</a> is here.</p>

      <h2>In what order to do it</h2>
      <ol>
        <li><strong>Get the list of documents</strong> from the receiving body (visa, university, professional body, employer) and check which ones need an apostille and which need a certified copy or an affidavit.</li>
        <li><strong>Obtain up-to-date originals</strong>: civil registry and criminal record certificates expire for the purposes of many procedures, so request them with the visa in sight.</li>
        <li><strong>Apostille what needs it</strong> before translating.</li>
        <li><strong>Scan everything</strong> in full, apostille included, and send it to me by WhatsApp or through the form. You get a fixed quote in under 2 working hours and a single deadline for the batch.</li>
        <li><strong>You receive the signed PDF</strong> the same day for a document of up to 10 pages, with the certification adapted to the country. If paper is required, I send it by courier.</li>
      </ol>

      <h2>How much margin to leave</h2>
      <p>I do not give processing times for foreign authorities, because they change and depend on each office. What I do control is my part: the translation of a complete emigration file is ready the same day up to 10 pages and within 24 hours if it runs longer, and I handle urgent batches as described in <a href="/en/urgent-sworn-translation-large-projects">urgent and large projects</a>. What delays a file most is not the translation, but finding out late that a certificate needed an apostille.</p>
      <p>
        Leaving? Send me your list of documents on
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20leaving%20Spain%20and%20need%20my%20documents%20translated%20into%20English%20%28I%27ll%20tell%20you%20the%20country%20and%20the%20procedure%29">WhatsApp</a>
        and I will tell you what to apostille, what to translate and what the full batch costs.
      </p>
    `,
  },


  // ---------------------------------------------------------------------
  // SEO phase 2 (September 2026): in-depth articles with their own FAQ.
  // The `faq` field is rendered by app/en/blog/[slug]/page.js (FAQPage).
  // Prices: only those in content/documents.js.
  // ---------------------------------------------------------------------
  {
    slug: "how-to-check-sworn-translation-valid-spain",
    metaDescription:
      "How to check a Spanish sworn translation is valid: Ministry appointment, signature, stamp, certification and date, and what to do if refused.",
    translationOf: "como-saber-si-una-traduccion-jurada-es-valida",
    title: "How to check whether a sworn translation is valid in Spain (and what to do if yours is rejected)",
    excerpt:
      "The five things a Spanish official checks on a sworn translation: the Ministry appointment, the official register, signature, stamp, certification and date. How to verify them yourself, the mistakes some agencies make and what to do if the office turns it down.",
    date: "2026-09-26",
    updated: "2026-09-26",
    author: "Elena Peñaranda Ortega",
    tags: ["validez", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/como-saber-si-una-traduccion-jurada-es-valida.webp",
    alt: "Wooden-handled rubber stamp on a printed legal text, like the stamp that makes a sworn translation valid",
    html: `
      <p>A sworn translation is valid in Spain when it has been produced and signed by a <strong>sworn translator-interpreter appointed by Spain's Ministry of Foreign Affairs, European Union and Cooperation (MAEC)</strong> for that language, and it carries the translator's <strong>certification, signature, stamp and date</strong>, with a copy of the source document attached. That is the whole test. Headed paper does not make it valid, nor does an agency logo, a notary or the word "certified". If any of those pieces is missing, the receiving office can reject it, and it does so more often than people think. I am Elena Peñaranda, sworn translator of English no. 7310, and this article shows you how to check in five minutes whether the translation in front of you will pass.</p>

      <h2>1. Who is allowed to sign a sworn translation in Spain</h2>
      <p>In Spain the only person who can do it is a <strong>sworn translator-interpreter</strong> (<em>traductor-intérprete jurado</em>), a title granted by the MAEC through its Office of Language Interpretation, either by examination or by recognition of a qualification from another EU Member State. Each appointment is for one specific language and carries a <strong>sworn translator number</strong>. Mine is 7310, for English: I can certify translations from English into Spanish and from Spanish into English, and no other combination.</p>
      <p>Two practical consequences follow. First, an agency is not a sworn translator. It can act as intermediary, but the translation is signed by a named person with a number, and that person is legally responsible for every sentence. Second, a sworn translator of French cannot sign a translation from English, however good their English is. This happens more often than you would expect when a job passes through several hands.</p>

      <h2>2. How to check the appointment on the official register</h2>
      <p>The MAEC publishes the <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">official register of sworn translator-interpreters</a>, and that is precisely what an official consults when in doubt. Look up the name on the stamp and check three things: that the person <strong>appears</strong>, that the <strong>language</strong> matches your document and that the <strong>number</strong> is the same as the one on the stamp. If the name is not there, or is there for a different language, the translation is not sworn no matter what the heading says.</p>
      <p>One honest caveat: the register is updated periodically, and very recent appointments can take a few weeks to show up. If the translator tells you they have just been appointed, ask for their appointment number; the office can verify it with that. In my case there is no room for doubt: I have been on the register for years and anyone can check.</p>

      <h2>3. What the translation must carry, page by page</h2>
      <p>The current rules (Royal Decree 724/2020 and the order regulating the stamp and certification) set a fairly strict format. This is what must appear:</p>
      <ul>
        <li><strong>The closing certification</strong>, in the official wording: the translator, identified by name and number, certifies that the foregoing is a faithful and complete translation into the target language of a document written in the source language, and signs it in a specific place on a specific date.</li>
        <li><strong>The signature</strong> of the translator, handwritten on paper or electronic in a PDF, next to the certification.</li>
        <li><strong>The stamp</strong>, with the full name, the words "Traductor/a-Intérprete Jurado/a de [language]" and the appointment number. No address, no logos: the official model is plain and allows no decoration.</li>
        <li><strong>The date</strong> of the certification, which the office will treat as the date of the translation.</li>
        <li><strong>A copy of the source document</strong>, stamped and dated, attached to the translation. The translator certifies the translation of <em>that</em> specific document, not of an abstract text; without the copy, the official cannot tell what was translated.</li>
        <li><strong>All of the content</strong>: stamps, apostille, signatures, handwritten notes and marginal annotations. Anything that cannot be translated is described in square brackets ("[illegible stamp]", "[signature]"). A sworn translation never summarises or leaves things out.</li>
      </ul>
      <p>If you want to see this applied to a real case, the page on <a href="/traduccion-jurada-validez-oficial">official validity of sworn translations</a> (in Spanish) explains how it is checked by ministries, universities and consulates.</p>

      <h2>4. Digital signature: yes, it is valid, and this is how you verify it</h2>
      <p>Since 2020 the Office of Language Interpretation has accepted sworn translations signed <strong>electronically</strong> and delivered as a PDF, and Spanish public bodies accept them across the board for online submission. The digital signature does not replace the stamp and the certification: it goes with them. The PDF must carry the certification, the image of the stamp and the date, plus the translator's electronic signature embedded in the file.</p>
      <p>To verify it, open the PDF in a reader that shows the signature panel (Adobe Acrobat Reader does) and check that the signature is valid, that the signer's name is the translator's and that the document <strong>has not been modified</strong> since it was signed. If the PDF is just a scanned image of a signature with no electronic signature behind it, it is a digital copy of a paper translation: it may do if the office accepts copies, but it is not a digitally signed translation.</p>

      <h2>Table: valid versus likely to be rejected</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>What to check</th><th>Valid translation</th><th>Warning sign</th></tr></thead>
        <tbody>
          <tr><td>Who signs</td><td>MAEC sworn translator-interpreter, with name and number</td><td>Agency stamp, "certified translator", notary or a signature with no number</td></tr>
          <tr><td>Official register</td><td>Listed for that language and that number</td><td>Not listed, or listed for another language</td></tr>
          <tr><td>Certification</td><td>Official wording, place and date</td><td>Missing, in another language or reads "certified translation"</td></tr>
          <tr><td>Stamp</td><td>Name, language and number; plain</td><td>Logos, address, no number or a different language</td></tr>
          <tr><td>Copy of the original</td><td>Attached, stamped and dated</td><td>Only the translation is delivered</td></tr>
          <tr><td>Content</td><td>Complete: stamps, apostille, notes</td><td>Apostille missing or "irrelevant" paragraphs left out</td></tr>
          <tr><td>Digital signature</td><td>Valid electronic signature in the PDF</td><td>Pasted image of a signature, no electronic signature</td></tr>
        </tbody>
      </table></div>

      <h2>5. Typical mistakes I see in translations from some agencies</h2>
      <p>Not every agency works badly; many subcontract to serious sworn translators and deliver a flawless product. But when a client brings me a rejected translation, it is almost always for one of these reasons:</p>
      <ol>
        <li><strong>It is signed by a non-sworn translator</strong> and the agency "certifies" it with its own stamp. In the UK or the US that is a certified translation and it works; in Spain it does not.</li>
        <li><strong>The translator is sworn for a different language.</strong> Common with bilingual documents or with multi-country files split up carelessly.</li>
        <li><strong>One version was translated and another was stamped</strong>: the client sends a draft, then the final document with the apostille, and the translation does not include the apostille.</li>
        <li><strong>The copy of the original is missing</strong>, or attached without a stamp. The easiest defect to fix and the most common one.</li>
        <li><strong>The electronic signature is not the translator's</strong> but the agency's, or the PDF was "flattened" after signing and the signature shows as invalid.</li>
        <li><strong>Translation of a translation</strong>: the original is in Hindi or Arabic, someone translated it into English, and the sworn translation was made from that English. Many offices will not accept it.</li>
      </ol>
      <p>If you are unsure what kind of translation you are being sold, <a href="/en/blog/sworn-vs-certified-translation-uscis-spain">sworn vs certified translation</a> walks through the differences calmly.</p>

      <h2>6. What to do if the office rejects it</h2>
      <p>First, <strong>ask for the reason in writing</strong>. "It is not valid" is not a reason; "the copy of the original is missing" or "the translator is not on the register" is. With the reason in hand there are three scenarios:</p>
      <ul>
        <li><strong>A defect the same translator can fix</strong> (copy missing, a page missing, apostille not translated). Contact the sworn translator who signed: they have a professional duty to deliver a complete translation and usually put it right at no cost or for a small fee.</li>
        <li><strong>The translator is not sworn, or not for that language.</strong> Nothing can be done with that translation; you need a new one. Claim against whoever sold it to you, keeping the written rejection as evidence.</li>
        <li><strong>The official is wrong.</strong> It happens, especially with electronic signatures. Provide the link to the MAEC register and, for a PDF, the signature validation report. If they insist on paper, the translator can courier you the original; in my case the price of the translation is the same, only postage is added.</li>
      </ul>
      <p>And if you do need it redone, do not start from scratch blindly: send me the source document and the rejection letter, I will tell you within 2 hours what went wrong and give you a fixed price. Standard certificates (birth, marriage, criminal record) start at <a href="/en/precios">€35</a> and are delivered the same day (up to 10 pages).</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20my%20sworn%20translation%20has%20been%20rejected%20and%20I%27d%20like%20to%20know%20what%20went%20wrong">Message me on WhatsApp</a>
        with the document and the reason for the rejection, or see the
        <a href="/en/sworn-english-translator">sworn English translator</a> page to learn how I work.
      </p>
    `,
    faq: [
      {
        q: "How do I check that a sworn translator really exists?",
        a: "Look up their name on the MAEC's official register of sworn translator-interpreters and check that the language and number match those on the stamp. It is the same check the Spanish administration performs.",
      },
      {
        q: "Is a digitally signed PDF sworn translation as valid as paper?",
        a: "Yes. The Office of Language Interpretation has accepted electronic signatures since 2020 and public bodies accept them for online submission. If a specific office demands paper, the translator can send you the original.",
      },
      {
        q: "Does a sworn translation expire?",
        a: "No. What can expire is the source document: criminal record or residence certificates often have a limited validity for the purposes of the procedure, so check the original's validity before translating.",
      },
      {
        q: "Can an agency certify a sworn translation with its own stamp?",
        a: "No. In Spain only the sworn translator-interpreter appointed by the MAEC certifies, with their signature, stamp and number. An agency stamp adds no validity.",
      },
      {
        q: "My translation was rejected. Do I have to pay for a whole new one?",
        a: "It depends on the reason. If it is a formal defect (copy of the original, a page or the apostille missing), the same sworn translator should fix it. If the person who signed is not a sworn translator for that language, you need a new translation and should claim against whoever sold it to you.",
      },
    ],
  },

  {
    slug: "sworn-translations-spanish-citizenship-residence-uk-us-india",
    metaDescription:
      "Sworn translations for Spanish citizenship by residence: which UK, US and Indian documents to translate, which apostille each takes and in what order.",
    translationOf: "nacionalidad-espanola-residencia-documentos-reino-unido-eeuu-india",
    title: "Sworn translations for Spanish citizenship by residence: UK, US and Indian applicants",
    excerpt:
      "Which documents from your home country need translating for Spanish citizenship by residence, which apostille each one takes and the order to do it in, with the specifics for the United Kingdom, the United States and India and real prices.",
    date: "2026-09-26",
    updated: "2026-09-26",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "apostilla", "reino-unido", "estados-unidos", "india"],
    readingTime: "8 min",
    image: "/fotos/blog/nacionalidad-espanola-residencia-documentos-reino-unido-eeuu-india.webp",
    alt: "Casa de la Panadería and the equestrian statue in Madrid's Plaza Mayor, for foreign nationals applying for Spanish citizenship by residence",
    html: `
      <p>For Spanish citizenship by residence you need, at a minimum, two documents from your home country with an <strong>apostille and a sworn translation</strong>: your <a href="/traduccion-jurada-partida-nacimiento">birth certificate</a> and your <a href="/traduccion-jurada-certificado-penales">criminal record certificate</a>. If you are married, almost always your <a href="/traduccion-jurada-certificado-matrimonio">marriage certificate</a> too. The sworn translation of each of these certificates costs <strong>from €35</strong> and is delivered <strong>the same day</strong> as a digitally signed PDF, valid for the online application. I am Elena Peñaranda, sworn translator of English no. 7310 appointed by Spain's Ministry of Foreign Affairs, and I prepare these files every week for British, American and Indian clients; this guide is what I tell them before we start.</p>

      <p>A warning before we go on: the years of residence required, the fees, the Instituto Cervantes exams and the status of your application are set by the Ministry of Justice and are better known to your lawyer or the official portal. I look after the documents: what to translate, what to apostille and in what order, so your file does not come back over a piece of paper.</p>

      <h2>Which foreign documents the application asks for</h2>
      <p>The citizenship-by-residence application is filed online and combines Spanish documents (not translated) with documents from your home country (translated). The foreign ones generally requested are:</p>
      <ul>
        <li><strong>Birth certificate</strong> from your home country, full or long-form, legalised with an apostille and with a sworn translation.</li>
        <li><strong>Criminal record certificate</strong> from your home country, apostilled and translated. If you have lived in other countries in recent years, one from each of those countries as well.</li>
        <li><strong>Marriage certificate</strong>, if you apply as the spouse of a Spanish citizen or if your marital status forms part of the file.</li>
        <li>In some cases, <strong>children's birth certificates</strong> and the spouse's documents.</li>
      </ul>
      <p>Everything else (municipal registration, residence card, DELE and CCSE exams, receipts) is issued in Spain and in Spanish, so I do not need to see it.</p>

      <h2>Apostille first, translation second</h2>
      <p>The order matters, and it is the number-one reason translations get redone: the Hague apostille goes on the original document, in the country that issued it, and the sworn translation must include it. If you send me the certificate without the apostille and obtain it later, the translation already delivered will not cover it and would have to be extended. So: request the certificate, apostille it and, with both in hand, scan everything and send it to me. The UK, the US and India are all parties to the Hague Convention; none of the three needs consular legalisation.</p>

      <h2>United Kingdom</h2>
      <p>British clients give me more citizenship files than anyone else, and their documents are the most predictable:</p>
      <ul>
        <li><strong>Birth certificate</strong>: order a recent certified copy from the General Register Office (England and Wales), National Records of Scotland or GRONI (Northern Ireland). Get the full certificate (with parents' details), not the short version.</li>
        <li><strong>Criminal record</strong>: the <strong>ACRO Police Certificate</strong>, not a DBS check, which is for employers. It arrives on paper by post.</li>
        <li><strong>Apostille</strong>: issued by the FCDO Legalisation Office on each document separately. Since Brexit, UK documents no longer benefit from the apostille exemption under Regulation (EU) 2016/1191.</li>
        <li><strong>Marriage</strong>: GRO or local register office certificate, apostilled in the same way.</li>
      </ul>
      <p>A detail that saves grief: the Spanish administration treats the ACRO as having a short practical shelf life, so order it once the rest of your file is ready. Everything specific to this profile is in the guide for <a href="/en/sworn-translation-british-residents-spain">British residents in Spain</a>.</p>

      <h2>United States</h2>
      <p>The trap here is that there are <strong>two levels of apostille</strong>, and picking the wrong one means doing it again:</p>
      <ul>
        <li><strong>Birth certificate</strong>: issued by the <em>state</em> (or county) vital records office and apostilled by the <strong>Secretary of State of that state</strong>. A federal apostille is no use for a state document.</li>
        <li><strong>Criminal record</strong>: for citizenship the federal certificate is requested, the <strong>FBI Identity History Summary</strong> (often called an FBI background check), and it is apostilled by the <strong>U.S. Department of State</strong> (Office of Authentications) because it is a federal document. Some applicants also provide the state-level certificate for their state of residence; confirm with your lawyer.</li>
        <li><strong>Marriage</strong>: county or state certificate, apostille from the corresponding Secretary of State.</li>
      </ul>
      <p>US birth certificates vary enormously from state to state (layout, fields, embossed seals), and I translate them exactly as they come, including the legal text on the back. How to pay with a US card, time zones and the other details are in the guide for <a href="/en/sworn-translation-usa-spain">clients in the United States</a>.</p>

      <h2>India</h2>
      <p>With India the tricky point is not the apostille, which is single and straightforward, but the <strong>source document</strong>:</p>
      <ul>
        <li><strong>Birth certificate</strong>: issued by the municipal corporation or local registrar, often in the state language (Hindi, Tamil, Marathi…) or bilingual. For me to produce the sworn translation, the certificate must be <strong>in English as issued by the authority</strong>, not translated into English by a third party: a sworn translation of a translation is usually rejected. If your certificate is only in a local language, ask the municipality for an English version or find a sworn translator for that language.</li>
        <li><strong>Criminal record</strong>: the <strong>Police Clearance Certificate (PCC)</strong> issued by the Regional Passport Office through Passport Seva, in English.</li>
        <li><strong>Apostille</strong>: issued by the <strong>Ministry of External Affairs (MEA)</strong>, normally after authentication by the issuing state and through the authorised outsourcing agencies. The MEA apostille is a sticker with a code, and I translate it as part of the document.</li>
        <li><strong>Marriage</strong>: certificate from the state marriage registrar, in English, with the MEA apostille.</li>
      </ul>
      <p>The guide for <a href="/en/sworn-translation-india-spain">clients in India</a> covers single-word names, dates and spellings, which in a citizenship file should match your passport and NIE to the letter.</p>

      <h2>Summary table by country</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Document</th><th>United Kingdom</th><th>United States</th><th>India</th><th>Sworn translation</th></tr></thead>
        <tbody>
          <tr><td>Birth</td><td>GRO / NRS / GRONI, full certificate. FCDO apostille</td><td>State vital records. Secretary of State apostille</td><td>Municipality, in English. MEA apostille</td><td>From €35, same day</td></tr>
          <tr><td>Criminal record</td><td>ACRO Police Certificate. FCDO apostille</td><td>FBI Identity History Summary. Department of State apostille</td><td>PCC from Passport Seva. MEA apostille</td><td>From €35, same day</td></tr>
          <tr><td>Marriage (if applicable)</td><td>GRO or local register office. FCDO apostille</td><td>County or state. Secretary of State apostille</td><td>State marriage registrar. MEA apostille</td><td>From €35, same day</td></tr>
        </tbody>
      </table></div>

      <h2>How I prepare it and what you receive</h2>
      <ol>
        <li><strong>You scan each document in full</strong>, apostille included, and send it by WhatsApp or through the form. Preferably all together, even if that means three or four files.</li>
        <li><strong>I confirm within 2 working hours</strong> which documents need translating, a fixed price for the batch and a single delivery date.</li>
        <li><strong>I translate the whole file in one go</strong>, with names, dates and terms written identically across every document. The same surname spelt two ways on two certificates is grounds for a request for clarification.</li>
        <li><strong>You receive the digitally signed PDFs</strong>, with my certification, stamp and electronic signature, ready to upload to the online platform. If the Civil Registry or your lawyer wants paper, I courier the originals.</li>
      </ol>
      <p>If you want to know how to check that a sworn translation is valid before uploading it, I explain it in <a href="/en/blog/how-to-check-sworn-translation-valid-spain">how to check whether a sworn translation is valid in Spain</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20my%20Spanish%20citizenship%20application%20and%20need%20my%20certificates%20translated">Send me your certificates on WhatsApp</a>
        and I will tell you what to translate, what to apostille and what the full batch costs. You can also see all
        <a href="/en/precios">prices</a> or the <a href="/en/sworn-english-translator">sworn English translator</a> page.
      </p>
    `,
    faq: [
      {
        q: "Do I have to translate my passport for citizenship?",
        a: "Normally not: the passport is provided as a full copy and no sworn translation is required. If your lawyer or the Civil Registry expressly asks for one, it is translated like any other document.",
      },
      {
        q: "Does the sworn translation include the apostille, or is that extra?",
        a: "It is included. The apostille is part of the document and is translated with it; when it is on the same page or attached to the certificate there is no additional charge.",
      },
      {
        q: "Can I submit the translation as a digitally signed PDF?",
        a: "Yes. The application is filed online and a PDF electronically signed by a sworn translator is accepted. If the Civil Registry later asks for the paper original, I send it by courier.",
      },
      {
        q: "My Indian birth certificate is in Hindi. Can you translate it?",
        a: "I am only appointed for English. If the certificate is in Hindi or another local language, ask the municipality for an English version issued by the authority itself or go to a sworn translator for that language; a sworn translation made from an unofficial translation is usually rejected.",
      },
      {
        q: "How long do the translations for the whole file take?",
        a: "Each standard certificate (birth, criminal record, marriage) is delivered the same day. If you send me the three or four documents together, I give you a single date for the batch, usually the same day too.",
      },
    ],
  },



  {
    slug: "studying-in-the-uk-from-spain-documents-sworn-translation",
    metaDescription:
      "Studying in the UK from Spain: what universities and the Home Office ask you to translate for Erasmus, UCAS, a master's and the Student visa, with prices.",
    translationOf: "estudiar-en-reino-unido-traduccion-expediente",
    title: "Studying in the UK from Spain: which documents need a sworn translation",
    excerpt:
      "What British universities and the Home Office ask Spanish students to translate, case by case: exchange or Erasmus, an undergraduate degree through UCAS, a master's and the Student visa. Which documents need a sworn translation, which do not need translating at all, and real prices per document.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["academico", "reino-unido", "precios"],
    readingTime: "8 min",
    image: "/fotos/blog/estudiar-en-reino-unido-traduccion-expediente.webp",
    alt: "Ivy-covered stone building at Christ Church, Oxford, for students applying to UK universities from Spain",
    html: `
      <p>To study in the UK you need a <em>certified translation</em> into English of every academic or identity document issued in Spanish: for an <strong>undergraduate degree</strong>, the Bachillerato diploma and the Bachillerato and EBAU grades; for a <strong>master's</strong>, the <a href="/traduccion-jurada-titulo-universitario">university degree certificate</a> and the academic transcript; for an <strong>exchange or Erasmus stay</strong>, almost nothing, because Spanish universities issue those records in English; and for the <strong>Student visa</strong>, the financial evidence too if it is in Spanish. A Spanish sworn translation meets the British requirements for a certified translation and then some. A degree certificate costs <strong>${eur("titulo-universitario")}</strong> and is delivered the same day; a transcript is quoted once I see it. I am Elena Peñaranda, sworn translator of English no. 7310 appointed by Spain's Ministry of Foreign Affairs, and every summer I translate the files of students heading to the UK. This is what I tell them before we start.</p>

      <h2>First, which case are you in?</h2>
      <p>The four routes into a British university ask for different documents, and translating too much is as common as translating too little. Find yourself in the table and go to the matching section.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Your case</th><th>Who asks for the documents</th><th>What usually needs translating</th><th>Visa</th></tr></thead>
        <tbody>
          <tr><td>Exchange, Erasmus or bilateral agreement (one or two terms)</td><td>Your Spanish university and the host university</td><td>Usually nothing: transcript and learning agreement come in English</td><td>No, under 6 months (ETA only); Student visa if longer</td></tr>
          <tr><td>Undergraduate degree through UCAS</td><td>Each university, when it makes you an offer</td><td>Bachillerato diploma, Bachillerato and EBAU grades</td><td>Yes: Student visa</td></tr>
          <tr><td>Master's or PhD (postgraduate)</td><td>The university, at application and enrolment</td><td>Degree certificate and academic transcript</td><td>Yes: Student visa</td></tr>
          <tr><td>Short language or summer course</td><td>The school</td><td>Rarely anything</td><td>No, up to 6 months (ETA)</td></tr>
        </tbody>
      </table></div>

      <h2>Erasmus and exchanges: what almost never needs translating</h2>
      <p>Since Brexit the UK has not been part of Erasmus+, so exchanges with British universities run through <strong>bilateral agreements</strong> and each university's own mobility schemes; there is a political agreement for the UK to re-associate with the programme from 2027, but until a call actually exists, your international relations office has the last word. In all of these schemes the paperwork moves between universities: the <em>learning agreement</em> is signed in English and the transcript of records is issued by your Spanish university, almost always with an English version. If your faculty only issues it in Spanish, the host university will ask for a translation, and that is where I come in; but ask first, because many issue a bilingual version free of charge.</p>
      <p>If the stay is <strong>under six months</strong>, you enter as a visitor: since April 2025 Spanish citizens need an <strong>ETA</strong> (Electronic Travel Authorisation), applied for online, which requires no translated documents. If it is longer than six months you need the Student visa described below, even for an exchange.</p>

      <h2>Undergraduate: Bachillerato diploma, grades and EBAU</h2>
      <p>The application goes through <strong>UCAS</strong> with the grades you declare yourself; the documents are requested afterwards by <strong>each university</strong>, usually when it makes you a conditional offer and again, in final form, at enrolment. For a Spanish student that normally means:</p>
      <ul>
        <li>The <strong>Título de Bachiller</strong> (or the receipt showing you have applied for it, if it has not been issued yet).</li>
        <li>The <strong>Bachillerato academic certificate</strong>, with the grades of both years.</li>
        <li>The <strong>EBAU results card or certificate</strong> (PAU or EvAU depending on the region), which turns the conditional offer into an unconditional one.</li>
        <li>An English certificate (IELTS, Cambridge or whichever that university accepts). It is already in English: no translation.</li>
      </ul>
      <p>Every university publishes its translation requirements, and they all look alike: a complete translation by a professional translator, with their name, signature, date and contact details. A Spanish sworn translation carries all of that and, on top, my appointment, which anyone can verify on the <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">Ministry's register</a>. A money-saving tip: send only what the conditional offer asks for first, and leave the final EBAU results for July; they are translated the same day and will not hold up your enrolment.</p>

      <h2>Master's and PhD: degree certificate and transcript</h2>
      <p>Here the two key documents are the <strong><a href="/traduccion-jurada-titulo-universitario">university degree certificate</a></strong> and the <strong>academic transcript</strong> (the <em>certificación académica personal</em> listing every module, credit and grade). Three details change the quote:</p>
      <ul>
        <li>If you do not have the physical diploma yet, the <strong>provisional certificate</strong> (<em>certificado supletorio</em>) or the fee receipt will do: I translate it in the same way and the university accepts it as provisional.</li>
        <li>Many Spanish universities issue the transcript <strong>in English</strong> or a bilingual <strong>Diploma Supplement</strong>. If yours is in English you do not need to translate it; send it over and I will confirm before charging you anything.</li>
        <li><strong>Reference letters</strong> are written by your lecturers directly in English on the university's platform; if one is in Spanish, it is translated as a separate document.</li>
      </ul>
      <p>A one-page degree certificate has a fixed price, <strong>${eur("titulo-universitario")}</strong>. The transcript depends on the number of pages and modules, so I give you a <strong>fixed quote within 2 hours</strong> once I see it, with no per-word rates.</p>

      <h2>The Student visa and the financial documents</h2>
      <p>If the course lasts more than six months you need a <strong>Student visa</strong>, applied for with the <strong>CAS</strong> (the confirmation number the university sends you once you have accepted the place). Besides your passport and the CAS, the Home Office wants proof that you can pay the fees and support yourself during the course, and that is where the Spanish-language documents appear:</p>
      <ul>
        <li><strong>Bank statements</strong> for the last few months (the money must have been in the account for at least 28 days). If the bank cannot issue them in English, they are translated.</li>
        <li>If the money is in your parents' account: a <strong>letter of consent</strong> signed by them, your <a href="/traduccion-jurada-partida-nacimiento">birth certificate</a> to prove the relationship (<strong>${eur("partida-nacimiento")}</strong>) and, sometimes, their <a href="/traduccion-jurada-certificado-empresa">payslips or employer's certificate</a> (<strong>${eur("certificado-empresa")}</strong>).</li>
        <li>If you are under 18, your parents' consent letter and your birth certificate are compulsory.</li>
        <li>A <strong>Spanish passport</strong> is not translated: it is multilingual.</li>
      </ul>
      <p>The Home Office requires every translation to include the translator's confirmation that it is accurate, the date, their full name and signature and their contact details. My sworn certification carries all of that, and I add my contact details on the certification itself so the caseworker does not have to look for them. If your file also includes documents for a family member or partner, see the guide on <a href="/en/blog/sworn-translation-uk-home-office-visas-settled-status-citizenship">sworn translations for the UK Home Office</a>.</p>

      <h2>Documents and prices at a glance</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Document</th><th>What for</th><th>Translated?</th><th>Sworn translation price</th></tr></thead>
        <tbody>
          <tr><td>Título de Bachiller (secondary school diploma)</td><td>Undergraduate (offer and enrolment)</td><td>Yes</td><td>Fixed quote within 2 hours</td></tr>
          <tr><td>Bachillerato and EBAU grades</td><td>Undergraduate</td><td>Yes</td><td>Fixed quote within 2 hours</td></tr>
          <tr><td>University degree certificate (1 page)</td><td>Master's and PhD</td><td>Yes</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Academic transcript</td><td>Master's, PhD and exchanges</td><td>Only if your university does not issue it in English</td><td>${eur("expediente-academico")}</td></tr>
          <tr><td>Birth certificate</td><td>Visa (parents' funds, under-18s)</td><td>Yes</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Parents' payslips or employer's certificate</td><td>Visa (funds)</td><td>Yes, if in Spanish</td><td>${eur("certificado-empresa")}</td></tr>
          <tr><td>Bank statements</td><td>Visa (funds)</td><td>Yes, if the bank cannot issue them in English</td><td>Fixed quote within 2 hours</td></tr>
          <tr><td>Passport</td><td>Everything</td><td>No</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>All prices are those of the <a href="/en/precios">price list</a>: per document, including certification, signature and stamp, an electronically signed PDF and a stamped copy of the original. If you send the whole set (degree + transcript + birth certificate) you get a single fixed price and a single delivery date.</p>

      <h2>Do I need an apostille?</h2>
      <p>For British universities and for the Student visa, <strong>no</strong>: the translation is enough. The Hague apostille comes into play on the way back, when you finish and want to have your British degree recognised in Spain. If a specific university asks for something different, its requirements list wins: send it to me and we will go through it together.</p>

      <h2>How we do it, and how long it takes</h2>
      <ol>
        <li><strong>You send me scans</strong> by WhatsApp, email or the <a href="/en/documentos">document catalogue</a>: a PDF or a sharp photo, with stamps and signatures legible.</li>
        <li><strong>Within 2 working hours</strong> I confirm what really needs translating, a fixed price and a delivery date in writing.</li>
        <li><strong>I translate, certify, sign and stamp</strong> each document, with modules, grades and names written identically across all of them.</li>
        <li><strong>You receive the electronically signed PDF</strong> the same day for short documents; the transcript on the agreed date. Upload it as it is to the university or visa platform: if you print and rescan it, the electronic signature can no longer be verified. If paper is required, I courier it.</li>
      </ol>
      <p>A realistic calendar: applications go in between January and April, when a provisional transcript is usually enough; final grades arrive in June and July; enrolment and the visa follow in August and September. Translation is never the bottleneck, but August is when the files pile up: if you can, get it translated in July.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20going%20to%20study%20in%20the%20UK%20and%20need%20my%20Spanish%20documents%20translated">Send me your documents on WhatsApp</a>
        and within 2 hours I will tell you what needs translating and what it costs. You can also read the
        <a href="/en/sworn-english-translator">sworn English translator</a> page or the guide to
        <a href="/en/blog/sworn-translations-leaving-spain-uk-ireland-canada-australia">sworn translations for leaving Spain</a>.
      </p>
    `,
    faq: [
      {
        q: "Do British universities require a sworn translation, or is a certified translation enough?",
        a: "They ask for a certified translation: a complete translation by a professional translator with their name, signature, date and contact details. A Spanish sworn translation meets those requirements and adds an official appointment that anyone can check on the Spanish Foreign Ministry's register.",
      },
      {
        q: "Do I have to translate my transcript if my university issues it in English?",
        a: "No. If the academic transcript or the Diploma Supplement is issued in English by your university, it is accepted as it is. Send it to me before ordering anything and I will confirm free of charge.",
      },
      {
        q: "How much does it cost to translate a degree certificate and a transcript for a UK master's?",
        a: `A one-page degree certificate costs ${eur("titulo-universitario")} and is delivered the same day. The transcript is quoted once I see it, with a fixed price within 2 hours, because it depends on the number of pages and modules.`,
      },
      {
        q: "Do I need a visa for an Erasmus or exchange stay in the UK?",
        a: "If the stay lasts under six months, no: you enter as a visitor with an ETA, the electronic authorisation Spanish citizens have needed since April 2025. If it lasts longer, you need a Student visa with a CAS from the British university.",
      },
      {
        q: "Do my degree or grades need an apostille to study in the UK?",
        a: "No. Neither universities nor the Home Office ask for an apostille on these documents; the translation is enough. The apostille is needed in the opposite direction, when you come back with a British degree and want it recognised in Spain.",
      },
    ],
  },

  {
    slug: "sworn-translation-uk-home-office-visas-settled-status-citizenship",
    metaDescription:
      "Translations for the UK Home Office: what UKVI requires, when a Spanish sworn translation is worth it, and what is translated for visas and settled status.",
    translationOf: "traduccion-jurada-visado-reino-unido",
    title: "Sworn translations for the UK Home Office: visas, settled status and British citizenship",
    excerpt:
      "The Home Office accepts certified translations and does not demand sworn ones: what UKVI actually requires, when a Spanish sworn translation is worth it, and which Spanish documents are translated for a visa, the EU Settlement Scheme (settled status) and British citizenship. Real prices.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["reino-unido", "extranjeria", "validez"],
    readingTime: "9 min",
    image: "/fotos/blog/traduccion-jurada-visado-reino-unido.webp",
    alt: "Victoria Tower at the Palace of Westminster in London, for certified translations submitted to the UK Home Office",
    html: `
      <p>The Home Office <strong>does not require a sworn translation</strong>: it asks for a <em>certified translation</em>, that is, a complete translation accompanied by the translator's confirmation that it is accurate, with their name, signature, date and contact details. A Spanish sworn translation meets those requirements and goes further, because it is signed by a translator appointed by Spain's Ministry of Foreign Affairs whose number any caseworker can verify. A sworn translation is worth choosing when the same document will also be used in Spain, when a solicitor or a court asks for one, or when you want nobody to question who signed the translation. The usual certificates (birth, marriage, criminal record) cost <strong>from €${MIN_PRICE}</strong> and are delivered the same day (up to 10 pages). I am Elena Peñaranda, sworn translator of English no. 7310, and this guide explains which Spanish documents get translated for a visa, for <em>settled status</em> and for British citizenship, and when a certified translation is enough.</p>

      <h2>What the Home Office actually requires of a translation</h2>
      <p>The <strong>UK Visas and Immigration (UKVI)</strong> guidance repeats the same rule for every application: any document that is not in English or Welsh must be accompanied by a full translation that includes:</p>
      <ul>
        <li>the <strong>translator's confirmation</strong> that it is an accurate translation of the original document;</li>
        <li>the <strong>date</strong> of the translation;</li>
        <li>the translator's <strong>full name and signature</strong>;</li>
        <li>their <strong>contact details</strong> (or those of the translation company).</li>
      </ul>
      <p>There is no UK list of "authorised" translators and no compulsory stamp: the responsibility rests with whoever signs. That is why a certified translation by any professional translator is accepted. Nor does the Home Office, as a rule, ask for an apostille: it works from digital copies uploaded to the application platform.</p>

      <h2>Sworn or certified: when each one makes sense</h2>
      <p>I provide both. A <strong>certified translation</strong> carries my statement of accuracy, the date, my signature and my contact details, exactly what UKVI asks for. A <strong>sworn translation</strong> carries, in addition, the certification in the official Spanish wording, my stamp with MAEC number 7310 and a stamped copy of the original, and it is legally valid in Spain. This is the rule I apply with my clients:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Situation</th><th>Best choice</th><th>Why</th></tr></thead>
        <tbody>
          <tr><td>The document will only ever be used in the UK (bank statements, payslips, letters)</td><td>Certified</td><td>Meets the UKVI requirement and you need nothing more</td></tr>
          <tr><td>Civil registry certificates (birth, marriage, registered partnership)</td><td>Sworn</td><td>You will reuse them: consulate, Spanish Civil Registry, inheritance, another visa. One translation serves all</td></tr>
          <tr><td>Criminal record certificates, judgments, court orders</td><td>Sworn</td><td>A court document translated by an officially appointed translator is never questioned</td></tr>
          <tr><td>A solicitor, court or employer asks for a "sworn" or "official" translation</td><td>Sworn</td><td>That is what they are describing; you avoid paying for a second translation</td></tr>
          <tr><td>Documents that will also go to a Spanish authority</td><td>Sworn</td><td>In Spain only a sworn translation is valid</td></tr>
          <tr><td>Appeal or reconsideration after a refusal</td><td>Sworn</td><td>Your lawyer will want a translation nobody can dispute</td></tr>
        </tbody>
      </table></div>
      <p>I tell you which one you need when I see the documents, before you pay, and the quote states in writing what you will receive. The difference between the two is explained in depth in <a href="/en/blog/sworn-vs-certified-translation-uscis-spain">sworn vs certified translation</a>.</p>

      <h2>Visas: which Spanish documents get translated</h2>
      <p>Spanish citizens do not need a visa to visit the UK (since April 2025 an <strong>ETA</strong>, the Electronic Travel Authorisation, is enough), but they do need one to live, work or study there. These are the files I translate most often:</p>
      <ul>
        <li><strong>Skilled Worker.</strong> For jobs in health, education and social care the Home Office requires a <a href="/traduccion-jurada-certificado-penales">criminal record certificate</a> from every country you have lived in for more than twelve months in the last ten years: the Spanish one is issued by the Ministry of Justice and needs translating (<strong>${eur("antecedentes-penales")}</strong>). If your Certificate of Sponsorship mentions a qualification, the <a href="/traduccion-jurada-titulo-universitario">degree certificate</a> too (<strong>${eur("titulo-universitario")}</strong>).</li>
        <li><strong>Family or partner visa.</strong> The <a href="/traduccion-jurada-certificado-matrimonio">marriage certificate</a> (<strong>${eur("certificado-matrimonio")}</strong>) or the registered-partnership (<em>pareja de hecho</em>) certificate, the children's <a href="/traduccion-jurada-partida-nacimiento">birth certificates</a> (<strong>${eur("partida-nacimiento")}</strong> each) and, for the financial requirement, <a href="/traduccion-jurada-certificado-empresa">payslips, an employer's certificate</a> (<strong>${eur("certificado-empresa")}</strong>), the employment contract and bank statements if they are in Spanish. The income threshold in force is set by the Home Office; your lawyer or the official guidance will tell you which one applies to you.</li>
        <li><strong>Student visa.</strong> Degree, transcript and financial evidence: covered in <a href="/en/blog/studying-in-the-uk-from-spain-documents-sworn-translation">studying in the UK from Spain</a>.</li>
        <li><strong>Children and dependants.</strong> Birth certificate, custody order or the other parent's consent if only one parent is travelling.</li>
      </ul>

      <h2>EU Settlement Scheme: settled and pre-settled status</h2>
      <p>The general deadline for the <em>EU Settlement Scheme</em> passed on 30 June 2021, but the scheme is still open: late applications are accepted with reasonable grounds, <strong>joining family members</strong> of an EU citizen who already holds status can apply, and holders of <em>pre-settled status</em> move to <em>settled status</em> after five years of continuous residence. In the first two cases the Home Office asks for evidence of the family relationship, and that is where the Spanish documents come in: the marriage or registered-partnership certificate, birth certificates and, where the relationship had to exist before 31 December 2020, dated documents that prove it. For the move from pre-settled to settled the evidence of residence is usually British (payslips, HMRC records, tenancy agreements) and is not translated; the Home Office also extends the status automatically and converts it to settled where its own data allow it to.</p>
      <p>Here the sworn translation is almost always worth it: the marriage certificate you upload to the EUSS is the same one you will need to register the marriage at the Spanish consulate or for an inheritance, and a single sworn translation serves all of them.</p>

      <h2>British citizenship by naturalisation</h2>
      <p>Naturalisation (form AN) requires, in short, five years of residence (three if you are married to a British citizen), settled status or indefinite leave to remain, the Life in the UK test, English at level B1 and good character. The documents a Spanish applicant usually has to translate are:</p>
      <ul>
        <li>the Spanish <strong>marriage certificate</strong>, if you apply on the spouse route;</li>
        <li>the children's <strong>birth certificates</strong>, if you register them as British citizens at the same time (form MN1);</li>
        <li>your <strong>own birth certificate</strong> or a change-of-name certificate, if your documents show different names or surnames (very common with the two Spanish surnames);</li>
        <li>in some cases, a <strong>university degree</strong> taught in English, to prove the language requirement without a test.</li>
      </ul>
      <p>The Home Office does not ask for a Spanish criminal record certificate for naturalisation: it checks its own databases and asks you to declare any conviction. One warning that is not about translation but is worth knowing: a Spanish citizen who acquires another nationality while living abroad may need to declare at the consulate their wish to keep Spanish nationality; ask your consulate.</p>

      <h2>Summary table: document, procedure, type of translation and price</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Spanish document</th><th>Typical procedure</th><th>Certified or sworn</th><th>Sworn translation price</th></tr></thead>
        <tbody>
          <tr><td>Marriage or registered-partnership certificate</td><td>Family visa, EUSS (family members), naturalisation as a spouse</td><td>Sworn</td><td>${eur("certificado-matrimonio")}</td></tr>
          <tr><td>Birth certificate</td><td>Dependent children, EUSS, registering children (MN1)</td><td>Sworn</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Criminal record certificate</td><td>Skilled Worker in health, education and social care</td><td>Sworn</td><td>${eur("antecedentes-penales")}</td></tr>
          <tr><td>University degree certificate</td><td>Skilled Worker, Student, English requirement</td><td>Sworn or certified</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Payslips and employer's certificate</td><td>Family visa financial requirement</td><td>Certified is usually enough</td><td>${eur("certificado-empresa")}</td></tr>
          <tr><td>Bank statements, contracts, letters</td><td>Financial requirement, accommodation</td><td>Certified is usually enough</td><td>Fixed quote within 2 hours</td></tr>
          <tr><td>Court orders (divorce, custody)</td><td>Family visa, children</td><td>Sworn</td><td>Fixed quote within 2 hours</td></tr>
        </tbody>
      </table></div>
      <p>Prices from the <a href="/en/precios">price list</a>, per standard one-page document; longer documents are quoted once I see them. Send me the complete file and you get a single price and a single date.</p>

      <h2>How I do it so UKVI raises no objections</h2>
      <ol>
        <li><strong>You send me scans</strong> by WhatsApp, email or the <a href="/en/documentos">document catalogue</a>, complete and legible.</li>
        <li><strong>Within 2 working hours</strong> I tell you what needs translating, whether sworn or certified is the better choice for each document, a fixed price and a delivery date in writing.</li>
        <li><strong>I translate and certify</strong> each document with the wording UKVI requires, my contact details on the certification itself and, for sworn translations, my stamp and electronic signature.</li>
        <li><strong>You receive the signed PDF</strong> the same day for short certificates. Upload it as it is to the Home Office platform: printing and rescanning breaks the electronic signature. If a procedure requires paper, I courier the original to the UK; the courier cost is stated in the quote.</li>
      </ol>
      <p>If what you have is a British document to present in Spain (a GRO birth certificate, a police certificate, a <em>grant of probate</em>), the direction is reversed and there a sworn translation is compulsory: see the guide for <a href="/en/sworn-translation-british-residents-spain">British residents in Spain</a>. And if you doubt the validity of a translation you have already been given, read <a href="/en/blog/how-to-check-sworn-translation-valid-spain">how to check whether a sworn translation is valid</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20a%20Home%20Office%20application%20and%20need%20Spanish%20documents%20translated">Message me on WhatsApp with your list of documents</a>
        and within 2 hours I will confirm what needs translating, sworn or certified, a fixed price and the deadline. You can also read the
        <a href="/en/sworn-english-translator">sworn English translator</a> page.
      </p>
    `,
    faq: [
      {
        q: "Does the Home Office require a sworn translation?",
        a: "No. It asks for a certified translation: a complete translation with the translator's confirmation that it is accurate, the date, their full name, signature and contact details. A Spanish sworn translation meets those requirements and adds the official appointment by Spain's Ministry of Foreign Affairs.",
      },
      {
        q: "So when is a sworn translation better than a certified one?",
        a: "When the document will also be used in Spain (birth, marriage or registered-partnership certificates), when it is a court document or a criminal record certificate, when a solicitor or court asks for a sworn or official translation, or in an appeal. For bank statements, payslips or letters used only in the UK, a certified translation is usually enough.",
      },
      {
        q: "Do Spanish documents need an apostille for the Home Office?",
        a: "As a rule, no. The Home Office works from digital copies and the translation is enough. An apostille is only needed if another authority in the process, for example a British court or registry, expressly requires it.",
      },
      {
        q: "Can I upload an electronically signed PDF translation to the UKVI platform?",
        a: "Yes. Upload the PDF exactly as I send it, without printing or rescanning it, so the electronic signature remains verifiable. If a specific procedure requires paper, I courier the original to the UK.",
      },
      {
        q: "How much does it cost to translate the documents for a partner visa?",
        a: `The marriage certificate costs ${eur("certificado-matrimonio")}, each birth certificate ${eur("partida-nacimiento")} and the employer's certificate or payslip ${eur("certificado-empresa")}, delivered the same day (up to 10 pages). Bank statements and contracts are quoted once I see them; with the complete file you get a single fixed price within 2 hours.`,
      },
    ],
  },

  {
    slug: "certified-translations-ircc-canada-from-spain",
    metaDescription:
      "Certified translations for IRCC from Spain: translator or affidavit rules and which documents are translated for Express Entry, study and sponsorship.",
    translationOf: "traduccion-jurada-canada-ircc-express-entry-estudios-reagrupacion",
    title: "Certified translations for IRCC Canada from Spain",
    excerpt:
      "What IRCC requires of a translation (certified translator or affidavit, copy of the original), how a Spanish sworn translation meets it and which Spanish documents are translated for Express Entry, a study permit and family sponsorship. Real prices per document.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["canada", "extranjeria", "validez"],
    readingTime: "9 min",
    image: "/fotos/blog/traduccion-jurada-canada-ircc-express-entry-estudios-reagrupacion.webp",
    alt: "Canada's Parliament in Ottawa with the Peace Tower beyond a lawn, for translations required by IRCC",
    html: `
      <p>Immigration, Refugees and Citizenship Canada (<strong>IRCC</strong>) accepts documents in English or French. Anything in Spanish is submitted with a <strong>complete translation</strong> and, if the person who signs it is not a Canadian <em>certified translator</em> (a member in good standing of a provincial translators' association), with the translator's <strong>affidavit</strong> swearing to their proficiency in both languages and to the accuracy of the translation, plus a copy of the original document. My sworn translation into English carries the certification of accuracy, my name, my signature, my stamp as sworn translator no. 7310 appointed by Spain's Ministry of Foreign Affairs, the date and my contact details as standard; what I cannot guarantee is that your IRCC office will treat an official appointment by the Spanish State as equivalent to Canadian membership, so if your programme requires the affidavit we sort it out before I start. The usual certificates (criminal record, birth, marriage) cost <strong>from €${MIN_PRICE}</strong> and are delivered the same day (up to 10 pages). I am Elena Peñaranda, sworn translator of English, and this guide is what I explain to anyone preparing Express Entry, a study permit or a family sponsorship from Spain.</p>

      <h2>What IRCC actually requires of a translation</h2>
      <p>The IRCC Help Centre boils it down to three pieces for any document that is not in English or French:</p>
      <ul>
        <li>the <strong>translation</strong> into English or French, complete, by a translator who is not the applicant, a family member or their representative;</li>
        <li>an <strong>affidavit</strong> from the person who did the translation, if they are not a <em>certified translator</em> (a member in good standing of a provincial or territorial association of Canadian translators, such as ATIO in Ontario, OTTIAQ in Quebec or STIBC in British Columbia). The affidavit is sworn before a notary or a commissioner of oaths in the country where the translation was done;</li>
        <li>where the programme says so, a <strong>certified copy of the original</strong> that was translated.</li>
      </ul>
      <p>The sources are the official pages <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=018&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: language of documents</a> and <a href="https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=040&amp;top=4" target="_blank" rel="noopener noreferrer">IRCC: what is an affidavit for a translation</a>. Note what it does <strong>not</strong> ask for: an apostille. IRCC works from digital copies and the translation; an apostille only comes into play if another body in the process (a university, a professional regulator, a credential assessment organisation) requires it on its own account.</p>

      <h2>How a Spanish sworn translation meets it (and where the nuance lies)</h2>
      <p>A sworn translation by a translator appointed by Spain's Ministry of Foreign Affairs is a certified translation in the strongest sense that exists in Spain: it is signed by a person appointed by the Ministry, with a number that can be checked on the <a href="https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Buscador-STIJ.aspx" target="_blank" rel="noopener noreferrer">official register</a>, and it carries certification, signature, stamp, date and a stamped copy of the original. For IRCC I add my contact details on the certification itself and an express declaration of proficiency in both languages and of accuracy, which is the content of the affidavit.</p>
      <p>The nuance is one of form: IRCC defines <em>certified translator</em> as a member of a Canadian association, and my appointment is an official title from the Spanish State, not a membership. In practice many applicants submit official translations from their own country without any issue, but the written rule says certified translator <strong>or</strong> affidavit, and I would rather tell you now than have you find out through a request for more documents. If your office or your immigration adviser asks for the affidavit, my declaration is sworn before a notary in Spain and I give you its cost with the quote, before charging anything. I say the same on the page for <a href="/en/sworn-translation-canada-spain">clients with paperwork between Canada and Spain</a>.</p>

      <h2>Express Entry: which Spanish documents get translated</h2>
      <p>Express Entry (Federal Skilled Worker, Canadian Experience Class, Federal Skilled Trades and provincial nominations) is the file I translate most often for Canada. The Spanish-language documents that almost always appear:</p>
      <ul>
        <li><strong><a href="/traduccion-jurada-certificado-penales">Criminal record certificate</a></strong> from the Spanish Ministry of Justice, for every country where you have lived for six consecutive months or more since the age of 18. Sworn translation: <strong>${eur("antecedentes-penales")}</strong>.</li>
        <li><strong><a href="/traduccion-jurada-titulo-universitario">University degree</a> and academic transcript</strong> for the Educational Credential Assessment (ECA) by WES, ICAS, IQAS or the body for your profession. Each assessor has its own procedure (WES, for instance, asks the university to send the transcript directly) and requires a translation whenever the documents are not in English or French. Degree: <strong>${eur("titulo-universitario")}</strong>; transcript: ${eur("expediente-academico")}.</li>
        <li><strong><a href="/traduccion-jurada-certificado-empresa">Employment reference letters, employer's certificates and contracts</a></strong> proving the work experience you claim, with duties, dates, hours and salary. Employer's certificate or payslip: <strong>${eur("certificado-empresa")}</strong>; letters and contracts quoted once I see them.</li>
        <li><strong><a href="/traduccion-jurada-certificado-matrimonio">Marriage certificate</a></strong> or registered-partnership certificate, and the <strong><a href="/traduccion-jurada-partida-nacimiento">birth certificates</a></strong> of accompanying children: <strong>${eur("certificado-matrimonio")}</strong> and <strong>${eur("partida-nacimiento")}</strong> each.</li>
        <li><strong>Proof of funds</strong>: bank letters showing the six-month average balance. Many banks issue them in English; if yours is in Spanish, it is translated.</li>
      </ul>
      <p>The language test (IELTS, CELPIP, TEF) and the medical exam with a panel physician are already done in English or French: nothing to translate. The Spanish social security employment history can be requested in English from its own online portal; check before translating it.</p>

      <h2>Study permit</h2>
      <p>To study in Canada you need the letter of acceptance from a designated learning institution (DLI), the provincial attestation letter that the institution itself handles for most programmes, and proof of funds, on top of the records the university asked for when it admitted you:</p>
      <ul>
        <li><strong>Diplomas and transcripts</strong> from secondary school or university, depending on the programme. Admissions wants them translated; IRCC, afterwards, usually relies on the letter of acceptance.</li>
        <li><strong>Funds</strong>: a guaranteed investment certificate (GIC) or bank statements; if the money is your parents', a letter of support and your birth certificate to prove the relationship.</li>
        <li>For minors, a <strong>custodian declaration</strong> in Canada and the parents' consent.</li>
        <li><strong>Criminal record certificate</strong> only if IRCC expressly asks for it.</li>
      </ul>

      <h2>Family sponsorship: spouse, partner, children and parents</h2>
      <p>In Canada family reunification is a <em>sponsorship</em>: the Canadian resident or citizen sponsors and the family member applies. The file revolves around <strong>proof of the relationship</strong>, and that is where the Spanish documents carry weight:</p>
      <ul>
        <li><strong>Spouse</strong>: the full (<em>literal</em>) marriage certificate from the Spanish Civil Registry. The Spanish family book (<em>libro de familia</em>) helps, but IRCC understands the certificate better.</li>
        <li><strong>Common-law partner</strong>: the registered-partnership (<em>pareja de hecho</em>) certificate and proof of at least a year of cohabitation (joint municipal registration, tenancy agreement, utility bills), translated when in Spanish.</li>
        <li><strong>Dependent children</strong>: birth certificates and, with shared custody or a parent who is not travelling, the court order or consent.</li>
        <li><strong>Parents and grandparents</strong>: birth certificates linking sponsor and sponsored person.</li>
        <li><strong>Criminal record certificates</strong> for the sponsored family member, from every country where they have lived for six months or more since the age of 18.</li>
        <li><strong>Divorce judgments</strong> or death certificates from previous marriages, where they exist.</li>
      </ul>

      <h2>Table: document, procedure, apostille, affidavit and price</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Spanish document</th><th>Typical procedure</th><th>Apostille?</th><th>Affidavit?</th><th>Sworn translation</th></tr></thead>
        <tbody>
          <tr><td>Criminal record certificate</td><td>Express Entry, sponsorship, studies (if requested)</td><td>Not for IRCC</td><td>Only if your office requires it</td><td>${eur("antecedentes-penales")}</td></tr>
          <tr><td>University degree</td><td>ECA (WES, ICAS…), studies</td><td>Depends on the assessor</td><td>Depends on the assessor</td><td>${eur("titulo-universitario")}</td></tr>
          <tr><td>Academic transcript</td><td>ECA, university admission</td><td>Depends on the assessor</td><td>Depends on the assessor</td><td>${eur("expediente-academico")}</td></tr>
          <tr><td>Marriage / registered-partnership certificate</td><td>Express Entry (spouse), sponsorship</td><td>Not for IRCC</td><td>Only if your office requires it</td><td>${eur("certificado-matrimonio")}</td></tr>
          <tr><td>Birth certificate</td><td>Children, sponsorship of parents</td><td>Not for IRCC</td><td>Only if your office requires it</td><td>${eur("partida-nacimiento")}</td></tr>
          <tr><td>Employer's certificate, payslips, reference letters</td><td>Work experience</td><td>No</td><td>Only if your office requires it</td><td>${eur("certificado-empresa")} (letters: quote)</td></tr>
          <tr><td>Bank statements and letters</td><td>Funds</td><td>No</td><td>Only if your office requires it</td><td>Fixed quote within 2 hours</td></tr>
        </tbody>
      </table></div>
      <p>Prices from the <a href="/en/precios">price list</a>, per standard one-page document; longer documents are quoted once I see them. With the complete file you get a single fixed price and a single date.</p>

      <h2>How we do it, step by step</h2>
      <ol>
        <li><strong>You send me scans</strong> by WhatsApp, email or the <a href="/en/documentos">document catalogue</a>, complete and legible, and tell me the programme (Express Entry, studies, sponsorship) and, if you know it, which format your office accepts.</li>
        <li><strong>Within 2 working hours</strong> I confirm what needs translating, whether an affidavit is advisable and its cost, a fixed price and a date in writing.</li>
        <li><strong>I translate into English, certify, sign and stamp</strong> each document, with my contact details and the declaration of proficiency and accuracy on the certification; names and dates stay identical across all of them.</li>
        <li><strong>You receive the electronically signed PDF</strong> the same day for short certificates; upload it as it is to the IRCC portal, without rescanning. If a notarised affidavit or paper is needed, we courier it to Canada with the courier cost stated in the quote.</li>
      </ol>
      <p>If your case is the reverse, Canadian documents for a procedure in Spain, the <a href="/en/sworn-translation-canada-spain">Canada guide</a> explains the Global Affairs Canada apostille and the sworn translation into Spanish. And to compare with what the UK, Ireland and Australia ask for, see <a href="/en/blog/sworn-translations-leaving-spain-uk-ireland-canada-australia">sworn translations for leaving Spain</a>.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20an%20IRCC%20%28Canada%29%20application%20and%20need%20my%20Spanish%20documents%20translated%20into%20English">Message me on WhatsApp with your list of documents and your programme</a>
        and I will tell you what needs translating, whether an affidavit is needed, a fixed price and the deadline. You can also read the
        <a href="/en/sworn-english-translator">sworn English translator</a> page.
      </p>
    `,
    faq: [
      {
        q: "Does IRCC accept a Spanish sworn translation without an affidavit?",
        a: "IRCC's rule speaks of a Canadian certified translator or, failing that, the translator's affidavit. My sworn translation carries certification, signature, the Spanish Foreign Ministry stamp, date, contact details and a declaration of proficiency and accuracy; many applicants submit it without any issue, but I cannot guarantee that your office will treat it as equivalent to a certified translator. If they require the affidavit, I swear it before a notary in Spain and give you the cost before starting.",
      },
      {
        q: "Do Spanish documents need an apostille for IRCC?",
        a: "No, as a rule: IRCC works from digital copies and the translation. An apostille is only needed if another body in the process, such as a credential assessment organisation or a university, requires it on its own account.",
      },
      {
        q: "Which criminal record certificate does Express Entry ask for?",
        a: "The criminal record certificate from the Spanish Ministry of Justice, for every country where you have lived for six consecutive months or more since the age of 18, translated into English. Request it once the rest of the file is ready, because IRCC wants recent certificates.",
      },
      {
        q: "Can I use the same translation for WES and for IRCC?",
        a: "Yes, as long as WES does not ask for a different format. The translated degree and transcript serve for the credential assessment and later for the Express Entry file; I deliver a signed PDF that you can reuse at no cost.",
      },
      {
        q: "How much does it cost to translate the documents to sponsor my partner?",
        a: `The marriage certificate costs ${eur("certificado-matrimonio")}, each birth certificate ${eur("partida-nacimiento")} and the criminal record certificate ${eur("antecedentes-penales")}, delivered the same day (up to 10 pages). Proof of cohabitation (municipal registration, contracts, bills) is quoted once I see it.`,
      },
    ],
  },
  {
    slug: "indian-degree-recognition-spain-mea-apostille-sworn-translation",
    metaDescription:
      "Indian degree recognition in Spain: which route applies, what the Ministry asks for, how the MEA apostille works and what needs sworn translation.",
    translationOf: "homologar-titulo-india-espana-apostilla-mea-traduccion-jurada",
    title: "Getting an Indian degree recognised in Spain: MEA apostille and sworn translation",
    excerpt:
      "Homologación, equivalencia or university access: which route applies to an Indian degree, which documents the Spanish Ministry asks for, how the MEA apostille works and what I translate into Spanish as a sworn translation. The right order, common mistakes and real prices.",
    date: "2026-09-27",
    updated: "2026-09-27",
    author: "Elena Peñaranda Ortega",
    tags: ["india", "academico", "apostilla"],
    readingTime: "9 min",
    image: "/fotos/blog/homologar-titulo-india-espana-apostilla-mea-traduccion-jurada.webp",
    alt: "University campus building in India behind a wide lawn, for getting an Indian degree recognised in Spain",
    html: `
      <p>For an Indian university degree to be valid in Spain you apply either for its <strong>homologación</strong> (if it gives access to a regulated profession, such as medicine, nursing, engineering or architecture) or for its <strong>equivalencia</strong> to bachelor's or master's level (for everything else), before the Spanish ministry responsible for universities, with three documents apostilled by India's <strong>Ministry of External Affairs (MEA)</strong> and translated into Spanish by a sworn translator: the <a href="/traduccion-jurada-titulo-universitario">degree certificate</a>, the complete transcript (<em>consolidated marksheet</em>) and, for homologación, the syllabus. The sworn translation of the degree certificate costs <strong>${eur("titulo-universitario")}</strong> and is delivered the same day; the transcript is quoted once I see it. I am Elena Peñaranda, sworn translator of English no. 7310, and every month I translate files from Indian universities for this procedure; this is the guide I give my clients before we start.</p>

      <p>An honest warning: the decision (whether your degree is recognised, which equivalence you are granted and how long it takes) rests with the Ministry, and real waiting times are measured in months. My job is to make sure the paperwork arrives right first time: the correct apostille, a complete and consistent translation, and no request for missing documents over a piece of paper.</p>

      <h2>Homologación, equivalencia or access: which one applies to you</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>You want to…</th><th>Route</th><th>Before whom</th><th>Indian documents</th></tr></thead>
        <tbody>
          <tr><td>Practise a regulated profession (doctor, nurse, engineer, architect, pharmacist, lawyer…)</td><td><strong>Homologación</strong> to a specific Spanish degree</td><td>Ministry responsible for universities (online portal)</td><td>Degree, complete transcript, syllabus, proof of the right to practise in India if you have it</td></tr>
          <tr><td>Have your degree count as a bachelor's or master's to work in a non-regulated profession, sit public exams or continue studying</td><td><strong>Equivalencia</strong> to academic level and field</td><td>The same Ministry</td><td>Degree and complete transcript</td></tr>
          <tr><td>Enter a Spanish university with secondary education (Class XII)</td><td>Homologación of the secondary qualification and access accreditation</td><td>Ministry of Education and UNEDasiss</td><td>Class X and XII certificates with marksheets</td></tr>
          <tr><td>Do a master's in Spain with your Indian bachelor's</td><td>Direct admission (no homologación) if the university accepts it</td><td>The university</td><td>Whatever the university asks for: translated degree and transcript</td></tr>
        </tbody>
      </table></div>
      <p>Homologación and equivalencia of university degrees are governed by Royal Decree 889/2022. For a Spanish master's many universities admit a foreign bachelor's without homologación; ask before starting a procedure that can take months.</p>

      <h2>Which Indian documents the Ministry asks for</h2>
      <ul>
        <li><strong>Degree certificate</strong> (the final degree, issued at convocation). The <em>provisional certificate</em> will do to start the application if the final one is delayed, but the Ministry will want the final degree; translate both if you have both.</li>
        <li><strong>Consolidated marksheet or transcript</strong> with every subject, semester, mark and, ideally, credits or hours. If your university only issues semester marksheets, request the consolidated one: the translation comes out cleaner and the Ministry reads it more easily.</li>
        <li><strong>Syllabus</strong> stamped by the university, only for homologación to a regulated profession: the Ministry compares content and hours with the Spanish degree.</li>
        <li><strong>Proof of professional registration in India</strong> where it exists (National Medical Council, Bar Council, Pharmacy Council…), for regulated professions.</li>
        <li><strong>Passport</strong> (not translated) and proof of payment of the fee.</li>
      </ul>
      <p>Two Indian particularities worth anticipating: single-word names and the <em>father's name</em> field, which I translate as they are without inventing surnames, and marks given as percentages, CGPA or <em>division</em>, which I reproduce literally with their scale; the conversion to the Spanish scale is done by the Ministry, not by the translator. A three-year bachelor's (BA, BSc, BCom) and a four-year one (BTech, BE) do not always receive the same equivalence; it is decided case by case.</p>

      <h2>The MEA apostille, step by step</h2>
      <p>India is a party to the Hague Convention, so its documents are legalised with an apostille, not through the consulate. For academic documents the circuit is:</p>
      <ol>
        <li><strong>Prior verification</strong> by the university that issued the degree and, depending on the state, attestation by the state education or human resource development (HRD) department.</li>
        <li><strong>MEA apostille</strong>, requested through the collection centres and the outsourcing agencies authorised by the Ministry: a sticker with a QR code that is attached to the document and becomes part of it.</li>
        <li>One document, one apostille: the degree and the transcript are apostilled separately.</li>
      </ol>
      <p>Important: <strong>apostille first, translation second</strong>. The apostille is translated as part of the document; if you send me the degree without it and obtain it later, the translation has to be extended. The MEA procedure for the other documents (birth, marriage, PCC) is covered in <a href="/en/blog/indian-documents-spanish-visa-mea-apostille-sworn-translation">Indian documents for a Spanish visa</a>.</p>

      <h2>What I translate and what it costs</h2>
      <p>I translate from English into Spanish the documents issued in English by the Indian university, apostille included. If your degree is only in Hindi or another regional language, you first need the official English version from the university itself (most issue one); I do not translate from unofficial translations, because the Ministry rejects them.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Document</th><th>MEA apostille?</th><th>Sworn translation</th><th>Turnaround</th></tr></thead>
        <tbody>
          <tr><td>Degree certificate (1 page)</td><td>Yes</td><td>${eur("titulo-universitario")}</td><td>Same day (up to 10 pages)</td></tr>
          <tr><td>Provisional certificate</td><td>Yes, if you submit it</td><td>${eur("titulo-universitario")}</td><td>Same day (up to 10 pages)</td></tr>
          <tr><td>Consolidated marksheet / transcript</td><td>Yes</td><td>${eur("expediente-academico")}</td><td>Date fixed with the quote</td></tr>
          <tr><td>Syllabus</td><td>Usually the university stamp is enough; check</td><td>Fixed quote within 2 hours</td><td>Depends on length</td></tr>
          <tr><td>Professional registration certificate</td><td>Yes</td><td>Fixed quote within 2 hours</td><td>Same day (up to 10 pages)</td></tr>
          <tr><td>Passport</td><td>No</td><td>Not translated</td><td>—</td></tr>
        </tbody>
      </table></div>
      <p>Prices from the <a href="/en/precios">price list</a>, per standard one-page document. A syllabus can run to dozens of pages: I quote it once I see it, and if the Ministry only requires the subjects of your specialisation, I tell you so that you do not translate more than you need.</p>

      <h2>The right order (and the mistakes I see every month)</h2>
      <ol>
        <li><strong>Gather the final originals</strong>: degree certificate, consolidated marksheet and, if you are applying for homologación, the stamped syllabus.</li>
        <li><strong>MEA apostille</strong> on each document, with whatever prior verification your state requires.</li>
        <li><strong>Scan everything</strong>, apostilles included, and send it to me by WhatsApp, email or the calculator on this site; you get a fixed price and a date within 2 hours.</li>
        <li><strong>Sworn translation</strong> of the whole set, with names, dates and subjects identical across all documents; an electronically signed PDF for the online portal.</li>
        <li><strong>Application on the Ministry's online portal</strong>, payment of the fee and waiting. If a request for documents arrives, forward it to me and we resolve it.</li>
      </ol>
      <p>The most frequent mistakes: translating before apostilling; submitting only the degree without the complete transcript; sending loose semester marksheets with names spelt differently; and translating the degree from a Hindi version through an unofficial English translation. All of them are avoided with the order above.</p>
      <p>If you live in India and the degree is only part of your file (student visa, digital nomad visa, family reunification), the guide for <a href="/en/sworn-translation-india-spain">clients in India</a> has the full picture of documents, apostilles and payment with an Indian card.</p>
      <p>
        <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20want%20to%20get%20my%20Indian%20degree%20recognised%20in%20Spain%20and%20need%20a%20sworn%20translation">Send me your degree and transcript on WhatsApp</a>
        and I will tell you what to apostille, what to translate and what the set costs. You can also read the
        <a href="/en/sworn-english-translator">sworn English translator</a> page.
      </p>
    `,
    faq: [
      {
        q: "Homologación or equivalencia for my Indian degree?",
        a: "Homologación if you are going to practise a regulated profession in Spain (medicine, nursing, engineering, architecture, pharmacy, law…): it equates your degree to a specific Spanish one. Equivalencia if your profession is not regulated or you want to sit public exams or continue studying: it recognises the level (bachelor's or master's) and the field. For a Spanish master's, ask the university first: many admit the bachelor's without homologación.",
      },
      {
        q: "Do I need the MEA apostille on the degree before translating it?",
        a: "Yes. The MEA apostille is attached to the document and is translated as part of it. If you translate before apostilling, the translation does not cover the apostille and has to be extended. Apostille first, sworn translation second.",
      },
      {
        q: "My degree is in Hindi. Can you translate it?",
        a: "I am only appointed for English. Ask your university for the official English version of the degree and transcript (most issue one), get it apostilled and I translate it into Spanish. A sworn translation made from an unofficial English translation is usually rejected.",
      },
      {
        q: "Is the provisional certificate enough to start?",
        a: "It is enough to start the application, but the Ministry will ask for the final degree certificate. If you already have both, translate them together: the degree translation costs the same and you avoid a request for documents.",
      },
      {
        q: "How much does it cost to translate the degree and transcript for recognition?",
        a: `A one-page degree certificate costs ${eur("titulo-universitario")} and is delivered the same day. The transcript or consolidated marksheet depends on the number of pages and subjects, so I give you a fixed price within 2 hours once I see it. With the complete set, a single price and a single date.`,
      },
    ],
  },
  // Full visa file articles (19/11/2026): content/posts-expedientes.js
  ...POSTS_EXPEDIENTES_EN,
  {
    slug: "spain-non-lucrative-visa-apostille-sworn-translation",
    metaDescription:
      "Spain non-lucrative visa: which documents need an apostille and a sworn translation, which don't, and the validity windows each consulate sets.",
    translationOf: "visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada",
    title: "Spain non-lucrative visa: which documents need an apostille and a sworn translation",
    excerpt:
      "Police check, medical certificate, bank statements and insurance: what must be apostilled, what must be translated and what some consulates accept in English, with the validity windows published by London, Washington, Los Angeles, Miami and Boston.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "apostilla", "estados-unidos", "reino-unido"],
    readingTime: "7 min",
    image: "/fotos/blog/visado-no-lucrativo-espana-documentos-apostilla-traduccion-jurada.webp",
    alt: "A square in Seville with a fountain and orange trees, the kind of life people apply for Spain's non-lucrative visa to have",
    html: `
      <p>The non-lucrative visa is the route most American and British retirees use to live in Spain without working here. The document list is short. What trips people up is the paperwork around it: a certificate with no apostille, a translation done before the apostille arrived, or a document that went out of date while the rest was being gathered. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310), and I translate these files every week. This is what needs an apostille, what needs a sworn translation, and what you can skip.</p>
      <p>For the full list, document by document, see my <a href="/en/spain-non-lucrative-visa-documents-checklist">non-lucrative visa documents checklist</a>. This article is only about apostilles and translations.</p>

      <h2>The rule every consulate starts from</h2>
      <p>Spanish consulates word it almost identically. Foreign documents must be legalised or apostilled and, where applicable, submitted with an official translation into Spanish. So ask two questions of each paper. Is it a public document issued outside Spain? Then it needs an apostille. Is it in English? Then it needs a translation. After that, each consulate publishes its own exceptions, and those exceptions are where you save money.</p>

      <h2>Police check: apostille and translation, no exceptions</h2>
      <p>In the United States the consulates want the FBI Identity History Summary. Washington states that it does not accept state or local police background checks, and New York says the same. Because the FBI check is a federal document, the apostille comes from the U.S. Department of State. Los Angeles spells it out: a local apostille is not valid. In the UK, the London consulate asks for the ACRO Police Certificate.</p>
      <p>On timing, London, Los Angeles, Washington, Miami and Boston all say the same thing: the certificate cannot be more than six months old. All of them require a Spanish translation. I cover the sequence in <a href="/en/blog/fbi-background-check-spanish-visa-apostille-translation-order">FBI check, apostille and translation: the right order</a>, and British applicants can go straight to the <a href="/en/acro-police-certificate-translation-spain">ACRO certificate page</a>.</p>

      <h2>Medical certificate: it depends how it is written</h2>
      <p>It has to say you do not suffer from any disease that could have serious public health repercussions under the International Health Regulations of 2005, and it must be recent: within 90 days for Los Angeles and Washington, three months for London, Miami and Boston. Translation is where consulates differ. Washington and Los Angeles publish a bilingual template and state that if you use it, no Spanish translation is needed. London requires a sworn translation and also wants the Hague apostille on the certificate. I have not found a US consulate page that asks for an apostille on the medical certificate.</p>
      <p>The exact wording and the usual mistakes are in <a href="/en/blog/medical-certificate-spanish-visa-wording-translation">what the medical certificate must say</a>.</p>

      <h2>Proof of funds: the part that varies most</h2>
      <p>You must show 400% of Spain's IPREM index for yourself plus 100% for each family member. The Washington consulate does the sum for 2026: with the IPREM at €600 a month, that is €28,800 a year for the applicant and €7,200 for each dependant, which it rounds to $32,000 and $8,000.</p>
      <p>Washington asks for the last three months of statements from all accounts and says translation into Spanish is not necessary. It does want a translated bank certificate and translated pension or income documents. Boston does not ask for statements to be translated either. London and Miami publish no such exception, so the general rule applies there. More detail in <a href="/en/blog/bank-statements-payslips-tax-returns-spanish-visa-translation">bank statements, payslips and tax returns</a>.</p>

      <h2>Health insurance</h2>
      <p>If you buy the policy from a Spanish insurer, the certificate comes in Spanish and there is nothing to translate. A certificate in English falls under the general rule. US consulates require a policy with no deductible and no copay, and travel insurance is not accepted. London also accepts a registered S1 form from UK state pensioners.</p>

      <h2>Marriage and birth certificates</h2>
      <p>You only need these if your spouse or children are coming with you. They need an apostille and a sworn translation, and the catch is the issue date. Los Angeles and Miami want them issued in the last six months. Boston says twelve months, except for birth certificates. The original certificate from your wedding day may not be accepted, however well kept. Order a fresh certified copy from the state or the General Register Office before you apostille anything.</p>

      <h2>Does the apostille itself get translated?</h2>
      <p>Washington, Miami and Boston answer in one sentence: the translation does not need an apostille and the apostille does not need a translation. London says the apostille need not be translated if one of its languages is Spanish. I have not seen a consulate that requires it, but if your office asks, I include it. On fixed-price documents that does not change the price.</p>
      <p>One London detail worth knowing. The apostille must legalise the signature of the person who issued the certificate (the registered doctor, the police officer), not the signature of a notary or solicitor who certified a copy.</p>

      <h2>The order that avoids paying twice</h2>
      <ol>
        <li>Request each certificate with a recent date.</li>
        <li>Get each one apostilled in the country or state that issued it.</li>
        <li>Send me the apostilled documents, scanned on both sides.</li>
        <li>Submit the original with its apostille and my sworn translation.</li>
      </ol>
      <p>A common situation: a couple in Florida has their FBI checks translated the day they arrive and sends them for the federal apostille afterwards. By the time the apostilles come back, the medical certificates are close to their three-month limit. Start with the federal apostille, which is the slowest step, and leave the doctor's appointment for last.</p>

      <h2>What the translations cost</h2>
      <p>One applicant's usual set (police check, medical certificate, birth or marriage certificate) fits the Spain Visa Pack: up to ${pack("visa").documents} documents and ${pack("visa").pages} pages for €${pack("visa").price}, about $${toUsd(pack("visa").price)}. For two adults there is the Family Pack at €${pack("visa-family").price}. If your documents cost less one by one, you pay the lower amount. If statements or long policies also need translating, I quote the lot as a <a href="/en/full-visa-file-sworn-translation-spain">full visa file</a>. Up to ${SAME_DAY_MAX_PAGES} pages are delivered the same day.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20a%20non-lucrative%20visa%20application%20and%20need%20a%20quote%20for%20sworn%20translations">Message me on WhatsApp</a> with your documents and the consulate you are applying through, or read the <a href="/en/sworn-translations-spanish-visas">sworn translations for Spanish visas</a> page first.</p>
    `,
    faq: [
      {
        q: "Which non-lucrative visa documents need an apostille?",
        a: "Foreign public documents: the police check and, if family members are applying with you, marriage and birth certificates. The London consulate also requires an apostille on the medical certificate. Bank statements are not public documents, so check how your consulate wants them presented.",
      },
      {
        q: "Do my bank statements have to be translated into Spanish?",
        a: "It depends on the consulate. Washington and Boston state that the last three months of statements do not need translating. London and Miami make no exception, so the general rule of translating anything not in Spanish applies.",
      },
      {
        q: "How old can the FBI or ACRO certificate be?",
        a: "London, Los Angeles, Washington, Miami and Boston require a certificate no more than six months old when you apply. The medical certificate has a shorter window of three months.",
      },
      {
        q: "Can I use a translator in the US or UK?",
        a: "Check your consulate's page. Los Angeles and Washington link to the Spanish Foreign Ministry's register of sworn translators. A translation signed by a translator on that register is valid in Spain in its own right, which also helps when you renew at the immigration office after you arrive.",
      },
      {
        q: "How quickly can you deliver?",
        a: `Up to ${SAME_DAY_MAX_PAGES} pages the same day if the documents reach me before ${SAME_DAY_CUTOFF.en} Madrid time. From ${SAME_DAY_MAX_PAGES + 1} to ${OVER_LIMIT_MAX_PAGES} pages, within ${OVER_LIMIT_HOURS} hours.`,
      },
    ],
  },
  {
    slug: "fbi-background-check-spanish-visa-apostille-translation-order",
    metaDescription:
      "FBI background check for a Spanish visa: get the check, then the U.S. Department of State apostille, then the sworn translation. Timings and fees.",
    translationOf: "antecedentes-penales-fbi-visado-espana-apostilla-traduccion",
    title: "FBI background check for a Spanish visa: Department of State apostille and sworn translation, in the right order",
    excerpt:
      "The FBI check is a federal document, so your state's Secretary of State cannot apostille it. The correct sequence, how long each step takes according to the official pages, and how to fit it all inside the six-month validity window.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["estados-unidos", "extranjeria", "apostilla"],
    readingTime: "6 min",
    image: "/fotos/blog/antecedentes-penales-fbi-visado-espana-apostilla-traduccion.webp",
    alt: "Black-and-white fingerprint, like the prints taken for an FBI Identity History Summary background check",
    html: `
      <p>The order is: FBI check first, federal apostille second, sworn translation last. Getting that sequence wrong is the most common problem I see in visa files from American clients, and it usually costs weeks. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). Below is each step, using what the FBI, the Department of State and the Spanish consulates publish as of December 2026.</p>

      <h2>Why the FBI check and not your state's</h2>
      <p>Because the consulates say so. Washington: "We do not accept State or Local Police Background Check". New York says FBI records are valid and local or state police checks will not be accepted. The document is the Identity History Summary, and you need it for the non-lucrative visa, the digital nomad visa, long-stay study visas and family reunification.</p>
      <p>Washington, Miami and Boston add a point people miss. If you have lived in another country for six months or more during the last five years, they want that country's certificate as well.</p>

      <h2>Step 1: request the check</h2>
      <p>The FBI offers three routes: online, by mail, or through an FBI-approved channeler. The fee is $18 per person, and the FBI states that you cannot pay extra for faster service. Apply online and have your fingerprints taken electronically at a participating Post Office, and results come within about 48 hours. Mail in a fingerprint card and the FBI quotes up to 15 days from receipt.</p>
      <p>Channelers can only process requests for U.S. citizens or lawful permanent residents who are in the United States, and they may charge their own fee. If you already live abroad, go to the FBI directly.</p>

      <h2>Step 2: the federal apostille</h2>
      <p>This is where people go wrong. Your Texas birth certificate is apostilled by the Texas Secretary of State. The FBI check is issued by the Department of Justice, which makes it a federal document, and only the Department of State's Office of Authentications can apostille it. The Los Angeles consulate is blunt about it: the check must carry the federal apostille issued in Washington D.C., and "a local Apostille is not valid".</p>
      <p>The FBI does not issue apostilles. Its own FAQ says you can send documents authenticated by the FBI to the Department of State to request one. You apply with Form DS-4194 and pay $20 per document. Current processing times on the Department of State's site: within five weeks of receipt by mail, or within seven business days if you drop the documents off in person in Washington (Monday to Thursday, early morning, no appointment). These figures move during the year, so check the page before you plan around them.</p>
      <p>Two more official warnings. The Department of State says not to notarize your original document. And the Washington consulate will not accept a check that has been altered or damaged in any way, "including damage caused by removing staples". When the check comes back with the apostille stapled to it, leave the staple alone. Photograph it page by page instead of feeding it through a scanner.</p>
      <p>For which documents go to the Department of State and which go to a state office, see <a href="/en/blog/us-apostille-secretary-of-state-or-department-of-state">US apostilles: Secretary of State or Department of State</a>.</p>

      <h2>Step 3: the sworn translation</h2>
      <p>Once you have the apostilled check, send me a scan or clear photos of every page. I translate it into Spanish, certify it with my signature and stamp, and return a digitally signed PDF. The FBI check has a flat price of ${eur("antecedentes-penales")} (about $${toUsd(priceOf("antecedentes-penales"))}), and I deliver the same day if it reaches me before ${SAME_DAY_CUTOFF.en} Madrid time, which is noon on the East Coast.</p>
      <p>Does the apostille need translating too? Washington, Miami and Boston state that the apostille does not need a translation. If your consulate, or later your immigration office in Spain, wants it translated, I include it and the flat price stays the same.</p>
      <p>A note on who can translate. The Los Angeles consulate asks for a translation into Spanish and links to the Spanish Foreign Ministry's register of sworn translators. Washington and Miami also mention translators certified by the American Translators Association. A sworn translation from someone on the Ministry's register has one practical advantage: it is valid in its own right before any Spanish authority, so you can reuse it when you renew your residence permit in Spain.</p>
      <p>People ask whether they can translate first to save time. You can, but I advise against it. A sworn translation is bound to a copy of the document it translates. If that copy has no apostille yet, my certification refers to a different document from the one you will hand in.</p>

      <h2>Fitting it into six months</h2>
      <p>London, Los Angeles, Washington, Miami and Boston all require a criminal record certificate no more than six months old when you apply. The clock starts the day the FBI issues the check, not the day of the apostille. If the apostille takes five weeks by mail, you have used more than a month of your six before you have anything to submit.</p>
      <p>A typical case: a teacher in Ohio requests her check in January "to get ahead", sends it for the apostille in March and gets a consulate appointment in July. The check turns six months old a few days before the appointment and she has to start again. Request the check once you have a rough appointment date, send it for the apostille the day it arrives, and leave the translation, which takes hours, for the end.</p>

      <h2>If the whole family is applying</h2>
      <p>Each adult needs their own check, apostille and translation. Two FBI checks, two medical certificates and a marriage certificate fit the Spain Visa Family Pack (€${pack("visa-family").price}, up to ${pack("visa-family").documents} documents and ${pack("visa-family").pages} pages). A single applicant with a check, a medical certificate and a birth certificate usually fits the Spain Visa Pack at €${pack("visa").price}.</p>
      <p>The <a href="/en/fbi-background-check-translation-spain">FBI background check translation page</a> shows what the finished translation looks like, and the <a href="/en/sworn-translations-spanish-visas">Spanish visas page</a> covers the other documents. When your apostilled check arrives, <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20have%20my%20apostilled%20FBI%20background%20check%20and%20need%20a%20sworn%20translation">send it on WhatsApp</a> or upload it on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Who apostilles an FBI background check?",
        a: "The U.S. Department of State's Office of Authentications, because it is a federal document. Your state's Secretary of State cannot apostille it, and Spanish consulates do not accept a state apostille on an FBI check.",
      },
      {
        q: "Will a state police check do instead?",
        a: "The Spanish consulates in New York and Washington state that they do not accept state or local police background checks. They ask for the FBI one.",
      },
      {
        q: "How long does the Department of State apostille take?",
        a: "According to its website in December 2026: within five weeks of receipt by mail, or within seven business days for in-person drop-off in Washington. Check the page before you plan, because the times change.",
      },
      {
        q: "How long is the FBI check valid for a Spanish visa?",
        a: "The consulates I checked (London, Los Angeles, Washington, Miami and Boston) require the criminal record certificate to be no more than six months old on the application date.",
      },
      {
        q: "What does the sworn translation cost?",
        a: `${eur("antecedentes-penales")}, VAT included, with the apostille included if it has to be translated. Delivered the same day if it reaches me before ${SAME_DAY_CUTOFF.en} Madrid time.`,
      },
    ],
  },
  {
    slug: "medical-certificate-spanish-visa-wording-translation",
    metaDescription:
      "Medical certificate for a Spanish visa: the exact International Health Regulations 2005 wording, who can sign it and when you need a translation.",
    translationOf: "certificado-medico-visado-espana-que-debe-decir-traduccion",
    title: "Medical certificate for a Spanish visa: what it must say and how it is translated",
    excerpt:
      "The sentence Spanish consulates insist on, who is allowed to sign, how long the certificate lasts and when the bilingual template saves you a translation, with the wording published by London, Washington and Miami.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "estados-unidos", "reino-unido"],
    readingTime: "6 min",
    image: "/fotos/blog/certificado-medico-visado-espana-que-debe-decir-traduccion.webp",
    alt: "Stethoscope beside a notebook of handwritten notes on a doctor's desk, for the medical certificate required for a Spanish visa",
    html: `
      <p>The medical certificate is the shortest document in a Spanish visa file and the one people most often have to redo. It is half a page long. If it does not say what the consulate expects, word for word, it is refused. Every month I receive certificates that are medically fine ("the patient is in good health") and useless for the visa because one sentence is missing. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). Here is what the certificate must say, who signs it and when it needs translating.</p>

      <h2>The sentence that has to be there</h2>
      <p>Spanish consulates ask for a medical certificate stating that the applicant does not suffer from any disease that could have serious public health repercussions under the International Health Regulations of 2005. The reference to the International Health Regulations of 2005 is what the visa officer looks for. "Fit to travel", "free from contagious diseases" and "in good general health" are not substitutes.</p>
      <p>The London consulate publishes the wording in both languages:</p>
      <ul>
        <li>English: "This health certificate states that Mr./Mrs. (…) does not suffer from any of the diseases that may have serious public health repercussions in accordance with what is stipulated by the International Health Regulations of 2005".</li>
        <li>Spanish: "Este certificado médico acredita que el Sr./Sra. (…) no padece ninguna de las enfermedades que pueden tener repercusiones para la salud pública graves, de conformidad con lo dispuesto en el reglamento sanitario internacional de 2005".</li>
      </ul>
      <p>Washington's template reads: "This is to certify that Mr./ Ms. … does not suffer from any disease that could cause serious repercussions to public health according to the specifications of the International Health Regulations of 2005." Miami's version is close to that. Print the sentence exactly as your own consulate gives it and ask your doctor to copy it unchanged. Doctors like to improve the wording, and every improvement is a risk.</p>

      <h2>Who signs it, and what it needs</h2>
      <p>A doctor has to sign. Washington is specific: it "must be signed by a Doctor (Physician), not by a Nurse Practitioner or a Physician Assistant". London asks for a registered medical practitioner. This matters in the US, where the person who sees you at many practices and signs the paperwork is a nurse practitioner. Say so when you book.</p>
      <p>The certificate goes on letterhead or carries the practice stamp, with the doctor's signature. On Washington's bilingual template the medical centre stamp, the doctor's signature and the licence number are mandatory, and the consulate warns that without the stamp the template is not valid.</p>

      <h2>How long it lasts</h2>
      <p>Not long. London wants it issued within three months before the application. Los Angeles and Washington say within 90 days. Miami and Boston say no older than three months. That is half the six months you get for the police check, so the medical certificate should be the last thing you request. I have seen complete files where the medical certificate expired while another document was waiting for its apostille.</p>

      <h2>Does it need a translation?</h2>
      <p>That depends on how it is written and on your consulate.</p>
      <p>If you use the consulate's bilingual template, no. Los Angeles and Washington publish an English and Spanish form and state that when it is used, no Spanish translation is needed. Miami links a similar one. It is the cheapest route and the one I recommend when your doctor is willing to complete it.</p>
      <p>If the doctor issues it in English on their own letterhead, yes. Los Angeles: if issued in English, a Spanish translation is required. Miami asks for a translation by a sworn or certified translator. London requires a sworn translation into Spanish and offers no template, only the wording.</p>
      <p>Some doctors will not sign text in a language they cannot read, which is reasonable. Then the certificate is issued in English with the exact sentence and I translate it. A one-page medical certificate costs €${MIN_DOC_PRICE} (about $${toUsd(MIN_DOC_PRICE)}) and I deliver it the same day.</p>

      <h2>What about an apostille?</h2>
      <p>London stands apart here. It requires the Hague apostille on medical certificates (except those issued in Spain) and only accepts certificates issued in the UK or Spain. The apostille has to legalise the doctor's own signature, not that of a notary or solicitor who certified a copy.</p>
      <p>The non-lucrative visa pages for Los Angeles, Washington, Miami and Boston do not mention an apostille for the medical certificate. I cannot promise that no US consulate asks for one, so confirm on your consulate's page or by email before your appointment.</p>

      <h2>The mistakes I see most</h2>
      <ul>
        <li>No reference to the International Health Regulations of 2005.</li>
        <li>Signed by a nurse practitioner or physician assistant.</li>
        <li>No stamp or letterhead, or no licence number on the bilingual template.</li>
        <li>Requested too early, so it is over three months old on appointment day.</li>
        <li>The doctor fills in the English half of the bilingual form and strikes through the Spanish half.</li>
        <li>The name does not match the passport: a missing middle name, or a married name the passport does not show.</li>
      </ul>
      <p>A typical case: a retiree in Arizona brings a letter from her long-standing family doctor saying she is "in excellent health with no communicable diseases". The consulate hands it back. She does not need another check-up, only a reissued letter with the Regulations sentence in it. Because that is a new document, it needs a new translation too, unless this time the doctor uses the bilingual template.</p>

      <h2>Which visas ask for it</h2>
      <p>The non-lucrative visa, long-stay study visas, family reunification and the visa for family members of Spanish nationals, among others. The other documents for each are on the <a href="/en/sworn-translations-spanish-visas">sworn translations for Spanish visas</a> page. For the non-lucrative route, see <a href="/en/blog/spain-non-lucrative-visa-apostille-sworn-translation">which documents need an apostille and a sworn translation</a>, and for students the <a href="/en/sworn-translation-spain-student-visa">student visa page</a>.</p>
      <p>If you already have the certificate, <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20need%20a%20sworn%20translation%20of%20a%20medical%20certificate%20for%20a%20Spanish%20visa">send me a photo on WhatsApp</a> before you go to the consulate. I will tell you whether the sentence is there, at no charge. To send it with the rest of your file, use the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "What must the medical certificate for a Spanish visa say?",
        a: "That the applicant does not suffer from any disease that could have serious public health repercussions in accordance with the International Health Regulations of 2005. Without that reference, consulates do not accept it.",
      },
      {
        q: "Can I avoid translating the medical certificate?",
        a: "Yes, if your consulate publishes a bilingual template and your doctor completes it. Los Angeles and Washington state that no translation is needed with their template. London offers no template and requires a sworn translation.",
      },
      {
        q: "Can a nurse practitioner sign it?",
        a: "The Washington consulate says no: it must be signed by a doctor (physician), not by a nurse practitioner or physician assistant. London asks for a registered medical practitioner.",
      },
      {
        q: "How long is the certificate valid?",
        a: "Three months or 90 days before the application, depending on the consulate (London, Los Angeles, Washington, Miami and Boston). Request it last, once the rest of the file is ready.",
      },
      {
        q: "How much does the translation cost?",
        a: `A one-page medical certificate costs €${MIN_DOC_PRICE}, VAT included, delivered the same day. As part of a visa file it is usually better value inside the Spain Visa Pack.`,
      },
    ],
  },
  {
    slug: "bank-statements-payslips-tax-returns-spanish-visa-translation",
    metaDescription:
      "Bank statements, payslips and tax returns for a Spanish visa: which consulates accept them in English and when a partial sworn translation is enough.",
    translationOf: "extractos-bancarios-nominas-declaraciones-renta-visado-traduccion",
    title: "Bank statements, payslips and tax returns for a Spanish visa: do you have to translate everything?",
    excerpt:
      "Financial documents are the longest part of a visa file and the costliest to translate. Which consulates take statements in English, what they do want in Spanish, and how a partial sworn translation works.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "precios", "nomada-digital", "estados-unidos"],
    readingTime: "7 min",
    image: "/fotos/blog/extractos-bancarios-nominas-declaraciones-renta-visado-traduccion.webp",
    alt: "US Form 1040 tax return sheets beside a phone calculator, the kind of financial documents filed with a Spanish visa application",
    html: `
      <p>No, not always. It depends on the consulate, and the difference in cost is real: three months of statements from two accounts can run to forty pages, and a full US tax return with schedules can match that. Before I quote any file with a lot of financial paperwork, I ask one question: which consulate are you applying through? I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). This is what the consulates publish as of December 2026 and how to decide what to translate.</p>

      <h2>The general rule and its exceptions</h2>
      <p>The starting point is the same everywhere: foreign documents not in Spanish are submitted with a translation. Some consulates then exempt bank statements and tax returns in so many words. Others say nothing, which leaves the general rule in force.</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Consulate (visa)</th><th>Bank statements</th><th>Other financial documents</th></tr></thead>
        <tbody>
          <tr><td>Washington (non-lucrative)</td><td>Last 3 months from all accounts. "Translation into Spanish is not necessary."</td><td>Bank certificate and pension or periodic income documents: official or sworn translation required. Latest tax return: no translation needed.</td></tr>
          <tr><td>Boston (non-lucrative)</td><td>Last 3 months, "no need to be translated into Spanish".</td><td>Non-retired applicants: last 3 years of complete IRS returns, no translation needed.</td></tr>
          <tr><td>Los Angeles (non-lucrative)</td><td>Last three months. No published exception.</td><td>Copy of the last tax return. General translation rule applies.</td></tr>
          <tr><td>Los Angeles (student)</td><td>Three most recent monthly statements, which "do not need to be translated into Spanish".</td><td></td></tr>
          <tr><td>London and Miami (non-lucrative)</td><td>No published exception: general rule.</td><td>London asks for original, stamped documents.</td></tr>
        </tbody>
      </table></div>
      <p>Two cautions. Boston's page says in one place that statements need no translation and in another that all mandatory requirements, financial means included, must be translated. If Boston is your consulate, ask by email and keep the reply. And these pages change without notice, so reread yours the week you order translations.</p>

      <h2>What nearly always needs translating</h2>
      <p>Even where statements are exempt, there are financial documents the consulate reads closely and wants in Spanish:</p>
      <ul>
        <li>The bank certificate. Washington asks for one showing the bank's name and address, the account ID, the opening date, the balance at 31 December and the 12-month average balance, with an official or sworn translation. It is one page, and far better value than translating statements.</li>
        <li>Your pension award letter or Social Security benefit letter, and any document proving regular income.</li>
        <li>The employer's certificate or contract for the telework visa. Washington wants it in Spanish or accompanied by a translation.</li>
      </ul>

      <h2>Payslips</h2>
      <p>For the international telework visa (the digital nomad visa) you must show income of at least 200% of Spain's minimum wage. Washington does the sum for 2026: with the minimum wage at €1,221, that is €2,442 a month, plus €916 for the first family member and €306 for each additional one. London accepts "any means of proof": work contract, bank statements, payslips.</p>
      <p>None of the pages I checked gives a specific rule on translating payslips or pay stubs, so the general rule covers them. What I usually suggest is translating the employer's certificate, which states your role, start date and annual salary, plus the last three payslips. If you apply from inside Spain through the Large Companies Unit (UGE) instead of a consulate, everything in English goes in with a sworn translation. The <a href="/en/sworn-translation-spain-digital-nomad-visa">digital nomad visa page</a> covers that route.</p>

      <h2>Tax returns</h2>
      <p>Washington asks for a copy of the latest return and Boston for the last three years if you are not retired, and both say no translation is needed. Los Angeles asks for the last return and publishes no exception. A complete US return with schedules and state filings can pass thirty pages, and a UK SA302 with a tax year overview is much shorter. Before translating a full return, ask the consulate whether the main Form 1040 is enough. I have not found an official page that settles this, which is why I am not giving it to you as a rule.</p>

      <h2>When a partial translation is enough</h2>
      <p>A sworn translation can be partial. I translate the pages or sections you need and say so in the certification, with a note listing what was left untranslated. What I cannot do is summarise, or present a partial translation as a complete one.</p>
      <p>Whether the office accepts it is a separate question, and no published rule guarantees it. Neither the consulate pages nor the Spanish order on sworn translators' signatures (Orden AUC/213/2025) mentions partial translations. So this is how I approach it:</p>
      <ul>
        <li>If the consulate says statements need no translation, do not translate them.</li>
        <li>If it says nothing and there are many pages, ask in writing whether it will accept a translation of the summary pages (account holder, account number, opening and closing balance for each month) with the full statements attached in English.</li>
        <li>If the answer is no, or there is no answer and your appointment is close, translate everything. A request for further documents costs more time than the translation does.</li>
      </ul>
      <p>A typical case: a couple from Chicago with three accounts and a brokerage portfolio, 62 pages of statements in all. Their consulate confirmed by email that a translated bank certificate plus the statements in English would do. They ended up translating four pages.</p>

      <h2>What the necessary part costs</h2>
      <p>An employment certificate or a payslip has a flat price: ${eur("certificado-empresa")}. Statements and tax returns go by the page at €${PRICE_PER_PAGE}. Once the set passes ten pages I quote it as a full file, at one closed price: €${FILE_MID_PER_PAGE} per page from ${FILE_MID_MIN_PAGES} to ${FILE_MID_MAX_PAGES} pages and €${FILE_PER_PAGE} per page from ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX}. Examples are on the <a href="/en/full-visa-file-sworn-translation-spain">full visa file page</a> and the other rates on the <a href="/en/precios">prices page</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20have%20bank%20statements%20and%20financial%20documents%20for%20a%20Spanish%20visa%20and%20I%27m%20not%20sure%20what%20needs%20translating">Send me the documents on WhatsApp</a> and name your consulate. I will tell you what I would translate and what I would leave, with a closed price for each option, before you decide. You can also upload them on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Do bank statements need translating for the non-lucrative visa?",
        a: "It depends on the consulate. Washington and Boston state that the last three months of statements need no translation. Los Angeles, London and Miami publish no such exception for the non-lucrative visa, so the general rule of translating anything not in Spanish applies.",
      },
      {
        q: "How many months of statements are required?",
        a: "Three months at every consulate that gives a figure (Washington, Boston and Los Angeles). Washington wants them from all your accounts.",
      },
      {
        q: "Is a partial sworn translation allowed?",
        a: "Yes. I translate only the pages or sections you need, and the certification states that the translation is partial and what was omitted. Whether the office accepts it is up to the office, so get confirmation in writing first.",
      },
      {
        q: "Do I have to translate my whole tax return?",
        a: "Washington and Boston state that tax returns need no translation. If your consulate is silent, ask whether the main form is enough before translating every schedule.",
      },
      {
        q: "What does it cost to translate bank statements?",
        a: `€${PRICE_PER_PAGE} per page as a single document. Inside a full file of ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX} pages, €${FILE_PER_PAGE} per page; for ${FILE_MID_MIN_PAGES} to ${FILE_MID_MAX_PAGES} pages, €${FILE_MID_PER_PAGE} per page.`,
      },
    ],
  },
  {
    slug: "spanish-birth-certificate-literal-or-extract-which-one",
    metaDescription:
      "Spanish birth certificate: literal or extracto? What each contains, which one to order for USCIS, the UK or Ireland, and how each is translated.",
    translationOf: "partida-nacimiento-literal-o-extracto-cual-pedir",
    title: "Spanish birth certificate: literal or extracto, and which one to order for USCIS",
    excerpt:
      "Spain's Civil Registry issues two kinds of birth certificate, and they are not equally useful. What each one shows, which one foreign authorities expect and which is worth translating.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["certificados", "estados-unidos", "reino-unido", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/partida-nacimiento-literal-o-extracto-cual-pedir.webp",
    alt: "A newborn's feet wrapped in a white blanket, illustrating a guide to the literal and extracto versions of a Spanish birth certificate",
    html: `
      <p>Order the literal. If you read one line of this article, make it that one. The extracto works for some purposes, but the literal works for all of them, you request it the same way, and it costs the same to translate. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). Birth certificates cross my desk most weeks, in both directions: Spanish ones bound for the US, the UK or Ireland, and American or British ones going to a Spanish registry or immigration office.</p>

      <h2>The difference between the two</h2>
      <p>Spain's Ministry of Justice describes the <em>certificado literal</em> as a word-for-word copy of the birth entry in the Civil Registry, with all the identity details and the facts of the birth. The <em>certificado en extracto</em> is a summary of that entry.</p>
      <p>If you know the UK system, think full certificate and short certificate. If you are American, think long form and abstract. The comparison is not exact, but it gets you close.</p>
      <p>The extracto comes in three versions: ordinary (in Spanish), bilingual (Spanish plus the co-official language of the region, such as Catalan or Basque), and international or multilingual, issued under the Vienna Convention of 8 September 1976 for use in the countries that ratified it.</p>
      <p>What sets the literal apart is the margin. Spanish registrars record later events as marginal notes on the original entry: a change in the order of surnames, an adoption, a correction. The literal reproduces them. A summary may not.</p>

      <h2>How to order one</h2>
      <p>Both are requested the same way: online through the Ministry of Justice's electronic office, in person at the Civil Registry, or by post. You choose the type when you apply. An electronic certificate with a secure verification code (CSV) is only available when the birth was registered after 1950 and the registry is digitised. Otherwise it arrives by post and takes longer. I can translate directly from that PDF, so nothing needs to be mailed to me.</p>

      <h2>For USCIS and other US uses</h2>
      <p>The State Department's reciprocity schedule for Spain says: "There are two different kinds of birth certificates from the Civil Registry - 'Extracto' and 'Literal'; both are valid as both contain the required information." I have not found any USCIS instruction that demands one or the other. What it does require is the translation. The USCIS Policy Manual says each foreign birth certificate must include a certified English translation, and the regulation (8 CFR 103.2(b)(3)) asks for a full translation that the translator certifies as complete and accurate, along with a statement of competence in both languages.</p>
      <p>So why recommend the literal when the extracto is valid? Because the translation has to be complete either way, and if someone later needs proof of a name change or more detail on parentage, the literal already has it. A typical case: a client from Valencia married to a US citizen had a 2011 extracto in a drawer. Her immigration attorney preferred the literal because she had reversed the order of her two surnames, and that only showed in the marginal note. She ordered it online and I translated that one.</p>
      <p>A US passport application is a separate matter with its own evidence rules: the State Department wants a birth certificate that lists the parents' full names. That points to the literal too.</p>
      <p>The translation for USCIS carries its own certification in English, which differs slightly from the Spanish sworn translation formula. See <a href="/en/certified-translation-spanish-birth-certificate-uscis">certified translation of a Spanish birth certificate for USCIS</a> and my post on <a href="/en/blog/sworn-vs-certified-translation-uscis-spain">sworn versus certified translation</a>.</p>

      <h2>For the UK and Ireland</h2>
      <p>GOV.UK distinguishes the short birth certificate, with the baby's details only, from the full one, which includes the parents. HM Passport Office asks for the full certificate. If you are submitting a Spanish certificate for a British passport or nationality matter, the literal is the equivalent.</p>
      <p>The UK, Ireland and the US are not parties to the multilingual certificate convention, so I would not count on that format for any of them. Ireland has a different advantage: as an EU Member State it applies Regulation (EU) 2016/1191, which removes the apostille requirement for birth certificates moving between EU countries. More on Irish paperwork on the <a href="/en/sworn-translation-ireland-spain">Ireland page</a>.</p>

      <h2>When the certificate is foreign and the procedure is in Spain</h2>
      <p>The same question comes up in reverse. For Spain, always get the long version of your own certificate. In a family reunification or a nationality file, what the Spanish authorities need to see is parentage, and a UK short certificate does not show the parents at all.</p>
      <p>Otherwise the usual rules for foreign documents apply. For nationality by residence, the Ministry of Justice asks for the applicant's birth certificate "duly translated and legalised", which for Hague Convention countries such as the US and the UK means an apostille. For visas, the Los Angeles and Miami consulates want family members' civil certificates issued within the last six months, so a certified copy from years ago may not do. If you are putting a visa file together, start with <a href="/en/sworn-translations-spanish-visas">sworn translations for Spanish visas</a>.</p>

      <h2>What the translation costs</h2>
      <p>The same either way: ${eur("partida-nacimiento")} (about $${toUsd(priceOf("partida-nacimiento"))}), a flat price for the whole document including its apostille, up to ${FIXED_PRICE_MAX_PAGES} pages. A modern literal runs to one or two. Old handwritten entries copied from the registry book can be longer or hard to read, and I look at those before quoting. All rates are on the <a href="/en/precios">prices page</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20need%20a%20birth%20certificate%20translated">Send me the certificate on WhatsApp</a>, or a phone photo if you do not have the PDF yet, and I will confirm it is the right one before translating anything. You can also upload it on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Does USCIS accept a Spanish extracto birth certificate?",
        a: "The State Department's reciprocity schedule for Spain says both the extracto and the literal are valid. I still recommend the literal, because it reproduces the marginal notes (surname changes, corrections) and saves you ordering a second certificate later.",
      },
      {
        q: "Does the multilingual certificate save me a translation?",
        a: "It is designed for the countries that ratified the 1976 Vienna Convention. The US, the UK and Ireland are not parties, so for those destinations order the literal and have it translated.",
      },
      {
        q: "Can you translate the electronic certificate with a CSV code?",
        a: "Yes. The PDF issued by the Ministry of Justice's electronic office with a secure verification code is a valid certificate, and I translate from that file.",
      },
      {
        q: "How much is a certified translation of a Spanish birth certificate?",
        a: `${eur("partida-nacimiento")}, literal or extracto, apostille included if there is one, up to ${FIXED_PRICE_MAX_PAGES} pages.`,
      },
      {
        q: "My certificate is old and handwritten. Is it usable?",
        a: "For translation, yes, as long as it is legible. The receiving office may want a recent issue date, though: the Los Angeles and Miami consulates, for example, ask for civil certificates issued within the last six months.",
      },
    ],
  },
  {
    slug: "us-apostille-secretary-of-state-or-department-of-state",
    metaDescription:
      "US apostille for Spain: which documents go to your Secretary of State and which to the US Department of State, with fees, timelines and common mistakes.",
    translationOf: "apostilla-estados-unidos-secretary-of-state-departamento-de-estado",
    title: "US apostille for Spain: Secretary of State or Department of State, document by document",
    excerpt:
      "The US has no single apostille office. Where a document goes depends on who signed it. How to route each paper, what it costs and the mistakes that set a Spanish visa file back by weeks.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["apostilla", "estados-unidos", "extranjeria"],
    readingTime: "7 min",
    image: "/fotos/blog/apostilla-estados-unidos-secretary-of-state-departamento-de-estado.webp",
    alt: "Aerial view of the Washington State Capitol in Olympia, home to a Secretary of State's office that issues apostilles for state documents",
    html: `
      <p>The apostille comes from the authority behind the signature. That one idea settles most cases: a document signed by a federal official is apostilled by the US Department of State in Washington, and a document issued by a state is apostilled by that state. Sending a paper to the wrong office is the mistake I see most often in files arriving from the US, and it costs weeks. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). I translate apostilled American documents every week and have seen plenty that bounced for this reason.</p>

      <h2>What goes to the Department of State</h2>
      <p>The Office of Authentications handles documents signed by a US federal official, an American consular officer or a military notary. Its own examples:</p>
      <ul>
        <li>FBI background checks and federal court documents (Department of Justice);</li>
        <li>certificates of naturalization (Homeland Security);</li>
        <li>IRS tax residency certification;</li>
        <li>documents from the Social Security Administration, the Office of Personnel Management or the Patent and Trademark Office.</li>
      </ul>
      <p>You apply on form DS-4194 and pay $20 per document. Published processing times are within five weeks of receipt by mail, or seven business days if you drop the documents off in person at 600 19th Street NW, Monday to Thursday between 7:30 and 9:00 am. There is a same-day emergency route for narrow cases. One instruction the office repeats: "Do not notarize your original document." A federal document must arrive with the agency's own signature.</p>
      <p>For a Spanish visa, the federal document in nearly every file is the FBI check. The full sequence is in my post on the <a href="/en/blog/fbi-background-check-spanish-visa-apostille-translation-order">FBI background check for a Spanish visa</a>.</p>

      <h2>What goes to the state</h2>
      <p>Anything issued by a state or county: birth, marriage and death certificates, divorce decrees from state courts, notarised copies of diplomas and transcripts, powers of attorney, affidavits. Spain's consulate in Miami puts it the same way: federal documents go to the Department of State, and state documents to the Secretary of State of the state that issued them.</p>
      <p>What counts is where the document was issued, never where you live now. If you married in Nevada and have since moved to Oregon, the marriage certificate goes to Nevada. A family that has lived in three states can easily end up dealing with three offices, each with its own form, fee and mailing address.</p>
      <p>In most states the office is the Secretary of State. The Hague Conference's list of US authorities shows the exceptions: the Lieutenant Governor in Alaska, Hawaii and Utah; the Georgia Superior Court Clerks' Cooperative Authority in Georgia; the Division of Revenue in New Jersey. In the District of Columbia it is the Office of Notary Commissions and Authentications.</p>
      <p>Fees are modest. These are the ones five offices publish as of December 2026:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Office</th><th>Fee per apostille</th></tr></thead>
        <tbody>
          <tr><td>California</td><td>$20 (plus $6 special handling in person)</td></tr>
          <tr><td>Texas</td><td>$15</td></tr>
          <tr><td>District of Columbia</td><td>$15</td></tr>
          <tr><td>New York</td><td>$10</td></tr>
          <tr><td>Florida</td><td>$10 ($20 for court-certified documents)</td></tr>
        </tbody>
      </table></div>

      <h2>The extra step nobody expects</h2>
      <p>Some states will not apostille a local registrar's signature directly. The county comes first.</p>
      <p>In California, a birth or death certificate signed by a county health officer or local registrar needs the county clerk's certification before the Secretary of State will touch it. New York applies the same logic to certificates from local registrars. New York City records are the fiddliest: a birth or death certificate has to be ordered with a Letter of Exemplification and certified by the New York County Clerk before it goes to the state's Department of State.</p>
      <p>A typical case: a client born in Brooklyn mailed her birth certificate straight to Albany. It came back three weeks later because the two earlier steps were missing. With her consulate appointment already booked, she had to order a fresh certificate and start again.</p>

      <h2>Notarised documents</h2>
      <p>A notarised copy of a diploma, an affidavit or a power of attorney is apostilled in the state where the notary holds their commission, which is not always the state you live in. The DC office says so explicitly: notarised documents go to the notary's state. In New York, the County Clerk certifies the notary's signature first.</p>

      <h2>What Spain expects to receive</h2>
      <p>The US and Spain are both parties to the Hague Apostille Convention, so the apostille replaces consular legalisation and no further stamp is needed. The Miami consulate adds two points. An apostille has no expiry date of its own, but it follows the validity of the document underneath, so an FBI check issued eight months ago is out of date for a visa however perfect its apostille. And an apostilled photocopy cannot stand in for the original.</p>
      <p>The sworn translation comes last, always in this order: apostille first, then translation, because I translate the document together with its apostille and both end up in the same signed PDF. The Washington consulate's wording is worth remembering: the translation does not need an apostille and the apostille does not need a translation. Spain's Foreign Ministry confirms that translations by its appointed sworn translators are valid in Spain with no further formalities.</p>
      <p>The <a href="/en/sworn-translation-usa-spain">US documents page</a> lists what I translate most often and the prices. A birth certificate with its apostille, for example, is ${eur("partida-nacimiento")} (about $${toUsd(priceOf("partida-nacimiento"))}). If you are still deciding what to gather, the <a href="/en/spain-non-lucrative-visa-documents-checklist">non-lucrative visa checklist</a> shows which documents need an apostille at all.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20have%20apostilled%20US%20documents%20that%20need%20a%20sworn%20translation%20for%20Spain">Send me the documents on WhatsApp</a> once the apostilles are attached, or earlier if you want me to tell you which office each one goes to. You get a closed quote in under two hours. You can also upload them on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Who apostilles an FBI background check?",
        a: "The US Department of State in Washington, because it is a federal document. You apply on form DS-4194 and pay $20 per document. A state Secretary of State cannot apostille it.",
      },
      {
        q: "Where do I get an apostille for a US birth certificate?",
        a: "From the state that issued it, usually the Secretary of State's office. In California and New York you may need the county clerk's certification first.",
      },
      {
        q: "How long does a Department of State apostille take?",
        a: "The office publishes within five weeks of receipt by mail and seven business days for in-person drop-off in Washington. Check current times before you send anything.",
      },
      {
        q: "Does an apostille expire?",
        a: "It has no expiry date of its own, but it follows the validity of the document. If the consulate wants a background check issued within the last six months, the date on the check is what counts.",
      },
      {
        q: "Does the apostille need translating?",
        a: "It is translated together with the document, inside the same sworn translation. No separate translation is needed, and the translation itself needs no apostille.",
      },
    ],
  },
  {
    slug: "family-reunification-eu-family-card-spain-documents-translation",
    metaDescription:
      "Joining family in Spain: which foreign documents need an apostille and a sworn translation for reunification, family of Spaniards and the EU family card.",
    translationOf: "reagrupacion-familiar-tarjeta-familiar-ciudadano-ue-documentos-traducir",
    title: "Family reunification and the EU family member card in Spain: which foreign documents need translating",
    excerpt:
      "Spain has three separate routes for bringing or regularising family, and one shared requirement: proving the relationship with apostilled, translated documents. What each route asks for.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["extranjeria", "certificados", "apostilla"],
    readingTime: "8 min",
    image: "/fotos/blog/reagrupacion-familiar-tarjeta-familiar-ciudadano-ue-documentos-traducir.webp",
    alt: "Two adults and a child seen from behind walking along a mountain track, illustrating a guide to family reunification documents for Spain",
    html: `
      <p>In all three of Spain's family immigration routes, what gets translated is mostly the proof of relationship: marriage and birth certificates, and sometimes police and medical certificates. What changes from one route to the next is who the family member already in Spain is. That decides the form, the office and the document list. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). This post sets out what Spain's Ministry of Inclusion and its consulates publish, as of December 2026, about the English-language documents that end up on my desk.</p>

      <h2>First, work out which route is yours</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Who already lives in Spain</th><th>Route</th><th>Form</th></tr></thead>
        <tbody>
          <tr><td>A non-EU national with a residence permit</td><td>Family reunification, <em>reagrupación familiar</em> (Royal Decree 1155/2024, arts. 65-68)</td><td>EX-02</td></tr>
          <tr><td>A Spanish citizen</td><td>Residence for family members of Spanish nationals (arts. 93-98)</td><td>EX-24</td></tr>
          <tr><td>A citizen of the EU, the EEA or Switzerland</td><td>Residence card of a family member of a Union citizen (Royal Decree 240/2007)</td><td>EX-19</td></tr>
        </tbody>
      </table></div>
      <p>One point trips up many couples. The spouse of a Spaniard uses form EX-19 only if the Spanish partner has previously exercised free movement by living in another EU country. Otherwise it is the EX-24.</p>

      <h2>Family reunification</h2>
      <p>This one has two stages. The resident applies at the immigration office (Oficina de Extranjería) in their province. Once approved, the family member applies for the visa at the consulate within two months. For the visa, the Ministry's information sheet lists original documents proving the family relationship, a criminal record certificate from the countries of residence over the last five years (for anyone of the age of criminal responsibility) and a medical certificate.</p>
      <p>The London consulate spells out what proof of relationship means: the marriage certificate, proof of divorce where there was an earlier marriage, a registered partnership certificate, and the children's birth certificates.</p>

      <h2>Family members of Spanish citizens</h2>
      <p>This category arrived with the 2024 regulation. It covers, among others, a spouse or registered partner, an unregistered stable partner who can show at least twelve months of living together, and children under 26. The permit runs for five years and the application is free. A family member outside Spain applies for a visa, and the London consulate asks for a criminal record certificate issued within the last six months (the ACRO certificate, for UK residents) and a medical certificate issued within three months.</p>

      <h2>EU family member card</h2>
      <p>You apply once in Spain, at the immigration office or a police station, within three months of arrival. The paperwork centres on the relationship: the marriage or registered partnership certificate, birth certificates and, for children over 21 and for parents, evidence that they are dependent on the Union citizen.</p>

      <h2>The translation rule, in the Ministry's words</h2>
      <p>The information sheets repeat one formula. Documents from other countries must be translated into Spanish, or into the co-official language of the region where you apply, and legalised or apostilled unless a treaty exempts them. On who may translate, the reunification sheet says a sworn translator (<em>traductor jurado</em>). The EU-regime sheet is more precise: valid translations are those by a sworn translator-interpreter appointed by the Ministry of Foreign Affairs, or those made or endorsed by a consulate. A certified translation from a US agency or a UK translation company is not on that list, however good it is.</p>
      <p>Documents from the US or the UK need a Hague apostille. Documents from another EU Member State do not: Regulation (EU) 2016/1191 abolished the apostille for birth, marriage and death certificates moving between EU countries and created multilingual standard forms to go with them. Ireland is inside that system. The UK, since Brexit, is outside it.</p>

      <h2>What I usually translate in these files</h2>
      <ul>
        <li>The marriage certificate with its apostille. It is the central document when the spouse is the one joining.</li>
        <li>The children's birth certificates, in the long or full version, because parentage is what is being proved. See <a href="/en/blog/spanish-birth-certificate-literal-or-extract-which-one">long versus short certificates</a>.</li>
        <li>A divorce decree (decree absolute or final order, in England and Wales) or a former spouse's death certificate, if there was an earlier marriage.</li>
        <li>The criminal record certificate. The FBI check has a route of its own, which I describe in <a href="/en/blog/fbi-background-check-spanish-visa-apostille-translation-order">this post</a>. For the British one, see the <a href="/en/acro-police-certificate-translation-spain">ACRO certificate page</a>.</li>
        <li>The medical certificate, when the visa calls for one.</li>
        <li>Evidence of financial dependency for adult children or parents: bank transfers, income certificates.</li>
      </ul>
      <p>A typical case: an American nurse resident in Madrid brings over her husband and two children. An Ohio marriage certificate, two birth certificates and the husband's FBI check, all apostilled. That is four documents of one or two pages at ${eur("certificado-matrimonio")} each: €${4 * priceOf("certificado-matrimonio")} in total (about $${toUsd(4 * priceOf("certificado-matrimonio"))}).</p>

      <h2>What I could not confirm</h2>
      <p>The information sheets set no maximum age for marriage and birth certificates in these three routes. Some offices apply one in practice, and some consulates publish one for other visas, so ask yours before ordering certificates. A written answer is best.</p>

      <h2>Prices and turnaround</h2>
      <p>A marriage or birth certificate with its apostille is ${eur("certificado-matrimonio")}, and a criminal record certificate is ${eur("antecedentes-penales")}. A file with many pages is quoted as a <a href="/en/full-visa-file-sworn-translation-spain">full visa file</a>. Translations of up to ${SAME_DAY_MAX_PAGES} pages are delivered the same day if they reach me before ${SAME_DAY_CUTOFF.en} Spanish time. The general rules for visa paperwork are on <a href="/en/sworn-translations-spanish-visas">sworn translations for Spanish visas</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27m%20preparing%20a%20family%20residence%20application%20in%20Spain%20and%20need%20documents%20translated">Message me on WhatsApp</a> with the documents and the route you are applying under. I will tell you which ones need translating and send a closed price. You can also upload them on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Which documents need translating for family reunification in Spain?",
        a: "Those proving the relationship (marriage certificate, birth certificates, a divorce decree if there was an earlier marriage) and, at the visa stage, the criminal record certificate and the medical certificate, whenever they are not in Spanish.",
      },
      {
        q: "Will Spain accept a certified translation done in the US or the UK?",
        a: "The Ministry of Inclusion's information sheets accept translations by a sworn translator-interpreter appointed by the Spanish Ministry of Foreign Affairs, or those made or endorsed by a consulate. A foreign certified translation is not on that list.",
      },
      {
        q: "Does my marriage certificate need an apostille?",
        a: "If it comes from a Hague Convention country outside the EU, such as the US or the UK, yes. Between EU Member States, Regulation 2016/1191 removes the apostille for marriage, birth and death certificates.",
      },
      {
        q: "I'm American and my wife is Spanish. EX-19 or EX-24?",
        a: "The EX-24, unless she has exercised free movement by living in another EU country. In that case the EU regime and form EX-19 apply.",
      },
      {
        q: "What does it cost to translate a family's documents?",
        a: `A marriage certificate, a birth certificate or a criminal record certificate is ${eur("certificado-matrimonio")} each, apostille included, up to ${FIXED_PRICE_MAX_PAGES} pages. Files of more than ten pages get full-file pricing.`,
      },
    ],
  },
  {
    slug: "cross-border-inheritance-spain-wills-death-certificates-translation",
    metaDescription:
      "Inheriting property in Spain from abroad: which wills, death certificates and probate documents need an apostille and a sworn Spanish translation.",
    translationOf: "herencias-internacionales-testamentos-certificados-defuncion-traduccion-jurada",
    title: "Inheritance in Spain with heirs or assets abroad: wills, death certificates and probate documents",
    excerpt:
      "When the deceased, the heirs and the assets sit in different countries, an estate is settled with paperwork from two legal systems. Which documents need translating, in which direction and with what formalities.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["certificados", "apostilla", "reino-unido", "estados-unidos"],
    readingTime: "8 min",
    image: "/fotos/blog/herencias-internacionales-testamentos-certificados-defuncion-traduccion-jurada.webp",
    alt: "An old bound register with a quill resting on it, illustrating a guide to sworn translation of wills and inheritance documents for Spain",
    html: `
      <p>A cross-border estate needs translations in both directions. If a British or American owner of a Spanish flat or bank account dies, the Spanish notary needs the death certificate and the probate documents in Spanish. If a Spaniard dies leaving assets or heirs abroad, the Spanish will and declaration of heirs travel in English. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). Of all the work I take on, this reaches clients at the hardest time, so I try to make the paperwork side clear at least.</p>

      <h2>The Spanish documents behind every estate</h2>
      <p>Nothing is distributed in Spain until two certificates have been obtained from the Ministry of Justice. The certificate of last wills (<em>certificado de actos de última voluntad</em>) states whether the person made a Spanish will and before which notary. The certificate of life insurance contracts states whether any policies exist. Any interested person can request them, on form 790 with a fee of €3.86 each, but not until fifteen working days after the death.</p>
      <p>This is where the first translation comes in. If the person died outside Spain, the Ministry requires the foreign death certificate "duly legalised and translated". In practice that means a UK or US death certificate with an apostille and a sworn translation.</p>
      <p>Where there is no will, the heirs are established by a notarial declaration of heirs (<em>declaración de herederos abintestato</em>), which the notary prepares from the death certificate, the last wills certificate, the family book and two witnesses.</p>

      <h2>Which country's law applies</h2>
      <p>The EU Succession Regulation (650/2012) has applied since 17 August 2015. Its general rule is that an estate is governed by the law of the country where the deceased was habitually resident. The exception: a person may choose the law of their nationality, and the choice must be made expressly in a will or similar disposition. That is why wills made by British residents in Spain usually contain a choice-of-law clause, and why that clause deserves a careful translation.</p>
      <p>The Regulation also created the European Certificate of Succession, which proves the status of heirs and executors in other Member States. Denmark and Ireland are outside it and the UK never took part, so it is no help for assets in Ireland or the UK. It does not cover tax either.</p>

      <h2>A foreign national dies owning assets in Spain</h2>
      <p>What I usually translate into Spanish for the notary, the bank or the Land Registry:</p>
      <ul>
        <li>the death certificate;</li>
        <li>the foreign will, if there is one;</li>
        <li>the document that shows who is entitled to deal with the estate at home. In England and Wales that is the grant of probate where there is a will, or letters of administration where there is none. In the US it comes from a probate court;</li>
        <li>sometimes marriage or birth certificates proving how the heirs are related.</li>
      </ul>
      <p>I have not found an official page listing the requirements for each of these. They fall under the general rule for any foreign public document used in Spain: an apostille from the country of origin and a translation into Spanish. Exactly which documents are needed is decided by the notary handling the estate, and it varies from case to case, so ask before ordering copies and apostilles. If the estate includes a home, my post on <a href="/en/blog/buying-property-in-spain-documents-translation">property documents in Spain</a> explains the deeds and registry extracts you will meet.</p>
      <p>A typical case: two brothers from Leeds inherit their mother's apartment on the Costa Blanca. The notary asked for the death certificate, the English will and the grant of probate, all three apostilled. Fourteen pages in total: €${filePrice(14)} for everything, with one price and one delivery date.</p>

      <h2>A Spaniard dies leaving assets or heirs abroad</h2>
      <p>In the other direction I translate into English the death certificate, the last wills certificate, the authorised copy of the will, the declaration of heirs and, once signed, the deed of acceptance and distribution of the estate. Notarial documents are apostilled by the regional notaries' association, and civil registry or Ministry certificates follow their own apostille route. I go through that in <a href="/en/blog/spanish-notarial-deeds-powers-of-attorney-us-uk">Spanish notarial deeds for use in the US or UK</a>.</p>
      <p>For England and Wales I can point to something specific. The probate forms on GOV.UK say a foreign death certificate must be accompanied by a translation, and the application form used where there is a will (PA1P) refers to an official translation. A sworn translation carries my certification, signature and stamp, and if a UK solicitor needs an extra statement in English, I add it.</p>

      <h2>The deadline that bites</h2>
      <p>Tax does not wait for translations. For non-residents, the Spanish Tax Agency sets the deadline for inheritance tax form 650 at six months from the death. If the estate is taxed by one of Spain's regions, check its deadline with your lawyer or adviser. With foreign apostilles involved, six months go quickly. I would order certificates and apostilles the same week the notary confirms the list.</p>

      <h2>What it costs</h2>
      <p>A death certificate with its apostille is one or two pages and costs the per-document minimum, €${MIN_DOC_PRICE}. Wills, grants and deeds go by the page at €${PRICE_PER_PAGE}, and once the set passes ten pages I quote it as a full file, at one closed price: €${FILE_MID_PER_PAGE} per page from ${FILE_MID_MIN_PAGES} to ${FILE_MID_MAX_PAGES} pages and €${FILE_PER_PAGE} per page from ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX}. All rates are on the <a href="/en/precios">prices page</a>, and British families will find more on the page for <a href="/en/sworn-translation-british-residents-spain">British residents in Spain</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20need%20inheritance%20documents%20translated%20for%20Spain">Send me the documents on WhatsApp</a>, or forward the list the notary gave you, and I will reply with a closed price and a delivery date. You can also upload everything on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Does a foreign death certificate need translating for a Spanish inheritance?",
        a: "Yes. To issue the certificate of last wills, the Spanish Ministry of Justice requires a foreign death certificate to be duly legalised and translated, and the notary will ask for the same.",
      },
      {
        q: "Is a UK or US will valid for assets in Spain?",
        a: "The EU Succession Regulation lets an estate be governed by the law of the deceased's nationality if they chose it expressly. To use the will before a Spanish notary, it and the probate document from the home country are presented with an apostille and a sworn translation. The notary decides exactly which documents are needed.",
      },
      {
        q: "Does the European Certificate of Succession work in the UK or Ireland?",
        a: "No. Ireland and Denmark are outside the Regulation and the UK never took part. Assets there go through the local procedure, with the Spanish documents translated.",
      },
      {
        q: "How long do heirs have to file Spanish inheritance tax?",
        a: "For non-residents, the Spanish Tax Agency sets six months from the death for form 650. Confirm the deadline for your case with your adviser.",
      },
      {
        q: "What does it cost to translate inheritance documents?",
        a: `A death certificate is €${MIN_DOC_PRICE}. Wills and deeds are €${PRICE_PER_PAGE} per page. As a full file, €${FILE_MID_PER_PAGE} per page from ${FILE_MID_MIN_PAGES} to ${FILE_MID_MAX_PAGES} pages and €${FILE_PER_PAGE} per page from ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX}.`,
      },
    ],
  },
  {
    slug: "spanish-notarial-deeds-powers-of-attorney-us-uk",
    metaDescription:
      "Using a Spanish notarial deed or power of attorney in the US or UK: the authorised copy, the apostille and a certified English translation, in order.",
    translationOf: "escrituras-poderes-notariales-espanoles-eeuu-reino-unido",
    title: "Using a Spanish notarial deed or power of attorney in the US or UK",
    excerpt:
      "A deed or power of attorney signed before a Spanish notary needs three things to work abroad: the right kind of copy, an apostille and an English translation the recipient will accept. The order, and the snags.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["apostilla", "reino-unido", "estados-unidos", "consejos"],
    readingTime: "7 min",
    image: "/fotos/blog/escrituras-poderes-notariales-espanoles-eeuu-reino-unido.webp",
    alt: "A woman's hands pressing a notary's embossing seal onto a document, illustrating a guide to using Spanish notarial deeds abroad",
    html: `
      <p>The order is: authorised copy, apostille, sworn translation. Skip the first and you pay for the other two twice. I'm Elena Peñaranda, a sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). I translate Spanish powers of attorney, property deeds, inheritance deeds and company documents into English for people who have to hand them to a bank, a lawyer or a registry in the United States or the United Kingdom.</p>

      <h2>A Spanish notary is not a notary public</h2>
      <p>Some context first if you are used to the American system. A Spanish <em>notario</em> is a senior lawyer who drafts the document, checks the parties' identity and capacity, and keeps the signed original permanently in the office archive (the <em>protocolo</em>). You never take the original home. What you receive is a copy, and there are two kinds.</p>
      <p>The <em>copia autorizada</em>, or authorised copy, is a public document. It is signed by the notary and has the same legal value as the original deed. The <em>copia simple</em> is unsigned and for information only.</p>
      <p>Abroad you need the authorised copy. Spain's General Council of Notaries says it is the copy that proves a power of attorney, and it is the only one that can be apostilled, because an apostille certifies a signature and the simple copy has none. People send me simple copies to translate quite often. I can translate them, but I always warn that if the recipient wants the apostilled document, the translation will have to be redone from the authorised copy, which has different closing wording, different stamps and the apostille.</p>

      <h2>The notaries' association issues the apostille</h2>
      <p>The US and the UK are both parties to the Hague Apostille Convention, so an apostille is enough and no consular legalisation is needed. Spain's Ministry of Justice states that apostilles on notarial documents are issued only by the regional notaries' associations (<em>colegios notariales</em>). The notary's office will normally arrange it if you ask when you sign. Anyone receiving the document can verify a Spanish apostille on the Ministry's e-Register (eregister.justicia.es) using the code printed on it, which is useful to mention to a bank's compliance team.</p>
      <p>Then I translate the set: the deed and its apostille in a single sworn translation, signed electronically.</p>

      <h2>Will a Spanish sworn translation be accepted?</h2>
      <p>Neither the US nor the UK has sworn translators. I have also not found any US or UK authority that mentions translators appointed by the Spanish Foreign Ministry by name. What those authorities do publish is what a translation must contain, and a sworn translation meets it.</p>
      <p>In the UK, the government's guidance on certifying a document says the translator should confirm in writing that it is a "true and accurate translation of the original document", with the date of the translation and the translator's full name and contact details. HM Land Registry's practice guide on powers of attorney asks for a certified translation where the power is in a foreign language.</p>
      <p>In the US there is no single rule. For immigration, the federal regulation (8 CFR 103.2(b)(3)) requires a full English translation with the translator's certification of accuracy and competence. Banks, insurers, title companies and state courts each set their own policy. My certification states my name, my sworn translator number, the date, my signature and stamp, and I can add whatever English wording you are asked for. For USCIS I use theirs, as explained on the <a href="/en/certified-translation-uscis">certified translation for USCIS</a> page.</p>
      <p>My advice is practical: email the recipient, ask what they require of the translation, and forward me the reply. A typical case: a client from Alicante had to close her late father's account at a Florida bank. The bank wanted the power of attorney with an apostille and a translation with a signed statement of accuracy. Because we knew that before starting, it went through first time.</p>

      <h2>The consulate is not a shortcut for the UK</h2>
      <p>Spanish consuls act as notaries, and a Spaniard living abroad can sign a power of attorney at the consulate for use in Spain. It does not work the other way round. The Spanish consulate in London says so in capital letters: powers of attorney granted at the consulate are not valid in the United Kingdom. If the power is for use in the UK, the usual routes are a Spanish notary plus apostille, or a UK practitioner following UK formalities. Your solicitor will say which they prefer.</p>

      <h2>When the document travels the other way</h2>
      <p>The reverse is more common than you might think: a power of attorney signed in the US to sell a flat in Spain. According to Spain's consulates, it can be signed in English before a US notary public, but it must be apostilled by the Secretary of State of the state where that notary is commissioned, and translated into Spanish. My guide to the <a href="/en/blog/us-apostille-secretary-of-state-or-department-of-state">US apostille</a> shows which office handles what, and the post on <a href="/en/blog/buying-property-in-spain-documents-translation">buying property in Spain</a> covers the rest of the paperwork. The Spanish notary who will rely on the power may have requirements of their own about its content, so show them the draft before you sign.</p>

      <h2>What the translation costs</h2>
      <p>Deeds are priced by the page: €${PRICE_PER_PAGE} per page, with a minimum of €${MIN_DOC_PRICE} per document. A power of attorney with its apostille usually runs to several pages. A sale or inheritance deed can pass twenty, and then full-file pricing applies: €${FILE_PER_PAGE} per page from ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX} pages. If time is short, the urgent service adds ${URGENCY_PCT}%. All rates are on the <a href="/en/precios">prices page</a>.</p>
      <p><a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%20need%20a%20Spanish%20deed%20or%20power%20of%20attorney%20translated%20into%20English">Send me the deed on WhatsApp</a>, even if it is only the simple copy, so I can give you a closed price while the notary prepares the authorised copy and the apostille. You can also upload it on the <a href="/en/documentos">documents page</a>.</p>
    `,
    faq: [
      {
        q: "Can a copia simple of a Spanish deed be apostilled?",
        a: "No. An apostille certifies the notary's signature, and a simple copy is unsigned. Ask the notary for an authorised copy (copia autorizada).",
      },
      {
        q: "Who apostilles a Spanish notarial deed or power of attorney?",
        a: "The regional notaries' association (colegio notarial). Spain's Ministry of Justice states that apostilles on notarial documents are issued only by these associations. The notary's office usually arranges it on request.",
      },
      {
        q: "Is a Spanish sworn translation accepted in the US or UK?",
        a: "Neither country has sworn translators, and each recipient sets its own requirements. UK government guidance asks for a statement that the translation is true and accurate, with the date and the translator's name and contact details. USCIS asks for a certification of accuracy and competence. A sworn translation includes that information, and it is worth confirming whether the recipient wants specific wording.",
      },
      {
        q: "Is a power of attorney signed at the Spanish consulate in London valid in the UK?",
        a: "No. The consulate itself warns that powers of attorney granted there are not valid in the United Kingdom. They are meant to take effect in Spain.",
      },
      {
        q: "How much does it cost to translate a Spanish power of attorney into English?",
        a: `€${PRICE_PER_PAGE} per page, with a minimum of €${MIN_DOC_PRICE} per document. Long deeds of ${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX} pages come to €${FILE_PER_PAGE} per page.`,
      },
    ],
  },
  {
    slug: "sworn-english-translation-cost-spain-2027",
    metaDescription: `What a sworn translation costs in Spain in 2027: from €${MIN_PRICE} per document, visa packs from €${pack("visa").price} and full files at one closed price. No per-word fees.`,
    translationOf: "cuanto-cuesta-traduccion-jurada-ingles-2027",
    title: "How much does a sworn translation cost in Spain in 2027? Per-document prices, packs and full visa files",
    excerpt:
      "My published rates in one place: fixed prices per certificate, a per-page rate for long documents, packs by procedure and full visa files, with worked examples in euros and approximate dollars.",
    date: "2026-12-11",
    updated: "2026-12-11",
    author: "Elena Peñaranda Ortega",
    tags: ["precios", "consejos"],
    readingTime: "6 min",
    image: "/fotos/blog/cuanto-cuesta-traduccion-jurada-ingles-2027.webp",
    alt: "Euro banknotes on a calculator beside a keyboard, working out the cost of a sworn translation in Spain",
    html: `
      <p>If you are used to US or UK translation agencies, you probably expect a per-word rate and a quote that grows once someone has "reviewed the file". I price differently. A sworn translation between English and Spanish costs from <strong>€${MIN_PRICE} per document</strong> (about $${toUsd(MIN_PRICE)}), VAT included, and you get the final figure in writing before you pay anything. I'm Elena Peñaranda, sworn translator of English appointed by the Spanish Ministry of Foreign Affairs (no. 7310). These are the rates on my <a href="/en/precios">prices page</a>; if one changes during 2027, that page is the one that counts.</p>

      <h2>Certificates with a fixed price</h2>
      <p>The documents I translate every day have a flat price per document:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Document</th><th>Price, VAT included</th><th>Approx. in dollars</th></tr></thead>
        <tbody>
          <tr><td>Birth certificate</td><td>${eur("partida-nacimiento")}</td><td>$${toUsd(priceOf("partida-nacimiento"))}</td></tr>
          <tr><td>Marriage certificate</td><td>${eur("certificado-matrimonio")}</td><td>$${toUsd(priceOf("certificado-matrimonio"))}</td></tr>
          <tr><td>Criminal record certificate (FBI, ACRO, state police)</td><td>${eur("antecedentes-penales")}</td><td>$${toUsd(priceOf("antecedentes-penales"))}</td></tr>
          <tr><td>Driving licence</td><td>${eur("permiso-conducir")}</td><td>$${toUsd(priceOf("permiso-conducir"))}</td></tr>
          <tr><td>Employment certificate or payslip</td><td>${eur("certificado-empresa")}</td><td>$${toUsd(priceOf("certificado-empresa"))}</td></tr>
          <tr><td>University degree, one page</td><td>${eur("titulo-universitario")}</td><td>$${toUsd(priceOf("titulo-universitario"))}</td></tr>
        </tbody>
      </table></div>
      <p>That price covers the whole document up to ${FIXED_PRICE_MAX_PAGES} pages, apostille included. Beyond that, each extra page is €${PRICE_PER_PAGE}. A UK birth certificate with its apostille is two sides, so it costs ${eur("partida-nacimiento")}. A four-page certificate would be €${priceOf("partida-nacimiento") + 2 * PRICE_PER_PAGE}.</p>
      <p>I charge in euros by card through Stripe. If your card is in dollars or pounds, your bank does the conversion, so treat the dollar column as a guide.</p>

      <h2>Long documents: a per-page rate</h2>
      <p>Contracts, deeds, transcripts, court orders, bank statements and medical reports are all different lengths, so they go by the page: <strong>€${PRICE_PER_PAGE} per page</strong>, with a minimum of €${MIN_DOC_PRICE} per document. A page is one side of the original, however dense. A 12-page lease comes to €${12 * PRICE_PER_PAGE}.</p>
      <p>You send me a scan or a clear phone photo, I count the pages, and within 2 hours you have the price and the delivery date in writing. The figure does not change afterwards.</p>

      <h2>Packs for visa applications and moves abroad</h2>
      <p>Nobody applying for a Spanish visa translates one document. Most people have four or five, which is why I offer packs at a closed price:</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Pack</th><th>What it covers</th><th>Price</th></tr></thead>
        <tbody>
          <tr><td>Spain Visa Pack</td><td>Up to ${pack("visa").documents} documents and ${pack("visa").pages} pages</td><td>€${pack("visa").price}</td></tr>
          <tr><td>Spain Visa Family Pack</td><td>Up to ${pack("visa-family").documents} documents and ${pack("visa-family").pages} pages, two adults</td><td>€${pack("visa-family").price}</td></tr>
          <tr><td>Digital Nomad Visa Pack</td><td>Up to ${pack("nomad").documents} documents and ${pack("nomad").pages} pages</td><td>€${pack("nomad").price}</td></tr>
          <tr><td>Ireland / UK Pack</td><td>Up to ${pack("ireland-uk").documents} documents and ${pack("ireland-uk").pages} pages</td><td>€${pack("ireland-uk").price}</td></tr>
          <tr><td>Driving Licence Pack</td><td>Up to ${pack("driving").documents} documents and ${pack("driving").pages} pages</td><td>€${pack("driving").price}</td></tr>
        </tbody>
      </table></div>
      <p>The Spain Visa Pack is built around the usual consulate list: FBI or police check, medical certificate, and a birth or marriage certificate. Bought one by one, those can reach €${pack("visa").separately.upTo}. One rule applies to every pack: if your documents add up to less on their own, you pay the lower amount. The <a href="/en/sworn-translations-spanish-visas">Spanish visas page</a> goes through each pack document by document.</p>

      <h2>Full visa files</h2>
      <p>Some files are too big for a pack. A digital nomad application with a contract, three months of statements and a degree is a typical one. Those are priced as a whole file:</p>
      <ul>
        <li>${FILE_MID_MIN_PAGES} to ${FILE_MID_MAX_PAGES} pages: €${FILE_MID_PER_PAGE} per page, never more than €${FILE_MID_CAP}.</li>
        <li>${FILE_PER_PAGE_MIN} to ${FILE_PER_PAGE_MAX} pages: €${FILE_PER_PAGE} per page. That is €${filePrice(20)} for 20 pages, €${filePrice(25)} for 25 and €${filePrice(30)} for 30.</li>
        <li>Over ${FILE_PER_PAGE_MAX} pages: a closed price for the whole file, quoted within 2 hours.</li>
      </ul>
      <p>Thirty pages at the single-document rate would be €${30 * PRICE_PER_PAGE}. As a full file they are €${filePrice(30)}. There are more examples on the <a href="/en/full-visa-file-sworn-translation-spain">full visa file page</a>.</p>

      <h2>What is included, and what is extra</h2>
      <p>The price includes the translation, my certification with signature and stamp, a copy of the original attached to it, and a digitally signed PDF, which is what most Spanish consulates and offices accept today. VAT is included too. There is no notarisation fee because a Spanish sworn translation does not need a notary: my appointment is what makes it official.</p>
      <p>Two things are extra. If the office insists on paper, I courier the signed original to you and the shipping cost is stated in the quote. And urgency: the standard turnaround carries no surcharge (same day up to ${SAME_DAY_MAX_PAGES} pages if the document reaches me before ${SAME_DAY_CUTOFF.en} Madrid time, ${OVER_LIMIT_HOURS} hours for up to ${OVER_LIMIT_MAX_PAGES} pages), but if you need a large file faster than that, a surcharge of up to ${URGENCY_PCT}% may apply. I confirm it in writing before starting.</p>
      <p>The apostille is not something I can issue or include. It comes from the authority in the country that issued the document, and I translate it along with the document.</p>

      <h2>Three typical orders</h2>
      <p>A couple from Texas applying for the non-lucrative visa usually sends two FBI checks, two medical certificates and a marriage certificate, each with its apostille. Five documents for two adults is what the Spain Visa Family Pack covers, so the most they pay is €${pack("visa-family").price}. If the page count means the documents cost less individually, they pay that instead.</p>
      <p>A British retiree on the Costa Blanca exchanging a UK licence needs both sides of the photocard translated: ${eur("permiso-conducir")}, delivered the same day. If the traffic office also wants the DVLA record, the Driving Licence Pack covers both for €${pack("driving").price}.</p>
      <p>And a software developer with a 25-page digital nomad file pays €${filePrice(25)} for all of it, with one delivery date.</p>

      <h2>Getting your price today</h2>
      <p>Send the documents by <a href="https://wa.me/34685891214?text=Hi%20Elena%2C%20I%27d%20like%20a%20price%20for%20the%20sworn%20translation%20of%20my%20documents">WhatsApp</a> or upload them on the <a href="/en/documentos">documents page</a>, and tell me which consulate or office they are for. I work every day from 9:00 to 23:00 Madrid time and reply within 2 hours. Messages that arrive overnight are answered before 9:00, which usually means the quote is waiting when the US East Coast wakes up.</p>
    `,
    faq: [
      {
        q: "Do you charge per word?",
        a: `No. Standard certificates have a flat price per document (from €${MIN_PRICE}) and long documents are €${PRICE_PER_PAGE} per page with a €${MIN_DOC_PRICE} minimum. You get the closed price in writing before you pay.`,
      },
      {
        q: "Is translating the apostille charged separately?",
        a: `Not on fixed-price documents: the price covers the document and its apostille up to ${FIXED_PRICE_MAX_PAGES} pages. On per-page documents the apostille counts as one more page if it has to be translated.`,
      },
      {
        q: "Can I pay in dollars or pounds?",
        a: "Prices are charged in euros by card through Stripe. Any international card works, and your bank applies its exchange rate. The dollar figures in this article are approximate.",
      },
      {
        q: "Is Spanish into English more expensive than English into Spanish?",
        a: "No. The rate is the same in both directions.",
      },
      {
        q: "Is there a rush fee?",
        a: `Not for the standard turnaround: up to ${SAME_DAY_MAX_PAGES} pages are delivered the same day at no extra cost. A surcharge of up to ${URGENCY_PCT}% may apply only if you need a large file faster than standard, and I confirm it in writing first.`,
      },
    ],
  },
];

export function getAllPostsEn() {
  return postsEn.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function getPostEnBySlug(slug) {
  return postsEn.find((p) => p.slug === slug);
}
