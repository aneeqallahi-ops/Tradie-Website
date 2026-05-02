import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { BarChart2, Clock, Truck, Briefcase, TrendingUp, Shield, FileText, DollarSign, Users, ArrowRight } from "lucide-react";
import { TiltCard } from "@/components/effects/TiltCard";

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
    desc: "Most tradies find out how much they owe at tax time. Tradie inverts this. The dashboard shows your after-tax income updated in real time as income comes in and expenses go out. Know where you stand every single day.",
    points: [
      "Live after-tax income calculation",
      "GST position updated automatically",
      "Income vs expense trending",
      "Net cash flow by job or project",
    ]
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
    ]
  },
  {
    id: "logbook",
    icon: Truck,
    name: "Vehicle Logbook (12-Week Rule)",
    tagline: "The deduction most tradies miss. Worth $3,000–$8,000 a year.",
    desc: "The ATO's 12-week logbook rule lets you claim a percentage of all vehicle running costs, but only if you've kept a compliant logbook during the 12-week period. We automate this from your phone so the claim is always defensible.",
    points: [
      "Automatic trip logging via GPS",
      "Business vs personal use split",
      "12-week compliant logbook generation",
      "Estimated annual deduction value",
    ]
  },
  {
    id: "jobs",
    icon: Briefcase,
    name: "Job Management & SOPA",
    tagline: "From quote to payment, with compliance built in.",
    desc: "Manage your full job lifecycle: quote, accept, schedule, invoice, collect. SOPA (Security of Payment Act) compliance is built into every invoice, so your payment rights are protected automatically, no lawyer required.",
    points: [
      "Quote-to-invoice workflow",
      "SOPA-compliant invoicing",
      "Payment schedule tracking",
      "Subcontractor allocation by job",
    ]
  },
  {
    id: "benchmarking",
    icon: TrendingUp,
    name: "ATO Benchmark Comparison",
    tagline: "Know what the ATO thinks you should earn, before they ask.",
    desc: "The ATO publishes industry benchmarks by trade type and turnover. If your figures fall outside the range, you're more likely to be reviewed. Tradie shows you where you sit, and flags when your margins drift out of range.",
    points: [
      "Benchmark comparison by trade type",
      "Turnover-band matched data",
      "Red/amber/green risk rating",
      "Corrective actions if outside range",
    ]
  },
  {
    id: "tax",
    icon: Shield,
    name: "Tax Minimisation Strategy",
    tagline: "The strategies a CPA would charge $500 to tell you.",
    desc: "Built with GBS Accountants, the strategy engine identifies tax minimisation opportunities specific to your trade, structure, and turnover. Superannuation timing, asset write-offs, home office claims, trust restructuring flags, all surfaced proactively.",
    points: [
      "Personalised strategy recommendations",
      "Super contribution optimisation",
      "Instant asset write-off alerts",
      "Year-end planning checklist",
    ]
  },
  {
    id: "advisory",
    icon: FileText,
    name: "Advisory Marketplace",
    tagline: "Your accountant, your broker, your property advisor. One place.",
    desc: "Connect with vetted specialists who understand the construction and trades sector. Tax strategy sessions, mortgage pre-approval, commercial property advice, business funding, all accessible from within the platform.",
    points: [
      "Tax advisory sessions with GBS CPAs",
      "Trade-savvy mortgage broking",
      "Commercial & investment property advice",
      "Business funding & equipment finance",
    ]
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
    ]
  },
  {
    id: "tpar",
    icon: Users,
    name: "TPAR & Contractor Management",
    tagline: "Pay subbies, stay compliant, avoid ATO penalties.",
    desc: "If you pay subcontractors, you're required to lodge a Taxable Payments Annual Report (TPAR) with the ATO each year. Tradie tracks every subcontractor payment throughout the year and auto-populates the TPAR at lodgment time.",
    points: [
      "Subcontractor payment tracking",
      "ABN verification checks",
      "Auto-populated TPAR at year end",
      "Contractor agreement management",
    ]
  },
];

export default function Product() {
  return (
    <div className="pt-32 pb-20">
      <section className="relative px-6 mb-32">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">Platform Features</p>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter">
              EVERY FEATURE.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text italic">BUILT FOR TRADIES.</span>
            </h1>
            <p className="text-white/50 text-lg font-mono max-w-2xl mx-auto mb-10 leading-relaxed">
              Nine features. Nine problems solved. Built by accountants who've spent 20 years watching tradies get shortchanged by software that stops at the invoice.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-32">
          {features.map((feature, i) => (
            <div key={feature.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${i % 2 === 0 ? '' : 'lg:grid-flow-dense'}`}>
              <FadeIn>
                <div className={`order-2 ${i % 2 === 0 ? '' : 'lg:order-1'}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-primary/10 border border-primary/20">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-primary">Feature 0{i + 1}</span>
                  </div>
                  <h2 className="font-display text-4xl text-white uppercase tracking-tighter mb-4">{feature.name}</h2>
                  <p className="text-xl font-bold text-white/80 mb-6 italic">{feature.tagline}</p>
                  <p className="text-white/50 font-mono text-sm leading-relaxed mb-8">{feature.desc}</p>
                  <ul className="space-y-3">
                    {feature.points.map(p => (
                      <li key={p} className="flex items-center gap-3 text-sm font-mono text-white/70">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full neon-border"></span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
              
              <FadeIn delay={0.2}>
                <div className={`order-1 ${i % 2 === 0 ? '' : 'lg:order-2'} relative`}>
                  <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full" />
                  <TiltCard className="w-full">
                    <div className="glass-panel p-8 rounded-3xl min-h-[400px] flex flex-col justify-between border-primary/20 hover:border-primary/50 transition-colors relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[80px] rounded-full group-hover:bg-primary/40 transition-colors" />
                      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                        <div className="font-mono text-xs text-white/40 uppercase">Module / {feature.id}</div>
                        <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                      </div>
                      <div className="flex-1 flex items-center justify-center">
                        <feature.icon className="w-32 h-32 text-primary/20 group-hover:text-primary/40 transition-colors" strokeWidth={1} />
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-32 py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="font-display text-5xl md:text-6xl text-white mb-6 uppercase tracking-tighter">Ready to see it working?</h2>
            <p className="text-white/50 font-mono mb-10">Start free. No credit card required. Takes 3 minutes to set up.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/tax-survival-pack" className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white hover:text-black transition-colors neon-border">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
