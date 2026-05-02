import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";
import { AnimatedNumber } from "@/components/effects/AnimatedNumber";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const tiers = [
  {
    name: "Free",
    monthly: 0,
    annual: 0,
    desc: "Get organised. No credit card.",
    features: {
      "Job management & quoting": true,
      "Invoice creation & sending": true,
      "Basic expense tracking": true,
      "Real-time tax dashboard": false,
      "BAS countdown tracker": false,
      "Vehicle logbook": false,
      "ATO benchmark reports": false,
      "BAS lodgment (included)": false,
      "Tax return (included)": false,
      "CPA reviews/year": "0",
      "Users": "1",
      "TPAR management": false,
      "Tax minimisation strategy": false,
      "Advisory marketplace": false,
    },
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Starter",
    monthly: 49,
    annual: 39,
    desc: "For sole traders who want control.",
    badge: "Most popular",
    features: {
      "Job management & quoting": true,
      "Invoice creation & sending": true,
      "Basic expense tracking": true,
      "Real-time tax dashboard": true,
      "BAS countdown tracker": true,
      "Vehicle logbook": true,
      "ATO benchmark reports": false,
      "BAS lodgment (included)": false,
      "Tax return (included)": false,
      "CPA reviews/year": "1",
      "Users": "1",
      "TPAR management": false,
      "Tax minimisation strategy": false,
      "Advisory marketplace": false,
    },
    cta: "Start Starter",
    highlighted: true,
  },
  {
    name: "Growth",
    monthly: 99,
    annual: 79,
    desc: "For growing teams and higher turnover.",
    features: {
      "Job management & quoting": true,
      "Invoice creation & sending": true,
      "Basic expense tracking": true,
      "Real-time tax dashboard": true,
      "BAS countdown tracker": true,
      "Vehicle logbook": true,
      "ATO benchmark reports": true,
      "BAS lodgment (included)": true,
      "Tax return (included)": false,
      "CPA reviews/year": "4",
      "Users": "5",
      "TPAR management": true,
      "Tax minimisation strategy": false,
      "Advisory marketplace": false,
    },
    cta: "Start Growth",
    highlighted: false,
  },
  {
    name: "Premium",
    monthly: 199,
    annual: 159,
    desc: "Full managed accounting service.",
    features: {
      "Job management & quoting": true,
      "Invoice creation & sending": true,
      "Basic expense tracking": true,
      "Real-time tax dashboard": true,
      "BAS countdown tracker": true,
      "Vehicle logbook": true,
      "ATO benchmark reports": true,
      "BAS lodgment (included)": true,
      "Tax return (included)": true,
      "CPA reviews/year": "12",
      "Users": "Unlimited",
      "TPAR management": true,
      "Tax minimisation strategy": true,
      "Advisory marketplace": true,
    },
    cta: "Start Premium",
    highlighted: false,
  },
];

const comparisonFeatures = Object.keys(tiers[0].features);

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="pt-32 pb-20">
      <section className="relative px-6 mb-20 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">Pricing</p>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter">
              HONEST PRICING.<br />
              <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text">NO HIDDEN EXTRAS.</em>
            </h1>
            <p className="text-white/50 text-lg font-mono mb-10">
              All prices in AUD, GST-inclusive. Cancel anytime. No lock-in contracts.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-1">
              <button
                onClick={() => setAnnual(false)}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${!annual ? "bg-primary text-white neon-border" : "text-white/50 hover:text-white"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${annual ? "bg-primary text-white neon-border" : "text-white/50 hover:text-white"}`}
              >
                Annual <span className={`text-[10px] ml-1 ${annual ? "text-white/80" : "text-primary"}`}>Save 20%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, i) => (
              <FadeIn key={tier.name} delay={i * 0.1}>
                <div className={`relative glass-panel rounded-3xl p-8 flex flex-col h-full transition-all group ${tier.highlighted ? 'border-primary border-2 shadow-[0_0_40px_rgba(139,92,246,0.15)]' : 'border-white/10'}`}>
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] uppercase tracking-widest font-bold px-4 py-1 rounded-full">
                      {tier.badge}
                    </div>
                  )}
                  <h3 className="font-display text-2xl font-bold text-white mb-2 uppercase">{tier.name}</h3>
                  <p className="text-white/50 font-mono text-xs mb-6 h-10">{tier.desc}</p>
                  
                  <div className="mb-8 flex items-baseline">
                    <span className="text-5xl font-display font-bold text-white">$</span>
                    <AnimatedNumber className="text-5xl font-display font-bold text-white" value={annual ? tier.annual : tier.monthly} />
                    <span className="text-white/40 font-mono text-sm ml-1">{(annual ? tier.annual : tier.monthly) === 0 ? "forever" : "/mo"}</span>
                  </div>

                  <Link
                    href="/contact"
                    className={`text-center py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all mb-8 block ${tier.highlighted ? 'bg-primary text-white hover:bg-white hover:text-black neon-border' : 'bg-white/10 text-white hover:bg-white/20'}`}
                  >
                    {tier.cta}
                  </Link>

                  <ul className="space-y-4 flex-1">
                    {Object.entries(tier.features).slice(0, 6).map(([feat, val]) => (
                      <li key={feat} className="flex items-center gap-3 text-xs font-mono">
                        {val === false ? (
                          <X className="w-4 h-4 text-white/20 flex-shrink-0" />
                        ) : (
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />
                        )}
                        <span className="text-white/70">{feat}</span>
                        {typeof val === "string" && (
                          <span className="ml-auto font-bold text-white">{val}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="font-display text-3xl text-white mb-10 text-center uppercase tracking-tighter">Full Feature Comparison</h2>
            <div className="overflow-x-auto glass-panel rounded-3xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-6 font-mono text-xs uppercase tracking-widest text-white/50">Feature</th>
                    {tiers.map(t => (
                      <th key={t.name} className={`px-6 py-6 font-display text-lg uppercase ${t.highlighted ? 'text-primary' : 'text-white'}`}>{t.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono text-xs text-white/70">
                  {comparisonFeatures.map((feature, i) => (
                    <tr key={feature} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4">{feature}</td>
                      {tiers.map(tier => {
                        const val = tier.features[feature as keyof typeof tier.features];
                        return (
                          <td key={tier.name} className={`px-6 py-4 ${tier.highlighted ? 'bg-primary/5' : ''}`}>
                            {typeof val === "boolean" ? (
                              val ? <Check className="w-4 h-4 text-primary" /> : <X className="w-4 h-4 text-white/10" />
                            ) : (
                              <span className="font-bold text-white">{val}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
