export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Community Managers & Course Creators
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Stop Losing Members You Could Have Saved
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your Discord server and get instant visibility into engagement patterns.
          Spot at-risk members before they quietly disappear.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Tracking — $10/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. No credit card required to try.</p>

        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">87%</div>
            <div className="text-sm text-[#8b949e] mt-1">of churn is predictable 2 weeks out</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">3x</div>
            <div className="text-sm text-[#8b949e] mt-1">retention lift with early intervention</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
            <div className="text-2xl font-bold text-[#58a6ff]">5 min</div>
            <div className="text-sm text-[#8b949e] mt-1">setup via Discord OAuth</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$10</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Connect unlimited Discord servers',
              'At-risk member alerts & scoring',
              'Engagement trend dashboard',
              'Weekly health digest emails',
              'Historical data up to 90 days',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Discord server?',
              a: 'You authorize via Discord OAuth. We request read-only access to member and message activity — we never post or modify anything in your server.',
            },
            {
              q: 'What counts as an "at-risk" member?',
              a: 'Our algorithm flags members whose message frequency, reaction activity, and channel visits have dropped significantly compared to their personal baseline over the past 14 days.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Cancel from your billing portal at any time. Your access continues until the end of the billing period with no questions asked.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-sm text-[#8b949e] border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Discord Community Engagement Tracker. All rights reserved.
      </footer>
    </main>
  )
}
