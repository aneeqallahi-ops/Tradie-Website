import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Star, Shield, Clock, TrendingUp, FileText, Truck, BarChart2, Briefcase, X } from "lucide-react";

function useCountUp(target: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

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
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#E8E3DC] w-full max-w-sm">
      {/* App bar */}
      <div className="bg-[#1A1A1A] px-4 py-3 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <span className="ml-3 text-white/40 text-xs font-mono">TradeLedger</span>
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
      <div className="mx-5 -mt-1 mb-3 bg-[#E8610A] text-white rounded-xl px-4 py-3 flex items-center justify-between">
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
    desc: "Chasing invoices, logging receipts, reconciling bank feeds — tradies are running their books at midnight after a 10-hour day on site. This is not why you started your own business.",
    color: "#CDAB30",
  },
  {
    icon: FileText,
    title: "The Tax Surprise",
    stat: "7,000+ ATO tip-offs",
    desc: "Construction workers were reported to the ATO in 2024–25. Tax bills that arrive as a surprise aren't just stressful — they can shut down a business. Yours shouldn't be one of them.",
    color: "#1A1A1A",
  },
];

const comparisonRows = [
  { feature: "Job management & quoting", tradify: true, fergus: true, servicem8: true, tl: true },
  { feature: "Invoice & payment tracking", tradify: true, fergus: true, servicem8: true, tl: true },
  { feature: "Real-time tax liability view", tradify: false, fergus: false, servicem8: false, tl: true },
  { feature: "BAS countdown & lodgment", tradify: false, fergus: false, servicem8: false, tl: true },
  { feature: "Vehicle logbook (12-week rule)", tradify: false, fergus: false, servicem8: false, tl: true },
  { feature: "ATO benchmark comparison", tradify: false, fergus: false, servicem8: false, tl: true },
  { feature: "Human CPA on your account", tradify: false, fergus: false, servicem8: false, tl: true },
  { feature: "Tax return lodgment", tradify: false, fergus: false, servicem8: false, tl: true },
];

const productScreens = [
  { label: "Dashboard", desc: "See exactly what you keep after tax. Every job, every expense, every dollar — accounted for in real time.", icon: BarChart2 },
  { label: "BAS Countdown", desc: "Never be caught off guard by a BAS bill again. Know your liability weeks before it's due, with one-tap lodgment when you're ready.", icon: Clock },
  { label: "Vehicle Logbook", desc: "The ATO's 12-week logbook rule, automated. Log trips from your phone, claim the maximum deduction, stress less.", icon: Truck },
  { label: "Job Management", desc: "Quotes, jobs, invoices, SOPA compliance — all in one place. Built for tradies, not accountants.", icon: Briefcase },
  { label: "Benchmarking", desc: "See how your margins stack up against ATO benchmarks for your trade. Know when you're being compared before the ATO asks.", icon: TrendingUp },
  { label: "Advisory", desc: "Tax strategy, mortgage broking, property advice, business funding — connect with specialists who understand the trades.", icon: Shield },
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
  { name: "Dave Hennessy", trade: "Electrician", location: "Penrith, NSW", quote: "Had a $19,000 BAS bill ambush me last June. Set up TradeLedger in July and I've known my liability to within a few hundred dollars every quarter since. Game over for the surprises.", avatar: "DH" },
  { name: "Bec Turner", trade: "Plumber", location: "Geelong, VIC", quote: "My old accountant was great but we only talked once a year. Now I can see my numbers whenever I want. The BAS countdown alone is worth the subscription.", avatar: "BT" },
  { name: "Matty Kowalski", trade: "Builder", location: "Sunshine Coast, QLD", quote: "Switched from ServiceM8 for the job management, stayed for the tax dashboard. The vehicle logbook alone saved me $4,200 on my last return.", avatar: "MK" },
  { name: "Sharon Wu", trade: "Painter", location: "Brunswick, VIC", quote: "As a sole trader with no admin staff, I was spending half my Sunday nights on receipts. Now it takes me 20 minutes a week. The rest is handled.", avatar: "SW" },
];

