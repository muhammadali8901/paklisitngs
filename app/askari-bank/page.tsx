// DRAFT - Askari Bank static contact page for PakListings (not yet placed).
// Place at: ~/workspace/paklisitngs-live/app/askari-bank/page.tsx
// BEFORE placing, diff the layout/imports against
import BankComplaintGuide from '@/components/bank-complaint-guide'
// ~/workspace/paklisitngs-live/app/hbl-bank/page.tsx (live, Yelp red)
// and match that file's component usage and red palette (#D32323 / #A91D1D).
// DIFFERENT ANGLE from the LocalePak version (standing rule: same keyword on
// both directories gets different content + a different angle): this page
// leads with complaints & escalation (Complaints Unit, Karachi CBD
// department, Banking Mohtasib escalation, SBP Sunwai portal, ATM
// complaints), while the LocalePak page is the helpline-first quick answer.
// Same verified facts, different wording, section order and FAQ set.
// Facts verified from askaribank.com only - see
// ~/workspace/bank-research/askari-bank-research-2026-12-09.md:
// helpline UAN 051-111-000-787 (24/7), from abroad +92-51-111-000-787 or
// +92-51-5552014, Ascend toll free 0800-00078, complaints emails
// support@askaribank.com.pk / customerservices@askaribank.com.pk, Complaints
// Unit 1st Floor Head Office Plot No. 18 NPT Building F-8 Markaz Islamabad,
// CBD Complaint Department 3rd Floor SB-08 Block 13-B KDA Scheme-24 Main
// University Road Gulshan-e-Iqbal Karachi, head office NPT Building F-8
// Markaz Islamabad, registered office AWT Plaza The Mall Rawalpindi 46000,
// 721 branches / 884 ATMs as at 30 Jun 2026 per SBP.
// Banking Mohtasib escalation per the official Askari Contact page context.
// Do NOT print 051-8092000 / 051-8101000 as a helpline (office switchboards).
// Do NOT use the 803 branches / 974 ATMs figures (third-party locator
// summary, conflicts with SBP). Do NOT claim a complaint acknowledgement
// timeline (Askari states none). Do NOT print named individuals' personal
// emails/phones from the ATM complaints table.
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

// Static contact-information page for Askari Bank Limited, written for people
// trying to complain, escalate, or block a card - plus every helpline. No
// database read/write, no Firestore - all contact details below are verified
// from the official Askari Bank website (askaribank.com) only. Seventh page
// in the one-bank-per-day sequence (after Meezan Bank, live 2026-12-04, Bank
// Alfalah, live 2026-12-05, Bank Al Habib, live 2026-12-06/08, HBL, live
// 2026-12-07/08, UBL, live on both sites 2026-12-08, and BOP, live on both
// sites 2026-12-09).

const TITLE = 'Askari Bank Complaints & Helpline 111-000-787 | Contact Number & Email'
const DESCRIPTION =
  'Askari Bank helpline 051-111-000-787 (UAN, 24/7). Complaints email support@askaribank.com.pk. Head office NPT Building, F-8 Markaz, Islamabad. Find branches near you.'
const CANONICAL = 'https://www.paklistings.com/askari-bank'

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

