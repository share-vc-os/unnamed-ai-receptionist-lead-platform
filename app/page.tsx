export default function Page() {
  return (
    <div className="bg-white text-[#1F2937] font-sans">
      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#0A0A0A]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8" cy="8" r="4" fill="white" />
                <path d="M8 2V4M8 12V14M2 8H4M12 8H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
            <span className="font-semibold text-[#0A0A0A] text-base tracking-tight">ReceptBot</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600 font-medium">
            <a href="#features" className="hover:text-[#0A0A0A] transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-[#0A0A0A] transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-[#0A0A0A] transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-[#0A0A0A] transition-colors">FAQ</a>
          </nav>
          <a
            href="#waitlist"
            className="bg-[#0A0A0A] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Join Waitlist
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-white pt-20 pb-24 md:pt-28 md:pb-32">
        {/* Subtle grid background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#0A0A0A 1px, transparent 1px), linear-gradient(90deg, #0A0A0A 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#F3F4F6] border border-gray-200 rounded-full px-4 py-1.5 text-xs font-medium text-gray-600 mb-8">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Now accepting early access applications
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[#0A0A0A] leading-[1.1] text-balance mb-6">
            Find. Build. Pitch.
            <br />
            <span className="text-[#0A0A0A]">AI Receptionists</span>
            <br />
            <span className="text-gray-400">on autopilot.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 leading-relaxed mb-10 text-pretty">
            Discover businesses that still answer phones manually, build them a custom AI receptionist, and send a personalised sales pitch — all from one platform.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#waitlist"
              className="w-full sm:w-auto bg-[#0A0A0A] text-white text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-gray-800 transition-colors shadow-lg shadow-black/10"
            >
              Get Early Access — Free
            </a>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto border border-gray-200 text-[#0A0A0A] text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-gray-50 transition-colors"
            >
              See How It Works →
            </a>
          </div>
          {/* Stats bar */}
          <div className="mt-16 grid grid-cols-3 divide-x divide-gray-100 border border-gray-100 rounded-2xl bg-white max-w-2xl mx-auto shadow-sm">
            {[
              { value: "500K+", label: "Businesses identified" },
              { value: "< 5 min", label: "To build a receptionist" },
              { value: "3×", label: "Higher reply rates" },
            ].map((stat) => (
              <div key={stat.label} className="py-5 px-4 text-center">
                <p className="text-2xl font-bold text-[#0A0A0A]">{stat.value}</p>
                <p className="text-xs text-gray-500 mt-1 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Hero mockup */}
          <div className="mt-16 mx-auto max-w-3xl rounded-2xl border border-gray-200 shadow-xl shadow-black/5 overflow-hidden bg-[#F9FAFB]">
            {/* Browser chrome */}
            <div className="flex items-center gap-1.5 px-4 py-3 bg-white border-b border-gray-100">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <div className="flex-1 mx-3 bg-gray-100 rounded-md h-5 flex items-center px-3">
                <span className="text-[10px] text-gray-400 font-mono">receptbot.ai/dashboard</span>
              </div>
            </div>
            {/* Dashboard preview */}
            <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Leads list */}
              <div className="md:col-span-1 bg-white rounded-xl border border-gray-100 p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Leads Found</p>
                {[
                  { name: "Bright Smile Dental", niche: "Dentist", status: "No AI" },
                  { name: "ProFix Plumbing", niche: "Trades", status: "No AI" },
                  { name: "CityGlow HVAC", niche: "Trades", status: "No AI" },
                  { name: "Smile Studio", niche: "Dentist", status: "No AI" },
                ].map((lead) => (
                  <div key={lead.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-xs font-medium text-[#111827]">{lead.name}</p>
                      <p className="text-[10px] text-gray-400">{lead.niche}</p>
                    </div>
                    <span className="text-[10px] bg-red-50 text-red-500 font-medium px-2 py-0.5 rounded-full">{lead.status}</span>
                  </div>
                ))}
              </div>
              {/* AI builder */}
              <div className="md:col-span-2 bg-white rounded-xl border border-gray-100 p-4 flex flex-col gap-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI Receptionist Builder</p>
                <div className="bg-[#F9FAFB] rounded-lg p-3 text-xs text-gray-600 leading-relaxed border border-gray-100">
                  <span className="text-[#0A0A0A] font-semibold">Hi, you&apos;ve reached Bright Smile Dental!</span> I&apos;m your AI receptionist. I can book appointments, answer FAQs, and connect you with the team. How can I help you today?
                </div>
                <div className="flex gap-2 flex-wrap">
                  {["Book Appointment", "Hours & Location", "Talk to Staff"].map((btn) => (
                    <span key={btn} className="text-[10px] border border-gray-200 rounded-full px-2.5 py-1 text-gray-600 bg-white">{btn}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center gap-2 pt-2 border-t border-gray-50">
                  <div className="flex-1 h-7 bg-[#F3F4F6] rounded-lg text-[10px] flex items-center px-3 text-gray-400">Type a message…</div>
                  <button className="h-7 w-7 rounded-lg bg-[#0A0A0A] flex items-center justify-center flex-shrink-0">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1 9L9 5L1 1V4.5L7 5L1 5.5V9Z" fill="white" /></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM / SOLUTION ── */}
      <section className="py-24 bg-[#F9FAFB] border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Problem */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">The Problem</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] leading-tight text-balance mb-6">
                Millions of businesses are still losing leads to voicemail.
              </h2>
              <div className="space-y-4">
                {[
                  { icon: "📞", text: "67% of callers hang up if they reach voicemail and never call back." },
                  { icon: "💸", text: "Dental practices miss an avg. $30K/month in revenue from unanswered calls." },
                  { icon: "🔧", text: "Trade businesses lose jobs every day because no one answered at 7 PM." },
                  { icon: "😤", text: "Selling AI receptionists one-by-one is slow, manual, and unscalable." },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                    <span className="text-base mt-0.5 flex-shrink-0">{item.icon}</span>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Solution */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">The Solution</span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] leading-tight text-balance mb-6">
                One platform. Find the gap, fill it, close the deal.
              </h2>
              <div className="space-y-4">
                {[
                  {
                    step: "01",
                    title: "Find unprotected businesses",
                    desc: "We scan directories to surface dental practices and trade shops with no AI answering service.",
                  },
                  {
                    step: "02",
                    title: "Build their receptionist instantly",
                    desc: "One click generates a fully customised AI receptionist trained on their business details.",
                  },
                  {
                    step: "03",
                    title: "Send a hyper-personalised pitch",
                    desc: "Your pitch email is auto-written with their business name, location, and a live demo link.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100">
                    <span className="text-xs font-bold text-gray-300 mt-0.5 flex-shrink-0 font-mono">{item.step}</span>
                    <div>
                      <p className="text-sm font-semibold text-[#111827] mb-1">{item.title}</p>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">Platform Features</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] text-balance">Everything you need to sell AI receptionists at scale.</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto text-pretty">No coding. No cold-call scripts. No hours wasted building proposals. Just leads, demos, and closed deals.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9 3C5.686 3 3 5.686 3 9C3 12.314 5.686 15 9 15C10.511 15 11.888 14.443 12.94 13.528L16.414 17L17 16.414L13.526 12.94C14.443 11.888 15 10.511 15 9C15 5.686 12.314 3 9 3Z" fill="#0A0A0A" />
                  </svg>
                ),
                title: "Smart Business Discovery",
                desc: "Automatically surface dentists, plumbers, HVAC techs, and other service businesses in any city that still rely on manual call-answering.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="3" y="4" width="14" height="12" rx="2" stroke="#0A0A0A" strokeWidth="1.5" />
                    <path d="M7 9H13M7 12H11" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: "1-Click AI Receptionist Builder",
                desc: "Generate a branded, conversational AI receptionist pre-loaded with the business&apos;s hours, FAQs, and booking flow in under 5 minutes.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5H17M3 10H13M3 15H9" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: "AI-Written Pitch Emails",
                desc: "Each outreach email is personalised with the prospect&apos;s name, business, city, and a live demo link — sent at the perfect time.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="7" stroke="#0A0A0A" strokeWidth="1.5" />
                    <path d="M10 6V10L13 13" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: "Live Demo Links",
                desc: "Share a live, interactive AI receptionist demo unique to each prospect — so they can experience the value before they sign up.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 16L8 12L11 15L16 9" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="3" y="3" width="14" height="14" rx="2" stroke="#0A0A0A" strokeWidth="1.5" />
                  </svg>
                ),
                title: "Pipeline & CRM Dashboard",
                desc: "Track every lead from discovery through pitch to closed deal. Know exactly who opened your demo and who&apos;s ready to buy.",
              },
              {
                icon: (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 3C6.134 3 3 6.134 3 10C3 13.866 6.134 17 10 17C13.866 17 17 13.866 17 10" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M14 3L17 6L14 9" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M17 6H12" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                ),
                title: "Subscription Payments",
                desc: "Clients pay monthly through the platform. Revenue is automatically transferred to your bank or crypto wallet. Zero chasing invoices.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="bg-[#F9FAFB] border border-gray-100 rounded-2xl p-6 hover:border-gray-300 hover:shadow-sm transition-all group"
              >
                <div className="w-9 h-9 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-4 group-hover:border-gray-300 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-[#111827] mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 bg-[#F9FAFB] border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">The Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] text-balance">
              From zero to closed deal in four steps.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px bg-gray-200 z-0" />
            {[
              {
                step: "01",
                title: "Search for Prospects",
                desc: "Enter a city, niche (dentists, HVAC, plumbing), and radius. ReceptBot scans business directories and surfaces every business without an AI answering service.",
                icon: "🔍",
              },
              {
                step: "02",
                title: "Review & Select",
                desc: "Browse a scored list of leads ranked by call volume, revenue potential, and no-AI signal. Click any business to see detailed info and select it for outreach.",
                icon: "✅",
              },
              {
                step: "03",
                title: "Build Their AI Demo",
                desc: "Hit 'Build Receptionist'. Our AI reads the business&apos;s website and creates a fully functional demo. Preview it, tweak the voice and tone, then confirm.",
                icon: "🤖",
              },
              {
                step: "04",
                title: "Send & Track the Pitch",
                desc: "Launch a personalised email or LinkedIn pitch with the live demo link attached. Watch opens, clicks, and demo interactions in real time from your dashboard.",
                icon: "🚀",
              },
            ].map((step, i) => (
              <div key={step.step} className="relative z-10 bg-white rounded-2xl border border-gray-100 p-6 text-center shadow-sm">
                <div className="w-10 h-10 bg-[#0A0A0A] text-white rounded-full flex items-center justify-center text-sm font-bold mx-auto mb-4">
                  {i + 1}
                </div>
                <div className="text-2xl mb-3">{step.icon}</div>
                <h3 className="font-semibold text-[#111827] mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">Early Traction</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] text-balance">Trusted by early adopters & operators.</h2>
          </div>
          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            {[
              "Featured in Indie Hackers",
              "Top Launch on Product Hunt",
              "Backed by Founders",
              "SOC 2 Ready",
            ].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-600 bg-[#F9FAFB]"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {badge}
              </div>
            ))}
          </div>
          {/* Testimonials */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                quote: "I spent 2 hours manually building a pitch for one dentist. ReceptBot does it for 50 in the same time. This is a cheat code.",
                name: "Marcus T.",
                title: "AI Agency Owner, Sydney",
                initials: "MT",
              },
              {
                quote: "The personalised demo link blew my prospect away. He said 'this already knows my business' — he signed within 24 hours.",
                name: "Priya K.",
                title: "SaaS Sales Consultant",
                initials: "PK",
              },
              {
                quote: "Finally a tool built for people selling AI services, not just using them. My pipeline went from 5 leads to 80 in one week.",
                name: "Jordan L.",
                title: "Freelance AI Implementer",
                initials: "JL",
              },
            ].map((t) => (
              <div key={t.name} className="bg-[#F9FAFB] border border-gray-100 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#0A0A0A">
                      <path d="M7 1L8.545 5.045H13L9.5 7.59L10.955 11.635L7 9.09L3.045 11.635L4.5 7.59L1 5.045H5.455L7 1Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0A0A0A] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Numbers */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "2,400+", label: "Waitlist signups" },
              { value: "12 cities", label: "Beta coverage" },
              { value: "94%", label: "Demo open rate" },
              { value: "$0", label: "to get started" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-[#F9FAFB] rounded-2xl border border-gray-100">
                <p className="text-3xl font-bold text-[#0A0A0A]">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WAITLIST ── */}
      <section id="waitlist" className="py-24 bg-[#0A0A0A]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Early Access</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-balance mb-4">
            Be first in line when we launch.
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            Join the waitlist for free. Early members get locked-in founding pricing, priority onboarding, and a free niche scan for 100 prospects.
          </p>
          <form
            action="#"
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="you@example.com"
              required
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-500 text-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <button
              type="submit"
              className="bg-white text-[#0A0A0A] text-sm font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              Join Waitlist
            </button>
          </form>
          <p className="text-gray-600 text-xs mt-4">No credit card. No spam. Unsubscribe any time.</p>
          {/* Avatars */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="flex -space-x-2">
              {["#6B7280", "#9CA3AF", "#4B5563", "#374151"].map((bg, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-[#0A0A0A] flex items-center justify-center text-[9px] text-white font-bold"
                  style={{ backgroundColor: bg }}
                >
                  {["M", "P", "J", "A"][i]}
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-sm">2,400+ already on the list</p>
          </div>
        </div>
      </section>

      {/* ── PRICING TEASER ── */}
      <section id="pricing" className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">Pricing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] mb-4 text-balance">Simple, subscription-based pricing.</h2>
          <p className="text-gray-500 max-w-lg mx-auto mb-12 text-pretty">
            Pay monthly. Cancel any time. Your client payments are automatically routed to your bank or wallet — we just take a small platform fee.
          </p>
          <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                period: "/mo",
                desc: "Perfect for getting your first 10 clients.",
                features: ["50 lead scans/mo", "10 AI receptionists", "Email pitch templates", "Basic analytics"],
                cta: "Join Waitlist",
                featured: false,
              },
              {
                name: "Pro",
                price: "$149",
                period: "/mo",
                desc: "For serious agency builders and consultants.",
                features: ["Unlimited lead scans", "Unlimited receptionists", "AI pitch personalisation", "Live demo links", "CRM dashboard", "Stripe payouts"],
                cta: "Join Waitlist",
                featured: true,
              },
              {
                name: "Agency",
                price: "$349",
                period: "/mo",
                desc: "Scale across multiple niches and markets.",
                features: ["Everything in Pro", "Multi-niche expansion", "White-label option", "Dedicated onboarding", "Priority support"],
                cta: "Join Waitlist",
                featured: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-6 text-left flex flex-col ${
                  plan.featured
                    ? "bg-[#0A0A0A] border-[#0A0A0A] text-white shadow-2xl shadow-black/20 scale-105"
                    : "bg-[#F9FAFB] border-gray-100 text-[#1F2937]"
                }`}
              >
                {plan.featured && (
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-wider bg-white/20 text-white px-2.5 py-1 rounded-full mb-4 self-start">
                    Most Popular
                  </span>
                )}
                <p className={`text-sm font-semibold mb-1 ${plan.featured ? "text-gray-300" : "text-gray-500"}`}>{plan.name}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.featured ? "text-white" : "text-[#0A0A0A]"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.featured ? "text-gray-400" : "text-gray-400"}`}>{plan.period}</span>
                </div>
                <p className={`text-sm mb-5 leading-relaxed ${plan.featured ? "text-gray-400" : "text-gray-500"}`}>{plan.desc}</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${plan.featured ? "text-gray-300" : "text-gray-600"}`}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="mt-0.5 flex-shrink-0">
                        <path d="M2 7L5.5 10.5L12 4" stroke={plan.featured ? "white" : "#0A0A0A"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#waitlist"
                  className={`block text-center text-sm font-semibold py-2.5 rounded-xl transition-colors ${
                    plan.featured
                      ? "bg-white text-[#0A0A0A] hover:bg-gray-100"
                      : "bg-[#0A0A0A] text-white hover:bg-gray-800"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 bg-[#F9FAFB]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4 block">FAQ</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0A0A0A] text-balance">Common questions, honest answers.</h2>
          </div>
          <div className="space-y-3">
            {[
              {
                q: "Who is ReceptBot for?",
                a: "ReceptBot is built for AI agency owners, freelance consultants, and solopreneurs who want to sell AI receptionist services to local businesses — without doing all the manual prospecting and pitch-building work.",
              },
              {
                q: "Do I need technical skills to use it?",
                a: "Not at all. ReceptBot handles everything from finding prospects to building the AI receptionist to crafting the pitch. If you can send an email, you can use ReceptBot.",
              },
              {
                q: "What niches does it support?",
                a: "We&apos;re starting with dentists and trades (plumbers, HVAC, electricians). We&apos;re rapidly expanding to medical clinics, real estate agents, gyms, law firms, and any niche that uses a receptionist.",
              },
              {
                q: "How do payments work for my clients?",
                a: "Your clients pay their monthly subscription through the platform via Stripe. Payments are automatically split and transferred to your connected bank account or crypto wallet, minus the small platform fee.",
              },
              {
                q: "Is the AI receptionist actually functional or just a mockup?",
                a: "It&apos;s fully functional. Each AI receptionist is built to handle real calls, answer FAQs, book appointments, and escalate complex queries. Prospects get a live demo link to interact with it.",
              },
              {
                q: "When will ReceptBot launch?",
                a: "We&apos;re targeting a closed beta launch soon. Join the waitlist to get early access. Founding members will receive locked-in pricing and priority onboarding when we open the doors.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group bg-white border border-gray-100 rounded-2xl p-6 cursor-pointer hover:border-gray-200 transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 font-semibold text-[#111827] list-none text-sm md:text-base">
                  {item.q}
                  <span className="flex-shrink-0 w-6 h-6 border border-gray-200 rounded-full flex items-center justify-center group-open:bg-[#0A0A0A] transition-colors">
                    <svg
                      className="group-open:rotate-45 transition-transform"
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                    >
                      <path d="M5 2V8M2 5H8" stroke="currentColor" className="group-open:stroke-white stroke-gray-600" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="text-sm text-gray-500 leading-relaxed mt-4 border-t border-gray-50 pt-4">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-[#0A0A0A] text-balance leading-tight mb-6">
            The AI receptionist market is wide open. Be early.
          </h2>
          <p className="text-gray-500 text-lg mb-10 text-pretty">
            Thousands of dentists and trades businesses need this today. ReceptBot puts you in front of them first.
          </p>
          <a
            href="#waitlist"
            className="inline-block bg-[#0A0A0A] text-white text-sm font-semibold px-8 py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-lg shadow-black/10"
          >
            Join the Waitlist — Free
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#F9FAFB] border-t border-gray-100 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="sm:col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#0A0A0A]">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="4" fill="white" />
                    <path d="M8 2V4M8 12V14M2 8H4M12 8H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="font-semibold text-[#0A0A0A] tracking-tight">ReceptBot</span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Find. Build. Pitch. AI receptionists for local businesses at scale.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Product</p>
              <ul className="space-y-2">
                {["Features", "How It Works", "Pricing", "Changelog"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Company</p>
              <ul className="space-y-2">
                {["About", "Blog", "Careers", "Contact"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Legal</p>
              <ul className="space-y-2">
                {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-500 hover:text-[#0A0A0A] transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} ReceptBot. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-[#0A0A0A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M12.6 1h2.4L9.9 6.8 16 15h-4.9l-3.7-4.9L3 15H.6l5.5-6.2L0 1h5l3.3 4.4L12.6 1zm-.8 12.6h1.3L4.3 2.3H2.9l8.9 11.3z" />
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-[#0A0A0A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
