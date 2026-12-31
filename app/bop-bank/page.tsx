// DRAFT — Bank of Punjab (BOP) static contact page for PakListings (not yet placed).
// Place at: ~/workspace/paklisitngs-live/app/bop-bank/page.tsx
// BEFORE placing, diff the layout/imports against
import BankComplaintGuide from '@/components/bank-complaint-guide'
// ~/workspace/paklisitngs-live/app/hbl-bank/page.tsx (live, Yelp red)
// and match that file's component usage and red palette (#D32323 / #A91D1D).
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (email, Complaint Management Unit,
// Banking Mohtasib escalation, SBP Sunwai portal), while the
// LocalePak page is the helpline-first quick answer. Same verified facts,
// different wording, section order and FAQ set.
// Facts verified from bop.com.pk only — see
// ~/workspace/bank-research/bop-bank-research-2026-12-09.md:
// helpline UAN 111-267-200, from abroad +92 21 111-267-200 or +92 42 111-267-200,
// complaints@bop.com.pk, RDA rda@bop.com.pk, Complaint Management Unit /
// head-office complaints 2nd Floor SQD, BOP Tower, 10-B Block E-II, Main
// Boulevard, Gulberg III, Lahore, head office BOP Tower Lahore 54660,
// 901 branches / 953 ATMs as at 31 Mar 2026 per the bank's quarterly report.
// Banking Mohtasib escalation per the official BOP Complaint page.
// Do NOT print "24/7" for BOP (not verified). Do NOT print the old Big City
// Plaza address (superseded). Do NOT print the old UAN 111-200-100. Do NOT
// claim a 2-working-day acknowledgement (BOP states none).
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.

import type { Metadata } from 'next'
import Link from 'next/link'
import {
  Building2,
  ExternalLink,
  Headphones,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldAlert,
} from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// Static contact-information page for The Bank of Punjab, written for people
// trying to complain, escalate, or block a card — plus every helpline. No
// database read/write, no Firestore — all contact details below are verified
// from the official BOP website (bop.com.pk) only. Sixth page in the
// one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, Bank Alfalah,
// live 2026-12-05, Bank Al Habib, live 2026-12-06/08, HBL, live 2026-12-07/08,
// and UBL, live on both sites 2026-12-08).

const TITLE = 'BOP Complaints & Helpline 111-267-200 | Contact Number & Email'
const DESCRIPTION =
  'Bank of Punjab helpline 111-267-200 (UAN). Complaints email complaints@bop.com.pk. Head office BOP Tower, Gulberg III, Lahore. Find branches near you.'
const CANONICAL = 'https://www.paklistings.com/bop-bank'

export function generateMetadata(): Metadata {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
      canonical: CANONICAL,
    },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: CANONICAL,
      siteName: 'PakListings',
      locale: 'en_PK',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: TITLE,
      description: DESCRIPTION,
    },
  }
}

const BOP_FAQS = [
  {
    question: 'How do I complain to Bank of Punjab?',
    answer:
      'Call the BOP Call Center on 111-267-200, email complaints@bop.com.pk, or write to the head office at 2nd Floor SQD, BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III, Lahore. You can also lodge a complaint through the e-complaint form on bop.com.pk.',
  },
  {
    question: 'What if Bank of Punjab does not resolve my complaint?',
    answer:
      'If your complaint stays unresolved beyond the bank’s defined timeline, escalate it to the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk, or email info@bankingmohtasib.gov.pk. The Banking Mohtasib office is at 5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; telephone +92 21 99217334-38. You can also use the SBP Sunwai portal at sunwai.sbp.org.pk.',
  },
  {
    question: 'How do I block a lost or stolen BOP card?',
    answer:
      'Call the BOP Call Center immediately on 111-267-200 (or +92 21 111-267-200 / +92 42 111-267-200 from abroad) to report the loss and block the card, or contact your branch during business hours. Never share your card PIN or OTP with anyone.',
  },
  {
    question: 'What is the Bank of Punjab helpline number?',
    answer:
      'The Bank of Punjab helpline (Call Center, UAN) is 111-267-200. Within Pakistan dial 111-267-200; from Lahore dial 042 111-267-200. From outside Pakistan, dial +92 21 111-267-200 or +92 42 111-267-200.',
  },
  {
    question: 'What is the Bank of Punjab email address?',
    answer:
      'For complaints and suggestions, email complaints@bop.com.pk. For Roshan Digital Account queries, email rda@bop.com.pk.',
  },
  {
    question: 'Where is the Bank of Punjab head office?',
    answer:
      'The Bank of Punjab is headquartered at BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III, Lahore – 54660, Pakistan.',
  },
]

const BOP_HELPLINES = [
  {
    service: 'Main helpline — Call Center (UAN)',
    number: '111-267-200',
    href: 'tel:+9242111267200',
    note: '042 111-267-200 — queries, cards & complaints',
  },
  {
    service: 'From abroad helpline',
    number: '+92 21 111-267-200',
    href: 'tel:+9221111267200',
    note: 'Also +92 42 111-267-200',
  },
  {
    service: 'Roshan Digital Account help',
    number: 'rda@bop.com.pk',
    href: 'mailto:rda@bop.com.pk',
    note: 'Email — RDA account queries',
  },
  {
    service: 'Complaints email',
    number: 'complaints@bop.com.pk',
    href: 'mailto:complaints@bop.com.pk',
    note: 'Complaints & suggestions',
  },
]

