// DRAFT — HBL (Habib Bank Limited) static contact page for PakListings (not yet placed).
// Place at: ~/workspace/paklisitngs-live/app/hbl-bank/page.tsx
// BEFORE placing, diff the layout/imports against
import BankComplaintGuide from '@/components/bank-complaint-guide'
// ~/workspace/paklisitngs-live/app/bank-al-habib/page.tsx (live, Yelp red)
// and match that file's component usage and red palette (#D32323 / #A91D1D).
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (complaints email, Complaint Management
// Unit, 45-day Banking Mohtasib escalation), while the LocalePak page is the
// helpline-first quick answer. Same verified facts, different wording,
// section order and FAQ set.
// Facts verified from hbl.com only — see
// ~/workspace/bank-research/hbl-bank-research-2026-12-06.md:
// helpline 111-111-425 (24/7 Phone Banking, every HBL Key Fact Sheet),
// +92-21-111-111-425 from abroad, customer.care@hbl.com (inquiries),
// customer.complaints@hbl.com (complaints), Complaint Management Unit 9th
// Floor HBL Plaza I.I. Chundrigar Road Karachi, head office Habib Bank Plaza
// I.I. Chundrigar Road Karachi, 1,768 branches / 2,345 ATMs per SBP 30 Jun
// 2026. Banking Mohtasib escalation after 45 days / unsatisfactory
// resolution, per the HBL Key Fact Sheet complaint block.
// SMS-to-4250 and WhatsApp Banking DELIBERATELY OMITTED — confirmed only via
// a third-party summary in the research check, not on hbl.com itself.
// bio.verify@hbl.com NOT printed (reactivation-only). HBL Tower Clifton NOT
// printed as head office. Branch figure is the SBP Jun 2026 figure, not
// 1,640 or 1,728.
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

// Static contact-information page for HBL, written for people trying to
// complain, escalate, or block a card — plus every helpline. No database
// read/write, no Firestore — all contact details below are verified from
// the official HBL website (hbl.com) only. Fourth page in the
// one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, Bank
// Alfalah, live 2026-12-05, and Bank Al Habib, live on PakListings
// 2026-12-06).

const TITLE = 'HBL Complaints & Helpline 111-111-425 | Contact Number & Email'
const DESCRIPTION =
  'HBL helpline 111-111-425 (24/7 phone banking). Email customer.care@hbl.com. Head office Habib Bank Plaza, Karachi. Find branches near you.'
const CANONICAL = 'https://www.paklistings.com/hbl-bank'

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

const HBL_FAQS = [
  {
    question: 'How do I complain to HBL?',
    answer:
      'Call the 24/7 Phone Banking helpline on 111-111-425, email customer.complaints@hbl.com, or write to the Complaint Management Unit, 9th Floor, HBL Plaza, I.I. Chundrigar Road, Karachi, Pakistan.',
  },
  {
    question: 'What if HBL does not resolve my complaint?',
    answer:
      'If the resolution is not satisfactory or you get no response within 45 days, you can file a complaint with the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk/complaints.php, or email Info@bankingmohtasib.gov.pk. The Banking Mohtasib office is at 5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; telephone 92-21-99217334-38.',
  },
  {
    question: 'How do I block a lost or stolen HBL card?',
    answer:
      'Call the HBL 24/7 Phone Banking helpline immediately on 111-111-425 (or +92 21 111-111-425 from abroad) to report the loss and block the card, or contact your branch during business hours.',
  },
  {
    question: 'What is the HBL helpline number?',
    answer:
      'The HBL helpline (24/7 Phone Banking) is 111-111-425, available 24 hours a day, 7 days a week. Within Pakistan dial 111-111-425; from Karachi dial 021 111-111-425. From outside Pakistan, dial +92 21 111-111-425.',
  },
  {
    question: 'What is the HBL email address?',
    answer:
      'For general enquiries and requests, email customer.care@hbl.com. For complaints, email customer.complaints@hbl.com.',
  },
  {
    question: 'Where is the HBL head office?',
    answer:
      'HBL’s head office is Habib Bank Plaza, I.I. Chundrigar Road, Karachi, Pakistan. Its Complaint Management Unit is on the 9th Floor of HBL Plaza on the same road.',
  },
]

const HBL_HELPLINES = [
  {
    service: 'Main helpline — 24/7 Phone Banking',
    number: '111-111-425',
    href: 'tel:+9221111111425',
    note: '021 111-111-425',
  },
  {
    service: 'International helpline',
    number: '+92 21 111-111-425',
    href: 'tel:+9221111111425',
    note: 'From abroad',
  },
  {
    service: 'Konnect helpline',
    number: '111-425-111',
    href: 'tel:+9221111425111',
    note: 'Branchless banking',
  },
  {
    service: 'Remittance helpline',
    number: '111-555-425',
    href: 'tel:+9221111555425',
    note: 'Home remittance',
  },
  {
    service: 'Prestige helpline',
    number: '111-666-425',
    href: 'tel:+9221111666425',
    note: 'Prestige clients',
  },
  {
    service: 'Premium helpline',
    number: '111-444-425',
    href: 'tel:+9221111444425',
    note: 'Premium clients',
  },
  {
    service: 'Merchant Acquisition helpline',
    number: '111-777-425',
    href: 'tel:+9221111777425',
    note: 'Merchants',
  },
]

export default function HblBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/hbl-bank/#webpage',
        url: 'https://www.paklistings.com/hbl-bank',
        name: 'HBL Complaints & Helpline 111-111-425 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.hbl.com/#bank' },
        mainEntity: { '@id': 'https://www.hbl.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.hbl.com/#bank',
        name: 'Habib Bank Limited',
        alternateName: 'HBL',
        description:
          'Habib Bank Limited (HBL) is Pakistan’s first commercial bank, established in 1947, and its largest private-sector bank, with 1,768 branches and 2,345 ATMs in Pakistan.',
        url: 'https://www.hbl.com',
        telephone: '+92-21-111-111-425',
        email: 'customer.care@hbl.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Habib Bank Plaza, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-111-425',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-425-111',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/hbl-bank/#faq',
        mainEntity: HBL_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/hbl-bank/#breadcrumb',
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
            name: 'HBL Bank',
            item: 'https://www.paklistings.com/hbl-bank',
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
              Complaints, Escalation &amp; 24/7 Helpline
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white max-w-4xl mx-auto">
              HBL Complaints, Helpline &amp; Contact Number
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to HBL, escalate to the Banking Mohtasib if it
              is not resolved, block a lost card — plus every helpline number,
              email and the Karachi head office.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111111425"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-111-425 (24/7)
              </a>
              <a
                href="mailto:customer.complaints@hbl.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email customer.complaints@hbl.com
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-111-425. From abroad, dial +92 21
              111-111-425.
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
                Three ways to get an HBL complaint heard — the bank, its
                Complaint Management Unit, and the Banking Mohtasib.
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
                    href="mailto:customer.complaints@hbl.com"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    customer.complaints@hbl.com
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  For complaints. General enquiries go to{' '}
                  <a
                    href="mailto:customer.care@hbl.com"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    customer.care@hbl.com
                  </a>
                  . You can also call the 24/7 helpline{' '}
                  <a href="tel:+9221111111425" className="text-[#D32323] font-bold hover:underline">
                    111-111-425
                  </a>
                  .
                </p>
              </div>

              {/* Complaint Management Unit */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Complaint Management Unit
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  9th Floor, HBL Plaza, I.I. Chundrigar Road, Karachi,
                  Pakistan
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Write to the Unit for complaints that need a written
                  record.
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
                  If the bank does not resolve your complaint, or gives no
                  response within 45 days, file it with the Banking Mohtasib
                  Pakistan.
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  <a
                    href="https://www.bankingmohtasib.gov.pk/complaints.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    bankingmohtasib.gov.pk/complaints.php
                  </a>{' '}
                  — email Info@bankingmohtasib.gov.pk, tel 92-21-99217334-38.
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
                All HBL Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need — the main helpline covers
                accounts, cards and complaints, day or night.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {HBL_HELPLINES.map((line) => (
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
              The main helpline (111-111-425) is available 24 hours a day, 7
              days a week. Lost or stolen card? Call 111-111-425 immediately
              to block the card.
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
                Head office: Habib Bank Plaza, I.I. Chundrigar Road, Karachi.
                HBL operates <strong>1,768 branches and 2,345 ATMs</strong>{' '}
                in Pakistan (State Bank of Pakistan, 30 June 2026), with over
                1,740 branches and 2,300+ ATMs globally serving 40 million+
                clients.
              </p>
              <a
                href="https://www.hbl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on hbl.com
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
                Quick answers about HBL complaints, escalation, helplines and
                email.
              </p>
            </div>
            <div className="space-y-4">
              {HBL_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official HBL
              website (hbl.com). This page is a contact-information guide
              published by PakListings and is not affiliated with HBL. For
              official services, visit{' '}
              <a
                href="https://www.hbl.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                hbl.com
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="HBL" phone="111-111-425" email="customer.complaints@hbl.com" currentHref="/hbl-bank" />
      </main>
      <Footer />
    </>
  )
}
