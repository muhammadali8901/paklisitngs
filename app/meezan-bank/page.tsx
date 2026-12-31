import type { Metadata } from 'next'
import BankComplaintGuide from '@/components/bank-complaint-guide'
import Link from 'next/link'
import {
  Building2,
  Clock,
  ExternalLink,
  Globe,
  Headphones,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Meezan Bank Complaints & Helpline 111-331-331 | Contact Number & Email',
  description:
    'Meezan Bank helpline 111-331-331 (24/7) & 111-331-332. Email info@meezanbank.com. Head office Meezan House, Karachi. Find branches near you.',
  alternates: {
    canonical: 'https://www.paklistings.com/meezan-bank/',
  },
  openGraph: {
    title: 'Meezan Bank Complaints & Helpline 111-331-331 | Contact Number & Email',
    description:
      'Meezan Bank helpline 111-331-331 (24/7) & 111-331-332. Email info@meezanbank.com. Head office Meezan House, Karachi. Find branches near you.',
    url: 'https://www.paklistings.com/meezan-bank/',
    siteName: 'PakListings',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meezan Bank Complaints & Helpline 111-331-331 | Contact Number & Email',
    description:
      'Meezan Bank helpline 111-331-331 (24/7) & 111-331-332. Email info@meezanbank.com. Head office Meezan House, Karachi. Find branches near you.',
  },
}

const FAQS = [
  {
    q: 'What is the Meezan Bank helpline number?',
    a: 'The Meezan Bank helpline (24/7 call centre) is 111-331-331 within Pakistan, and 111-331-332 is the second UAN line. From outside Pakistan, dial +92 21 111-331-331. The call centre is available 24 hours a day, 7 days a week.',
  },
  {
    q: 'What is the Meezan Bank email address?',
    a: 'The general email address for Meezan Bank is info@meezanbank.com. Use it for general enquiries. For complaints, call the 24/7 helpline on 111-331-331 or contact the Customer Care Unit at the head office.',
  },
  {
    q: 'Where is the Meezan Bank head office?',
    a: 'The Meezan Bank head office is Meezan House, C-25, Estate Avenue, SITE, Karachi, Sindh 75730, Pakistan. The head office PABX numbers are +92 21 38103500 and +92 21 37133500.',
  },
  {
    q: 'How do I find a Meezan Bank branch near me?',
    a: 'Meezan Bank has 1000+ branches in 320+ cities across Pakistan. Use the branch and ATM locator on the bank’s official website, meezanbank.com, to find the nearest branch or ATM to your location.',
  },
  {
    q: 'Does Meezan Bank offer WhatsApp Banking?',
    a: 'Yes. Meezan Bank WhatsApp Banking is available on 021-111-331-331 — the same number as the helpline. You can use it for banking services on WhatsApp without visiting a branch.',
  },
]

const bankSchema = {
  '@context': 'https://schema.org',
  '@type': 'BankOrCreditUnion',
  name: 'Meezan Bank',
  alternateName: 'Meezan Bank Limited',
  description:
    "Pakistan's first and largest Islamic bank, with 1000+ branches in 320+ cities. 24/7 helpline 111-331-331.",
  url: 'https://www.meezanbank.com',
  telephone: '+92-21-111-331-331',
  email: 'info@meezanbank.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Meezan House, C-25, Estate Avenue, SITE',
    addressLocality: 'Karachi',
    addressRegion: 'Sindh',
    postalCode: '75730',
    addressCountry: 'PK',
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
}

