import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Wallet, Clock, Truck, Shield } from "lucide-react";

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

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);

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

          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="glass-panel p-8 rounded-3xl relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-transparent rounded-3xl blur-xl -z-10" />
              <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                <div className="font-mono text-xs text-white/50 uppercase">Live Dashboard</div>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </div>
              
              <div className="mb-8">
                <div className="text-white/40 text-xs uppercase tracking-widest mb-2">Net this quarter</div>
                <div className="font-display text-5xl font-bold text-white">$68,420</div>
              </div>

              <div className="bg-black/50 rounded-2xl p-4 border border-white/5 flex justify-between items-center">
                <div>
                  <div className="text-primary text-xs uppercase tracking-widest mb-1">BAS Due</div>
                  <div className="font-display text-2xl font-bold text-white">28 Days</div>
                </div>
                <div className="text-right">
                  <div className="text-white/40 text-xs uppercase tracking-widest mb-1">Est. Liability</div>
                  <div className="font-mono text-xl text-white/90">$4,280</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="py-10 border-y border-white/5 bg-white/2 overflow-hidden flex whitespace-nowrap">
        <div className="animate-marquee flex gap-16 items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              <span className="font-display text-4xl font-bold text-white/20 uppercase">Job Management</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">Real CPA Backed</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">Live Tax Dash</span>
              <span className="text-primary text-2xl">✦</span>
              <span className="font-display text-4xl font-bold text-white/20 uppercase">SOPA Compliant</span>
              <span className="text-primary text-2xl">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES GRID */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 uppercase tracking-tighter">Radically Transparent.</h2>
            <p className="text-white/50 font-mono max-w-2xl mx-auto">Built by GBS Accountants. We handle the tax so you can handle the tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: "What you actually keep", desc: "Live tax-aware P&L. Watch every dollar from invoice to inbox.", icon: Wallet, value: "$68k" },
              { title: "BAS countdown", desc: "Know your liability weeks before it's due. Lodge in one tap.", icon: Clock, value: "28d" },
              { title: "Vehicle logbook", desc: "12-week rule, automated from your phone.", icon: Truck, value: "4.8k" },
              { title: "Real CPA Advisory", desc: "When the ATO calls, you don't pick up. We do.", icon: Shield, value: "24/7" }
            ].map((f, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-panel p-8 rounded-3xl group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors" />
                <f.icon className="w-10 h-10 text-primary mb-6" />
                <h3 className="font-display text-2xl font-bold text-white mb-4">{f.title}</h3>
                <p className="text-white/50 font-mono text-sm mb-8">{f.desc}</p>
                <div className="font-display text-4xl font-bold text-white/10 group-hover:text-white/20 transition-colors">{f.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
