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
  ShieldAlert,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// Static contact-information page for Bank Alfalah (Pakistan). No database
// read/write, no Firestore — all contact details below are verified from
// the official Bank Alfalah website (bankalfalah.com) only. This is the
// second page in a one-bank-per-day sequence (after /meezan-bank/).
// Angle differs from LocalePak by design (same keyword, different content):
// this page leads with complaints and escalation — the Complaint
// Management Unit, the 48-hour / 5-working-day complaint SLA, and the
// Banking Mohtasib / SBP Sunwai escalation routes. Do NOT add this page
// to sitemap.ts (owner order 2026-12-04) — the owner indexes each live
// link himself in Google Search Console.

export const metadata: Metadata = {
  title: 'Bank Alfalah Complaints & Helpline 111-225-111 | Contact Number & Email',
  description:
    'Bank Alfalah helpline 111-225-111 (24/7). Email contactus@bankalfalah.com. Head office, I.I. Chundrigar Road, Karachi. Find branches near you.',
  alternates: {
    canonical: 'https://www.paklistings.com/bank-alfalah/',
  },
  openGraph: {
    title: 'Bank Alfalah Complaints & Helpline 111-225-111 | Contact Number & Email',
    description:
      'Bank Alfalah helpline 111-225-111 (24/7). Email contactus@bankalfalah.com. Head office, I.I. Chundrigar Road, Karachi. Find branches near you.',
    url: 'https://www.paklistings.com/bank-alfalah/',
    siteName: 'PakListings',
    locale: 'en_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bank Alfalah Complaints & Helpline 111-225-111 | Contact Number & Email',
    description:
      'Bank Alfalah helpline 111-225-111 (24/7). Email contactus@bankalfalah.com. Head office, I.I. Chundrigar Road, Karachi. Find branches near you.',
  },
}

const FAQS = [
  {
    q: 'What is the Bank Alfalah helpline number?',
    a: 'The Bank Alfalah helpline (24/7 call centre) is 111-225-111 within Pakistan. From a mobile, dial 021 111-225-111 or 042 111-225-111; from outside Pakistan, dial +92 21 111-225-111. The call centre is available 24 hours a day, 7 days a week.',
  },
  {
    q: 'How do I complain to Bank Alfalah?',
    a: 'Call the 24/7 helpline on 111-225-111, or write to the Complaint Management Unit, 6th Floor, State Life (SLICO) Building, I.I. Chundrigar Road, Karachi. Fraud complaints are also reported through the 24/7 helpline. Bank Alfalah acknowledges complaints within 48 hours and gives a final response within 5 working days (longer only if the investigation needs more time).',
  },
  {
    q: 'What if Bank Alfalah does not resolve my complaint?',
    a: 'If the bank’s final response is unsatisfactory, or there is no response within 45 days, you can escalate to the Banking Mohtasib Pakistan (5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; info@bankingmohtasib.gov.pk) or to SBP Sunwai (https://sunwai.sbp.org.pk/).',
  },
  {
    q: 'What is the Bank Alfalah email address?',
    a: 'The general email address for Bank Alfalah is contactus@bankalfalah.com. Use it for general enquiries. For complaints, call the 24/7 helpline on 111-225-111 or contact the Complaint Management Unit at the address above.',
  },
  {
    q: 'What is the Bank Alfalah Alfa helpline number?',
    a: 'The Alfa (digital banking) helpline is 111-225-224 — dial 042 111-225-224. It is for help with the Alfa app and digital banking services. The Premier banking helpline is 111-225-226 and the American Express helpline is 111-226-111.',
  },
  {
    q: 'Where is the Bank Alfalah head office?',
    a: 'The Bank Alfalah head office is B.A. Building, I.I. Chundrigar Road, Karachi-74000, Pakistan.',
  },
  {
    q: 'How do I find a Bank Alfalah branch near me?',
    a: 'Bank Alfalah has 1,200+ branches in 250+ cities across Pakistan. Use the branch and ATM locator on the bank’s official website, bankalfalah.com, to find the nearest branch or ATM to your location.',
  },
]