export default function MeezanBankPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bankSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#0F172A] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-brand-700/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-300">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white">Meezan Bank</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200">
                <Headphones className="h-3.5 w-3.5" />
                24/7 Helpline
              </span>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Meezan Bank Complaints, Helpline &amp; Contact Number
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Meezan Bank is Pakistan&rsquo;s first and largest Islamic bank,
                with 1000+ branches in 320+ cities. Call the 24/7 helpline{' '}
                <a
                  href="tel:+9221111331331"
                  className="font-bold text-white underline decoration-brand-400 underline-offset-2"
                >
                  111-331-331
                </a>{' '}
                for account help, cards, and complaints — or email{' '}
                <a
                  href="mailto:info@meezanbank.com"
                  className="font-bold text-white underline decoration-brand-400 underline-offset-2"
                >
                  info@meezanbank.com
                </a>
                .
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+9221111331331"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-950/30 transition-colors hover:bg-brand-600"
                >
                  <Phone className="h-4 w-4" />
                  Call 111-331-331
                </a>
                <a
                  href="mailto:info@meezanbank.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  Email Meezan Bank
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact details */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Contact details
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Meezan Bank contact numbers &amp; email
            </h2>
            <p className="mt-2 text-[#475569]">
              All numbers and the email below are from Meezan Bank&rsquo;s
              official website (meezanbank.com).
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                24/7 Helpline (Call Centre)
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Available round the clock for account, card and complaint
                support.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#0F172A]">
                <a href="tel:+9221111331331" className="hover:text-brand-700">
                  111-331-331
                </a>
                {' · '}
                <a href="tel:+9221111331332" className="hover:text-brand-700">
                  111-331-332
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                From abroad: +92 21 111-331-331 / +92 21 111-331-332
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Email address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                General enquiries for Meezan Bank.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#0F172A]">
                <a
                  href="mailto:info@meezanbank.com"
                  className="break-all hover:text-brand-700"
                >
                  info@meezanbank.com
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                For complaints, call the 24/7 helpline or contact the
                Customer Care Unit at the head office.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Head office
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Meezan House, C-25, Estate Avenue, SITE, Karachi, Sindh
                75730, Pakistan
              </p>
              <p className="mt-3 text-sm font-bold text-[#0F172A]">
                Head office PABX:{' '}
                <a href="tel:+922138103500" className="hover:text-brand-700">
                  +92 21 38103500
                </a>
                {', '}
                <a href="tel:+922137133500" className="hover:text-brand-700">
                  +92 21 37133500
                </a>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                WhatsApp Banking
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bank on WhatsApp without visiting a branch.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#0F172A]">
                021-111-331-331
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Same number as the helpline.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Branch network
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                1000+ branches in 320+ cities across Pakistan.
              </p>
              <p className="mt-3 text-sm font-bold text-[#0F172A]">
                Pakistan&rsquo;s first and largest Islamic bank.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Globe className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Official website
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Internet banking, mobile banking and the branch &amp; ATM
                locator are on the official website.
              </p>
              <p className="mt-3">
                <a
                  href="https://www.meezanbank.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-lg font-extrabold text-brand-700 hover:text-brand-600"
                >
                  meezanbank.com
                  <ExternalLink className="h-4 w-4" />
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* Find a branch near you */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700">
                  <Search className="h-3.5 w-3.5" />
                  Meezan Bank near me
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Find a Meezan Bank branch near you
                </h2>
                <p className="mt-2 leading-relaxed text-[#475569]">
                  With 1000+ branches in 320+ cities, there is usually a
                  Meezan Bank branch close by. Use the branch and ATM locator
                  on the bank&rsquo;s official website to find the nearest
                  branch or ATM, its address and timings.
                </p>
              </div>
              <a
                href="https://www.meezanbank.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-brand-600"
              >
                <MapPin className="h-4 w-4" />
                Branch locator on meezanbank.com
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Frequently asked questions
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Meezan Bank helpline &amp; contact FAQs
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-bold text-[#0F172A]">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
            <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Contact details on this page are taken from Meezan Bank&rsquo;s
            official website (meezanbank.com). PakListings is not affiliated
            with Meezan Bank; for account-specific help, contact the bank
            directly on its 24/7 helpline 111-331-331.
          </p>
        </section>
        <BankComplaintGuide bank="Meezan Bank" phone="111-331-331" email="info@meezanbank.com" currentHref="/meezan-bank" />
      </main>

      <Footer />
    </div>
  )
}
