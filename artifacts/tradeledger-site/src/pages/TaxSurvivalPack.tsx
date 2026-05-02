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
    title: "The BAS Trap",
    subtitle: "Why most tradies get their BAS wrong",
    desc: "Most sole traders calculate their BAS by looking at their bank account. The ATO calculates it differently. In Day 1, we explain the gap, and the one setting change that closes it immediately.",
    outcome: "Know your exact GST position in real time, not at quarter-end.",
    value: "$2,000–$5,000",
    valueLabel: "Average BAS overpayment fixed",
  },
  {
    day: 2,
    title: "The Vehicle Deduction",
    subtitle: "Worth $3,000–$8,000 for most tradies",
    desc: "The ATO's 12-week logbook rule is the single highest-value deduction available to most sole traders in the trades sector. In Day 2, we explain exactly what a compliant logbook looks like, what the ATO needs to see, and how to automate the whole thing.",
    outcome: "Claim the maximum vehicle deduction, every year, without stress.",
    value: "$3,000–$8,000",
    valueLabel: "Annual deduction most tradies miss",
  },
  {
    day: 3,
    title: "Subcontractor Traps",
    subtitle: "TPAR, ABN obligations, and how to pay subbies correctly",
    desc: "Paying subcontractors without lodging a Taxable Payments Annual Report (TPAR) can result in ATO penalties of $270 per statement. In Day 3, we explain who needs to lodge, what information is required, and how to avoid the most common mistake, paying a subbie who gives you the wrong ABN.",
    outcome: "TPAR-compliant from day one. No penalties.",
    value: "$270+",
    valueLabel: "Per-statement penalty avoided",
  },
  {
    day: 4,
    title: "The Benchmark Test",
    subtitle: "How the ATO decides who to audit",
    desc: "The ATO uses financial benchmarks to identify businesses with unusual income or expense patterns. In Day 4, we give you the benchmark ranges for the most common Australian trades, and show you how to check your own figures before the ATO does.",
    outcome: "Know where you sit relative to ATO benchmarks before you lodge.",
    value: "Risk reduction",
    valueLabel: "Audit risk awareness",
  },
  {
    day: 5,
    title: "Your Tax Minimisation Plan",
    subtitle: "Five strategies a CPA would charge $500/hr to tell you",
    desc: "Super contributions before 30 June. Prepaying deductible expenses. Instant asset write-offs. Home office claims for sole traders. Trust structure flags. In Day 5, we walk through five legal strategies that are available to most Australian tradies and consistently underused.",
    outcome: "A personalised action list to implement before 30 June.",
    value: "$2,000–$10,000+",
    valueLabel: "Typical annual tax saving",
  },
];

const guarantees = [
  { icon: Shield, text: "No spam, ever. Unsubscribe with one click." },
  { icon: Clock, text: "One email per day, for exactly 5 days. Then nothing unless you ask." },
  { icon: Check, text: "Written by registered CPAs. Australian tax only. No generic content." },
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
                  Free
                </span>
                <span className="text-white/70 text-xs">5 days &middot; 5 lessons &middot; written by CPAs</span>
              </div>
              <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
                The Tradie Tax<br />
                <em className="italic text-[#CDAB30]">Survival</em> Pack
              </h1>
              <p className="text-white/60 text-lg mb-8 leading-relaxed max-w-lg">
                Five days. Five lessons. The tax knowledge your accountant charges $500 an hour to explain, delivered free to your inbox, in plain English.
              </p>
              <div className="space-y-3 mb-8">
                {["No credit card required", "Delivered over 5 days", "Written by GBS Accountants CPAs", "Australian tax law only"].map(item => (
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
                      <strong>Day 1:</strong> The BAS Trap, why most tradies get their BAS wrong.
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl text-[#1A1A1A] mb-1">Get your free pack</h2>
                    <p className="text-[#1A1A1A]/50 text-sm mb-6">No spam. No credit card. Just 5 days of real tax knowledge.</p>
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
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A]">Five days. Five lessons that pay for themselves.</h2>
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
            <h2 className="font-display text-4xl text-white mb-4">Still thinking about it?</h2>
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