const ASKARI_FAQS = [
  {
    question: 'How do I complain to Askari Bank?',
    answer:
      'Call the Askari Bank Contact Centre on 051-111-000-787 (24/7), email support@askaribank.com.pk or customerservices@askaribank.com.pk, or write to the Manager Complaints Unit, 1st Floor, Head Office, Plot No. 18, NPT Building, F-8 Markaz, Islamabad. You can also submit a complaint through the online complaint form on askaribank.com.',
  },
  {
    question: 'What if Askari Bank does not resolve my complaint?',
    answer:
      'If your complaint stays unresolved, escalate it to the Banking Mohtasib Pakistan at bankingmohtasib.gov.pk, or email info@bankingmohtasib.gov.pk. The Banking Mohtasib office is at 5th Floor, Shaheen Complex, M.R. Kiyani Road, Karachi; telephone +92 21 99217334-38. You can also use the SBP Sunwai portal at sunwai.sbp.org.pk.',
  },
  {
    question: 'How do I block a lost or stolen Askari card?',
    answer:
      'Call the Askari Bank helpline immediately on 051-111-000-787 (or +92-51-111-000-787 from abroad) to report the loss and block the card, or contact your branch during business hours. Never share your card PIN or OTP with anyone.',
  },
  {
    question: 'What is the Askari Bank helpline number?',
    answer:
      'The Askari Bank helpline (Contact Centre, UAN) is 051-111-000-787, available 24/7. Within Pakistan dial 111-000-787. From outside Pakistan, dial +92-51-111-000-787 or +92-51-5552014. Ascend Priority customers can call toll free on 0800-00078.',
  },
  {
    question: 'What is the Askari Bank email address?',
    answer:
      'For complaints and suggestions, email support@askaribank.com.pk or customerservices@askaribank.com.pk. For ATM complaints, email ATMSWITCH@askaribank.com.pk.',
  },
  {
    question: 'Where is the Askari Bank head office?',
    answer:
      'The Askari Bank head office is at Third Floor, Plot No. 18, NPT Building, F-8 Markaz, Islamabad. Its registered office is at AWT Plaza, The Mall, P.O. Box 1084, Rawalpindi – 46000.',
  },
]

const ASKARI_HELPLINES = [
  {
    service: 'Main helpline - Contact Centre (UAN, 24/7)',
    number: '051-111-000-787',
    href: 'tel:+9251111000787',
    note: '111-000-787 - queries, cards & complaints',
  },
  {
    service: 'From abroad helpline',
    number: '+92-51-111-000-787',
    href: 'tel:+9251111000787',
    note: 'Also +92-51-5552014',
  },
  {
    service: 'Ascend Priority (toll free)',
    number: '0800-00078',
    href: 'tel:080000078',
    note: 'Toll free, 24/7 - Ascend customers',
  },
  {
    service: 'Credit card desk',
    number: '051-2250141',
    href: 'tel:+92512250141',
    note: 'Also 051-2250554 / 051-2853300',
  },
  {
    service: 'ATM complaints',
    number: 'ATMSWITCH@askaribank.com.pk',
    href: 'mailto:ATMSWITCH@askaribank.com.pk',
    note: 'Email - ATM dispute resolution, 051-8101094',
  },
  {
    service: 'Complaints email',
    number: 'support@askaribank.com.pk',
    href: 'mailto:support@askaribank.com.pk',
    note: 'Also customerservices@askaribank.com.pk',
  },
]

