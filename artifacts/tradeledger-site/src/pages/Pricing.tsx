import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { Check, X, ArrowRight } from "lucide-react";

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

function ROICalculator() {
  const [turnover, setTurnover] = useState(10000);
  const hoursSaved = Math.round((turnover / 10000) * 3.5);
  const potentialSaving = Math.round((turnover * 0.07) + 3200);
  const monthlyCost = 49;
  const breakEvenDays = Math.ceil((monthlyCost / potentialSaving) * 365);

  return (
    <div className="bg-[#001232] rounded-lg p-8 text-white">
      <h3 className="font-display text-2xl mb-2">ROI Calculator</h3>
      <p className="text-white/50 text-sm mb-6">Tell us your monthly turnover. We'll tell you what TradeLedger pays for itself in.</p>

      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <label className="text-white/70 text-sm">Monthly turnover</label>
          <span className="text-[#CDAB30] font-bold">${turnover.toLocaleString()}</span>
        </div>
        <input
          type="range"
          min={2000}
          max={100000}
          step={1000}
          value={turnover}
          onChange={e => setTurnover(Number(e.target.value))}
          className="w-full accent-[#E8610A]"
          data-testid="slider-roi-turnover"
        />
        <div className="flex justify-between text-white/30 text-xs mt-1">
          <span>$2,000</span>
          <span>$100,000</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-[#CDAB30]">{hoursSaved}h</div>
          <div className="text-white/50 text-xs mt-1">Admin hours saved/month</div>
        </div>
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-[#CDAB30]">${potentialSaving.toLocaleString()}</div>
          <div className="text-white/50 text-xs mt-1">Est. annual tax saving</div>
        </div>
        <div className="bg-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-display font-bold text-[#CDAB30]">{breakEvenDays}d</div>
          <div className="text-white/50 text-xs mt-1">Days to break even</div>
        </div>
      </div>

      <p className="text-white/30 text-xs mt-4">
        Estimates based on ATO average tax saving data for construction-sector sole traders. Individual results vary. Not financial advice.
      </p>
    </div>
  );
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="relative bg-[#001232] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, black, transparent)" }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-[#CDAB30]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30] animate-pulse" />
              <p className="text-[#CDAB30] text-xs font-semibold uppercase tracking-widest">Pricing</p>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
              Honest pricing.<br />
              <em className="italic text-[#CDAB30]">No hidden</em> extras.
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              All prices in AUD, GST-inclusive. Cancel anytime. No lock-in contracts.
            </p>
            {/* Toggle */}
            <div className="inline-flex items-center gap-2 bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-full p-1">
              <button
                onClick={() => setAnnual(false)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${!annual ? "bg-[#CDAB30] text-[#001232] shadow-md" : "text-white/60 hover:text-white"}`}
                data-testid="button-toggle-monthly"
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${annual ? "bg-[#CDAB30] text-[#001232] shadow-md" : "text-white/60 hover:text-white"}`}
                data-testid="button-toggle-annual"
              >
                Annual <span className={`text-xs ml-1 ${annual ? "text-[#001232]/60" : "text-[#CDAB30]"}`}>Save 20%</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tier cards */}
      <section className="py-20 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tiers.map((tier, i) => (
              <FadeIn key={tier.name} delay={i * 0.08}>
                <div
                  className={`relative rounded-lg p-6 border h-full flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl ${
                    tier.highlighted
                      ? "border-[#CDAB30] bg-[#001232] text-white shadow-xl"
                      : "border-[#E8E3DC] bg-white"
                  }`}
                  data-testid={`card-pricing-${tier.name.toLowerCase()}`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CDAB30] text-[#001232] text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                      {tier.badge}
                    </div>
                  )}
                  <h3 className={`font-display text-xl font-bold mb-1 ${tier.highlighted ? "text-white" : "text-[#1A1A1A]"}`}>{tier.name}</h3>
                  <p className={`text-xs mb-4 ${tier.highlighted ? "text-white/50" : "text-[#1A1A1A]/50"}`}>{tier.desc}</p>
                  <div className="mb-6">
                    <motion.span
                      key={String(annual)}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`text-4xl font-display font-bold ${tier.highlighted ? "text-white" : "text-[#1A1A1A]"}`}
                    >
                      {(annual ? tier.annual : tier.monthly) === 0 ? "Free" : `$${annual ? tier.annual : tier.monthly}`}
                    </motion.span>
                    {(annual ? tier.annual : tier.monthly) > 0 && (
                      <span className={`text-sm ml-1 ${tier.highlighted ? "text-white/40" : "text-[#1A1A1A]/40"}`}>/mo</span>
                    )}
                    {annual && tier.annual > 0 && (
                      <div className="text-xs mt-1" style={{ color: "#CDAB30" }}>
                        Billed ${tier.annual * 12}/yr (save ${(tier.monthly - tier.annual) * 12})
                      </div>
                    )}
                  </div>
                  <Link
                    to="/contact"
                    className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm transition-all mb-6 ${
                      tier.highlighted
                        ? "bg-[#CDAB30] text-[#001232] hover:bg-[#B8961F]"
                        : "bg-[#1A1A1A] text-white hover:bg-[#CDAB30]"
                    }`}
                    data-testid={`button-pricing-${tier.name.toLowerCase()}`}
                  >
                    {tier.cta}
                  </Link>
                  <ul className="space-y-2 flex-1">
                    {Object.entries(tier.features).slice(0, 6).map(([feat, val]) => (
                      <li key={feat} className="flex items-center gap-2 text-xs">
                        {val === false
                          ? <X className={`w-3.5 h-3.5 flex-shrink-0 ${tier.highlighted ? "text-white/20" : "text-[#1A1A1A]/20"}`} />
                          : <Check className="w-3.5 h-3.5 flex-shrink-0 text-[#CDAB30]" />
                        }
                        <span className={tier.highlighted ? "text-white/70" : "text-[#1A1A1A]/70"}>{feat}</span>
                        {typeof val === "string" && (
                          <span className={`ml-auto font-semibold ${tier.highlighted ? "text-white" : "text-[#1A1A1A]"}`}>{val}</span>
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

      {/* Full comparison table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="font-display text-3xl text-[#1A1A1A] mb-10 text-center">Full feature comparison</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-x-auto rounded-lg border border-[#E8E3DC]">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F2EDE8] border-b border-[#E8E3DC]">
                    <th className="text-left px-6 py-4 text-[#1A1A1A]/50 text-sm font-medium">Feature</th>
                    {tiers.map((t) => (
                      <th key={t.name} className={`px-6 py-4 text-center text-sm font-semibold ${t.highlighted ? "text-[#CDAB30]" : "text-[#1A1A1A]"}`}>{t.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((feature, i) => (
                    <tr key={feature} className={`border-b border-[#F2EDE8] last:border-0 ${i % 2 === 0 ? "bg-white" : "bg-[#F2EDE8]/30"}`}>
                      <td className="px-6 py-3.5 text-[#1A1A1A] text-sm">{feature}</td>
                      {tiers.map((tier) => {
                        const val = tier.features[feature as keyof typeof tier.features];
                        return (
                          <td key={tier.name} className={`px-6 py-3.5 text-center ${tier.highlighted ? "bg-[#CDAB30]/5" : ""}`}>
                            {typeof val === "boolean"
                              ? val
                                ? <Check className="w-4 h-4 mx-auto text-[#CDAB30]" />
                                : <X className="w-3.5 h-3.5 mx-auto text-[#1A1A1A]/20" />
                              : <span className="text-sm font-semibold text-[#1A1A1A]">{val}</span>
                            }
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

      {/* À la carte */}
      <section className="py-20 bg-[#F2EDE8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl text-[#1A1A1A] mb-3">Pay as you go</h2>
              <p className="text-[#1A1A1A]/60">No subscription? No problem. One-off services available at any time.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
            <FadeIn>
              <div className="bg-white rounded-lg p-8 border border-[#E8E3DC] text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="font-display text-5xl font-bold text-[#CDAB30] mb-2">$99</div>
                <div className="font-semibold text-[#1A1A1A] text-lg mb-2">BAS Lodgment</div>
                <p className="text-[#1A1A1A]/60 text-sm mb-6">CPA prepares and lodges your BAS with the ATO. Includes review and confirmation.</p>
                <Link to="/contact" className="block bg-[#1A1A1A] text-white py-3 rounded-xl font-semibold text-sm hover:bg-[#CDAB30] transition-colors" data-testid="button-alacarte-bas">
                  Book BAS lodgment
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-lg p-8 border border-[#E8E3DC] text-center hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="font-display text-5xl font-bold text-[#CDAB30] mb-2">$285</div>
                <div className="font-semibold text-[#1A1A1A] text-lg mb-2">Tax Return</div>
                <p className="text-[#1A1A1A]/60 text-sm mb-6">Individual tax return lodgment by a registered CPA. Sole trader schedules included.</p>
                <Link to="/contact" className="block bg-[#1A1A1A] text-white py-3 rounded-xl font-semibold text-sm hover:bg-[#CDAB30] transition-colors" data-testid="button-alacarte-taxreturn">
                  Book tax return
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* ROI Calculator */}
          <FadeIn delay={0.2}>
            <ROICalculator />
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#CDAB30]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-5xl text-white mb-6">Start free. Upgrade when you're ready.</h2>
            <Link to="/tax-survival-pack" className="inline-flex items-center justify-center gap-2 bg-white text-[#CDAB30] font-bold px-10 py-5 rounded-lg hover:bg-[#F2EDE8] transition-all hover:-translate-y-0.5 text-lg" data-testid="button-pricing-bottom-cta">
              Get started — it's free <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
