import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/effects/MagneticButton";
import AnimatedNumber from "@/components/effects/AnimatedNumber";
import RevealText from "@/components/effects/RevealText";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Star, Shield, Eye, AlertTriangle, ClipboardCheck, FileSearch, Wrench, Package, Users } from "lucide-react";
import GBSLockup from "@/components/brand/GBSLockup";

function DashboardMockup() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1800);
    return () => clearInterval(id);
  }, []);
  const basAmount = 4280 + (tick % 5) * 37;
  const keepAmount = 68400 + (tick % 7) * 120;
  const daysLeft = 28 - (tick % 28);

  return (
    <div className="bg-white rounded-lg shadow-2xl overflow-hidden border border-[#E8E3DC] w-full max-w-sm">
      {/* App bar */}
      <div className="bg-[#1A1A1A] px-4 py-3 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-3 text-white/40 text-xs font-mono">Tradie Watchtower</span>
      </div>
      {/* What you keep */}
      <div className="bg-[#F2EDE8] px-5 pt-5 pb-3">
        <p className="text-[#1A1A1A]/50 text-xs font-medium uppercase tracking-widest mb-1">Income Tax Projection</p>
        <motion.div
          key={keepAmount}
          initial={{ opacity: 0.7, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-[#1A1A1A]"
        >
          ${keepAmount.toLocaleString()}
        </motion.div>
        <p className="text-[#1A1A1A]/40 text-xs mt-1">Estimated liability covered</p>
      </div>
      {/* BAS countdown */}
      <div className="mx-5 -mt-1 mb-3 bg-[#CDAB30] text-[#001232] rounded-xl px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-orange-100">BAS Countdown</p>
          <motion.span
            key={daysLeft}
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            className="text-2xl font-display font-bold"
          >
            {daysLeft} days
          </motion.span>
        </div>
        <div className="text-right">
          <p className="text-xs text-orange-100">Estimated Liability</p>
          <motion.span
            key={basAmount}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            className="text-lg font-bold"
          >
            ${basAmount.toLocaleString()}
          </motion.span>
        </div>
      </div>
      {/* Expense bars */}
      <div className="px-5 pb-5 space-y-2">
        {[
          { label: "PAYG Forecaster", pct: 68, color: "#E8610A" },
          { label: "Super Guarantee", pct: 42, color: "#CDAB30" },
          { label: "TPAR Readiness", pct: 29, color: "#1A1A1A" },
          { label: "Audit Risk Score", pct: 17, color: "#6B7280" },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#1A1A1A]/70">{item.label}</span>
              <span className="font-medium text-[#1A1A1A]">Live</span>
            </div>
            <div className="h-1.5 bg-[#F2EDE8] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.pct}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full"
                style={{ backgroundColor: item.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const problems = [
  {
    icon: AlertTriangle,
    title: "The ATO Ambush",
    stat: "7,000+",
    desc: "Construction businesses face tax surprises every year. When you run your books blind, the first time you see your real liability is when the bill arrives. We stop this completely.",
    color: "#E8610A",
  },
  {
    icon: FileSearch,
    title: "Missed Deductions",
    stat: "$8,000",
    desc: "The average value of legitimate claims left on the table. Vehicle logbooks, apportioned phone bills, tool depreciation. We hunt these down automatically.",
    color: "#CDAB30",
  },
  {
    icon: Wrench,
    title: "Pricing in the Dark",
    stat: "Live Data",
    desc: "Quoting a job based on last year's material costs destroys margins. Our quoting templates connect to live vendor pricing so you charge reality, not a guess.",
    color: "#1A1A1A",
  },
];

const bentoFeatures: Array<{
  title: string;
  desc: string;
  icon: any;
  size: "tall" | "wide" | "sq" | "banner";
  accent: "navy" | "gold" | "cream";
  metric?: { label: string; value: string };
}> = [
  {
    title: "Compliance Watchtower",
    desc: "Always-on early warning. We watch your BAS countdown, PAYG, and super guarantee so nothing surprises you.",
    icon: Eye,
    size: "tall",
    accent: "navy",
    metric: { label: "Status", value: "Watching" },
  },
  {
    title: "Smart Quoting & Templates",
    desc: "Pre-built templates synced to live vendor pricing. Protect your margins before the job starts.",
    icon: Package,
    size: "wide",
    accent: "gold",
    metric: { label: "Vendors", value: "Live sync" },
  },
  {
    title: "Deductions Support",
    desc: "If the ATO lets you claim it, we make sure you do. GPS logbooks, tools, PPE, home office.",
    icon: FileSearch,
    size: "sq",
    accent: "cream",
    metric: { label: "Tracking", value: "Active" },
  },
  {
    title: "ATO-Defensible Trail",
    desc: "Receipts, GPS data, and vendor matches attached to every claim.",
    icon: Shield,
    size: "sq",
    accent: "cream",
    metric: { label: "Audit ready", value: "Yes" },
  },
  {
    title: "CPA Signoff",
    desc: "A registered Australian CPA reviews every BAS, TPAR, and tax return before lodgment.",
    icon: ClipboardCheck,
    size: "wide",
    accent: "navy",
    metric: { label: "Signed by", value: "CPA" },
  },
  {
    title: "When the ATO calls, we answer.",
    desc: "Full correspondence handling and tax-minimisation strategy.",
    icon: Users,
    size: "banner",
    accent: "gold",
    metric: { label: "Protection", value: "Active" },
  },
];

const productScreens = [
  { label: "We watch the clock", desc: "Our Compliance Watchtower monitors your BAS countdown, PAYG, and super liabilities 24/7. You know exactly what is coming weeks in advance.", icon: Eye },
  { label: "We hunt the deductions", desc: "We track your vehicle logbook via GPS, log your tool purchases, and apportion your home office so nothing is missed.", icon: FileSearch },
  { label: "We protect your margin", desc: "Our Smart Quoting templates pull live vendor pricing for materials and tools so you quote based on today's reality.", icon: Package },
  { label: "We sign it off", desc: "Before anything goes to the ATO, a registered Australian CPA reviews it, signs it, and takes the responsibility.", icon: Shield },
];

const testimonials = [
  { name: "Dave Hennessy", trade: "Electrician", location: "Penrith, NSW", quote: "I used to lose sleep over the June BAS. Now the Watchtower tells me my exact liability six weeks out. The fear is just gone.", avatar: "DH" },
  { name: "Bec Turner", trade: "Plumber", location: "Geelong, VIC", quote: "The Smart Quoting templates changed my business. It pulls live material costs so I never underquote a bathroom fitout again.", avatar: "BT" },
  { name: "Matty Kowalski", trade: "Builder", location: "Sunshine Coast, QLD", quote: "If the ATO audits me tomorrow, I have zero stress. Every receipt, every logbook entry is CPA-reviewed and locked in.", avatar: "MK" },
  { name: "Sharon Wu", trade: "Painter", location: "Brunswick, VIC", quote: "Having a real CPA handle the ATO correspondence means I can just focus on the tools. I don't even look at ATO letters anymore.", avatar: "SW" },
];

const faqs = [
  { q: "Is this a software company or an accounting service?", a: "We are a productised compliance service that comes with software. Built and operated by GBS Accountants, a registered Australian firm. We provide the software to track your data, and our CPAs provide the human oversight and lodgment." },
  { q: "How does the Smart Quoting feature work?", a: "Our quoting templates connect directly to vendor data. When you quote a job, the prices for materials and equipment reflect real market data, protecting your margin from sudden price hikes." },
  { q: "What happens if the ATO audits me?", a: "Our system builds an ATO-defensible audit trail automatically. Every deduction has receipts, GPS data, and vendor matches attached. Plus, because our CPAs sign off on your lodgments, we handle the ATO correspondence for you." },
  { q: "Do you really catch missed deductions?", a: "Yes. Most tradies miss out on apportioned phone bills, union fees, or the full value of the 12-week vehicle logbook rule. We set up automated tracking for these specifically." },
  { q: "Can I keep my current bookkeeper?", a: "Tradie is designed to be a complete compliance solution. If you want true peace of mind, our CPAs need to manage the full lodgment process to guarantee the results." },
];

function ProblemCard({ problem, index }: { problem: typeof problems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#F2EDE8] rounded-lg p-8 border border-[#E8E3DC] group hover:border-[#CDAB30]/30 hover:shadow-lg transition-all"
      data-testid={`card-problem-${index}`}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: problem.color + "15" }}>
        <problem.icon className="w-6 h-6" style={{ color: problem.color }} />
      </div>
      <p className="text-2xl font-display font-bold mb-1" style={{ color: problem.color }}>{problem.stat}</p>
      <h3 className="text-lg font-semibold text-[#1A1A1A] mb-3">{problem.title}</h3>
      <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">{problem.desc}</p>
    </motion.div>
  );
}

function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const total = testimonials.length;
  const maxIndex = total - 1;

  const prev = useCallback(() => setCurrent(c => Math.max(0, c - 1)), []);
  const next = useCallback(() => setCurrent(c => Math.min(maxIndex, c + 1)), [maxIndex]);

  const getOffset = () => {
    if (!containerRef.current) return "0px";
    const cardEl = containerRef.current.querySelector<HTMLElement>("[data-carousel-card]");
    if (!cardEl) return "0px";
    const cardWidth = cardEl.offsetWidth + 24; 
    return `-${current * cardWidth}px`;
  };

  return (
    <div data-testid="testimonial-carousel" data-current={current}>
      <div className="overflow-hidden" ref={containerRef} aria-label="Testimonials carousel">
        <div
          className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${getOffset()})` }}
        >
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              data-carousel-card
              className="flex-none w-full md:w-[calc(50%-12px)]"
            >
              <div
                className="bg-white rounded-lg p-8 border border-[#E8E3DC] h-full"
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex mb-4 gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#E8610A] text-[#CDAB30]" />
                  ))}
                </div>
                <blockquote className="text-[#1A1A1A]/80 leading-relaxed mb-6 text-sm">
                  "{t.quote}"
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#001232] flex items-center justify-center text-white text-sm font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-[#1A1A1A] text-sm">{t.name}</div>
                    <div className="text-[#1A1A1A]/50 text-xs">{t.trade} &middot; {t.location}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={prev}
          disabled={current === 0}
          className="w-10 h-10 rounded-full bg-white border border-[#E8E3DC] flex items-center justify-center text-[#1A1A1A] hover:border-[#CDAB30] hover:text-[#CDAB30] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous testimonial"
          data-testid="button-testimonial-prev"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex gap-2">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all ${i === current ? "bg-[#CDAB30] w-6" : "bg-[#E8E3DC] w-2"}`}
              aria-label={`Go to testimonial ${i + 1}`}
              data-testid={`dot-testimonial-${i}`}
              data-active={i === current ? "true" : "false"}
            />
          ))}
        </div>
        <button
          onClick={next}
          disabled={current >= maxIndex}
          className="w-10 h-10 rounded-full bg-white border border-[#E8E3DC] flex items-center justify-center text-[#1A1A1A] hover:border-[#CDAB30] hover:text-[#CDAB30] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next testimonial"
          data-testid="button-testimonial-next"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeScreen, setActiveScreen] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  
  const prefersReducedMotion = useReducedMotion();
  const [tourPaused, setTourPaused] = useState(false);

  useEffect(() => {
    if (tourPaused || prefersReducedMotion) return;
    const id = setInterval(() => {
      setActiveScreen((s) => (s + 1) % productScreens.length);
    }, 4500);
    return () => clearInterval(id);
  }, [tourPaused, prefersReducedMotion]);

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section ref={heroRef} className="relative bg-[#001232] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)" }} />
        <div className="absolute -top-32 right-[10%] w-[40rem] h-[40rem] bg-[#CDAB30]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 -left-32 w-[28rem] h-[28rem] bg-[#CDAB30]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#CDAB30]/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
              >
                <span className="inline-flex items-center gap-1.5 bg-[#CDAB30]/15 text-[#CDAB30] text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest">
                  <span className="w-1 h-1 rounded-full bg-[#CDAB30] animate-pulse" />
                  Free 5-Day Pack
                </span>
                <span className="text-white/70 text-xs">Learn how to beat compliance fear</span>
                <ArrowUpRight className="w-3 h-3 text-white/50" />
              </motion.div>

              <h1 className="font-display text-[44px] sm:text-6xl lg:text-7xl xl:text-[80px] font-normal text-white leading-[0.98] tracking-[-0.02em] mb-7">
                Sleep at night.{" "}
                <br />
                The ATO won't{" "}
                <span className="relative inline-block">
                  <em className="italic text-[#CDAB30]">surprise you.</em>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <motion.path
                      d="M2 8 Q 50 2, 100 7 T 198 6"
                      fill="none"
                      stroke="#CDAB30"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={heroInView ? { pathLength: 1 } : {}}
                      transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-white/60 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                A done-for-you compliance service for tradies. We watch the books, claim every deduction, connect your quotes to live vendor pricing, and sign off on everything. Peace of mind, guaranteed.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <MagneticButton strength={0.3}>
                  <Link
                    to="/tax-survival-pack"
                    className="group inline-flex items-center justify-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold pl-7 pr-2 py-2.5 rounded-full hover:bg-white transition-colors hover:shadow-2xl hover:shadow-[#CDAB30]/30"
                    data-testid="button-hero-primary"
                  >
                    <span className="text-[15px]">Get the Compliance Pack</span>
                    <span className="w-9 h-9 rounded-full bg-[#001232] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                      <ArrowRight className="w-4 h-4 text-[#CDAB30]" strokeWidth={2.5} />
                    </span>
                  </Link>
                </MagneticButton>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-[#001232] bg-[#F2EDE8] flex items-center justify-center">
                        <Shield className="w-3.5 h-3.5 text-[#001232]" />
                      </div>
                    ))}
                  </div>
                  <span className="text-white/50 text-xs font-medium uppercase tracking-widest pl-1">
                    CPA Backed
                  </span>
                </div>
                <div className="w-px h-8 bg-white/10" />
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-1 mb-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-[#CDAB30] text-[#CDAB30]" />)}
                  </div>
                  <span className="text-white/50 text-xs font-medium">Protecting 500+ tradies</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative lg:-right-12"
            >
              <DashboardMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vendor Logo Strip */}
      <section className="bg-white border-b border-[#E8E3DC] py-10">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-[#1A1A1A]/40 text-xs font-semibold uppercase tracking-widest mb-3">Smart Quoting templates synced with live vendor data</p>
            <p className="text-[#1A1A1A]/60 text-sm mb-6">Five template categories: Tools, Vehicles, Tech, Materials, Subcontractors.</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
              <span className="font-display text-xl font-bold text-[#001232]">Bunnings</span>
              <span className="font-display text-xl font-bold text-[#001232]">Total Tools</span>
              <span className="font-display text-xl font-bold text-[#001232]">Sydney Tools</span>
              <span className="font-display text-xl font-bold text-[#001232]">Toyota Fleet</span>
              <span className="font-display text-xl font-bold text-[#001232]">Officeworks</span>
            </div>
         </div>
      </section>

      {/* Problems / Fears */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-6">
                Compliance shouldn't keep you awake.
              </h2>
              <p className="text-lg text-[#1A1A1A]/60">
                The traditional accounting model waits until the end of the year to tell you the bad news. We fix the fear before it happens.
              </p>
            </div>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {problems.map((p, i) => (
              <ProblemCard key={p.title} problem={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 4 Category Bento */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">
                  The Complete Compliance Service
                </h2>
                <p className="text-[#1A1A1A]/60 text-lg">
                  Four core pillars. Everything you need to be audit-proof, profitable, and relaxed.
                </p>
              </div>
              <Link to="/product" className="inline-flex items-center gap-2 text-[#CDAB30] font-semibold hover:text-[#001232] transition-colors">
                View all features <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[220px]">
            {bentoFeatures.map((f, i) => {
              const bg = f.accent === "navy" ? "bg-[#001232]" : f.accent === "gold" ? "bg-[#CDAB30]" : "bg-white";
              const textPrimary = f.accent === "navy" ? "text-white" : "text-[#1A1A1A]";
              const textSecondary = f.accent === "navy" ? "text-white/60" : "text-[#1A1A1A]/60";
              const colSpan = f.size === "banner" ? "lg:col-span-4" : f.size === "wide" ? "lg:col-span-2" : "lg:col-span-1";
              const rowSpan = f.size === "tall" ? "row-span-2" : "row-span-1";

              return (
                <FadeInSection key={f.title} delay={i * 0.1}>
                  <div
                    className={`${bg} ${colSpan} ${rowSpan} rounded-2xl p-6 h-full flex flex-col border border-[#E8E3DC] hover:shadow-xl transition-all group overflow-hidden relative`}
                    data-testid={`bento-${i}`}
                  >
                    <div className="flex justify-between items-start mb-auto relative z-10">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${f.accent === "navy" ? "bg-white/10" : "bg-[#1A1A1A]/5"}`}>
                        <f.icon className={`w-5 h-5 ${textPrimary}`} />
                      </div>
                      {f.metric && (
                        <div className="text-right">
                          <div className={`text-[10px] uppercase tracking-wider font-semibold ${textSecondary}`}>{f.metric.label}</div>
                          <div className={`text-sm font-bold ${textPrimary}`}>{f.metric.value}</div>
                        </div>
                      )}
                    </div>
                    <div className="relative z-10 mt-6">
                      <h3 className={`font-display text-xl sm:text-2xl font-bold mb-2 ${textPrimary}`}>{f.title}</h3>
                      <p className={`text-sm leading-relaxed ${textSecondary}`}>{f.desc}</p>
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tour section */}
      <section className="py-24 bg-[#001232] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">What we do for you every week</h2>
              <p className="text-white/60 text-lg max-w-2xl mx-auto">
                No more Sunday nights scrambling for receipts. The service runs quietly in the background.
              </p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative h-[500px] rounded-2xl border border-white/10 bg-[#001232] overflow-hidden flex items-center justify-center p-8">
               <div className="absolute inset-0 bg-gradient-to-br from-[#CDAB30]/5 via-transparent to-transparent" />
               <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreen}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10 w-full max-w-md mx-auto text-center"
                  >
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-[#CDAB30]/10 flex items-center justify-center mb-8">
                      {productScreens[activeScreen].icon && (
                        <div className="text-[#CDAB30]">
                          {(() => {
                             const Icon = productScreens[activeScreen].icon;
                             return <Icon className="w-10 h-10" />;
                          })()}
                        </div>
                      )}
                    </div>
                    <h3 className="font-display text-3xl text-white mb-4">{productScreens[activeScreen].label}</h3>
                    <p className="text-white/60 text-lg">{productScreens[activeScreen].desc}</p>
                  </motion.div>
               </AnimatePresence>
            </div>

            <div
              className="order-1 lg:order-2 space-y-3"
              onMouseEnter={() => setTourPaused(true)}
              onMouseLeave={() => setTourPaused(false)}
            >
              {productScreens.map((s, i) => (
                <button
                  key={s.label}
                  onClick={() => setActiveScreen(i)}
                  className={`w-full text-left p-6 rounded-xl border transition-all ${
                    activeScreen === i
                      ? "bg-white/10 border-white/20 shadow-lg"
                      : "bg-transparent border-transparent hover:bg-white/5"
                  }`}
                  data-testid={`button-tour-${i}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      activeScreen === i ? "bg-[#CDAB30] text-[#001232]" : "bg-white/5 text-white/40"
                    }`}>
                      <s.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-display text-xl transition-colors ${activeScreen === i ? "text-white" : "text-white/60"}`}>
                        {s.label}
                      </h4>
                      <AnimatePresence>
                        {activeScreen === i && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="text-sm text-white/50 mt-2 leading-relaxed overflow-hidden"
                          >
                            {s.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-[#1A1A1A] mb-4">You're in good company.</h2>
              <p className="text-[#1A1A1A]/60">500+ Australian tradies trust us to handle their compliance.</p>
            </div>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <TestimonialCarousel />
          </FadeInSection>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl text-[#1A1A1A]">Questions?</h2>
            </div>
          </FadeInSection>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <FadeInSection key={i} delay={i * 0.1}>
                <div className="border border-[#E8E3DC] rounded-xl overflow-hidden bg-[#F2EDE8]/50" data-testid={`faq-${i}`}>
                  <button
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  >
                    <span className="font-semibold text-[#1A1A1A]">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-[#CDAB30] transition-transform ${activeFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {activeFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-[#1A1A1A]/70 leading-relaxed text-sm">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#CDAB30]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <h2 className="font-display text-5xl text-white mb-6">Stop bracing for the ATO. Start sleeping.</h2>
            <p className="text-white/80 text-xl mb-10">Grab the free 5-Day Compliance Survival Pack and see exactly where the surprises hide.</p>
            <Link
              to="/tax-survival-pack"
              className="inline-flex items-center justify-center gap-2 bg-[#001232] text-white font-bold px-10 py-5 rounded-full hover:bg-[#001232]/85 transition-all hover:-translate-y-0.5 hover:shadow-xl text-lg"
              data-testid="button-home-bottom-cta"
            >
              Get the Compliance Survival Pack <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
