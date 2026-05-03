import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Check, Shield, Clock, ArrowRight } from "lucide-react";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const days = [
  {
    day: 1,
    title: "The BAS Surprise",
    subtitle: "Why quarter-end is a nightmare for most tradies",
    desc: "Most sole traders run their business blind until the BAS arrives. We explain how a real-time Watchtower eliminates the shock completely, projecting your exact liability weeks in advance.",
    outcome: "Sleep easy knowing exactly what you owe, long before it's due.",
    value: "Zero Surprises",
    valueLabel: "Peace of mind",
  },
  {
    day: 2,
    title: "The Missed Vehicle Deduction",
    subtitle: "Stop leaving $3k–$8k on the table",
    desc: "The ATO's 12-week logbook rule is the single highest-value deduction available to most tradies, but it's hard to get right manually. We show you how to automate GPS tracking so your claim is 100% defensible.",
    outcome: "Maximum vehicle deduction secured without the manual effort.",
    value: "$3,000–$8,000",
    valueLabel: "Annual deduction secured",
  },
  {
    day: 3,
    title: "The Subbie TPAR Risk",
    subtitle: "Avoid penalties when paying contractors",
    desc: "Paying subcontractors without lodging a correct Taxable Payments Annual Report (TPAR) can trigger audits and fines. Learn how to verify ABNs automatically and keep your contractor records audit-proof.",
    outcome: "Total protection against subbie-related ATO penalties.",
    value: "$270+",
    valueLabel: "Per-statement penalty avoided",
  },
  {
    day: 4,
    title: "The ATO Benchmark Flag",
    subtitle: "How the ATO decides who to audit",
    desc: "The ATO uses specific industry benchmarks to red-flag businesses. If your margins are off, you get audited. We explain how our Watchtower checks your numbers against these benchmarks before you lodge.",
    outcome: "Know if you're an audit target before the ATO does.",
    value: "Risk reduction",
    valueLabel: "Audit defence",
  },
  {
    day: 5,
    title: "The Strategy You Missed",
    subtitle: "Why end-of-year planning usually happens too late",
    desc: "Super contributions, asset write-offs, and prepayments only work if done before June 30. We show you how having a CPA review your books throughout the year allows for real tax minimisation.",
    outcome: "Actionable tax strategy implemented in time to matter.",
    value: "$2,000–$10,000+",
    valueLabel: "Typical tax saving",
  },
];

const guarantees = [
  { icon: Shield, text: "No spam, ever. Unsubscribe with one click." },
  { icon: Clock, text: "One email per day, for exactly 5 days. Then nothing unless you ask." },
  { icon: Check, text: "Written by registered CPAs. Built to kill compliance fear." },
];

