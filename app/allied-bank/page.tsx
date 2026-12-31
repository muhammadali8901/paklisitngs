// DRAFT - Allied Bank static contact page for PakListings (not yet placed).
// Place at: app/allied-bank/page.tsx in the PakListings repo
// BEFORE placing, diff the layout/imports against the live PakListings bank
import BankComplaintGuide from '@/components/bank-complaint-guide'
// pages (Yelp red) and match that component usage and red palette
// (#D32323 / #A91D1D), as with the MCB Bank PakListings draft.
// QUEUE: prepared ahead of queue on 2026-12-16. MCB pages are built and HELD
// until LocalePak Askari is live; Allied goes after MCB, only on his order.
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (complaint channels and timelines,
// Complaint Management Division in Lahore, Banking Mohtasib escalation,
// SBP Sunwai portal, lost/stolen card blocking), while the LocalePak page is
// the helpline-first quick answer. Same verified facts, different wording,
// section order and FAQ set.
// Facts verified from abl.com only - see
// ~/workspace/bank-research/allied-bank-research-2026-12-16.md:
// helpline (042) 111-225-225 24/7 Allied Phone Banking, callback from 1222 in
// Pakistan, international +92-21-35301094, complaint email complaint@abl.com
// and cm@abl.com, fax +92-21-32331784, Complaint Management Division, Service
// Quality & Complaint Management, 2nd Floor, ABL Head Office, 3-4 Tipu Block,
// New Garden Town, Lahore, acknowledgement within 48 hours excluding Call
// Center complaints, resolution update 7 to 15 working days, interim response
// after 10 working days, fraud complaints final reply within 30 working days,
// lost/stolen card call 042-111-225-225 or +92-21-35301094 or block via myABL,
// myABL WhatsApp Banking 0300-1225225 with a monthly fee from 19 October 2026
// per Schedule of Charges, official site https://www.abl.com.
// Banking Mohtasib / SBP Sunwai escalation as published on abl.com.
// Do NOT print 0800-22522 (seen once on a guide article, not confirmed).
// Do NOT print complaints@abl.com plural (llms.txt only, conflicts with
// official PDFs). Do NOT print info@abl.com.pk (only in a 2021 PDF).
// Do NOT print branch/ATM counts, founding years or ratings (not verified).
// Do NOT print the Karachi M.W. Tower complaint address (conflicts with the
// Lahore Head Office address on the current complaint process page).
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

// Static contact-information page for Allied Bank, written for people trying
// to complain, escalate, or block a card, plus every helpline. No database
// read/write, no Firestore - all contact details below are verified from the
// official Allied Bank website (abl.com) only. Ninth page in the
// one-bank-per-day sequence (after Meezan Bank, Bank Alfalah, Bank Al Habib,
// HBL, UBL, BOP, Askari Bank and MCB Bank).

const TITLE =
  'Allied Bank Complaints & Helpline 042-111-225-225 | Contact Number & Email'
const DESCRIPTION =
  'Complain to Allied Bank on (042) 111-225-225 (24/7) or complaint@abl.com, acknowledgement in 48 hours, and escalate to the Banking Mohtasib if it stays unresolved.'
const CANONICAL = 'https://www.paklistings.com/allied-bank'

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

const ALLIED_FAQS = [
  {
    question: 'How do I complain to Allied Bank?',
    answer:
      'Call Allied Phone Banking on (042) 111-225-225 any time, email complaint@abl.com or cm@abl.com, lodge the complaint online via abl.com, drop it in the Complaint & Suggestion Box at an Allied Bank branch, or write to the Complaint Management Division, Service Quality & Complaint Management, 2nd Floor, ABL Head Office, 3-4 Tipu Block, New Garden Town, Lahore, Pakistan. Include your full name, mailing address and telephone number, CNIC or account or card number, branch name and any supporting documents.',
  },
  {
    question: 'How long does Allied Bank take to answer a complaint?',
    answer:
      'Allied Bank publishes acknowledgement within 48 hours, excluding Call Center complaints, a resolution update within 7 to 15 working days depending on the nature of the complaint, and an interim response after 10 working days if further investigation is needed. Fraud-related complaints get a final reply within 30 working days.',
  },
  {
    question: 'What if Allied Bank does not resolve my complaint?',
    answer:
      'If your complaint stays unresolved, escalate it to the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk. The Banking Mohtasib office is at Shaheen Complex, M.R. Kiyani Road, Karachi; telephone +92-21-99217334-38. You can also use the State Bank of Pakistan Sunwai portal at sunwai.sbp.org.pk.',
  },
  {
    question: 'How do I block a lost or stolen Allied Bank card?',
    answer:
      'Call the Allied Contact Center immediately on 042-111-225-225 within Pakistan, or +92-21-35301094 from outside Pakistan. You can also block your card instantly through myABL Digital Banking. Never share your card PIN or OTP with anyone.',
  },
  {
    question: 'What is the Allied Bank helpline number?',
    answer:
      'The Allied Bank helpline is (042) 111-225-225, Allied Phone Banking, available 24/7. International callers dial +92-21-35301094. In Pakistan, Allied Phone Banking may contact customers from the number 1222, and myABL WhatsApp Banking works only on 0300-1225225.',
  },
  {
    question: 'What is the Allied Bank email address?',
    answer:
      'Email Allied Bank complaints to complaint@abl.com or cm@abl.com. The official fax number is +92-21-32331784.',
  },
  {
    question: 'Where is the Allied Bank Complaint Management Division?',
    answer:
      'The Complaint Management Division, Service Quality & Complaint Management, is at 2nd Floor, ABL Head Office, 3-4 Tipu Block, New Garden Town, Lahore, Pakistan.',
  },
]

const ALLIED_HELPLINES = [
  {
    service: 'Main helpline (24/7)',
    number: '(042) 111-225-225',
    href: 'tel:+9242111225225',
    note: 'Allied Phone Banking - queries, cards & complaints',
  },
  {
    service: 'International callers',
    number: '+92-21-35301094',
    href: 'tel:+922135301094',
    note: 'For callers outside Pakistan',
  },
  {
    service: 'Complaints email',
    number: 'complaint@abl.com',
    href: 'mailto:complaint@abl.com',
    note: 'Also cm@abl.com - acknowledgement within 48 hours',
  },
  {
    service: 'myABL WhatsApp Banking',
    number: '0300-1225225',
    href: 'tel:+923001225225',
    note: 'Only official WhatsApp number, fee per Schedule of Charges',
  },
  {
    service: 'Callback number',
    number: '1222',
    href: 'tel:1222',
    note: 'Allied Phone Banking may contact you from this number',
  },
  {
    service: 'Fax',
    number: '+92-21-32331784',
    href: 'tel:+922132331784',
    note: 'Official fax number',
  },
]

export default function AlliedBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/allied-bank/#webpage',
        url: 'https://www.paklistings.com/allied-bank',
        name: 'Allied Bank Complaints & Helpline 042-111-225-225 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.abl.com/#bank' },
        mainEntity: { '@id': 'https://www.abl.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.abl.com/#bank',
        name: 'Allied Bank',
        alternateName: 'ABL',
        description:
          'Allied Bank is a commercial bank in Pakistan with a 24/7 helpline on (042) 111-225-225 and a Complaint Management Division at ABL Head Office, 3-4 Tipu Block, New Garden Town, Lahore.',
        url: 'https://www.abl.com',
        telephone: '+92-42-111-225-225',
        email: 'complaint@abl.com',
        faxNumber: '+92-21-32331784',
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Complaint Management Division, Service Quality & Complaint Management, 2nd Floor, ABL Head Office, 3-4 Tipu Block, New Garden Town',
          addressLocality: 'Lahore',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-42-111-225-225',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-35301094',
            contactType: 'customer service',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/allied-bank/#faq',
        mainEntity: ALLIED_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/allied-bank/#breadcrumb',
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
            name: 'Allied Bank',
            item: 'https://www.paklistings.com/allied-bank',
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
              Allied Bank Complaints, Helpline &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to Allied Bank and how long an answer takes,
              escalate to the Banking Mohtasib if it is not resolved, and
              block a lost card, plus every helpline number and email.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9242111225225"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 042-111-225-225
              </a>
              <a
                href="mailto:complaint@abl.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email complaint@abl.com
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial (042) 111-225-225, 24/7. From overseas,
              dial +92-21-35301094. Allied Phone Banking may contact you
              from 1222.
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
                Three ways to get an Allied Bank complaint heard: the bank,
                its Complaint Management Division, and the Banking
                Mohtasib.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Lodge a complaint */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  1. Lodge a Complaint
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  <a
                    href="mailto:complaint@abl.com"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    complaint@abl.com
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Complaints can be lodged on Allied Phone Banking at{' '}
                  <a href="tel:+9242111225225" className="text-[#D32323] font-bold hover:underline">
                    (042) 111-225-225
                  </a>
                  , by email to complaint@abl.com or cm@abl.com, online via
                  abl.com, or in the Complaint &amp; Suggestion Box at an
                  Allied Bank branch. Include your full name, mailing
                  address and telephone number, CNIC or account or card
                  number, branch name and supporting documents.
                  Acknowledgement comes within 48 hours, excluding Call
                  Center complaints, with a resolution update within 7 to
                  15 working days.
                </p>
              </div>

              {/* Complaint Management Division */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Write to the Complaint Division
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Complaint Management Division, Service Quality &amp;
                  Complaint Management, 2nd Floor, ABL Head Office, 3-4
                  Tipu Block, New Garden Town, Lahore, Pakistan
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  This is the postal address Allied Bank publishes for
                  written complaints. You can also fax on +92-21-32331784.
                  Fraud-related complaints get a final reply within 30
                  working days. Lost or stolen card? Call 042-111-225-225
                  immediately, or block the card through myABL Digital
                  Banking.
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
                  If the bank does not properly redress your complaint,
                  file it with the Banking Mohtasib Pakistan.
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
                  - Shaheen Complex, M.R. Kiyani Road, Karachi, tel
                  +92-21-99217334-38. SBP Sunwai portal:{' '}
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
                All Allied Bank Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need. The main helpline covers
                accounts, cards and complaints, 24/7.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {ALLIED_HELPLINES.map((line) => (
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
              <ShieldAlert className="w-4 h-4 inline-block mr-1 align-text-bottom" />
              Lost or stolen card? Call 042-111-225-225 immediately, or
              block the card through myABL Digital Banking. Never share
              your card PIN or OTP with anyone.
            </p>
          </div>
        </section>

        {/* COMPLAINT DIVISION / FIND A BRANCH */}
        <section className="py-16 bg-white border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Complaint Division &amp; Branch Locator
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Written complaints: Complaint Management Division, Service
                Quality &amp; Complaint Management, 2nd Floor, ABL Head
                Office, 3-4 Tipu Block, New Garden Town, Lahore, Pakistan.
                To visit in person, use the official Allied Bank website or
                myABL Digital Banking to find the nearest Allied Bank
                branch or ATM.
              </p>
              <a
                href="https://www.abl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on abl.com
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
                Quick answers about Allied Bank complaints, escalation,
                helplines and email.
              </p>
            </div>
            <div className="space-y-4">
              {ALLIED_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official
              Allied Bank website (abl.com). This page is a
              contact-information guide published by PakListings and is not
              affiliated with Allied Bank. For official services, visit{' '}
              <a
                href="https://www.abl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                abl.com
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="Allied Bank" phone="111-225-225" email="complaint@abl.com" currentHref="/allied-bank" />
      </main>
      <Footer />
    </>
  )
}
