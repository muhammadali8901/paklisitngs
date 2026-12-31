// DRAFT — Bank Al Habib static contact page for PakListings (not yet placed).
// Place at: ~/workspace/paklisitngs-live/app/bank-al-habib/page.tsx
// BEFORE placing, diff the layout/imports against
import BankComplaintGuide from '@/components/bank-complaint-guide'
// ~/workspace/paklisitngs-live/app/meezan-bank/page.tsx (PL Meezan page)
// and match that file's component usage.
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (complaint email, Complaint Unit,
// SBP Sunwai), while the LocalePak page is the helpline-first quick
// answer. Same verified facts, different wording, section order and FAQ set.
// Facts verified from bankalhabib.com only — see
// ~/workspace/bank-research/bank-al-habib-research-2026-12-05.md,
// re-verified against bankalhabib.com search results 2026-12-05 evening.
// Do NOT add to sitemap.ts (user order 2026-12-04). Static page, no database.
// After deploy, give him both live links; he indexes them himself in GSC.
// SWIFT code BAHLPKKA deliberately OMITTED — not confirmed on bankalhabib.com.
// City count given as "550+ cities" — the bank's announcement says 556 in the
// title and 554 in the body, so no exact figure is printed. feedback@ is NOT
// presented as the complaints email (official Contact Us page: complaint@).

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

// Static contact-information page for Bank AL Habib, written for people
// trying to complain, escalate, or block a card — plus every helpline.
// No database read/write, no Firestore — all contact details below are
// verified from the official Bank AL Habib website (bankalhabib.com) only.
// Third page in the one-bank-per-day sequence (after Meezan Bank, live
// 2026-12-04, and Bank Alfalah, live 2026-12-05).

const TITLE = 'Bank Al Habib Complaints & Helpline 111-014-014 | Contact Number & Email'
const DESCRIPTION =
  'Bank Al Habib helpline 111-014-014 (24/7), toll-free 0800-00006. Email info@bankalhabib.com. Head office I.I. Chundrigar Road, Karachi. Find branches near you.'
const CANONICAL = 'https://www.paklistings.com/bank-al-habib'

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

const BANK_AL_HABIB_FAQS = [
  {
    question: 'How do I complain to Bank Al Habib?',
    answer:
      'Call the 24/7 helpline on 111-014-014 or the toll-free number 0800-00006, email complaint@bankalhabib.com, or write to the Unit Head, Customer Complaint Unit, 4th Floor, Plot 30-C, Khayaban-e-Shahbaz, DHA Phase VI, Karachi (tel (021) 35243570-71).',
  },
  {
    question: 'What if Bank Al Habib does not resolve my complaint?',
    answer:
      'You can escalate to the State Bank of Pakistan through Sunwai, the SBP customer complaint portal at sunwai.sbp.org.pk, available on the web and as a mobile app for Android and iOS. Sunwai is named on Bank Al Habib’s official Customer Complaint page.',
  },
  {
    question: 'How do I block a lost or stolen Bank Al Habib card?',
    answer:
      'Call the BAHL 24/7 Call Center immediately on 111-014-014 or the toll-free number 0800-00006 to report the loss and block the card, or contact your relationship branch during business hours.',
  },
  {
    question: 'What is the Bank Al Habib helpline number?',
    answer:
      'The Bank Al Habib helpline (UAN) is 111-014-014, available 24/7. Within Pakistan dial 111-014-014; from Karachi dial 021 111-014-014. From outside Pakistan, dial +92 21 111-014-014. The toll-free helpline is 0800-00006.',
  },
  {
    question: 'What is the Bank Al Habib email address?',
    answer:
      'For general enquiries and requests, email info@bankalhabib.com. For complaints, email complaint@bankalhabib.com.',
  },
  {
    question: 'Where is the Bank Al Habib head office?',
    answer:
      'Bank Al Habib’s head office (Principal Office) is 4th Floor, MacKinnon’s Building, I.I. Chundrigar Road, Karachi, Pakistan. The head office telephone is (021) 32412421 and the UAN is 111-786-110.',
  },
]

const ALL_HELPLINES = [
  {
    service: 'Main helpline (24/7)',
    number: '111-014-014',
    href: 'tel:+9221111014014',
    note: '021 111-014-014',
  },
  {
    service: 'Toll-free helpline',
    number: '0800-00006',
    href: 'tel:080000006',
    note: 'Cards & general help',
  },
  {
    service: 'International helpline',
    number: '+92 21 32446978',
    href: 'tel:+922132446978',
    note: 'From abroad',
  },
  {
    service: 'Credit cards helpline',
    number: '+92 21 32464283',
    href: 'tel:+922132464283',
    note: 'Also +92 21 32464285',
  },
  {
    service: 'Head office UAN',
    number: '111-786-110',
    href: 'tel:+9221111786110',
    note: 'Head office',
  },
  {
    service: 'Head office telephone',
    number: '(021) 32412421',
    href: 'tel:+922132412421',
    note: 'Head office',
  },
]

export default function BankAlHabibPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/bank-al-habib/#webpage',
        url: 'https://www.paklistings.com/bank-al-habib',
        name: 'Bank Al Habib Complaints & Helpline 111-014-014 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.bankalhabib.com/#bank' },
        mainEntity: { '@id': 'https://www.bankalhabib.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.bankalhabib.com/#bank',
        name: 'Bank AL Habib',
        alternateName: 'Bank Al Habib Limited',
        description:
          'Bank AL Habib is one of Pakistan’s oldest private banks, incorporated in October 1991, with 1,356 branches and sub-branches across 550+ cities in Pakistan.',
        url: 'https://www.bankalhabib.com',
        telephone: '+92-21-111-014-014',
        email: 'info@bankalhabib.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: "4th Floor, MacKinnon's Building, I.I. Chundrigar Road",
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-014-014',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-800-00006',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-32446978',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/bank-al-habib/#faq',
        mainEntity: BANK_AL_HABIB_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/bank-al-habib/#breadcrumb',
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
            name: 'Bank Al Habib',
            item: 'https://www.paklistings.com/bank-al-habib',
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
            <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-400 mb-3">
              Complaints, Escalation &amp; 24/7 Helpline
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              Bank Al Habib Complaints, Helpline &amp; Contact Number
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to Bank Al Habib, escalate to the State Bank
              if it is not resolved, block a lost card — plus every helpline
              number, email and the Karachi head office.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111014014"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-014-014 (24/7)
              </a>
              <a
                href="mailto:complaint@bankalhabib.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email complaint@bankalhabib.com
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-014-014. From abroad, dial +92 21
              111-014-014.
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
                Three ways to get a Bank Al Habib complaint heard — the
                bank, its Complaint Unit, and the State Bank.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Complaint email */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-[#D32323] flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  1. Email the Bank
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <a
                    href="mailto:complaint@bankalhabib.com"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    complaint@bankalhabib.com
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  For complaints. General enquiries go to{' '}
                  <a
                    href="mailto:info@bankalhabib.com"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    info@bankalhabib.com
                  </a>
                  . You can also call the 24/7 helpline{' '}
                  <a href="tel:+9221111014014" className="text-[#D32323] font-bold hover:underline">
                    111-014-014
                  </a>
                  .
                </p>
              </div>

              {/* Complaint Unit */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Complaint Unit
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Unit Head, Customer Complaint Unit, 4th Floor, Plot 30-C,
                  Khayaban-e-Shahbaz, DHA Phase VI, Karachi
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Telephone{' '}
                  <a href="tel:+922135243570" className="text-[#D32323] font-bold hover:underline">
                    (021) 35243570-71
                  </a>
                  .
                </p>
              </div>

              {/* SBP Sunwai */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-brand-50 text-[#D32323] flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  3. Escalate to SBP Sunwai
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  If the bank does not resolve your complaint, register it
                  on Sunwai, the State Bank of Pakistan’s customer complaint
                  portal.
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  <a
                    href="https://sunwai.sbp.org.pk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    sunwai.sbp.org.pk
                  </a>{' '}
                  — web and mobile app (Android &amp; iOS).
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
                All Bank Al Habib Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need — the main helpline covers
                accounts, cards and complaints, day or night.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {ALL_HELPLINES.map((line) => (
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
              The main helpline (111-014-014) is available 24 hours a day, 7
              days a week. Lost or stolen card? Call 111-014-014 or
              toll-free 0800-00006 immediately to block the card.
            </p>
          </div>
        </section>

        {/* HEAD OFFICE / BRANCH NETWORK */}
        <section className="py-16 bg-white border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-[#D32323] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Head Office &amp; Branch Network
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Head office: 4th Floor, MacKinnon’s Building, I.I.
                Chundrigar Road, Karachi — telephone (021) 32412421, UAN
                111-786-110. Bank Al Habib operates{' '}
                <strong>1,356 branches and sub-branches across 550+
                cities</strong> in Pakistan.
              </p>
              <a
                href="https://www.bankalhabib.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on bankalhabib.com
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
                Quick answers about Bank Al Habib complaints, escalation,
                helplines and email.
              </p>
            </div>
            <div className="space-y-4">
              {BANK_AL_HABIB_FAQS.map((faq) => (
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
              AL Habib website (bankalhabib.com). This page is a
              contact-information guide published by PakListings and is not
              affiliated with Bank AL Habib. For official services, visit{' '}
              <a
                href="https://www.bankalhabib.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                bankalhabib.com
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="Bank Al Habib" phone="111-014-014" email="complaint@bankalhabib.com" currentHref="/bank-al-habib" />
      </main>
      <Footer />
    </>
  )
}
