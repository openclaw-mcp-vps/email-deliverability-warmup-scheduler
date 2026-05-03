export default function Page() {
  const faqs = [
    {
      q: 'How does email warmup work?',
      a: 'WarmupFlow gradually increases your daily sending volume over 4–8 weeks, exchanging emails between a network of real inboxes to build domain reputation before your outreach campaigns.'
    },
    {
      q: 'Which email providers are supported?',
      a: 'Any provider that supports SMTP/IMAP — Gmail, Outlook, Zoho, custom domains via Google Workspace, Microsoft 365, and more.'
    },
    {
      q: 'What happens after I subscribe?',
      a: 'You get instant access to the dashboard. Connect your mailboxes, set your warmup schedule, and the system handles everything automatically — no technical setup required.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Email Deliverability
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Warm Up Your Domain.<br />
          <span className="text-[#58a6ff]">Land in the Inbox.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automated warmup sequences that gradually increase sending volume, build sender reputation, and protect your cold outreach deliverability — on autopilot.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Warming Up — $15/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
          {[['10k+', 'Emails warmed'], ['98%', 'Inbox rate'], ['5 min', 'Setup time']].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-white">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Up to 10 mailboxes',
              'Automated daily warmup schedule',
              'Deliverability score dashboard',
              'Spam folder monitoring',
              'Reputation alerts & reports',
              'SMTP/IMAP compatible'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        © {new Date().getFullYear()} WarmupFlow. All rights reserved.
      </footer>
    </main>
  )
}
