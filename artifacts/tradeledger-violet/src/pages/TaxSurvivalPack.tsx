import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { Check, Shield, Clock, ArrowRight, Zap } from "lucide-react";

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
    outcome: "Know your exact GST position in real time.",
    value: "$2k–$5k",
    valueLabel: "Avg overpayment fixed",
  },
  {
    day: 2,
    title: "The Vehicle Deduction",
    subtitle: "Worth $3,000–$8,000 for most tradies",
    desc: "The ATO's 12-week logbook rule is the single highest-value deduction available to most sole traders. We explain exactly what a compliant logbook looks like, and how to automate it.",
    outcome: "Claim the maximum vehicle deduction.",
    value: "$3k–$8k",
    valueLabel: "Annual deduction missed",
  },
  {
    day: 3,
    title: "Subcontractor Traps",
    subtitle: "TPAR, ABN obligations, and how to pay subbies",
    desc: "Paying subcontractors without lodging a TPAR can result in ATO penalties. We explain who needs to lodge, what is required, and how to avoid the most common mistakes.",
    outcome: "TPAR-compliant from day one.",
    value: "$270+",
    valueLabel: "Penalty avoided",
  },
  {
    day: 4,
    title: "The Benchmark Test",
    subtitle: "How the ATO decides who to audit",
    desc: "The ATO uses financial benchmarks to identify businesses with unusual income patterns. We give you the benchmark ranges for common trades, and show you how to check your figures.",
    outcome: "Know where you sit relative to ATO.",
    value: "Risk 0",
    valueLabel: "Audit risk awareness",
  },
  {
    day: 5,
    title: "Tax Minimisation Plan",
    subtitle: "Five strategies a CPA would charge $500/hr to tell you",
    desc: "Super contributions, prepaying expenses, asset write-offs. We walk through five legal strategies available to Australian tradies and consistently underused.",
    outcome: "A personalised action list.",
    value: "$2k–$10k",
    valueLabel: "Typical annual saving",
  },
];

export default function TaxSurvivalPack() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-20">
      <section className="relative px-6 mb-32">
        <div className="absolute top-0 right-1/4 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <p className="text-primary text-xs font-semibold uppercase tracking-widest">Free Email Course</p>
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter leading-none">
                THE TRADIE TAX<br />
                <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text">SURVIVAL</em> PACK.
              </h1>
              <p className="text-white/50 text-lg font-mono mb-8 leading-relaxed max-w-lg">
                Five days. Five lessons. The tax knowledge your accountant charges $500 an hour to explain, delivered free to your inbox, in plain English.
              </p>
              <div className="space-y-4 mb-10">
                {["No credit card required", "Delivered over 5 days", "Written by real CPAs", "Australian tax law only"].map((item, i) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                      <Zap className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-white/70 font-mono text-sm uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="glass-panel p-8 md:p-12 rounded-3xl border-primary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
                
                {submitted ? (
                  <div className="text-center py-10 relative z-10">
                    <div className="w-20 h-20 bg-primary/20 border border-primary rounded-full flex items-center justify-center mx-auto mb-6 neon-border">
                      <Check className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="font-display text-3xl text-white mb-4 uppercase tracking-tighter">You're In.</h3>
                    <p className="text-white/50 font-mono text-sm mb-6">Check your inbox, Day 1 lands in the next 5 minutes.</p>
                    <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-left">
                      <div className="text-primary text-[10px] font-mono uppercase tracking-widest mb-1">Incoming Transmission</div>
                      <div className="text-white text-sm font-bold uppercase tracking-tight">Day 1: The BAS Trap</div>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10">
                    <h2 className="font-display text-2xl font-bold text-white mb-2 uppercase tracking-tighter">Initiate Download</h2>
                    <p className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-8">No spam. No BS. Just pure tax intel.</p>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Identifier</label>
                        <input
                          type="text"
                          placeholder="First Name"
                          value={name}
                          onChange={e => setName(e.target.value)}
                          required
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-white/50 mb-2">Comm Channel</label>
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          required
                          className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-primary focus:bg-black/80 transition-all font-mono"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-primary text-white font-bold py-5 rounded-xl uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-3 neon-border mt-4"
                      >
                        Transmit Pack <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 mb-20">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-white mb-4 uppercase tracking-tighter">The Syllabus</h2>
              <p className="text-white/50 font-mono text-sm">Five days. Five lessons that pay for themselves.</p>
            </div>
          </FadeIn>

          <div className="space-y-6 max-w-4xl mx-auto">
            {days.map((d, i) => (
              <FadeIn key={d.day} delay={i * 0.1}>
                <div className="glass-panel p-6 md:p-8 rounded-3xl border-white/5 flex flex-col md:flex-row gap-8 items-start group hover:border-primary/30 transition-colors">
                  <div className="w-16 h-16 rounded-2xl bg-black/50 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors">
                    <span className="font-display text-2xl font-bold text-white">0{d.day}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tighter mb-2">{d.title}</h3>
                    <p className="text-primary font-mono text-[10px] uppercase tracking-widest mb-4">{d.subtitle}</p>
                    <p className="text-white/50 font-mono text-sm leading-relaxed mb-6">{d.desc}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                        <div className="text-white/30 text-[10px] uppercase font-mono tracking-widest mb-1">Outcome</div>
                        <div className="text-white text-xs font-bold uppercase">{d.outcome}</div>
                      </div>
                      <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
                        <div className="text-primary/60 text-[10px] uppercase font-mono tracking-widest mb-1">{d.valueLabel}</div>
                        <div className="text-primary text-xl font-display font-bold">{d.value}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