const faqs = [
  { q: "Is my data safe?", a: "Yes. All data is encrypted in transit and at rest using AES-256. We're hosted on Australian servers and comply with the Australian Privacy Principles (APPs) under the Privacy Act 1988. Your financial data is never sold or shared with third parties." },
  { q: "Do I have to switch from Xero?", a: "No. TradeLedger connects with Xero, MYOB, and other major accounting platforms via API. You can keep your existing setup and use TradeLedger as the layer that gives you real-time visibility and CPA oversight." },
  { q: "What if I already have an accountant?", a: "TradeLedger complements your existing accountant — it doesn't replace them. That said, if you're only seeing your accountant at tax time, you're missing out on proactive planning. Our CPAs are available year-round." },
  { q: "Is this a software company or an accounting firm?", a: "Both. That's the point. TradeLedger is built and operated by GBS Accountants — a registered Australian accounting firm with 20+ years in the construction sector. The software is ours. The CPAs are ours. The liability sits with us." },
  { q: "What does the BAS lodgment service actually include?", a: "We prepare and lodge your Business Activity Statement with the ATO on your behalf. A registered CPA reviews your figures, checks for common errors, and signs off before lodgment. The $99 à la carte price includes one BAS lodgment. Growth and Premium subscribers get this included." },
  { q: "How is this different from a standard accounting app?", a: "Standard apps track what happened. TradeLedger tells you what's coming. The BAS countdown, real-time tax liability view, and ATO benchmark comparisons are built for proactive management — not just record-keeping." },
];

