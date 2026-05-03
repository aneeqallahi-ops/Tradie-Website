import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Eye, Package, FileSearch, Shield, Check, DollarSign, Clock, Users, Building2 } from "lucide-react";
import FeatureMockup from "@/components/product/FeatureMockup";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

const features = [
  {
    id: "watchtower",
    icon: Eye,
    name: "Compliance Watchtower",
    tagline: "The always-on early-warning system. Nothing surprises you.",
    desc: "We monitor your exact tax position daily. Live BAS countdown, PAYG instalment forecaster, super guarantee tracker, and audit risk score. Never open another ATO letter with a sinking feeling.",
    points: [
      "Live BAS and Income Tax projections",
      "PAYG and Super tracking",
      "ATO benchmark checks",
      "Audit risk scoring",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "deductions",
    icon: FileSearch,
    name: "Deductions Support",
    tagline: "If the ATO lets you claim it, we make sure you do.",
    desc: "We hunt the deductions most tradies miss. Automated 12-week GPS vehicle logbooks, tool depreciation, PPE, home office apportioning, and instant asset write-off flags. All backed by an audit-ready receipt trail.",
    points: [
      "GPS automated vehicle logbooks",
      "Tool and PPE depreciation schedules",
      "Home office, phone, and internet apportioning",
      "Instant asset write-off tracking",
    ],
    color: "#001232",
    dark: true,
  },
  {
    id: "quoting",
    icon: Package,
    name: "Smart Quoting & Purchase Templates",
    tagline: "Quote reality. Live vendor pricing protects your margins.",
    desc: "Pre-built pricing templates calibrated to your trade and region. Sub-modules for Tools, Vehicles, Tech, Materials, and Subcontractors. We connect directly to vendor data so you know the fair market price before you quote the job.",
    points: [
      "Live material pricing (Bunnings, Total Tools, etc)",
      "Vehicle TCO and lease vs buy comparisons",
      "Subcontractor fair labour rates & TPAR checks",
      "Tech and software deductibility splits",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "cpa",
    icon: Shield,
    name: "CPA Signoff & Lodgement",
    tagline: "When the ATO calls, you don't pick up. We do.",
    desc: "A real registered Australian CPA reviews and signs every BAS, TPAR, and tax return. Not a chatbot, not an offshore junior. Complete tax-minimisation strategy sessions and ATO correspondence handling.",
    points: [
      "Quarterly BAS lodgement & CPA review",
      "Annual tax return and TPAR lodgement",
      "Tax minimisation strategy sessions",
      "Full ATO correspondence handling",
    ],
    color: "#001232",
    dark: true,
  },
];

export default function Product() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="relative bg-[#001232] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 60% 50% at 50% 30%, black, transparent)" }} />
        <div className="absolute -top-20 right-1/4 w-[32rem] h-[32rem] bg-[#CDAB30]/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -top-20 left-1/4 w-[24rem] h-[24rem] bg-[#CDAB30]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30] animate-pulse" />
              <p className="text-[#CDAB30] text-xs font-semibold uppercase tracking-widest">The Service</p>
            </div>
            <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
              Four pillars to absolute <br />
              <em className="italic text-[#CDAB30]">peace of mind</em>.
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              We replace nine disjointed software features with four cohesive compliance services. We watch your numbers, hunt your deductions, protect your quotes, and take the fall with the ATO.
            </p>
            <Link
              to="/pricing"
              className="group inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold pl-7 pr-2 py-2.5 rounded-full hover:bg-white transition-all hover:shadow-2xl hover:shadow-[#CDAB30]/30 hover:-translate-y-0.5"
              data-testid="button-product-cta"
            >
              <span className="text-[15px]">See pricing tiers</span>
              <span className="w-9 h-9 rounded-full bg-[#001232] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowRight className="w-4 h-4 text-[#CDAB30]" strokeWidth={2.5} />
              </span>
            </Link>

            {/* Quick feature pills */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {features.map((f, i) => (
                <motion.span
                  key={f.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.04 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/65 text-xs font-medium"
                >
                  <f.icon className="w-3 h-3 text-[#CDAB30]" />
                  {f.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vendor Logo Strip for Smart Quoting preview */}
      <section className="bg-white border-b border-[#E8E3DC] py-8">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[#1A1A1A]/40 text-xs font-semibold uppercase tracking-widest mb-6">Smart Quoting data supplied by</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
              <span className="font-display text-xl font-bold text-[#001232]">Bunnings</span>
              <span className="font-display text-xl font-bold text-[#001232]">Total Tools</span>
              <span className="font-display text-xl font-bold text-[#001232]">Sydney Tools</span>
              <span className="font-display text-xl font-bold text-[#001232]">Toyota Fleet</span>
              <span className="font-display text-xl font-bold text-[#001232]">Officeworks</span>
            </div>
         </div>
      </section>

      {/* Feature sections */}
      {features.map((feature, i) => (
        <section key={feature.id} className={`py-20 ${feature.dark ? "bg-[#001232]" : i % 2 === 0 ? "bg-white" : "bg-[#F2EDE8]"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 === 0 ? "" : "lg:grid-flow-dense"}`}>
              <FadeIn>
                <div className={`order-2 ${i % 2 === 0 ? "" : "lg:order-1"}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: feature.color + "20" }}>
                      <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                    </div>
                    <span className="text-sm font-semibold" style={{ color: feature.color }}>Service Pillar {i + 1} of {features.length}</span>
                  </div>
                  <h2 className={`font-display text-3xl sm:text-4xl mb-3 ${feature.dark ? "text-white" : "text-[#1A1A1A]"}`}>{feature.name}</h2>
                  <p className={`text-lg font-medium mb-4 ${feature.dark ? "text-white/70" : "text-[#1A1A1A]/60"}`}>{feature.tagline}</p>
                  <p className={`leading-relaxed mb-6 ${feature.dark ? "text-white/50" : "text-[#1A1A1A]/60"}`}>{feature.desc}</p>
                  <ul className="space-y-2">
                    {feature.points.map(p => (
                      <li key={p} className="flex items-center gap-2 text-sm">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: feature.color + "20" }}>
                          <span style={{ color: feature.color }} className="text-xs font-bold">&#10003;</span>
                        </span>
                        <span className={feature.dark ? "text-white/70" : "text-[#1A1A1A]/70"}>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              <FadeIn delay={0.15}>
                <div className={`order-1 ${i % 2 === 0 ? "" : "lg:order-2"} flex justify-center relative`}>
                  <div className="absolute -inset-8 pointer-events-none" aria-hidden>
                    <div
                      className={`absolute inset-0 rounded-[3rem] blur-3xl ${feature.dark ? "opacity-20" : "opacity-10"}`}
                      style={{ background: `radial-gradient(ellipse at center, ${feature.color}, transparent 65%)` }}
                    />
                  </div>
                  {/* Reuse existing mockups mapping roughly to new concepts */}
                  {feature.id === "watchtower" && <FeatureMockup id="dashboard" dark={feature.dark} />}
                  {feature.id === "deductions" && <FeatureMockup id="logbook" dark={feature.dark} />}
                  {feature.id === "quoting" && <FeatureMockup id="benchmarking" dark={feature.dark} />}
                  {feature.id === "cpa" && <FeatureMockup id="tax" dark={feature.dark} />}
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-24 bg-[#CDAB30]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-5xl text-white mb-6">Stop worrying about the ATO.</h2>
            <p className="text-white/80 text-xl mb-10">Get the 5-Day Tax Survival Pack and take the first step towards total peace of mind.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tax-survival-pack" className="inline-flex items-center justify-center gap-2 bg-white text-[#CDAB30] font-bold px-10 py-5 rounded-lg hover:bg-[#F2EDE8] transition-all hover:-translate-y-0.5" data-testid="button-product-bottom-cta">
                Get the free pack <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-bold px-10 py-5 rounded-lg hover:bg-white/30 transition-all border border-white/30" data-testid="button-product-pricing">
                View service tiers
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
