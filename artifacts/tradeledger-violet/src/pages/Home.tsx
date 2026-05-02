import { Link } from "wouter";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, Suspense, lazy } from "react";
import { ArrowRight, Wallet, Clock, Truck, Shield } from "lucide-react";
import { AnimatedNumber } from "@/components/effects/AnimatedNumber";

const HeroScene = lazy(() => import("@/components/effects/HeroScene"));
const StepByStepScene = lazy(() => import("@/components/effects/StepByStepScene"));

function MagneticButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div className="bg-background overflow-hidden" ref={containerRef}>
      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center justify-center px-6 pt-20">
        {/* Glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-white/80">Australian Tradies Only</span>
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] tracking-tighter text-white mb-8">
                KNOW WHAT YOU<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text italic">
                  ACTUALLY KEEP
                </span><br />
                AFTER TAX.
              </h1>
              
              <p className="text-white/50 text-lg md:text-xl font-mono max-w-xl mb-12">
                Live tax dashboard, BAS countdown, vehicle logbook, and a real CPA on every account, not a chatbot.
              </p>

              <div className="flex items-center gap-6">
                <MagneticButton>
                  <Link href="/tax-survival-pack" className="bg-primary text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors inline-flex items-center gap-3 neon-border">
                    Get Survival Pack <ArrowRight size={16} />
                  </Link>
                </MagneticButton>
                <Link href="/product" className="text-white/70 hover:text-white uppercase tracking-widest text-sm font-bold transition-colors">
                  Explore Platform
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5 relative h-[500px]">
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-64 h-64 border border-primary/20 rounded-full animate-pulse" />
              </div>
            }>
              <HeroScene />
            </Suspense>
          </div>
        </div>
      </section>

      {/* STEP BY STEP SCENE SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl font-bold text-white uppercase tracking-tighter"
          >
            Step by step, you will understand<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text italic">your exact position.</span>
          </motion.h2>
        </div>
        <div className="h-[60vh] md:h-[80vh] w-full">
          <Suspense fallback={<div className="w-full h-full flex items-center justify-center"><span className="text-primary/50">Loading simulation...</span></div>}>
            <StepByStepScene />
          </Suspense>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="py-10 border-y border-white/5 bg-white/2 overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex gap-16 items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              <span className="font-display text-4xl font-bold text-white/20 uppercase">REAL CPAs</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">NOT A CHATBOT</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">BAS COUNTDOWN</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">ATO BENCHMARKS</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">12-WEEK LOGBOOK</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">AUSTRALIAN MADE</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">EST. <AnimatedNumber value={2003} format={v => Math.round(v).toString()} /></span>
              <span className="text-primary text-2xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES GRID */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter"
            >
              Radically Transparent.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/50 font-mono max-w-2xl mx-auto"
            >
              Built by GBS Accountants. We handle the tax so you can handle the tools.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "What you actually keep", desc: "Live tax-aware P&L. Watch every dollar from invoice to inbox.", icon: Wallet, valuePrefix: "$", value: 68420, format: (v: number) => Math.round(v/1000) + "k" },
              { title: "BAS countdown", desc: "Know your liability weeks before it's due. Lodge in one tap.", icon: Clock, valuePrefix: "", value: 28, format: (v: number) => Math.round(v) + "d" },
              { title: "Vehicle logbook", desc: "12-week rule, automated from your phone.", icon: Truck, valuePrefix: "", value: 4800, format: (v: number) => (Math.round(v/100)/10) + "k" },
              { title: "Real CPA Advisory", desc: "When the ATO calls, you don't pick up. We do.", icon: Shield, valuePrefix: "", value: 24, format: (v: number) => Math.round(v) + "/7" }
            ].map((f, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -10 }}
                className="glass-panel p-8 rounded-3xl group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
                <f.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="font-display text-2xl font-bold text-white mb-4">{f.title}</h3>
                <p className="text-white/50 font-mono text-sm mb-8">{f.desc}</p>
                <div className="font-display text-4xl font-bold text-white/10 group-hover:text-white/20 transition-colors">
                  {f.valuePrefix}<AnimatedNumber value={f.value} format={f.format} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