const survivalPackDays = [
  { day: 1, title: "The BAS Trap", desc: "Why most tradies get their BAS liability wrong — and the one setting that fixes it instantly." },
  { day: 2, title: "The Vehicle Deduction You're Missing", desc: "The ATO's 12-week logbook rule explained in plain English. Worth $3,000–$8,000 for most tradies." },
  { day: 3, title: "Subcontractor Traps & TPAR", desc: "Paying subbies? Here's what you're legally required to report — and how to do it without pain." },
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
      className="bg-[#F2EDE8] rounded-2xl p-8 border border-[#E8E3DC] group hover:border-[#E8610A]/30 hover:shadow-lg transition-all"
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
  const visibleCount = 2;
  const maxIndex = total - visibleCount;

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
                className="bg-white rounded-2xl p-8 border border-[#E8E3DC] h-full"
                data-testid={`card-testimonial-${i}`}
              >
                <div className="flex mb-4 gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#E8610A] text-[#E8610A]" />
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
          className="w-10 h-10 rounded-full bg-white border border-[#E8E3DC] flex items-center justify-center text-[#1A1A1A] hover:border-[#E8610A] hover:text-[#E8610A] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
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
              className={`h-2 rounded-full transition-all ${i === current ? "bg-[#E8610A] w-6" : "bg-[#E8E3DC] w-2"}`}
              aria-label={`Go to testimonial ${i + 1}`}
              data-testid={`dot-testimonial-${i}`}
              data-active={i === current ? "true" : "false"}
            />
          ))}
        </div>
        <button
          onClick={next}
          disabled={current >= maxIndex}
          className="w-10 h-10 rounded-full bg-white border border-[#E8E3DC] flex items-center justify-center text-[#1A1A1A] hover:border-[#E8610A] hover:text-[#E8610A] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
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
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  const tourRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: tourRef, offset: ["start start", "end end"] });
  const screenIndex = useTransform(scrollYProgress, [0, 1], [0, productScreens.length - 0.01]);

  useEffect(() => {
    const unsub = screenIndex.on("change", (v) => setActiveScreen(Math.floor(v)));
    return unsub;
  }, [screenIndex]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="overflow-x-hidden">
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-screen bg-[#001232] flex items-center pt-16">
        {/* Subtle grid */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Orange glow */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#E8610A]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#CDAB30]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={heroInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 text-[#CDAB30] text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-[#CDAB30]/30">
                <img src="https://gbsaccountants.com.au/wp-content/uploads/2025/03/GBS-LOGO-1.png" alt="GBS" className="h-4 w-auto brightness-0 invert" />
                A GBS Accountants company
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
                What you actually keep,<br />
                <span className="text-[#E8610A]">after tax.</span>{" "}
                <span className="text-white/60">In real time.</span>
              </h1>

              <p className="text-white/70 text-xl leading-relaxed mb-10 max-w-lg">
                Job management software bundled with a real CPA who knows your numbers. The first platform that tells you what your tax bill will be — before it arrives.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/tax-survival-pack"
                  className="inline-flex items-center justify-center gap-2 bg-[#E8610A] text-white font-semibold px-8 py-4 rounded-2xl hover:bg-[#C9520A] transition-all hover:shadow-xl hover:shadow-orange-900/30 hover:-translate-y-0.5 text-lg"
                  data-testid="button-hero-primary"
                >
                  Get the Tax Survival Pack
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 transition-all border border-white/20 text-lg"
                  data-testid="button-hero-secondary"
                >
                  Book a call with a CPA
                </Link>
              </div>

              <div className="flex items-center gap-6 mt-10">
                <div className="flex -space-x-2">
                  {["DH", "BT", "MK", "SW"].map((init) => (
                    <div key={init} className="w-8 h-8 rounded-full bg-[#E8610A] flex items-center justify-center text-white text-xs font-bold border-2 border-[#001232]">
                      {init}
                    </div>
                  ))}
                </div>
                <div className="text-white/60 text-sm">
                  <span className="text-white font-semibold">500+ tradies</span> already on TradeLedger
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40, y: 20 }}
              animate={heroInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center"
            >
              <DashboardMockup />
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-[#F2EDE8] border-y border-[#E8E3DC] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-[#1A1A1A]/50">
            <span className="font-medium">Trusted by tradies across Australia</span>
            {["Electricians", "Plumbers", "Builders", "Carpenters", "Painters", "Roofers"].map(t => (
              <span key={t} className="px-3 py-1 rounded-full bg-white border border-[#E8E3DC] text-[#1A1A1A]/70">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-3">The problem</p>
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

      {/* COMPARISON */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-3">Why existing tools don't solve it</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4">They stop at the invoice.<br />We start there.</h2>
              <p className="text-[#1A1A1A]/60 max-w-xl mx-auto">Tradify, Fergus, and ServiceM8 are great job management tools. But when it comes to your financial health and tax position, they leave you on your own.</p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="bg-white rounded-2xl border border-[#E8E3DC] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#E8E3DC]">
                      <th className="text-left px-6 py-4 text-[#1A1A1A]/50 text-sm font-medium">Feature</th>
                      {["Tradify", "Fergus", "ServiceM8", "TradeLedger"].map((col, i) => (
                        <th key={col} className={`px-6 py-4 text-center text-sm font-semibold ${i === 3 ? "text-[#E8610A] bg-[#E8610A]/5" : "text-[#1A1A1A]/50"}`}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row, i) => (
                      <motion.tr
                        key={row.feature}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.4 }}
                        viewport={{ once: true }}
                        className="border-b border-[#F2EDE8] last:border-0 hover:bg-[#F2EDE8]/50 transition-colors"
                      >
                        <td className="px-6 py-4 text-[#1A1A1A] text-sm font-medium">{row.feature}</td>
                        {[row.tradify, row.fergus, row.servicem8, row.tl].map((val, j) => (
                          <td key={j} className={`px-6 py-4 text-center ${j === 3 ? "bg-[#E8610A]/5" : ""}`}>
                            {val
                              ? <Check className={`w-5 h-5 mx-auto ${j === 3 ? "text-[#E8610A]" : "text-green-500"}`} />
                              : <X className="w-4 h-4 mx-auto text-[#1A1A1A]/20" />
                            }
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* PRODUCT TOUR */}
      <section ref={tourRef} className="relative" style={{ height: `${productScreens.length * 100}vh` }}>
        <div className="sticky top-0 h-screen bg-[#001232] flex items-center overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Left text */}
              <div>
                <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-4">The product</p>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreen}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">{productScreens[activeScreen].label}</h2>
                    <p className="text-white/60 text-xl leading-relaxed mb-8">{productScreens[activeScreen].desc}</p>
                  </motion.div>
                </AnimatePresence>
                {/* Progress dots */}
                <div className="flex gap-2">
                  {productScreens.map((_, i) => (
                    <div
                      key={i}
                      className="h-1 rounded-full transition-all duration-300"
                      style={{
                        width: i === activeScreen ? 32 : 8,
                        backgroundColor: i === activeScreen ? "#E8610A" : "rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Right mockup */}
              <div className="flex justify-center">
                <div className="bg-[#1A1A1A] rounded-3xl p-2 shadow-2xl border border-white/10 w-72">
                  <div className="bg-[#F2EDE8] rounded-2xl overflow-hidden" style={{ height: 480 }}>
                    <div className="bg-[#001232] px-4 py-3 flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreen}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        className="p-5 flex flex-col items-center justify-center h-full"
                      >
                        {(() => {
                          const Icon = productScreens[activeScreen].icon;
                          return (
                            <div className="text-center">
                              <div className="w-16 h-16 rounded-2xl bg-[#E8610A] flex items-center justify-center mx-auto mb-4">
                                <Icon className="w-8 h-8 text-white" />
                              </div>
                              <div className="font-display text-xl font-bold text-[#1A1A1A] mb-2">{productScreens[activeScreen].label}</div>
                              <div className="text-sm text-[#1A1A1A]/50 max-w-xs text-center">{productScreens[activeScreen].desc}</div>
                              <div className="mt-6 bg-[#E8610A]/10 rounded-xl p-3">
                                <div className="text-xs text-[#E8610A] font-semibold">Live data</div>
                                <div className="text-2xl font-display font-bold text-[#1A1A1A]">
                                  {activeScreen === 0 && "$68,420"}
                                  {activeScreen === 1 && "28 days"}
                                  {activeScreen === 2 && "4,821 km"}
                                  {activeScreen === 3 && "12 active"}
                                  {activeScreen === 4 && "Within range"}
                                  {activeScreen === 5 && "3 specialists"}
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST — BACKED BY GBS */}
      <section className="py-24 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-4">Trust anchor</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-6">Your tax return isn't lodged by an algorithm.</h2>
              <p className="text-xl text-[#1A1A1A]/70 mb-6 leading-relaxed">
                It's lodged by a registered CPA whose name is on it. GBS Accountants has been in the construction and trades sector for over 20 years. TradeLedger is what we built when we got tired of watching our clients get blindsided.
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
                  <div className="text-2xl font-display font-bold text-[#E8610A]">500+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Tradies on the platform</div>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 border border-[#E8E3DC]">
                  <div className="text-2xl font-display font-bold text-[#E8610A]">$2.4M+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Tax saved for clients</div>
                </div>
                <div className="flex-1 bg-white rounded-xl p-4 border border-[#E8E3DC]">
                  <div className="text-2xl font-display font-bold text-[#E8610A]">20+</div>
                  <div className="text-sm text-[#1A1A1A]/60">Years in the sector</div>
                </div>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className="bg-white rounded-2xl p-8 border border-[#E8E3DC] shadow-sm">
                <div className="w-16 h-16 bg-[#001232] rounded-2xl flex items-center justify-center mb-4">
                  <span className="text-[#CDAB30] font-display text-xl font-bold">CPA</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1A1A1A] mb-1">Senior CPA, GBS Accountants</h3>
                <p className="text-[#E8610A] text-sm mb-4">Registered Tax Agent &middot; CPA Australia member</p>
                <p className="text-[#1A1A1A]/70 text-sm leading-relaxed mb-6">
                  "We've been lodging BAS for tradies since 2004. The same mistakes kept showing up — vehicle claims missed, BAS calculated wrong, ATO benchmarks ignored. We built TradeLedger so our clients could see what we see. Now the whole industry can."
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
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-3">Pricing</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A] mb-4">Honest pricing.<br />No hidden extras.</h2>
              <p className="text-[#1A1A1A]/60 max-w-xl mx-auto">All prices in AUD, GST-inclusive. Cancel anytime.</p>
            </div>
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {pricingTiers.map((tier, i) => (
              <FadeInSection key={tier.name} delay={i * 0.1}>
                <div
                  className={`relative rounded-2xl p-6 border h-full flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl ${
                    tier.highlighted
                      ? "border-[#E8610A] bg-[#001232] text-white shadow-xl shadow-orange-900/20"
                      : "border-[#E8E3DC] bg-[#F2EDE8]"
                  }`}
                  data-testid={`card-pricing-${tier.name.toLowerCase()}`}
                >
                  {tier.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#E8610A] text-white text-xs font-bold px-4 py-1 rounded-full">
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
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlighted ? "text-[#E8610A]" : "text-[#E8610A]"}`} />
                        <span className={tier.highlighted ? "text-white/80" : "text-[#1A1A1A]/70"}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center py-3 px-4 rounded-xl font-semibold text-sm transition-all hover:-translate-y-px ${
                      tier.highlighted
                        ? "bg-[#E8610A] text-white hover:bg-[#C9520A]"
                        : "bg-[#1A1A1A] text-white hover:bg-[#E8610A]"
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
            <div className="bg-[#F2EDE8] rounded-2xl p-6 border border-[#E8E3DC] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-semibold text-[#1A1A1A] mb-1">Need just one service? Pay as you go.</h4>
                <p className="text-[#1A1A1A]/60 text-sm">No subscription required for one-off jobs.</p>
              </div>
              <div className="flex gap-4">
                <div className="bg-white rounded-xl px-6 py-3 border border-[#E8E3DC] text-center">
                  <div className="font-display text-2xl font-bold text-[#E8610A]">$99</div>
                  <div className="text-xs text-[#1A1A1A]/60">BAS lodgment</div>
                </div>
                <div className="bg-white rounded-xl px-6 py-3 border border-[#E8E3DC] text-center">
                  <div className="font-display text-2xl font-bold text-[#E8610A]">$285</div>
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
              <p className="text-white/60 text-xl mb-8">Five days. Five lessons. The tax knowledge your accountant charges $200/hour to tell you — delivered free to your inbox.</p>
              <div className="space-y-3 mb-8">
                {survivalPackDays.map((d) => (
                  <div key={d.day} className="flex gap-4 items-start">
                    <div className="w-8 h-8 rounded-lg bg-[#E8610A] flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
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
              <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                <h3 className="font-display text-2xl text-white mb-2">Get it free</h3>
                <p className="text-white/50 text-sm mb-6">No spam. Unsubscribe any time. Delivered over 5 days.</p>
                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-[#E8610A] rounded-full flex items-center justify-center mx-auto mb-3">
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
                      className="w-full bg-white/10 border border-white/20 text-white placeholder-white/30 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-[#E8610A] transition-colors"
                      data-testid="input-survival-pack-email"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#E8610A] text-white font-semibold py-4 rounded-xl hover:bg-[#C9520A] transition-colors"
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
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-3">Real tradies</p>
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
              <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-3">Questions</p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#1A1A1A]">The real questions tradies ask</h2>
            </div>
          </FadeInSection>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FadeInSection key={faq.q} delay={i * 0.05}>
                <div className="border border-[#E8E3DC] rounded-2xl overflow-hidden" data-testid={`faq-item-${i}`}>
                  <button
                    className="w-full flex items-center justify-between px-6 py-5 text-left bg-[#F2EDE8] hover:bg-[#EDE8E2] transition-colors"
                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                    data-testid={`button-faq-${i}`}
                  >
                    <span className="font-semibold text-[#1A1A1A]">{faq.q}</span>
                    <motion.div animate={{ rotate: activeFaq === i ? 180 : 0 }} transition={{ duration: 0.25 }}>
                      <ChevronDown className="w-5 h-5 text-[#E8610A] flex-shrink-0" />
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
      <section className="py-24 bg-[#E8610A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <h2 className="font-display text-5xl sm:text-6xl text-white mb-6">Stop guessing what you owe.</h2>
            <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
              Join 500+ Australian tradies who know their tax position in real time. No surprises. No guesswork. Just clear numbers and a CPA who's got your back.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/tax-survival-pack"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#E8610A] font-bold px-10 py-5 rounded-2xl hover:bg-[#F2EDE8] transition-all hover:shadow-xl hover:-translate-y-0.5 text-lg"
                data-testid="button-final-cta-primary"
              >
                Get the Tax Survival Pack
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/20 text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/30 transition-all border border-white/30 text-lg"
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
