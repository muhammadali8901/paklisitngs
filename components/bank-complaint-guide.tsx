import Link from 'next/link'

const BANKS = [
  { name: 'Meezan Bank', href: '/meezan-bank' },
  { name: 'HBL', href: '/hbl-bank' },
  { name: 'UBL', href: '/ubl-bank' },
  { name: 'Bank Al Habib', href: '/bank-al-habib' },
  { name: 'Bank Alfalah', href: '/bank-alfalah' },
  { name: 'Bank of Punjab', href: '/bop-bank' },
  { name: 'Askari Bank', href: '/askari-bank' },
  { name: 'MCB Bank', href: '/mcb-bank' },
  { name: 'Allied Bank', href: '/allied-bank' },
]

export default function BankComplaintGuide({ bank, phone, email, currentHref }: { bank: string; phone: string; email: string; currentHref: string }) {
  const issues = [
    ['ATM cash not dispensed but amount deducted', `Note the ATM location, date, time and amount, keep any receipt or screenshot, and register the complaint on ${phone}. Ask for the complaint reference number before you end the call.`],
    ['Card blocked, lost or stolen', `Call ${phone} first so the card can be blocked or checked. Never share your PIN, OTP or password with anyone, including a caller who claims to be from the bank.`],
    ['Mobile app or internet banking issue', `Take a screenshot of the error without showing your password or OTP, note the time, and report it through ${phone} or ${email}. Keep the reference number for follow up.`],
    ['Money deducted or account blocked', `Write down the transaction date, amount and channel, keep your statement or screenshot ready, and lodge the complaint with ${bank}. Ask what document, if any, the bank needs from you.`],
    ['Complaint status check', `Use the reference number you were given and call ${phone} to ask for the current status. If you did not get a reference number, ask the bank to register the complaint again and share one.`],
  ]
  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">How to complain to {bank}, step by step</h2>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 list-decimal pl-5">
            <li>First complain to {bank} directly: call {phone} or email <a className="font-bold text-brand-700 hover:underline" href={`mailto:${email}`}>{email}</a>.</li>
            <li>Always take a complaint reference number and note the date, time and channel you used.</li>
            <li>Keep receipts, screenshots and statements ready. Never share your OTP, PIN or password. The bank will never ask for them.</li>
            <li>If {bank} does not resolve your complaint, or you are not satisfied with the reply, escalate to the Banking Mohtasib Pakistan or register it on the State Bank of Pakistan Sunwai portal at <a className="font-bold text-brand-700 hover:underline" href="https://sunwai.sbp.org.pk/" target="_blank" rel="noopener noreferrer">sunwai.sbp.org.pk</a>.</li>
          </ol>
          <p className="mt-4 text-xs text-slate-500">Contact details checked on 31 December 2026 from the official {bank} website.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {issues.map(([title, body]) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-900 text-sm">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
            </article>
          ))}
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Other bank complaint guides</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {BANKS.filter((b) => b.href !== currentHref).map((b) => (
              <Link key={b.href} href={b.href} prefetch={false} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:border-brand-500">{b.name} complaints and helpline</Link>
            ))}
            <Link href="/categories" prefetch={false} className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:border-brand-500">Browse categories</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
