// DRAFT — UBL (United Bank Limited) static contact page for PakListings (not yet placed).
// Place at: ~/workspace/paklisitngs-live/app/ubl-bank/page.tsx
// BEFORE placing, diff the layout/imports against
import BankComplaintGuide from '@/components/bank-complaint-guide'
// ~/workspace/paklisitngs-live/app/hbl-bank/page.tsx (live, Yelp red)
// and match that file's component usage and red palette (#D32323 / #A91D1D).
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (email, Complaint Management Unit,
// 2-working-day acknowledgement, Banking Mohtasib escalation), while the
// LocalePak page is the helpline-first quick answer. Same verified facts,
// different wording, section order and FAQ set.
// Facts verified from ubldigital.com only — see
// ~/workspace/bank-research/ubl-bank-research-2026-12-07.md:
// helpline 111-825-888 (24/7 Contact Center), international/AJK +92-21-32446949,
// Signature Priority 0800-99825, Remittance/OMNI 111-825-777,
// customer.services@ubl.com.pk (feedback + complaints), Complaint Management
// Unit 3rd Floor Plot 4-C Phase 5 Stadium Lane 1 Khayaban-e-Shamsheer DHA Karachi,
// Contact Center and Customer Care 1st Floor UBL Warehouse Building Mai Kolachi
// Road Karachi, head office UBL Tower I.I. Chundrigar Road Karachi 74000,
// 2,081 branches / 3,878 ATMs per SBP 30 Jun 2026. Banking Mohtasib escalation
// per the official UBL Consumer-Awareness page.
// Do NOT print +92-21-111-825-888 as the international number. Do NOT invent
// a separate complaints@ address. Do NOT print 1,933 branches.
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

// Static contact-information page for UBL, written for people trying to
// complain, escalate, or block a card — plus every helpline. No database
// read/write, no Firestore — all contact details below are verified from
// the official UBL website (ubldigital.com) only. Fifth page in the
// one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, Bank
// Alfalah, live 2026-12-05, Bank Al Habib, live on PakListings 2026-12-06,
// and HBL, live on PakListings 2026-12-07).

const TITLE = 'UBL Complaints & Helpline 111-825-888 | Contact Number & Email'
const DESCRIPTION =
  'UBL helpline 111-825-888 (24/7 contact center). Email customer.services@ubl.com.pk. Head office UBL Tower, Karachi. Find branches near you.'
const CANONICAL = 'https://www.paklistings.com/ubl-bank'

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

const UBL_FAQS = [
  {
    question: 'How do I complain to UBL?',
    answer:
      'Call the 24/7 Contact Center on 111-825-888, email customer.services@ubl.com.pk, lodge a complaint in the UBL Digital app (top-left icon, then Complaints), or write to the Manager, Complaint Management Unit, United Bank Limited, 3rd Floor, Plot No. 4-C, Phase 5, Stadium Lane No. 1, Khayaban-e-Shamsheer, DHA, Karachi. UBL acknowledges complaints with a reference number within 2 working days.',
  },
  {
    question: 'What if UBL does not resolve my complaint?',
    answer:
      'If your complaint is not properly redressed by UBL, you can escalate it to the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk, or email info@bankingmohtasib.gov.pk. The Banking Mohtasib office is at 5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; telephone +92 21 99217334-38.',
  },
  {
    question: 'How do I block a lost or stolen UBL card?',
    answer:
      'Call the UBL 24-hour Contact Center immediately on 111-825-888 (or +92 21 32446949 from abroad) to report the loss and block the card, or contact your branch during business hours.',
  },
  {
    question: 'What is the UBL helpline number?',
    answer:
      'The UBL helpline (24/7 Contact Center) is 111-825-888, available 24 hours a day, 7 days a week. Within Pakistan dial 111-825-888; from Karachi dial 021 111-825-888. From outside Pakistan, dial +92 21 32446949.',
  },
  {
    question: 'What is the UBL email address?',
    answer:
      'For general enquiries, feedback and complaints, email customer.services@ubl.com.pk. UBL publishes this one email address for all three.',
  },
  {
    question: 'Where is the UBL head office?',
    answer:
      'UBL’s head office is UBL Tower, I.I. Chundrigar Road, Karachi – 74000, Pakistan. Its registered office is separate: 13th Floor, UBL Building, Jinnah Avenue, Blue Area, Islamabad.',
  },
]

const UBL_HELPLINES = [
  {
    service: 'Main helpline — 24/7 Contact Center',
    number: '111-825-888',
    href: 'tel:+9221111825888',
    note: '021 111-825-888',
  },
  {
    service: 'International / Azad Kashmir helpline',
    number: '+92 21 32446949',
    href: 'tel:+922132446949',
    note: 'From abroad',
  },
  {
    service: 'Signature Priority Banking',
    number: '0800-99825',
    href: 'tel:080099825',
    note: 'Priority clients',
  },
  {
    service: 'Remittance & OMNI helpline',
    number: '111-825-777',
    href: 'tel:+9221111825777',
    note: 'Home remittance / branchless banking',
  },
  {
    service: 'UBL Funds helpline',
    number: '0800-00026',
    href: 'tel:080000026',
    note: 'Mon–Fri, 9am–9pm',
  },
]

export default function UblBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/ubl-bank/#webpage',
        url: 'https://www.paklistings.com/ubl-bank',
        name: 'UBL Complaints & Helpline 111-825-888 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://www.ubldigital.com/#bank' },
        mainEntity: { '@id': 'https://www.ubldigital.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://www.ubldigital.com/#bank',
        name: 'United Bank Limited',
        alternateName: 'UBL',
        description:
          'United Bank Limited (UBL) is one of Pakistan’s largest private-sector banks, established in 1959, with 2,081 branches and 3,878 ATMs in Pakistan.',
        url: 'https://www.ubldigital.com',
        telephone: '+92-21-111-825-888',
        email: 'customer.services@ubl.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'UBL Tower, I.I. Chundrigar Road',
          addressLocality: 'Karachi',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-111-825-888',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-21-32446949',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/ubl-bank/#faq',
        mainEntity: UBL_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/ubl-bank/#breadcrumb',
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
            name: 'UBL Bank',
            item: 'https://www.paklistings.com/ubl-bank',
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
              UBL Complaints, Helpline &amp; Contact Number
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to UBL, escalate to the Banking Mohtasib if it
              is not resolved, block a lost card — plus every helpline number,
              email and the Karachi head office.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9221111825888"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-825-888 (24/7)
              </a>
              <a
                href="mailto:customer.services@ubl.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email customer.services@ubl.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-825-888. From abroad, dial +92 21
              32446949.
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
                Three ways to get a UBL complaint heard — the bank, its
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
                    href="mailto:customer.services@ubl.com.pk"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    customer.services@ubl.com.pk
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  For feedback and complaints. UBL acknowledges complaints
                  with a reference number within 2 working days. You can
                  also call the 24/7 helpline{' '}
                  <a href="tel:+9221111825888" className="text-[#D32323] font-bold hover:underline">
                    111-825-888
                  </a>{' '}
                  or lodge a complaint in the UBL Digital app.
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
                  Manager, Complaint Management Unit, United Bank Limited,
                  3rd Floor, Plot No. 4-C, Phase 5, Stadium Lane No. 1,
                  Khayaban-e-Shamsheer, DHA, Karachi
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Write to the Unit for complaints that need a written
                  record. Letters can also go to Contact Center and Customer
                  Care, 1st Floor, UBL Warehouse Building, Mai Kolachi Road,
                  Karachi.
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
                All UBL Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need — the main helpline covers
                accounts, cards and complaints, day or night.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {UBL_HELPLINES.map((line) => (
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
              The main helpline (111-825-888) is available 24 hours a day, 7
              days a week. Lost or stolen card? Call 111-825-888 immediately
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
                Head office: UBL Tower, I.I. Chundrigar Road, Karachi – 74000.
                UBL operates <strong>2,081 branches and 3,878 ATMs</strong>{' '}
                in Pakistan (State Bank of Pakistan, 30 June 2026).
              </p>
              <a
                href="https://www.ubldigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on ubldigital.com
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
                Quick answers about UBL complaints, escalation, helplines and
                email.
              </p>
            </div>
            <div className="space-y-4">
              {UBL_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official UBL
              website (ubldigital.com). This page is a contact-information guide
              published by PakListings and is not affiliated with UBL. For
              official services, visit{' '}
              <a
                href="https://www.ubldigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                ubldigital.com
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="UBL" phone="111-825-888" email="customer.services@ubl.com.pk" currentHref="/ubl-bank" />
      </main>
      <Footer />
    </>
  )
}
