// DRAFT - MCB Bank static contact page for PakListings (not yet placed).
// Place at: app/mcb-bank/page.tsx in the PakListings repo
// BEFORE placing, diff the layout/imports against the live PakListings bank
import BankComplaintGuide from '@/components/bank-complaint-guide'
// pages (Yelp red) and match that component usage and red palette
// (#D32323 / #A91D1D), as with the Askari Bank PakListings draft.
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (complaint channels and complaint
// number, Complaint Management Unit in Karachi, Banking Mohtasib escalation,
// SBP Sunwai portal, lost/stolen card blocking), while the LocalePak page is
// the helpline-first quick answer. Same verified facts, different wording,
// section order and FAQ set.
// Facts verified from mcb.com.pk only - see
// ~/workspace/bank-research/mcb-bank-research-2026-12-15.md:
// helpline 111-000-622 24/7, printed as (021 / 042) 111-000-622, from
// overseas +92-21-111-000-622, email info@mcb.com.pk, fax +92-21-32270037,
// Complaint Management Unit, Service Quality Division, 7th Floor, MCB Tower,
// I.I. Chundrigar Road, Karachi 74000, complaint channels call center
// 021-111-000-622 / branches / email / MCB Live app with a complaint number
// assigned on lodging, lost/stolen card call 021-111-000-622 immediately plus
// temporary block in MCB Live App, Consumer Helpdesk 042-35987979 secondary,
// official site https://www.mcb.com.pk.
// Banking Mohtasib / SBP Sunwai escalation same as prior bank pages.
// Do NOT print 0800-62272 (seen only on a Privilege quick-links page, not
// confirmed as a general toll-free helpline). Do NOT print branch/ATM counts
// (not verified from SBP in this run). Do NOT claim a complaint
// acknowledgement timeline (none stated in sources checked). Do NOT print
// founding years or ratings (not verified in this run).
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

// Static contact-information page for MCB Bank, written for people trying to
// complain, escalate, or block a card, plus every helpline. No database
// read/write, no Firestore - all contact details below are verified from the
// official MCB Bank website (mcb.com.pk) only. Eighth page in the
// one-bank-per-day sequence (after Meezan Bank, Bank Alfalah, Bank Al Habib,
// HBL, UBL, BOP and Askari Bank).

const TITLE = 'MCB Bank Complaints & Helpline 111-000-622 | Contact Number & Email'
const DESCRIPTION =
  'Complain to MCB Bank on 111-000-622 (24/7) or info@mcb.com.pk, get a complaint number, and escalate to the Banking Mohtasib if it stays unresolved.'
const CANONICAL = 'https://www.paklistings.com/mcb-bank'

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

const MCB_FAQS = [
  {
    question: 'How do I complain to MCB Bank?',
    answer:
      'Lodge your complaint through the MCB call center on 021-111-000-622, at an MCB branch, by email to info@mcb.com.pk, or through the MCB Live app. A complaint number is assigned when you lodge the complaint, so note it down for follow-up. Written complaints go to the Complaint Management Unit, Service Quality Division, 7th Floor, MCB Tower, I.I. Chundrigar Road, Karachi 74000.',
  },
  {
    question: 'What if MCB Bank does not resolve my complaint?',
    answer:
      'If your complaint stays unresolved, escalate it to the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk, or email info@bankingmohtasib.gov.pk. The Banking Mohtasib office is at 5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; telephone +92 21 99217334-38. You can also use the SBP Sunwai portal at sunwai.sbp.org.pk.',
  },
  {
    question: 'How do I block a lost or stolen MCB card?',
    answer:
      'Call 021-111-000-622 immediately to report a lost or stolen MCB card or a card dispute. You can also temporarily block your card in the MCB Live App. Never share your card PIN or OTP with anyone.',
  },
  {
    question: 'What is the MCB Bank helpline number?',
    answer:
      'The MCB Bank helpline is 111-000-622, available 24/7, also printed as (021 / 042) 111-000-622. From outside Pakistan, dial +92-21-111-000-622. The Consumer Helpdesk secondary number is 042-35987979.',
  },
  {
    question: 'What is the MCB Bank email address?',
    answer:
      'Email MCB Bank at info@mcb.com.pk for queries and complaints. The official fax number is +92-21-32270037.',
  },
  {
    question: 'Where is the MCB Bank Complaint Management Unit?',
    answer:
      'The Complaint Management Unit, Service Quality Division, is at 7th Floor, MCB Tower, I.I. Chundrigar Road, Karachi 74000.',
  },
]

const MCB_HELPLINES = [
  {
    service: 'Main helpline (24/7)',
    number: '111-000-622',
    href: 'tel:+9221111000622',
    note: 'Also (021 / 042) 111-000-622 - queries, cards & complaints',
  },
  {
    service: 'Complaints call center',
    number: '021-111-000-622',
    href: 'tel:+9221111000622',
    note: 'Complaint number assigned on lodging',
  },
  {
    service: 'From overseas',
    number: '+92-21-111-000-622',
    href: 'tel:+9221111000622',
    note: 'For callers outside Pakistan',
  },
  {
    service: 'Consumer Helpdesk',
    number: '042-35987979',
    href: 'tel:+924235987979',
    note: 'Secondary number, not the main helpline',
  },
  {
    service: 'Complaints email',
    number: 'info@mcb.com.pk',
    href: 'mailto:info@mcb.com.pk',
    note: 'Queries and complaints by email',
  },
  {
    service: 'Fax',
    number: '+92-21-32270037',
    href: 'tel:+922132270037',
    note: 'Official fax number',
  },
]

export default function McbBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/mcb-bank/#webpage',
        url: 'https://www.paklistings.com/mcb-bank',
        name: 'MCB Bank Complaints & Helpline 111-000-622 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.mcb.com.pk/#bank' },
        mainEntity: { '@id': 'https://www.mcb.com.pk/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.mcb.com.pk/#bank',
        name: 'MCB Bank',
        alternateName: 'MCB',
        description:
          'MCB Bank is a commercial bank in Pakistan with a 24/7 helpline on 111-000-622 and a Complaint Management Unit at MCB Tower, I.I. Chundrigar Road, Karachi.',
        url: 'https://www.mcb.com.pk',
        telephone: '+92-21-111-000-622',
        email: 'info@mcb.com.pk',
        faxNumber: '+92-21-32270037',
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'Complaint Management Unit, Service Quality Division, 7th Floor, MCB Tower, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          postalCode: '74000',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-000-622',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-42-35987979',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/mcb-bank/#faq',
        mainEntity: MCB_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/mcb-bank/#breadcrumb',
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
            name: 'MCB Bank',
            item: 'https://www.paklistings.com/mcb-bank',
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
              MCB Bank Complaints, Helpline &amp; Email
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to MCB Bank and get a complaint number,
              escalate to the Banking Mohtasib if it is not resolved, and
              block a lost card, plus every helpline number and email.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111000622"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-000-622
              </a>
              <a
                href="mailto:info@mcb.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email info@mcb.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-000-622, also printed as (021 / 042)
              111-000-622. From overseas, dial +92-21-111-000-622. The
              helpline is 24/7.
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
                Three ways to get an MCB Bank complaint heard: the bank, its
                Complaint Management Unit, and the Banking Mohtasib.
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
                    href="mailto:info@mcb.com.pk"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    info@mcb.com.pk
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Complaints can be lodged through the call center on{' '}
                  <a href="tel:+9221111000622" className="text-[#D32323] font-bold hover:underline">
                    021-111-000-622
                  </a>
                  , at MCB branches, by email, or through the MCB Live app.
                  A complaint number is assigned when you lodge one, so keep
                  it safe for follow-up.
                </p>
              </div>

              {/* Complaint Management Unit */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Write to the Complaint Unit
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Complaint Management Unit, Service Quality Division, 7th
                  Floor, MCB Tower, I.I. Chundrigar Road, Karachi 74000
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  This is the postal address MCB publishes for written
                  complaints. You can also fax on +92-21-32270037. Lost or
                  stolen card? Call 021-111-000-622 immediately, or
                  temporarily block the card in the MCB Live App.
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
                  - email info@bankingmohtasib.gov.pk, tel +92 21
                  99217334-38. SBP Sunwai portal:{' '}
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
                All MCB Bank Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need. The main helpline covers
                accounts, cards and complaints, 24/7.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {MCB_HELPLINES.map((line) => (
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
              Lost or stolen card, or a card dispute? Call 021-111-000-622
              immediately, or temporarily block the card in the MCB Live App.
              Never share your card PIN or OTP with anyone.
            </p>
          </div>
        </section>

        {/* COMPLAINT UNIT / FIND A BRANCH */}
        <section className="py-16 bg-white border-b border-[#FEE2E2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mx-auto mb-4">
                <Landmark className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Complaint Unit &amp; Branch Locator
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto leading-relaxed">
                Written complaints: Complaint Management Unit, Service
                Quality Division, 7th Floor, MCB Tower, I.I. Chundrigar Road,
                Karachi 74000. To visit in person, use the branch and ATM
                locator on the official MCB Bank website to find the nearest
                MCB branch or ATM.
              </p>
              <a
                href="https://www.mcb.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on mcb.com.pk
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
                Quick answers about MCB Bank complaints, escalation,
                helplines and email.
              </p>
            </div>
            <div className="space-y-4">
              {MCB_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official MCB
              Bank website (mcb.com.pk). This page is a contact-information
              guide published by PakListings and is not affiliated with MCB
              Bank. For official services, visit{' '}
              <a
                href="https://www.mcb.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                mcb.com.pk
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="MCB Bank" phone="111-000-622" email="info@mcb.com.pk" currentHref="/mcb-bank" />
      </main>
      <Footer />
    </>
  )
}
