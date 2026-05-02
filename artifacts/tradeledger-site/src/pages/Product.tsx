import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, BarChart2, Clock, Truck, Briefcase, TrendingUp, Shield, FileText, DollarSign, Users } from "lucide-react";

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
    id: "dashboard",
    icon: BarChart2,
    name: "What You Actually Keep",
    tagline: "Real-time after-tax income. Not a guess. Not end of year. Now.",
    desc: "Most tradies find out how much they owe at tax time. TradeLedger inverts this. The dashboard shows your after-tax income updated in real time as income comes in and expenses go out. Know where you stand every single day.",
    points: [
      "Live after-tax income calculation",
      "GST position updated automatically",
      "Income vs expense trending",
      "Net cash flow by job or project",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "bas",
    icon: Clock,
    name: "BAS Countdown & Lodgment",
    tagline: "Your BAS is due in 28 days. Here's exactly what you owe.",
    desc: "The BAS countdown widget tracks your estimated GST liability in real time and counts down to your lodgment date. When you're ready, one tap prepares your BAS for CPA review. No scrambling. No surprises.",
    points: [
      "Real-time GST liability estimate",
      "Countdown to lodgment date",
      "One-tap lodgment via registered CPA",
      "ATO submission confirmation",
    ],
    color: "#001232",
    dark: true,
  },
  {
    id: "logbook",
    icon: Truck,
    name: "Vehicle Logbook (12-Week Rule)",
    tagline: "The deduction most tradies miss. Worth $3,000–$8,000 a year.",
    desc: "The ATO's 12-week logbook rule lets you claim a percentage of all vehicle running costs — but only if you've kept a compliant logbook during the 12-week period. We automate this from your phone so the claim is always defensible.",
    points: [
      "Automatic trip logging via GPS",
      "Business vs personal use split",
      "12-week compliant logbook generation",
      "Estimated annual deduction value",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "jobs",
    icon: Briefcase,
    name: "Job Management & SOPA",
    tagline: "From quote to payment — with compliance built in.",
    desc: "Manage your full job lifecycle: quote, accept, schedule, invoice, collect. SOPA (Security of Payment Act) compliance is built into every invoice, so your payment rights are protected automatically — no lawyer required.",
    points: [
      "Quote-to-invoice workflow",
      "SOPA-compliant invoicing",
      "Payment schedule tracking",
      "Subcontractor allocation by job",
    ],
    color: "#001232",
    dark: true,
  },
  {
    id: "benchmarking",
    icon: TrendingUp,
    name: "ATO Benchmark Comparison",
    tagline: "Know what the ATO thinks you should earn — before they ask.",
    desc: "The ATO publishes industry benchmarks by trade type and turnover. If your figures fall outside the range, you're more likely to be reviewed. TradeLedger shows you where you sit — and flags when your margins drift out of range.",
    points: [
      "Benchmark comparison by trade type",
      "Turnover-band matched data",
      "Red/amber/green risk rating",
      "Corrective actions if outside range",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "tax",
    icon: Shield,
    name: "Tax Minimisation Strategy",
    tagline: "The strategies a CPA would charge $500 to tell you.",
    desc: "Built with GBS Accountants, the strategy engine identifies tax minimisation opportunities specific to your trade, structure, and turnover. Superannuation timing, asset write-offs, home office claims, trust restructuring flags — all surfaced proactively.",
    points: [
      "Personalised strategy recommendations",
      "Super contribution optimisation",
      "Instant asset write-off alerts",
      "Year-end planning checklist",
    ],
    color: "#001232",
    dark: true,
  },
  {
    id: "advisory",
    icon: FileText,
    name: "Advisory Marketplace",
    tagline: "Your accountant, your broker, your property advisor. One place.",
    desc: "Connect with vetted specialists who understand the construction and trades sector. Tax strategy sessions, mortgage pre-approval, commercial property advice, business funding — all accessible from within the platform.",
    points: [
      "Tax advisory sessions with GBS CPAs",
      "Trade-savvy mortgage broking",
      "Commercial & investment property advice",
      "Business funding & equipment finance",
    ],
    color: "#E8610A",
    dark: false,
  },
  {
    id: "invoicing",
    icon: DollarSign,
    name: "Quoting & Invoicing",
    tagline: "Professional quotes. Fast invoices. Faster payments.",
    desc: "Create and send branded quotes directly from a job. Convert accepted quotes to invoices with one click. Automated payment reminders, receipt tracking, and a live view of what's outstanding vs what's in the bank.",
    points: [
      "Branded quote and invoice templates",
      "One-click quote-to-invoice conversion",
      "Automated payment reminders",
      "Integration with Xero and MYOB",
    ],
    color: "#001232",
    dark: true,
  },
  {
    id: "tpar",
    icon: Users,
    name: "TPAR & Contractor Management",
    tagline: "Pay subbies, stay compliant, avoid ATO penalties.",
    desc: "If you pay subcontractors, you're required to lodge a Taxable Payments Annual Report (TPAR) with the ATO each year. TradeLedger tracks every subcontractor payment throughout the year and auto-populates the TPAR at lodgment time.",
    points: [
      "Subcontractor payment tracking",
      "ABN verification checks",
      "Auto-populated TPAR at year end",
      "Contractor agreement management",
    ],
    color: "#E8610A",
    dark: false,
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
              <p className="text-[#CDAB30] text-xs font-semibold uppercase tracking-widest">The product</p>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
              Every feature.<br />
              Built for <em className="italic text-[#CDAB30]">tradies</em>.
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Nine features. Nine problems solved. Built by accountants who've spent 20 years watching tradies get shortchanged by software that stops at the invoice.
            </p>
            <Link
              to="/pricing"
              className="group inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold pl-7 pr-2 py-2.5 rounded-full hover:bg-white transition-all hover:shadow-2xl hover:shadow-[#CDAB30]/30 hover:-translate-y-0.5"
              data-testid="button-product-cta"
            >
              <span className="text-[15px]">See pricing</span>
              <span className="w-9 h-9 rounded-full bg-[#001232] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                <ArrowRight className="w-4 h-4 text-[#CDAB30]" strokeWidth={2.5} />
              </span>
            </Link>

            {/* Quick feature pills */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
              {features.slice(0, 9).map((f, i) => (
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
                    <span className="text-sm font-semibold" style={{ color: feature.color }}>Feature {i + 1} of {features.length}</span>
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
                <div className={`order-1 ${i % 2 === 0 ? "" : "lg:order-2"} flex justify-center`}>
                  <div className="w-full max-w-sm bg-white rounded-lg shadow-xl border border-[#E8E3DC] overflow-hidden">
                    <div className="bg-[#1A1A1A] px-4 py-3 flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                      <span className="ml-3 text-white/40 text-xs">{feature.name}</span>
                    </div>
                    <div className="p-6 bg-[#F2EDE8] flex flex-col items-center justify-center min-h-48">
                      <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: feature.color }}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="font-display text-xl font-bold text-[#1A1A1A] text-center mb-2">{feature.name}</div>
                      <div className="text-sm text-[#1A1A1A]/50 text-center">{feature.tagline}</div>
                    </div>
                  </div>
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
            <h2 className="font-display text-5xl text-white mb-6">Ready to see it working for your business?</h2>
            <p className="text-white/80 text-xl mb-10">Start free. No credit card required. Takes 3 minutes to set up.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tax-survival-pack" className="inline-flex items-center justify-center gap-2 bg-white text-[#CDAB30] font-bold px-10 py-5 rounded-lg hover:bg-[#F2EDE8] transition-all hover:-translate-y-0.5" data-testid="button-product-bottom-cta">
                Get started free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pricing" className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-bold px-10 py-5 rounded-lg hover:bg-white/30 transition-all border border-white/30" data-testid="button-product-pricing">
                See pricing
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