export default function TaxSurvivalPack() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [trade, setTrade] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) setSubmitted(true);
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative bg-[#001232] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)" }} />
        <div className="absolute -top-20 left-1/4 w-[32rem] h-[32rem] bg-[#CDAB30]/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                <span className="inline-flex items-center gap-1.5 bg-[#CDAB30]/15 text-[#CDAB30] text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest">
                  <span className="w-1 h-1 rounded-full bg-[#CDAB30] animate-pulse" />
                  Free Pack
                </span>
                <span className="text-white/70 text-xs">5 days to audit-proof your business</span>
              </div>
              <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
                5-Day Compliance <br />
                <em className="italic text-[#CDAB30]">Survival</em> Pack
              </h1>
              <p className="text-white/60 text-lg mb-8 leading-relaxed max-w-lg">
                Stop living in fear of the ATO. Learn how to monitor your liabilities, capture every deduction, and ensure your business is fully compliant. Free, straight to your inbox.
              </p>
              <div className="space-y-3 mb-8">
                {["No credit card required", "Delivered over 5 days", "Written by GBS Accountants CPAs", "Built to eliminate compliance fear"].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#CDAB30] flex-shrink-0" />
                    <span className="text-white/70 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              {/* Stat */}
              <div className="flex gap-6">
                <div className="bg-white/10 rounded-xl px-5 py-3 border border-white/10">
                  <div className="text-2xl font-display font-bold text-[#CDAB30]">1,200+</div>
                  <div className="text-white/40 text-xs">Tradies subscribed</div>
                </div>
                <div className="bg-white/10 rounded-xl px-5 py-3 border border-white/10">
                  <div className="text-2xl font-display font-bold text-[#CDAB30]">4.9/5</div>
                  <div className="text-white/40 text-xs">Subscriber rating</div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <div className="bg-white rounded-lg p-8 shadow-2xl">
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-[#CDAB30] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display text-2xl text-[#1A1A1A] mb-2">You're in.</h3>
                    <p className="text-[#1A1A1A]/60 mb-4">Check your inbox, Day 1 lands in the next 5 minutes.</p>
                    <div className="bg-[#F2EDE8] rounded-xl p-4 text-sm text-[#1A1A1A]/60">
                      <strong>Day 1:</strong> The BAS Surprise, and how to never have one again.
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl text-[#1A1A1A] mb-1">Get your free pack</h2>
                    <p className="text-[#1A1A1A]/50 text-sm mb-6">No spam. No credit card. Just peace of mind.</p>
                    <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-tax-survival-pack">
                      <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">First name</label>
                        <input
                          type="text"
                          placeholder="Dave"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          required
                          className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                          data-testid="input-survival-name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Email address</label>
                        <input
                          type="email"
                          placeholder="dave@hennessy-electrical.com.au"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          required
                          className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/30 focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                          data-testid="input-survival-email"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Your trade <span className="text-[#1A1A1A]/40 font-normal">(optional)</span></label>
                        <select
                          value={trade}
                          onChange={e => setTrade(e.target.value)}
                          className="w-full border border-[#E8E3DC] rounded-xl px-4 py-3 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#CDAB30] transition-colors bg-[#F2EDE8]"
                          data-testid="select-survival-trade"
                        >
                          <option value="">Select your trade</option>
                          <option>Electrician</option>
                          <option>Plumber</option>
                          <option>Builder / Carpenter</option>
                          <option>Painter</option>
                          <option>Roofer</option>
                          <option>HVAC / Air Conditioning</option>
                          <option>Landscaper</option>
                          <option>Other trade</option>
                        </select>
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#CDAB30] text-[#001232] font-bold py-4 rounded-xl hover:bg-[#B8961F] transition-all hover:shadow-lg flex items-center justify-center gap-2"
                        data-testid="button-survival-submit"
                      >
                        Send me the pack <ArrowRight className="w-5 h-5" />
                      </button>
                      <p className="text-center text-xs text-[#1A1A1A]/30">
                        By subscribing you agree to our{" "}
                        <Link to="/legal/privacy" className="underline hover:text-[#CDAB30]">Privacy Policy</Link>.
                        Unsubscribe any time.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What's inside */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">What's inside</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A]">Five days to a fearless business.</h2>
            </div>
          </FadeIn>

          <div className="space-y-6">
            {days.map((d, i) => (
              <FadeIn key={d.day} delay={i * 0.08}>
                <div className="bg-white rounded-lg border border-[#E8E3DC] overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all" data-testid={`card-day-${d.day}`}>
                  <div className="grid grid-cols-1 md:grid-cols-4">
                    <div className="bg-[#001232] p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-[#CDAB30] text-xs font-bold uppercase tracking-widest mb-1">Day {d.day}</div>
                        <h3 className="font-display text-xl text-white">{d.title}</h3>
                        <p className="text-white/50 text-xs mt-1">{d.subtitle}</p>
                      </div>
                      <div className="mt-4">
                        <div className="text-[#CDAB30] font-display font-bold text-lg">{d.value}</div>
                        <div className="text-white/30 text-xs">{d.valueLabel}</div>
                      </div>
                    </div>
                    <div className="md:col-span-3 p-6 flex flex-col justify-between">
                      <p className="text-[#1A1A1A]/70 text-sm leading-relaxed mb-4">{d.desc}</p>
                      <div className="flex items-center gap-2 bg-[#CDAB30]/10 rounded-xl px-4 py-3">
                        <Check className="w-4 h-4 text-[#CDAB30] flex-shrink-0" />
                        <span className="text-[#CDAB30] text-sm font-medium">{d.outcome}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="bg-[#F2EDE8] rounded-lg p-8 border border-[#E8E3DC]">
              <h3 className="font-display text-2xl text-[#1A1A1A] mb-6 text-center">Our promises to you</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {guarantees.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#CDAB30]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-[#CDAB30]" />
                    </div>
                    <p className="text-[#1A1A1A]/70 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-[#CDAB30]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-4xl text-white mb-4">Take control today.</h2>
            <p className="text-white/80 mb-8">It's free. It takes 30 seconds to sign up. And if Day 1 isn't useful, unsubscribe before Day 2 arrives.</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-2 bg-white text-[#CDAB30] font-bold px-10 py-5 rounded-lg hover:bg-[#F2EDE8] transition-all hover:-translate-y-0.5 text-lg"
              data-testid="button-survival-scroll-top"
            >
              Get the pack, it's free <ArrowRight className="w-5 h-5" />
            </button>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