export default function AskariBankPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.paklistings.com/askari-bank/#webpage',
        url: 'https://www.paklistings.com/askari-bank',
        name: 'Askari Bank Complaints & Helpline 111-000-787 | Contact Number & Email',
        description: DESCRIPTION,
        about: { '@id': 'https://askaribank.com/#bank' },
        mainEntity: { '@id': 'https://askaribank.com/#bank' },
      },
      {
        '@type': 'BankOrCreditUnion',
        '@id': 'https://askaribank.com/#bank',
        name: 'Askari Bank Limited',
        alternateName: 'Askari Bank',
        description:
          'Askari Bank Limited is a Pakistani commercial bank headquartered in Islamabad, established in 1991, with 721 branches and 884 ATMs in Pakistan.',
        url: 'https://askaribank.com',
        telephone: '+92-51-111-000-787',
        email: 'support@askaribank.com.pk',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Third Floor, Plot No. 18, NPT Building, F-8 Markaz',
          addressLocality: 'Islamabad',
          addressCountry: 'PK',
        },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+92-51-111-000-787',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+92-51-5552014',
            contactType: 'customer service',
            areaServed: 'PK',
            availableLanguage: ['en', 'ur'],
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.paklistings.com/askari-bank/#faq',
        mainEntity: ASKARI_FAQS.map((faq) => ({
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
        '@id': 'https://www.paklistings.com/askari-bank/#breadcrumb',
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
            name: 'Askari Bank',
            item: 'https://www.paklistings.com/askari-bank',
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
              Askari Bank Complaints, Helpline &amp; Contact Number
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              How to complain to Askari Bank, escalate to the Banking Mohtasib
              if it is not resolved, block a lost card - plus every helpline
              number, email and the Islamabad head office.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="tel:+9251111000787"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Phone className="w-5 h-5" />
                Call 111-000-787
              </a>
              <a
                href="mailto:support@askaribank.com.pk"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors border border-white/20 text-sm sm:text-base"
              >
                <Mail className="w-5 h-5" />
                Email support@askaribank.com.pk
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Within Pakistan dial 111-000-787. From abroad, dial +92-51-111-000-787
              or +92-51-5552014. Contact Centre is 24/7.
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
                Three ways to get an Askari Bank complaint heard - the bank,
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
                    href="mailto:support@askaribank.com.pk"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    support@askaribank.com.pk
                  </a>
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  For complaints and suggestions. Also{' '}
                  <a
                    href="mailto:customerservices@askaribank.com.pk"
                    className="text-[#D32323] font-bold hover:underline"
                  >
                    customerservices@askaribank.com.pk
                  </a>
                  . You can also call the helpline{' '}
                  <a href="tel:+9251111000787" className="text-[#D32323] font-bold hover:underline">
                    051-111-000-787
                  </a>{' '}
                  or lodge a complaint through the online complaint form on
                  askaribank.com.
                </p>
              </div>

              {/* Head office / Complaints Unit */}
              <div className="bg-[#F4F7FC] border border-[#FEE2E2] rounded-2xl p-8 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#FDECEC] text-[#D32323] flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#0F172A] text-lg">
                  2. Write to Head Office
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] leading-relaxed">
                  Manager Complaints Unit, 1st Floor, Head Office, Plot No.
                  18, NPT Building, F-8 Markaz, Islamabad
                </p>
                <p className="mt-2 text-xs text-[#64748B] leading-relaxed">
                  Askari Bank’s own contact page directs written complaints to
                  this head-office address. Karachi customers can also use the
                  CBD Complaint Department, 3rd Floor, SB-08, Block 13-B, KDA
                  Scheme – 24, Main University Road, Gulshan-e-Iqbal, Karachi.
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
                  - email info@bankingmohtasib.gov.pk, tel +92 21 99217334-38.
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
                All Askari Bank Helpline Numbers
              </h2>
              <p className="mt-2 text-[#475569]">
                Pick the number for your need - the main UAN covers accounts,
                cards and complaints, 24/7.
              </p>
            </div>
            <div className="max-w-3xl mx-auto bg-white border border-[#FEE2E2] rounded-2xl shadow-sm overflow-hidden">
              <ul className="divide-y divide-[#FEE2E2]">
                {ASKARI_HELPLINES.map((line) => (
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
              The main helpline (051-111-000-787) is Askari Bank’s published
              UAN for any query or complaint, 24/7. Lost or stolen card? Call
              051-111-000-787 immediately to block the card.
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
                Head office: Third Floor, Plot No. 18, NPT Building, F-8
                Markaz, Islamabad. Registered office: AWT Plaza, The Mall,
                Rawalpindi – 46000. Askari Bank operates{' '}
                <strong>721 branches and 884 ATMs</strong> in Pakistan
                (State Bank of Pakistan, 30 June 2026), including 378 Askari
                Ikhlas Islamic banking branches.
              </p>
              <a
                href="https://askaribank.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 bg-[#D32323] hover:bg-[#A91D1D] text-white font-bold rounded-xl transition-colors shadow-md text-sm sm:text-base"
              >
                <Building2 className="w-5 h-5" />
                Find Branches on askaribank.com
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
                Quick answers about Askari Bank complaints, escalation,
                helplines and email.
              </p>
            </div>
            <div className="space-y-4">
              {ASKARI_FAQS.map((faq) => (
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
              Contact details on this page are taken from the official Askari
              Bank website (askaribank.com). This page is a
              contact-information guide published by PakListings and is not
              affiliated with Askari Bank Limited. For official services,
              visit{' '}
              <a
                href="https://askaribank.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D32323] font-bold hover:underline"
              >
                askaribank.com
              </a>
              .
            </p>
          </div>
        </section>
        <BankComplaintGuide bank="Askari Bank" phone="111-000-787" email="customerservices@askaribank.com.pk" currentHref="/askari-bank" />
      </main>
      <Footer />
    </>
  )
}