const bankSchema = {
  '@context': 'https://schema.org',
  '@type': 'BankOrCreditUnion',
  name: 'Bank Alfalah',
  alternateName: 'Bank Alfalah Limited',
  description:
    'A commercial bank in Pakistan with 1,200+ branches in 250+ cities. 24/7 helpline 111-225-111.',
  url: 'https://www.bankalfalah.com',
  telephone: '+92-21-111-225-111',
  email: 'contactus@bankalfalah.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'B.A. Building, I.I. Chundrigar Road',
    addressLocality: 'Karachi',
    postalCode: '74000',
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

export default function BankAlfalahPage() {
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
                <li className="text-white">Bank Alfalah</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-200">
                <Headphones className="h-3.5 w-3.5" />
                24/7 Helpline
              </span>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
                Bank Alfalah Complaints, Helpline &amp; Contact Number
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                Bank Alfalah has 1,200+ branches in 250+ cities. Call the
                24/7 helpline{' '}
                <a
                  href="tel:+9221111225111"
                  className="font-bold text-white underline decoration-brand-400 underline-offset-2"
                >
                  111-225-111
                </a>{' '}
                for account help, cards and complaints — or email{' '}
                <a
                  href="mailto:contactus@bankalfalah.com"
                  className="font-bold text-white underline decoration-brand-400 underline-offset-2"
                >
                  contactus@bankalfalah.com
                </a>
                . Complaints are acknowledged within 48 hours, with a final
                response within 5 working days.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="tel:+9221111225111"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-950/30 transition-colors hover:bg-brand-600"
                >
                  <Phone className="h-4 w-4" />
                  Call 111-225-111
                </a>
                <a
                  href="mailto:contactus@bankalfalah.com"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" />
                  Email Bank Alfalah
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Complaints & escalation — the PakListings angle */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Complaints &amp; escalation
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              How to complain to Bank Alfalah
            </h2>
            <p className="mt-2 text-[#475569]">
              The fastest route is the 24/7 helpline. If that does not
              resolve it, write to the Complaint Management Unit — and if the
              bank’s answer is unsatisfactory, escalate outside the bank.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                1. Call the 24/7 helpline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                For account, card and complaint support, including fraud
                complaints.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#0F172A]">
                <a href="tel:+9221111225111" className="hover:text-brand-700">
                  111-225-111
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                From a mobile: 021 / 042 111-225-111. From abroad: +92 21
                111-225-111.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                2. Write to the Complaint Management Unit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                6th Floor, State Life (SLICO) Building, I.I. Chundrigar
                Road, Karachi.
              </p>
              <p className="mt-3 text-sm font-bold text-[#0F172A]">
                Acknowledged within 48 hours
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Final response within 5 working days — longer only if the
                investigation needs more time.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <ShieldAlert className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                3. Escalate if it is not resolved
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                If the bank’s final response is unsatisfactory, or there is
                no response within 45 days:
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                <strong className="text-[#0F172A]">
                  Banking Mohtasib Pakistan
                </strong>
                <br />
                5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi
                <br />
                <a
                  href="mailto:info@bankingmohtasib.gov.pk"
                  className="font-bold text-brand-700 hover:text-brand-600"
                >
                  info@bankingmohtasib.gov.pk
                </a>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Or{' '}
                <strong className="text-[#0F172A]">SBP Sunwai</strong>:{' '}
                <a
                  href="https://sunwai.sbp.org.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-brand-700 hover:text-brand-600"
                >
                  sunwai.sbp.org.pk
                </a>
              </p>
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
              Bank Alfalah contact numbers &amp; email
            </h2>
            <p className="mt-2 text-[#475569]">
              All numbers and the email below are from Bank Alfalah&rsquo;s
              official website (bankalfalah.com).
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
                <a href="tel:+9221111225111" className="hover:text-brand-700">
                  111-225-111
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                From a mobile: 021 / 042 111-225-111. From abroad: +92 21
                111-225-111.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Headphones className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#0F172A]">
                Alfa, Premier &amp; Amex helplines
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Alfa (digital banking):{' '}
                <a href="tel:+9242111225224" className="font-bold text-brand-700 hover:text-brand-600">
                  111-225-224
                </a>
                <br />
                Premier banking:{' '}
                <a href="tel:+9221111225226" className="font-bold text-brand-700 hover:text-brand-600">
                  111-225-226
                </a>
                <br />
                American Express:{' '}
                <a href="tel:+9221111226111" className="font-bold text-brand-700 hover:text-brand-600">
                  111-226-111
                </a>
                <br />
                Branchless banking:{' '}
                <a href="tel:+9221111225229" className="font-bold text-brand-700 hover:text-brand-600">
                  111-225-229
                </a>
                <br />
                BISP:{' '}
                <a href="tel:+9221111427111" className="font-bold text-brand-700 hover:text-brand-600">
                  111-427-111
                </a>
                <br />
                Platinum (toll-free):{' '}
                <a href="tel:080022225" className="font-bold text-brand-700 hover:text-brand-600">
                  0800-22225
                </a>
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
                General enquiries for Bank Alfalah.
              </p>
              <p className="mt-3 text-lg font-extrabold text-[#0F172A]">
                <a
                  href="mailto:contactus@bankalfalah.com"
                  className="break-all hover:text-brand-700"
                >
                  contactus@bankalfalah.com
                </a>
              </p>
              <p className="mt-1 text-sm text-slate-500">
                For complaints, call the 24/7 helpline or contact the
                Complaint Management Unit.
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
                B.A. Building, I.I. Chundrigar Road, Karachi-74000, Pakistan
              </p>
              <p className="mt-3 text-sm font-bold text-[#0F172A]">
                Bank Alfalah also has a presence in Afghanistan, Bangladesh,
                Bahrain and the UAE (representative office).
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
                1,200+ branches in 250+ cities across Pakistan.
              </p>
              <p className="mt-3 text-sm font-bold text-[#0F172A]">
                Use the branch &amp; ATM locator on bankalfalah.com to find
                the nearest branch.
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
                  href="https://www.bankalfalah.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-lg font-extrabold text-brand-700 hover:text-brand-600"
                >
                  bankalfalah.com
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
                  Bank Alfalah near me
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Find a Bank Alfalah branch near you
                </h2>
                <p className="mt-2 leading-relaxed text-[#475569]">
                  With 1,200+ branches in 250+ cities, there is usually a
                  Bank Alfalah branch close by. Use the branch and ATM
                  locator on the bank&rsquo;s official website to find the
                  nearest branch or ATM, its address and timings.
                </p>
              </div>
              <a
                href="https://www.bankalfalah.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-brand-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-colors hover:bg-brand-600"
              >
                <MapPin className="h-4 w-4" />
                Branch locator on bankalfalah.com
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
              Bank Alfalah helpline, complaints &amp; contact FAQs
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
            Contact details on this page are taken from Bank Alfalah&rsquo;s
            official website (bankalfalah.com). PakListings is not affiliated
            with Bank Alfalah; for account-specific help, contact the bank
            directly on its 24/7 helpline 111-225-111.
          </p>
        </section>
        <BankComplaintGuide bank="Bank Alfalah" phone="111-225-111" email="contactus@bankalfalah.com" currentHref="/bank-alfalah" />
      </main>

      <Footer />
    </div>
  )
}
