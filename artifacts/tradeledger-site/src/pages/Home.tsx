import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "@/components/effects/MagneticButton";
import AnimatedNumber from "@/components/effects/AnimatedNumber";
import RevealText from "@/components/effects/RevealText";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Star, Shield, Clock, TrendingUp, FileText, Truck, BarChart2, Briefcase, Wallet, Zap, Sparkles, Receipt, PieChart } from "lucide-react";
// (X icon removed with comparison table)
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
        <span className="ml-3 text-white/40 text-xs font-mono">Tradie</span>
      </div>
      {/* What you keep */}
      <div className="bg-[#F2EDE8] px-5 pt-5 pb-3">
        <p className="text-[#1A1A1A]/50 text-xs font-medium uppercase tracking-widest mb-1">What you actually keep</p>
        <motion.div
          key={keepAmount}
          initial={{ opacity: 0.7, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold text-[#1A1A1A]"
        >
          ${keepAmount.toLocaleString()}
        </motion.div>
        <p className="text-[#1A1A1A]/40 text-xs mt-1">After all tax &amp; expenses this quarter</p>
      </div>
      {/* BAS countdown */}
      <div className="mx-5 -mt-1 mb-3 bg-[#CDAB30] text-[#001232] rounded-xl px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-orange-100">BAS due in</p>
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
          <p className="text-xs text-orange-100">Estimated liability</p>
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
          { label: "Materials & Supplies", pct: 68, color: "#E8610A" },
          { label: "Vehicle & Travel", pct: 42, color: "#CDAB30" },
          { label: "Subcontractors", pct: 29, color: "#1A1A1A" },
          { label: "Tools & Equipment", pct: 17, color: "#6B7280" },
        ].map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-[#1A1A1A]/70">{item.label}</span>
              <span className="font-medium text-[#1A1A1A]">{item.pct}%</span>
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
    icon: TrendingUp,
    title: "Financial Leakage",
    stat: "$15,000–$20,000",
    desc: "The average Australian tradie overpays in tax each year because no one is watching their numbers in real time. That's a new van sitting in someone else's driveway.",
    color: "#E8610A",
  },
  {
    icon: Clock,
    title: "Admin Burnout",
    stat: "6+ hours/week",
    desc: "Chasing invoices, logging receipts, reconciling bank feeds, tradies are running their books at midnight after a 10-hour day on site. This is not why you started your own business.",
    color: "#CDAB30",
  },
  {
    icon: FileText,
    title: "The Tax Surprise",
    stat: "7,000+ ATO tip-offs",
    desc: "Construction workers were reported to the ATO in 2024–25. Tax bills that arrive as a surprise aren't just stressful, they can shut down a business. Yours shouldn't be one of them.",
    color: "#1A1A1A",
  },
];

const bentoFeatures: Array<{
  title: string;
  desc: string;
  icon: typeof Wallet;
  size: "tall" | "wide" | "sq" | "banner";
  accent: "navy" | "gold" | "cream";
  metric?: { label: string; value: string };
}> = [
  {
    title: "What you actually keep",
    desc: "Live tax-aware P&L. Watch every dollar from invoice to inbox.",
    icon: Wallet,
    size: "tall",
    accent: "navy",
    metric: { label: "Net this quarter", value: "$68,420" },
  },
  {
    title: "BAS countdown",
    desc: "Know your liability weeks before it's due. Lodge in one tap.",
    icon: Clock,
    size: "wide",
    accent: "gold",
    metric: { label: "Due in", value: "28 days" },
  },
  {
    title: "Vehicle logbook",
    desc: "12-week rule, automated from your phone.",
    icon: Truck,
    size: "sq",
    accent: "cream",
    metric: { label: "Logged", value: "4,821 km" },
  },
  {
    title: "ATO benchmark check",
    desc: "Compare your margins against the official trade benchmarks before the ATO does.",
    icon: PieChart,
    size: "sq",
    accent: "cream",
    metric: { label: "Status", value: "Within range" },
  },
  {
    title: "Receipt capture",
    desc: "Snap a receipt, auto-categorised, GST-coded, attached to a job.",
    icon: Receipt,
    size: "wide",
    accent: "navy",
    metric: { label: "This week", value: "23 receipts" },
  },
  {
    title: "A real CPA on your account",
    desc: "When the ATO calls, you don't pick up. We do.",
    icon: Shield,
    size: "banner",
    accent: "gold",
    metric: { label: "Avg. response", value: "< 4 hrs" },
  },
];

const productScreens = [
  { label: "Dashboard", desc: "See exactly what you keep after tax. Every job, every expense, every dollar, accounted for in real time.", icon: BarChart2 },
  { label: "BAS Countdown", desc: "Never be caught off guard by a BAS bill again. Know your liability weeks before it's due, with one-tap lodgment when you're ready.", icon: Clock },
  { label: "Vehicle Logbook", desc: "The ATO's 12-week logbook rule, automated. Log trips from your phone, claim the maximum deduction, stress less.", icon: Truck },
  { label: "Job Management", desc: "Quotes, jobs, invoices, SOPA compliance, all in one place. Built for tradies, not accountants.", icon: Briefcase },
  { label: "Benchmarking", desc: "See how your margins stack up against ATO benchmarks for your trade. Know when you're being compared before the ATO asks.", icon: TrendingUp },
  { label: "Advisory", desc: "Tax strategy, mortgage broking, property advice, business funding, connect with specialists who understand the trades.", icon: Shield },
];

const pricingTiers = [
  {
    name: "Free",
    price: 0,
    desc: "Get started. No credit card.",
    features: ["Job management & invoicing", "Basic expense tracking", "1 user", "Email support"],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Starter",
    price: 49,
    desc: "For sole traders who want control.",
    features: ["Everything in Free", "Real-time tax dashboard", "BAS countdown tracker", "Vehicle logbook", "1 CPA review/year", "Priority support"],
    cta: "Start Starter",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Growth",
    price: 99,
    desc: "For growing teams and higher turnover.",
    features: ["Everything in Starter", "BAS lodgment included", "Quarterly CPA review", "ATO benchmark reports", "Up to 5 users", "TPAR management"],
    cta: "Start Growth",
    highlighted: false,
  },
  {
    name: "Premium",
    price: 199,
    desc: "Full managed accounting service.",
    features: ["Everything in Growth", "Tax return lodgment", "Monthly CPA sessions", "Tax minimisation strategy", "Unlimited users", "Dedicated CPA manager"],
    cta: "Start Premium",
    highlighted: false,
  },
];

const testimonials = [
  { name: "Dave Hennessy", trade: "Electrician", location: "Penrith, NSW", quote: "Had a $19,000 BAS bill ambush me last June. Set up Tradie in July and I've known my liability to within a few hundred dollars every quarter since. Game over for the surprises.", avatar: "DH" },
  { name: "Bec Turner", trade: "Plumber", location: "Geelong, VIC", quote: "My old accountant was great but we only talked once a year. Now I can see my numbers whenever I want. The BAS countdown alone is worth the subscription.", avatar: "BT" },
  { name: "Matty Kowalski", trade: "Builder", location: "Sunshine Coast, QLD", quote: "Switched from ServiceM8 for the job management, stayed for the tax dashboard. The vehicle logbook alone saved me $4,200 on my last return.", avatar: "MK" },
  { name: "Sharon Wu", trade: "Painter", location: "Brunswick, VIC", quote: "As a sole trader with no admin staff, I was spending half my Sunday nights on receipts. Now it takes me 20 minutes a week. The rest is handled.", avatar: "SW" },
];

const faqs = [
  { q: "Is my data safe?", a: "Yes. All data is encrypted in transit and at rest using AES-256. We're hosted on Australian servers and comply with the Australian Privacy Principles (APPs) under the Privacy Act 1988. Your financial data is never sold or shared with third parties." },
  { q: "Do I have to switch from Xero?", a: "No. Tradie connects with Xero, MYOB, and other major accounting platforms via API. You can keep your existing setup and use Tradie as the layer that gives you real-time visibility and CPA oversight." },
  { q: "What if I already have an accountant?", a: "Tradie complements your existing accountant, it doesn't replace them. That said, if you're only seeing your accountant at tax time, you're missing out on proactive planning. Our CPAs are available year-round." },
  { q: "Is this a software company or an accounting firm?", a: "Both. That's the point. Tradie is built and operated by GBS Accountants, a registered Australian accounting firm with 20+ years in the construction sector. The software is ours. The CPAs are ours. The liability sits with us." },
  { q: "What does the BAS lodgment service actually include?", a: "We prepare and lodge your Business Activity Statement with the ATO on your behalf. A registered CPA reviews your figures, checks for common errors, and signs off before lodgment. The $99 à la carte price includes one BAS lodgment. Growth and Premium subscribers get this included." },
  { q: "How is this different from a standard accounting app?", a: "Standard apps track what happened. Tradie tells you what's coming. The BAS countdown, real-time tax liability view, and ATO benchmark comparisons are built for proactive management, not just record-keeping." },
];

const survivalPackDays = [
  { day: 1, title: "The BAS Trap", desc: "Why most tradies get their BAS liability wrong, and the one setting that fixes it instantly." },
  { day: 2, title: "The Vehicle Deduction You're Missing", desc: "The ATO's 12-week logbook rule explained in plain English. Worth $3,000–$8,000 for most tradies." },
  { day: 3, title: "Subcontractor Traps & TPAR", desc: "Paying subbies? Here's what you're legally required to report, and how to do it without pain." },
  { day: 4, title: "The Benchmark Test", desc: "How the ATO decides who to audit. Check your numbers against the official benchmarks for your trade." },
  { day: 5, title: "Your Tax Minimisation Plan", desc: "Five strategies a CPA would tell you at your first session. Implement before 30 June." },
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
    const cardWidth = cardEl.offsetWidth + 24; // card + gap-6 (24px)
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
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mockupParallaxY = useTransform(heroScrollProgress, [0, 1], [0, 120]);
  const mockupParallaxScale = useTransform(heroScrollProgress, [0, 1], [1, 0.94]);
  const mockupParallaxOpacity = useTransform(heroScrollProgress, [0, 0.6, 1], [1, 0.9, 0.55]);
  const prefersReducedMotion = useReducedMotion();

  const [tourPaused, setTourPaused] = useState(false);
  useEffect(() => {
    if (tourPaused || prefersReducedMotion) return;
    const id = setInterval(() => {
      setActiveScreen((s) => (s + 1) % productScreens.length);
    }, 4500);
    return () => clearInterval(id);
  }, [tourPaused, prefersReducedMotion]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section ref={heroRef} className="relative bg-[#001232] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)" }} />
        <div className="absolute -top-32 right-[10%] w-[40rem] h-[40rem] bg-[#CDAB30]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 -left-32 w-[28rem] h-[28rem] bg-[#CDAB30]/10 rounded-full blur-[100px] pointer-events-none" />
        {/* Aurora top line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#CDAB30]/40 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
              >
                <span className="inline-flex items-center gap-1.5 bg-[#CDAB30]/15 text-[#CDAB30] text-[10px] font-semibold px-2 py-1 rounded-full uppercase tracking-widest">
                  <span className="w-1 h-1 rounded-full bg-[#CDAB30] animate-pulse" />
                  New
                </span>
                <span className="text-white/70 text-xs">Tax Survival Pack, 5 free lessons in your inbox</span>
                <ArrowUpRight className="w-3 h-3 text-white/50" />
              </motion.div>

              {/* Headline with italic Forum accents */}
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-7xl xl:text-[80px] font-normal text-white leading-[0.98] tracking-[-0.02em] mb-7">
                Know what you{" "}
                <span className="relative inline-block">
                  <em className="italic text-[#CDAB30]">actually keep</em>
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
                <br />
                after tax. In <em className="italic text-white/55">real time.</em>
              </h1>

              <p className="text-white/60 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
                The first platform built by accountants for Australian tradies. Live tax dashboard, BAS countdown, and a real CPA on your account, not a chatbot.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-12">
                <MagneticButton strength={0.3}>
                  <Link
                    to="/tax-survival-pack"
                    className="group inline-flex items-center justify-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold pl-7 pr-2 py-2.5 rounded-full hover:bg-white transition-colors hover:shadow-2xl hover:shadow-[#CDAB30]/30"
                    data-testid="button-hero-primary"
                    data-cursor-label="Get"
                  >
                    <span className="text-[15px]">Get the Tax Survival Pack</span>
                    <span className="w-9 h-9 rounded-full bg-[#001232] flex items-center justify-center group-hover:rotate-45 transition-transform duration-300">
                      <ArrowUpRight className="w-4 h-4 text-[#CDAB30]" strokeWidth={2.5} />
                    </span>
                  </Link>
                </MagneticButton>
                <MagneticButton strength={0.25}>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-white/5 text-white font-medium px-6 py-3.5 rounded-full hover:bg-white/10 transition-colors border border-white/15 backdrop-blur-sm text-[15px]"
                    data-testid="button-hero-secondary"
                    data-cursor-label="Talk"
                  >
                    Book a call with a CPA
                  </Link>
                </MagneticButton>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2.5">
                    {["DH", "BT", "MK", "SW"].map((init, i) => (
                      <div
                        key={init}
                        className="relative w-9 h-9 rounded-full flex items-center justify-center text-white text-[11px] font-bold border-2 border-[#001232] shadow-md"
                        style={{ backgroundColor: ["#E8610A", "#CDAB30", "#2D6A4F", "#001232"][i] }}
                      >
                        {init}
                      </div>
                    ))}
                  </div>
                  <div className="text-white/60 text-sm leading-tight">
                    <div className="text-white font-semibold">
                      <AnimatedNumber value={500} suffix="+ tradies" />
                    </div>
                    <div className="text-xs text-white/40">already on Tradie</div>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-white/10" />
                <div className="text-sm leading-tight">
                  <div className="text-white font-semibold">
                    <AnimatedNumber
                      value={2.4}
                      decimals={1}
                      prefix="$"
                      suffix="M+ saved"
                      format={(n) => n.toFixed(1)}
                    />
                  </div>
                  <div className="text-xs text-white/40">in tax for clients</div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-white/10" />
                <GBSLockup variant="light" size="sm" labelText="Built by GBS Accountants" testId="img-gbs-logo-hero" />
              </div>
            </motion.div>

            {/* Right: phone mockup with Doodi-style floating overlay cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={heroInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={prefersReducedMotion ? undefined : { y: mockupParallaxY, scale: mockupParallaxScale, opacity: mockupParallaxOpacity }}
              className="lg:col-span-5 relative flex justify-center lg:justify-end"
            >
              {/* Decorative ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[28rem] h-[28rem] rounded-full border border-white/5" />
                <div className="absolute w-[20rem] h-[20rem] rounded-full border border-[#CDAB30]/15" />
              </div>

              <div className="relative z-10">
                <DashboardMockup />

                {/* Floating overlay card 1: tax saved */}
                <motion.div
                  initial={{ opacity: 0, x: -30, y: 20 }}
                  animate={heroInView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -left-6 lg:-left-16 top-12 z-20"
                >
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    style={{ willChange: "transform", transform: "translateZ(0)" }}
                    className="bg-white rounded-2xl px-4 py-3 shadow-2xl shadow-black/30 border border-white/40 w-44"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-emerald-700">Tax saved</span>
                    </div>
                    <div className="font-display text-2xl font-bold text-[#001232] leading-none">$4,280</div>
                    <div className="text-[11px] text-[#001232]/50 mt-1">vs. last year &middot; YTD</div>
                  </motion.div>
                </motion.div>

                {/* Floating overlay card 2: receipt scanned */}
                <motion.div
                  initial={{ opacity: 0, x: 30, y: -10 }}
                  animate={heroInView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -right-4 lg:-right-12 top-1/2 z-20"
                >
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                    style={{ willChange: "transform", transform: "translateZ(0)" }}
                    className="bg-[#001232] rounded-2xl px-4 py-3 shadow-2xl shadow-black/40 border border-white/10 w-52"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-7 h-7 rounded-lg bg-[#CDAB30]/20 flex items-center justify-center">
                        <Receipt className="w-3.5 h-3.5 text-[#CDAB30]" />
                      </span>
                      <div className="flex-1">
                        <div className="text-[10px] text-white/40 uppercase tracking-wider">Receipt captured</div>
                        <div className="text-[11px] text-white font-medium">Bunnings &middot; Materials</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-white/60">$247.80</span>
                      <span className="inline-flex items-center gap-1 text-[#CDAB30]">
                        <Check className="w-3 h-3" /> GST coded
                      </span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Floating overlay card 3: CPA badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={heroInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-20"
                >
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                    style={{ willChange: "transform", transform: "translateZ(0)" }}
                    className="inline-flex items-center gap-2 bg-white rounded-full pl-1.5 pr-4 py-1.5 shadow-2xl shadow-black/30 border border-white/40"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#001232] flex items-center justify-center text-[#CDAB30] text-[9px] font-bold font-display">CPA</span>
                    <span className="text-xs text-[#001232] font-medium">Reviewed by Sarah R. &middot; <span className="text-emerald-600">live</span></span>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom seam: brand marquee inside hero, fading into next section */}
        <div className="relative mt-20 lg:mt-28 pt-10 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-[10px] text-white/30 uppercase tracking-[0.25em] font-medium mb-5">Built for every Australian trade</p>
          </div>
          <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 12%, black 88%, transparent)" }}>
            <motion.div
              className="flex gap-3 whitespace-nowrap"
              animate={prefersReducedMotion ? undefined : { x: [0, "-50%"] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(2)].flatMap((_, dup) => (
                ["Electricians", "Plumbers", "Builders", "Carpenters", "Painters", "Roofers", "Plasterers", "Concreters", "Tilers", "Landscapers", "HVAC", "Glaziers", "Bricklayers", "Locksmiths"].map(t => (
                  <span
                    key={`${dup}-${t}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.02] text-white/60 text-sm font-medium"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#CDAB30]" />
                    {t}
                  </span>
                ))
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* KINETIC TYPOGRAPHY: oversized scrolling statement */}
      <section className="relative bg-[#001232] py-16 lg:py-24 overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(205,171,48,0.08), transparent)" }} />
        <div className="relative space-y-3 lg:space-y-5" data-cursor="text">
          <div className="overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
            <motion.div
              className="flex gap-12 whitespace-nowrap font-display text-[14vw] lg:text-[10vw] xl:text-[9rem] leading-[0.9] tracking-[-0.04em] text-white"
              animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              style={{ willChange: "transform" }}
            >
              {[...Array(2)].flatMap((_, dup) => (
                ["Tax handled.", "BAS sorted.", "Books done.", "Logbook live.", "CPA on call."].map((t, i) => (
                  <span key={`${dup}-${i}`} className="inline-flex items-center gap-12">
                    <em className="italic text-[#CDAB30] font-normal">{t}</em>
                    <span className="text-white/15">·</span>
                  </span>
                ))
              ))}
            </motion.div>
          </div>
          <div className="overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}>
            <motion.div
              className="flex gap-12 whitespace-nowrap font-display text-[14vw] lg:text-[10vw] xl:text-[9rem] leading-[0.9] tracking-[-0.04em] text-white/15"
              animate={prefersReducedMotion ? undefined : { x: ["-50%", "0%"] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              style={{ willChange: "transform" }}
            >
              {[...Array(2)].flatMap((_, dup) => (
                ["Built for tradies.", "Backed by CPAs.", "Made in Australia.", "Run on real numbers."].map((t, i) => (
                  <span key={`${dup}-${i}`} className="inline-flex items-center gap-12">
                    <span>{t}</span>
                    <span className="text-[#CDAB30]/40">·</span>
                  </span>
                ))
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">The problem</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4">Running a trade business is hard enough<br />without your finances working against you.</h2>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((p, i) => (
              <ProblemCard key={p.title} problem={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* BENTO, what's inside */}
      <section className="relative py-24 bg-[#F2EDE8] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-px bg-gradient-to-r from-transparent via-[#CDAB30]/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInSection>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E8E3DC] mb-5">
                  <Sparkles className="w-3 h-3 text-[#CDAB30]" />
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#001232]/70">Inside the platform</span>
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#001232] leading-[1.05] tracking-[-0.02em]">
                  Everything a tradie needs.<br />
                  <em className="italic text-[#CDAB30]">None</em> of the busywork.
                </h2>
              </div>
              <p className="text-[#001232]/60 text-base lg:text-lg max-w-md leading-relaxed">
                Six tools, one platform, one CPA. Built around the rhythm of running a trade business, not adapted from generic small-business software.
              </p>
            </div>
          </FadeInSection>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] gap-4">
            {bentoFeatures.map((f, i) => {
              const Icon = f.icon;
              const isNavy = f.accent === "navy";
              const isGold = f.accent === "gold";
              const span =
                f.size === "tall"
                  ? "md:row-span-2 md:col-span-1"
                  : f.size === "wide"
                  ? "md:col-span-2 md:row-span-1"
                  : f.size === "banner"
                  ? "md:col-span-3 lg:col-span-4 md:row-span-1"
                  : "md:col-span-1 md:row-span-1";
              const bg = isNavy
                ? "bg-[#001232] text-white"
                : isGold
                ? "bg-[#CDAB30] text-[#001232]"
                : "bg-white text-[#001232]";
              const border = isNavy ? "border-[#001232]" : isGold ? "border-[#CDAB30]" : "border-[#E8E3DC]";
              const subText = isNavy ? "text-white/55" : isGold ? "text-[#001232]/70" : "text-[#001232]/55";
              const metricLabel = isNavy ? "text-white/40" : isGold ? "text-[#001232]/55" : "text-[#001232]/40";
              const iconBg = isNavy
                ? "bg-white/10"
                : isGold
                ? "bg-[#001232]/10"
                : "bg-[#001232]";
              const iconColor = isNavy ? "text-[#CDAB30]" : isGold ? "text-[#001232]" : "text-[#CDAB30]";

              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  viewport={{ once: true, margin: "-60px" }}
                  className={`group relative ${span} ${bg} ${border} border rounded-2xl p-6 overflow-hidden hover:shadow-2xl hover:shadow-[#001232]/10 hover:-translate-y-0.5 transition-all duration-300`}
                  data-testid={`card-bento-${i}`}
                >
                  {/* Soft glow on hover */}
                  {isNavy && (
                    <div className="absolute -top-20 -right-20 w-48 h-48 bg-[#CDAB30]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                  <div className="relative h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${iconColor}`} strokeWidth={2} />
                      </div>
                      <ArrowUpRight className={`w-4 h-4 ${isNavy ? "text-white/30" : isGold ? "text-[#001232]/40" : "text-[#001232]/25"} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`} />
                    </div>
                    <h3 className="font-display text-lg font-semibold leading-tight mb-1.5">{f.title}</h3>
                    <p className={`text-[13px] leading-snug ${subText} flex-1`}>{f.desc}</p>
                    {f.metric && (
                      <div className={`mt-4 pt-3 border-t ${isNavy ? "border-white/10" : isGold ? "border-[#001232]/10" : "border-[#E8E3DC]"}`}>
                        <div className={`text-[10px] uppercase tracking-widest ${metricLabel} mb-0.5`}>{f.metric.label}</div>
                        <div className="font-display text-xl font-bold">{f.metric.value}</div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom row CTA */}
          <FadeInSection delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 rounded-2xl bg-white border border-[#E8E3DC]">
              <div className="flex items-center gap-3 text-sm">
                <Zap className="w-4 h-4 text-[#CDAB30]" />
                <span className="text-[#001232]/70">All features included from the Starter plan onwards.</span>
              </div>
              <Link
                to="/product"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#001232] hover:text-[#CDAB30] transition-colors"
                data-testid="link-bento-product"
              >
                See every feature in detail
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* PRODUCT TOUR, interactive feature showcase (auto-cycling, click-to-select) */}
      <section
        className="relative bg-[#001232] py-24 lg:py-32 overflow-hidden"
        onMouseEnter={() => setTourPaused(true)}
        onMouseLeave={() => setTourPaused(false)}
      >
        {/* Background layers */}
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent)" }} />
        <div className="absolute -top-32 -right-32 w-[36rem] h-[36rem] bg-[#CDAB30]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-[32rem] h-[32rem] bg-[#CDAB30]/8 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-14 lg:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30] animate-pulse" />
              <span className="text-[#CDAB30] text-[11px] font-semibold uppercase tracking-[0.25em]">The product</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] tracking-[-0.02em]">
              Six tools, <em className="italic text-[#CDAB30]">one platform</em>.
            </h2>
            <p className="text-white/60 text-lg mt-5">
              Built by accountants. Tested on real Australian tradies. Click any feature below to explore.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* LEFT: Clickable feature list */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="space-y-2">
                {productScreens.map((screen, i) => {
                  const Icon = screen.icon;
                  const isActive = i === activeScreen;
                  return (
                    <button
                      key={screen.label}
                      onClick={() => setActiveScreen(i)}
                      className={`w-full text-left rounded-2xl p-5 lg:p-6 transition-all duration-500 border group ${
                        isActive
                          ? "bg-white/[0.06] border-white/15 shadow-2xl shadow-black/30"
                          : "bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10"
                      }`}
                      data-testid={`button-tour-${i}`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-500 ${
                            isActive ? "bg-[#CDAB30] text-[#001232]" : "bg-white/5 text-white/50 group-hover:bg-white/10 group-hover:text-white/80"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-1">
                            <span className={`text-[10px] font-mono tabular-nums transition-colors ${isActive ? "text-[#CDAB30]" : "text-white/30"}`}>
                              0{i + 1}
                            </span>
                            <h3 className={`font-display text-lg lg:text-xl font-semibold transition-colors ${isActive ? "text-white" : "text-white/70 group-hover:text-white/90"}`}>
                              {screen.label}
                            </h3>
                          </div>
                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="text-white/60 text-sm leading-relaxed pt-1 pb-3">{screen.desc}</p>
                                {/* Auto-advance progress bar */}
                                <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
                                  <motion.div
                                    key={`progress-${activeScreen}-${tourPaused ? "p" : "r"}`}
                                    initial={{ width: "0%" }}
                                    animate={{ width: tourPaused || prefersReducedMotion ? "100%" : "100%" }}
                                    transition={{ duration: tourPaused || prefersReducedMotion ? 0 : 4.5, ease: "linear" }}
                                    className="h-full bg-[#CDAB30]"
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT: Phone mockup */}
            <div className="lg:col-span-5 order-1 lg:order-2 relative flex justify-center">
              {/* Decorative rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[28rem] h-[28rem] rounded-full border border-white/5" />
                <div className="absolute w-[22rem] h-[22rem] rounded-full border border-[#CDAB30]/10" />
              </div>

              <div className="relative z-10">
                {/* Phone shell */}
                <div className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] rounded-[2.5rem] p-2.5 shadow-2xl shadow-black/50 border border-white/10 w-[19rem]">
                  <div className="bg-[#F2EDE8] rounded-[2rem] overflow-hidden relative" style={{ height: 560 }}>
                    {/* Notch */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-10" />
                    {/* Status bar */}
                    <div className="bg-[#001232] px-6 pt-3 pb-3 flex items-center justify-between">
                      <span className="text-white text-[10px] font-semibold tabular-nums">9:41</span>
                      <span className="text-white/70 text-[10px]">●●●● 5G</span>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreen}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="px-5 pt-4 pb-5 flex flex-col gap-3"
                      >
                        {(() => {
                          const Icon = productScreens[activeScreen].icon;
                          const headlines = ["Dashboard", "BAS Countdown", "Vehicle Logbook", "Job Pipeline", "ATO Benchmarks", "Advisory Network"];
                          const headerEl = (
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-[#001232] flex items-center justify-center shrink-0">
                                <Icon className="w-5 h-5 text-[#CDAB30]" />
                              </div>
                              <div className="leading-tight flex-1 min-w-0">
                                <div className="text-[10px] uppercase tracking-widest text-[#001232]/40 font-semibold">{headlines[activeScreen]}</div>
                                <div className="font-display text-base font-bold text-[#001232] truncate">{productScreens[activeScreen].label}</div>
                              </div>
                              <div className="text-[9px] uppercase tracking-wider text-emerald-600 font-bold flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Live
                              </div>
                            </div>
                          );

                          if (activeScreen === 0) {
                            // DASHBOARD: hero $ + bar chart + expense categories
                            return (
                              <>
                                {headerEl}
                                <div className="bg-gradient-to-br from-[#001232] to-[#001a4a] rounded-2xl p-4 text-white relative overflow-hidden">
                                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#CDAB30]/20 rounded-full blur-2xl" />
                                  <div className="relative">
                                    <div className="text-[10px] text-[#CDAB30] font-semibold uppercase tracking-widest mb-1">After-tax income</div>
                                    <div className="font-display text-3xl font-bold leading-none mb-1.5 tabular-nums">$68,420</div>
                                    <div className="text-[11px] text-white/60">YTD &middot; +18% vs last year</div>
                                  </div>
                                </div>
                                <div className="bg-white rounded-2xl p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] uppercase tracking-widest text-[#001232]/40 font-semibold">Monthly P&amp;L</span>
                                    <span className="text-[10px] text-emerald-600 font-semibold">+18%</span>
                                  </div>
                                  <div className="flex items-end gap-1.5 h-14">
                                    {[35, 52, 41, 68, 58, 84].map((h, i) => (
                                      <motion.div
                                        key={`d-${i}`}
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: "easeOut" }}
                                        className="flex-1 rounded-sm"
                                        style={{ backgroundColor: i === 5 ? "#CDAB30" : "#001232", opacity: i === 5 ? 1 : 0.15 + i * 0.1 }}
                                      />
                                    ))}
                                  </div>
                                </div>
                                <div className="bg-white rounded-2xl p-3 space-y-2">
                                  {[
                                    { label: "Materials", value: "$12,400", pct: 72 },
                                    { label: "Vehicle", value: "$3,820", pct: 38 },
                                    { label: "Subbies", value: "$8,600", pct: 54 },
                                  ].map((row, i) => (
                                    <div key={row.label} className="flex items-center gap-2">
                                      <span className="text-[10px] font-semibold text-[#001232]/70 w-16">{row.label}</span>
                                      <div className="flex-1 h-1.5 bg-[#001232]/8 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${row.pct}%` }} transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }} className="h-full bg-[#CDAB30]" />
                                      </div>
                                      <span className="text-[10px] tabular-nums font-bold text-[#001232]">{row.value}</span>
                                    </div>
                                  ))}
                                </div>
                              </>
                            );
                          }

                          if (activeScreen === 1) {
                            // BAS COUNTDOWN: calendar + days + lodge button
                            const cells = Array.from({ length: 35 }, (_, i) => i - 2);
                            return (
                              <>
                                {headerEl}
                                <div className="bg-gradient-to-br from-[#001232] to-[#001a4a] rounded-2xl p-4 text-white relative overflow-hidden">
                                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#CDAB30]/25 rounded-full blur-2xl" />
                                  <div className="relative flex items-center gap-3">
                                    <div className="flex-1">
                                      <div className="text-[10px] text-[#CDAB30] font-semibold uppercase tracking-widest mb-1">Q4 BAS due</div>
                                      <div className="font-display text-3xl font-bold leading-none mb-1 tabular-nums">28 days</div>
                                      <div className="text-[11px] text-white/60">28 May 2026 &middot; est. $4,280 GST</div>
                                    </div>
                                    <svg width="56" height="56" viewBox="0 0 56 56" className="shrink-0">
                                      <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
                                      <motion.circle
                                        cx="28" cy="28" r="22" fill="none" stroke="#CDAB30" strokeWidth="4" strokeLinecap="round"
                                        strokeDasharray={2 * Math.PI * 22} transform="rotate(-90 28 28)"
                                        initial={{ strokeDashoffset: 2 * Math.PI * 22 }}
                                        animate={{ strokeDashoffset: 2 * Math.PI * 22 * (1 - 0.69) }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                      />
                                      <text x="28" y="32" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">69%</text>
                                    </svg>
                                  </div>
                                </div>
                                <div className="bg-white rounded-2xl p-3">
                                  <div className="grid grid-cols-7 gap-1 text-[8px] text-[#001232]/40 font-bold uppercase mb-1.5 text-center">
                                    {["S","M","T","W","T","F","S"].map((d, i) => <div key={`${d}-${i}`}>{d}</div>)}
                                  </div>
                                  <div className="grid grid-cols-7 gap-1">
                                    {cells.map((d, i) => {
                                      const isDay = d > 0 && d <= 31;
                                      const isDue = d === 28;
                                      const isToday = d === 2;
                                      return (
                                        <div key={i} className={`aspect-square rounded text-[9px] font-semibold flex items-center justify-center tabular-nums ${
                                          !isDay ? "text-transparent" :
                                          isDue ? "bg-[#CDAB30] text-[#001232] ring-2 ring-[#CDAB30]/40" :
                                          isToday ? "bg-[#001232] text-white" :
                                          "text-[#001232]/50"
                                        }`}>
                                          {isDay ? d : "·"}
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                                <button className="bg-[#001232] text-white text-[11px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                                  Lodge in 1 tap
                                  <span className="w-4 h-4 rounded-full bg-[#CDAB30] flex items-center justify-center text-[#001232] text-[9px] font-bold">→</span>
                                </button>
                              </>
                            );
                          }

                          if (activeScreen === 2) {
                            // VEHICLE LOGBOOK: map gradient + trip list + biz % gauge
                            const trips = [
                              { from: "Penrith", to: "Parramatta site", km: "32.4", biz: true },
                              { from: "Bunnings", to: "Job #142", km: "8.1", biz: true },
                              { from: "Home", to: "Coffee", km: "2.6", biz: false },
                            ];
                            return (
                              <>
                                {headerEl}
                                <div className="rounded-2xl overflow-hidden relative h-28 bg-gradient-to-br from-[#001232] via-[#001a4a] to-[#0a2d6e]">
                                  <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 60" preserveAspectRatio="none">
                                    <path d="M0,40 Q25,20 50,30 T100,15" stroke="#CDAB30" strokeWidth="0.7" fill="none" strokeDasharray="2,2" />
                                    <path d="M0,55 L100,45" stroke="white" strokeOpacity="0.15" strokeWidth="0.4" fill="none" />
                                    <path d="M10,60 L90,5" stroke="white" strokeOpacity="0.1" strokeWidth="0.4" fill="none" />
                                  </svg>
                                  <div className="absolute top-3 left-3">
                                    <div className="text-[9px] text-[#CDAB30] font-semibold uppercase tracking-widest">This week</div>
                                    <div className="font-display text-2xl font-bold text-white leading-none tabular-nums mt-0.5">4,821 km</div>
                                  </div>
                                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                                    <div className="bg-white/15 backdrop-blur-md rounded-lg px-2 py-1">
                                      <div className="text-[8px] text-white/60 uppercase tracking-wider">Business</div>
                                      <div className="text-[12px] font-bold text-[#CDAB30] tabular-nums">78%</div>
                                    </div>
                                    <div className="bg-white/15 backdrop-blur-md rounded-lg px-2 py-1">
                                      <div className="text-[8px] text-white/60 uppercase tracking-wider">Claimable</div>
                                      <div className="text-[12px] font-bold text-white tabular-nums">$1,840</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="bg-white rounded-2xl p-3 space-y-2">
                                  <div className="text-[10px] uppercase tracking-widest text-[#001232]/40 font-semibold mb-1">Recent trips</div>
                                  {trips.map((t, i) => (
                                    <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-2">
                                      <div className={`w-1.5 h-1.5 rounded-full ${t.biz ? "bg-[#CDAB30]" : "bg-[#001232]/20"}`} />
                                      <div className="flex-1 min-w-0">
                                        <div className="text-[10px] font-semibold text-[#001232] truncate">{t.from} <span className="text-[#001232]/40">→</span> {t.to}</div>
                                      </div>
                                      <div className="text-[10px] tabular-nums font-bold text-[#001232]">{t.km} km</div>
                                    </motion.div>
                                  ))}
                                </div>
                              </>
                            );
                          }

                          if (activeScreen === 3) {
                            // JOB PIPELINE: kanban-style 3 columns
                            const cols = [
                              { title: "Quoted", count: 5, color: "bg-[#001232]/8", text: "text-[#001232]", jobs: [{ name: "Smith reno", val: "$8.2k" }, { name: "Lewis ext.", val: "$14k" }] },
                              { title: "Active", count: 4, color: "bg-[#CDAB30]", text: "text-[#001232]", jobs: [{ name: "Park kitchen", val: "$22k" }, { name: "Tate bath", val: "$11k" }] },
                              { title: "Done", count: 3, color: "bg-emerald-500", text: "text-white", jobs: [{ name: "Hill deck", val: "$6.8k" }, { name: "Cox tile", val: "$4.4k" }] },
                            ];
                            return (
                              <>
                                {headerEl}
                                <div className="bg-gradient-to-br from-[#001232] to-[#001a4a] rounded-2xl p-4 text-white relative overflow-hidden">
                                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#CDAB30]/20 rounded-full blur-2xl" />
                                  <div className="relative flex items-end justify-between">
                                    <div>
                                      <div className="text-[10px] text-[#CDAB30] font-semibold uppercase tracking-widest mb-1">Pipeline value</div>
                                      <div className="font-display text-3xl font-bold leading-none tabular-nums">$84.2k</div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-[10px] text-white/50 uppercase tracking-wider">Active</div>
                                      <div className="font-display text-xl font-bold text-[#CDAB30] tabular-nums">12</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="grid grid-cols-3 gap-1.5">
                                  {cols.map((c, i) => (
                                    <motion.div key={c.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.07 }} className="bg-white rounded-xl p-2 flex flex-col gap-1.5">
                                      <div className={`flex items-center justify-between ${c.color} rounded-md px-1.5 py-0.5`}>
                                        <span className={`text-[8px] uppercase font-bold tracking-wide ${c.text}`}>{c.title}</span>
                                        <span className={`text-[9px] font-bold tabular-nums ${c.text}`}>{c.count}</span>
                                      </div>
                                      {c.jobs.map((j) => (
                                        <div key={j.name} className="border border-[#001232]/8 rounded-md p-1.5">
                                          <div className="text-[8px] font-semibold text-[#001232] truncate">{j.name}</div>
                                          <div className="text-[8px] tabular-nums font-bold text-[#CDAB30] mt-0.5">{j.val}</div>
                                        </div>
                                      ))}
                                    </motion.div>
                                  ))}
                                </div>
                                <div className="bg-[#CDAB30]/15 border border-[#CDAB30]/30 rounded-xl px-3 py-2 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30]" />
                                  <span className="text-[10px] font-semibold text-[#001232]">3 invoices ready to send</span>
                                </div>
                              </>
                            );
                          }

                          if (activeScreen === 4) {
                            // BENCHMARKS: half-circle gauge + comparison bars
                            const rows = [
                              { label: "Your margin", value: 24, color: "#CDAB30", strong: true },
                              { label: "Trade avg", value: 22, color: "#001232" },
                              { label: "Top 25%", value: 31, color: "#001232" },
                            ];
                            const max = 35;
                            return (
                              <>
                                {headerEl}
                                <div className="bg-gradient-to-br from-[#001232] to-[#001a4a] rounded-2xl p-4 text-white relative overflow-hidden">
                                  <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#CDAB30]/20 rounded-full blur-2xl" />
                                  <div className="relative flex items-center gap-3">
                                    <svg width="100" height="60" viewBox="0 0 100 60" className="shrink-0">
                                      <path d="M10,55 A40,40 0 0,1 90,55" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" strokeLinecap="round" />
                                      <motion.path
                                        d="M10,55 A40,40 0 0,1 90,55" fill="none" stroke="#CDAB30" strokeWidth="6" strokeLinecap="round"
                                        strokeDasharray="125.6" initial={{ strokeDashoffset: 125.6 }} animate={{ strokeDashoffset: 125.6 * (1 - 0.68) }} transition={{ duration: 1, ease: "easeOut" }}
                                      />
                                      <circle cx="68" cy="38" r="3" fill="#CDAB30" />
                                    </svg>
                                    <div className="flex-1">
                                      <div className="text-[10px] text-[#CDAB30] font-semibold uppercase tracking-widest mb-1">Your position</div>
                                      <div className="font-display text-2xl font-bold leading-none tabular-nums">24%</div>
                                      <div className="text-[10px] text-emerald-400 font-semibold mt-1">Within ATO range</div>
                                    </div>
                                  </div>
                                </div>
                                <div className="bg-white rounded-2xl p-3 space-y-2.5">
                                  <div className="text-[10px] uppercase tracking-widest text-[#001232]/40 font-semibold">Net margin vs cohort</div>
                                  {rows.map((r, i) => (
                                    <div key={r.label} className="space-y-1">
                                      <div className="flex items-center justify-between">
                                        <span className={`text-[10px] ${r.strong ? "font-bold text-[#001232]" : "font-semibold text-[#001232]/60"}`}>{r.label}</span>
                                        <span className={`text-[10px] tabular-nums ${r.strong ? "font-bold text-[#CDAB30]" : "font-semibold text-[#001232]/60"}`}>{r.value}%</span>
                                      </div>
                                      <div className="h-1.5 bg-[#001232]/8 rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${(r.value / max) * 100}%` }} transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }} className="h-full rounded-full" style={{ backgroundColor: r.color, opacity: r.strong ? 1 : 0.5 }} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                                <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  <span className="text-[10px] font-semibold text-emerald-700">Audit risk: low</span>
                                </div>
                              </>
                            );
                          }

                          // activeScreen === 5: ADVISORY NETWORK
                          const specialists = [
                            { initials: "MG", name: "Michelle G.", role: "Tax strategy CPA", tag: "Available" },
                            { initials: "RT", name: "Ryan T.", role: "Mortgage broker", tag: "2 spots" },
                            { initials: "SK", name: "Sarah K.", role: "Property advisor", tag: "Booked Wed" },
                          ];
                          return (
                            <>
                              {headerEl}
                              <div className="bg-gradient-to-br from-[#001232] to-[#001a4a] rounded-2xl p-4 text-white relative overflow-hidden">
                                <div className="absolute -top-8 -right-8 w-24 h-24 bg-[#CDAB30]/20 rounded-full blur-2xl" />
                                <div className="relative">
                                  <div className="text-[10px] text-[#CDAB30] font-semibold uppercase tracking-widest mb-1">Vetted by GBS</div>
                                  <div className="font-display text-2xl font-bold leading-tight">Specialists who understand the trades.</div>
                                </div>
                              </div>
                              <div className="bg-white rounded-2xl p-2.5 space-y-2">
                                {specialists.map((sp, i) => (
                                  <motion.div key={sp.initials} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#001232]/3">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#CDAB30] to-[#a8881f] flex items-center justify-center text-[10px] font-bold text-[#001232] shrink-0">
                                      {sp.initials}
                                    </div>
                                    <div className="flex-1 min-w-0 leading-tight">
                                      <div className="text-[11px] font-bold text-[#001232] truncate">{sp.name}</div>
                                      <div className="text-[9px] text-[#001232]/55 truncate">{sp.role}</div>
                                    </div>
                                    <div className="text-[8px] uppercase tracking-wider font-semibold text-[#001232]/50 px-1.5 py-0.5 bg-[#001232]/5 rounded">{sp.tag}</div>
                                  </motion.div>
                                ))}
                              </div>
                              <button className="bg-[#001232] text-white text-[11px] font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5">
                                Book intro call
                                <span className="w-4 h-4 rounded-full bg-[#CDAB30] flex items-center justify-center text-[#001232] text-[9px] font-bold">→</span>
                              </button>
                            </>
                          );
                        })()}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Floating step badge */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={`badge-${activeScreen}`}
                  transition={{ duration: 0.4 }}
                  className="absolute -left-6 lg:-left-10 top-16 hidden sm:block"
                >
                  <div className="bg-white/95 backdrop-blur-xl rounded-2xl px-3 py-2 shadow-xl shadow-black/30 border border-white/40">
                    <div className="text-[9px] font-semibold uppercase tracking-widest text-[#001232]/50">Feature</div>
                    <div className="font-display text-sm font-bold text-[#001232] tabular-nums">{String(activeScreen + 1).padStart(2, "0")} / {String(productScreens.length).padStart(2, "0")}</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST, BACKED BY GBS */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-4">Trust anchor</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-6">Your tax return isn't lodged by an algorithm.</h2>
              <p className="text-xl text-[#1A1A1A]/70 mb-6 leading-relaxed">
                It's lodged by a registered CPA whose name is on it. GBS Accountants has been in the construction and trades sector for over 20 years. Tradie is what we built when we got tired of watching our clients get blindsided.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <img
                  src="https://gbsaccountants.com.au/wp-content/uploads/2025/03/GBS-LOGO-1.png"
                  alt="GBS Accountants"
                  className="h-12 w-auto object-contain"
                  data-testid="img-gbs-logo-trust"
                />
                <div>
                  <div className="font-semibold text-[#001232]">GBS Accountants Pty Ltd</div>
                  <div className="text-sm text-[#1A1A1A]/50">Tax Agent Reg. No. 00000000 &middot; ABN 00 000 000 000</div>
                  <div className="text-sm text-[#1A1A1A]/50">20+ years in construction accounting</div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-1 bg-white rounded-xl p-4 border border-[#E8E3DC]">
                  <div className="text-2xl font-display font-bold text-[#CDAB30]">500+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Tradies on the platform</div>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 border border-[#E8E3DC]">
                  <div className="text-2xl font-display font-bold text-[#CDAB30]">$2.4M+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Tax saved for clients</div>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 border border-[#E8E3DC]">
                  <div className="text-2xl font-display font-bold text-[#CDAB30]">20+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Years in the sector</div>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className="bg-white rounded-lg p-8 border border-[#E8E3DC] shadow-sm">
                <div className="w-16 h-16 bg-[#001232] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-[#CDAB30] font-display text-xl font-bold">CPA</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1A1A1A] mb-1">Senior CPA, GBS Accountants</h3>
                <p className="text-[#CDAB30] text-sm mb-4">Registered Tax Agent &middot; CPA Australia member</p>
                <p className="text-[#1A1A1A]/70 text-sm leading-relaxed mb-6">
                  "We've been lodging BAS for tradies since 2004. The same mistakes kept showing up, vehicle claims missed, BAS calculated wrong, ATO benchmarks ignored. We built Tradie so our clients could see what we see. Now the whole industry can."
                </p>
                <div className="flex gap-2 flex-wrap">
                  {["Tax Agent", "CPA Australia", "20+ years", "Construction specialist"].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-[#F2EDE8] text-[#1A1A1A]/70 text-xs rounded-full border border-[#E8E3DC]">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24 bg-white" id="pricing">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">Pricing</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4">Honest pricing.<br />No hidden extras.</h2>
              <p className="text-[#1A1A1A]/60 max-w-xl mx-auto">All prices in AUD, GST-inclusive. Cancel anytime.</p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {pricingTiers.map((tier, i) => (
              <FadeInSection key={tier.name} delay={i * 0.1}>
                <div
                  className={`relative rounded-lg p-6 border h-full flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl ${
                    tier.highlighted
                      ? "border-[#CDAB30] bg-[#001232] text-white shadow-xl shadow-orange-900/20"
                      : "border-[#E8E3DC] bg-[#F2EDE8]"
                  }`}
                  data-testid={`card-pricing-${tier.name.toLowerCase()}`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CDAB30] text-[#001232] text-xs font-bold px-4 py-1 rounded-full">
                      {tier.badge}
                    </div>
                  )}
                  <div className="mb-4">
                    <h3 className={`font-display text-xl font-bold mb-1 ${tier.highlighted ? "text-white" : "text-[#1A1A1A]"}`}>{tier.name}</h3>
                    <p className={`text-sm ${tier.highlighted ? "text-white/60" : "text-[#1A1A1A]/50"}`}>{tier.desc}</p>
                  </div>
                  <div className="mb-6">
                    <span className={`text-4xl font-display font-bold ${tier.highlighted ? "text-white" : "text-[#1A1A1A]"}`}>
                      {tier.price === 0 ? "Free" : `$${tier.price}`}
                    </span>
                    {tier.price > 0 && <span className={`text-sm ml-1 ${tier.highlighted ? "text-white/50" : "text-[#1A1A1A]/40"}`}>/mo</span>}
                  </div>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {tier.features.map(f => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlighted ? "text-[#CDAB30]" : "text-[#CDAB30]"}`} />
                        <span className={tier.highlighted ? "text-white/80" : "text-[#1A1A1A]/70"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm transition-all hover:-translate-y-px ${
                      tier.highlighted
                        ? "bg-[#CDAB30] text-[#001232] hover:bg-[#B8961F]"
                        : "bg-[#1A1A1A] text-white hover:bg-[#CDAB30]"
                    }`}
                    data-testid={`button-pricing-${tier.name.toLowerCase()}`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </FadeInSection>
            ))}
          </div>

          {/* À la carte strip */}
          <FadeInSection delay={0.3}>
            <div className="bg-[#F2EDE8] rounded-lg p-6 border border-[#E8E3DC] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-semibold text-[#1A1A1A] mb-1">Need just one service? Pay as you go.</h4>
                <p className="text-[#1A1A1A]/60 text-sm">No subscription required for one-off jobs.</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white rounded-xl px-6 py-3 border border-[#E8E3DC] text-center">
                  <div className="font-display text-2xl font-bold text-[#CDAB30]">$99</div>
                  <div className="text-xs text-[#1A1A1A]/60">BAS lodgment</div>
                </div>
                <div className="bg-white rounded-xl px-6 py-3 border border-[#E8E3DC] text-center">
                  <div className="font-display text-2xl font-bold text-[#CDAB30]">$285</div>
                  <div className="text-xs text-[#1A1A1A]/60">Tax return</div>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* TAX SURVIVAL PACK */}
      <section className="py-24 bg-[#001232]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-4">Free resource</p>
              <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">The Tradie Tax Survival Pack</h2>
              <p className="text-white/60 text-xl mb-8">Five days. Five lessons. The tax knowledge your accountant charges $200/hour to tell you, delivered free to your inbox.</p>
              <div className="space-y-3 mb-8">
                {survivalPackDays.map((d) => (
                  <div key={d.day} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-[#CDAB30] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {d.day}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{d.title}</div>
                      <div className="text-white/40 text-xs">{d.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className="bg-white/5 border border-white/10 rounded-lg p-8">
                <h3 className="font-display text-2xl text-white mb-2">Get it free</h3>
                <p className="text-white/50 text-sm mb-6">No spam. Unsubscribe any time. Delivered over 5 days.</p>
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-[#CDAB30] rounded-full flex items-center justify-center mx-auto mb-3">
                      <Check className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-white font-semibold">You're in. Check your inbox.</p>
                    <p className="text-white/50 text-sm mt-1">Day 1 lands in the next 5 minutes.</p>
                  </div>
                ) : (
                  <form onSubmit={handleEmailSubmit} className="space-y-3" data-testid="form-survival-pack">
                    <input
                      type="email"
                      placeholder="your@email.com.au"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-[#CDAB30] transition-colors"
                      data-testid="input-survival-pack-email"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#CDAB30] text-[#001232] font-semibold py-4 rounded-xl hover:bg-[#B8961F] transition-colors"
                      data-testid="button-survival-pack-submit"
                    >
                      Send me the pack
                    </button>
                  </form>
                )}
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">Real tradies</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A]">From the people who use it</h2>
            </div>
          </FadeInSection>
          <TestimonialCarousel />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#CDAB30] text-sm font-semibold uppercase tracking-widest mb-3">Questions</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A]">The real questions tradies ask</h2>
            </div>
          </FadeInSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeInSection key={faq.q} delay={i * 0.05}>
                <div className="border border-[#E8E3DC] rounded-lg overflow-hidden" data-testid={`faq-item-${i}`}>
                  <button
                    className="w-full flex items-center justify-between px-6 py-5 text-left bg-[#F2EDE8] hover:bg-[#EDE8E2] transition-colors"
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    data-testid={`button-faq-${i}`}
                  >
                    <span className="font-semibold text-[#1A1A1A]">{faq.q}</span>
                    <motion.div animate={{ rotate: activeFaq === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown className="w-5 h-5 text-[#CDAB30] flex-shrink-0" />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {activeFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 py-5 text-[#1A1A1A]/70 leading-relaxed text-sm bg-white">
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

      {/* FINAL CTA */}
      <section className="py-24 bg-[#CDAB30]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <h2 className="font-display text-5xl sm:text-6xl text-white mb-6">Stop guessing what you owe.</h2>
            <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
              Join 500+ Australian tradies who know their tax position in real time. No surprises. No guesswork. Just clear numbers and a CPA who's got your back.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/tax-survival-pack"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#CDAB30] font-bold px-10 py-5 rounded-lg hover:bg-[#F2EDE8] transition-all hover:shadow-xl hover:-translate-y-0.5 text-lg"
                data-testid="button-final-cta-primary"
              >
                Get the Tax Survival Pack
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-bold px-10 py-5 rounded-lg hover:bg-white/30 transition-all border border-white/30 text-lg"
                data-testid="button-final-cta-secondary"
              >
                Book a CPA call
              </Link>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