export default function BopBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/bop-bank/#webpage',
        url: 'https://www.paklistings.com/bop-bank',
        name: 'BOP Complaints & Helpline 111-267-200 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.bop.com.pk/#bank' },
        mainEntity: { '@id': 'https://www.bop.com.pk/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.bop.com.pk/#bank',
        name: 'The Bank of Punjab',
        alternateName: 'BOP',
        description:
          'The Bank of Punjab (BOP) is a public-sector scheduled bank headquartered in Lahore, established in 1989, with 901 branches and 953 ATMs in Pakistan.',
        url: 'https://www.bop.com.pk',
        telephone: '+92-42-111-267-200',
        email: 'complaints@bop.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'BOP Tower, 10-B, Block E-II, Main Boulevard, Gulberg III',
          addressLocality: 'Lahore',
          postalCode: '54660',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-42-111-267-200',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-267-200',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/bop-bank/#faq',
        mainEntity: BOP_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.paklistings.com/bop-bank/#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.paklistings.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'BOP Bank',
            item: 'https://www.paklistings.com/bop-bank',
          },
        ],
      },
    ],
  }

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="bg-[#F4F7FC] text-[#0F172A] font-sans pb-16">
        {/* HERO SECTION */}
        <section className="bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white py-16 sm:py-20 border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-[#D32323] mb-3">
              Complaints, Escalation &amp; Helpline
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              BOP Complaints, Helpline &amp; Contact Number
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to Bank of Punjab, escalate to the Banking
              Mohtasib if it is not resolved, block a lost card — plus every
              helpline number, email and the Lahore head office.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9242111267200"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-267-200
              </a>
              <a
                href="mailto:complaints@bop.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email complaints@bop.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-267-200. From abroad, dial +92 21
              111-267-200 or +92 42 111-267-200.
            </p>
          </div>
        </section>

        {/* COMPLAINTS & ESCALATION */}
        <section className="py-16 bg-white border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Complain &amp; Escalate
              </h2>
              <p className="mt-2 text-[#475569]">
                Three ways to get a Bank of Punjab complaint heard — the bank,
                its head office, and the Banking Mohtasib.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Complaint email */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  1. Email the Bank
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <a
                    href="mailto:complaints@bop.com.pk"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    complaints@bop.com.pk
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  For complaints and suggestions. You can also call the
                  helpline{' '}
                  <a href="tel:+9242111267200" className="text-[#D32323] font-bold hover:underline">
                    111-267-200
                  </a>{' '}
                  or lodge a complaint through the e-complaint form on
                  bop.com.pk. For Roshan Digital Account queries, email
                  rda@bop.com.pk.
                </p>
              </div>

              {/* Head office / Complaint Management Unit */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Write to Head Office
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  2nd Floor SQD, BOP Tower, 10-B, Block E-II, Main Boulevard,
                  Gulberg III, Lahore
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  BOP’s own complaint page directs written complaints and
                  suggestions to this head-office address — the same tower
                  that houses the Complaint Management Unit.
                </p>
              </div>

              {/* Banking Mohtasib */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  3. Escalate to Banking Mohtasib
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  If the bank does not properly redress your complaint, file
                  it with the Banking Mohtasib Pakistan.
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  <a
                    href="https://www.bankingmohtasib.gov.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    bankingmohtasib.gov.pk
                  </a>{' '}
                  — email info@bankingmohtasib.gov.pk, tel +92 21 99217334-38.
                  SBP Sunwai portal:{' '}
                  <a
                    href="https://sunwai.sbp.org.pk/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    sunwai.sbp.org.pk
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ALL HELPLINES TABLE */}
        <section className="py-16 bg-[#FDECEC] border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                All BOP Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need — the main UAN covers accounts,
                cards and complaints.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {BOP_HELPLINES.map((line) => (
                  <li
                    key={line.service}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-6 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Headphones className="w-5 h-5 text-[#D32323] shrink-0" />
                      <div>
                        <p className="font-bold text-[#0F172A] text-sm sm:text-base">
                          {line.service}
                        </p>
                        <p className="text-xs text-[#64748B]">{line.note}</p>
                      </div>
                    </div>
                    <a
                      href={line.href}
                      className="text-[#D32323] font-bold hover:underline text-sm sm:text-base sm:text-right"
                    >
                      {line.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-xs text-[#64748B] text-center max-w-2xl mx-auto leading-relaxed">
              The main helpline (111-267-200) is BOP’s published UAN for any
              query or complaint. Lost or stolen card? Call 111-267-200
              immediately to block the card.
            </p>
          </div>
        </section>

        {/* HEAD OFFICE / BRANCH NETWORK */}
        <section className="py-16 bg-white border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Head Office &amp; Branch Network
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Head office: BOP Tower, 10-B, Block E-II, Main Boulevard,
                Gulberg III, Lahore – 54660. BOP operates{' '}
                <strong>901 branches and 953 ATMs</strong> in Pakistan
                (bank quarterly report, 31 March 2026), including 210 Taqwa
                Islamic Banking branches.
              </p>
              <a
                href="https://www.bop.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on bop.com.pk
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-[#FDECEC] border-b border-[#FEE2E2]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-[#475569]">
                Quick answers about BOP complaints, escalation, helplines and
                email.
              </p>
            </div>
            <div className="space-y-4">
              {BOP_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="bg-white border border-[#FEE2E2] rounded-2xl p-6 shadow-sm"
                >
                  <h3 className="font-bold text-[#0F172A] text-base sm:text-lg">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-[#64748B] leading-relaxed text-center">
              Contact details on this page are taken from the official Bank
              of Punjab website (bop.com.pk). This page is a
              contact-information guide published by PakListings and is not
              affiliated with The Bank of Punjab. For official services,
              visit{' '}
              <a
                href="https://www.bop.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                bop.com.pk
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="Bank of Punjab" phone="111-267-200" email="complaints@bop.com.pk" currentHref="/bop-bank" />
      </main>
      <Footer />
    </>
  )
}
