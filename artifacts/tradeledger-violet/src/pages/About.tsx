import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Award, Users, Calendar, MapPin } from "lucide-react";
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

const team = [
  {
    initials: "JC",
    name: "James Chen",
    role: "Managing Director, GBS",
    bio: "CPA Australia member with 22 years in construction accounting. Founded GBS Accountants in 2003 after identifying a consistent gap in financial literacy across the trades sector.",
    credentials: ["CPA Australia", "Tax Agent Reg.", "Construction industry specialist"],
  },
  {
    initials: "SR",
    name: "Sarah Rawlings",
    role: "Head of Tax Services",
    bio: "Former ATO senior officer turned private practice CPA. 15 years advising sole traders and small businesses in the construction and property sectors.",
    credentials: ["CPA Australia", "Ex-ATO senior officer", "15+ years in practice"],
  },
  {
    initials: "MT",
    name: "Michael Tran",
    role: "Head of Product",
    bio: "Software engineer turned trades-sector specialist. Built the Tradie platform architecture and led the integration of GBS's CPA workflows into the software.",
    credentials: ["Software architect", "3 years on-site research", "Trades specialist"],
  },
  {
    initials: "KP",
    name: "Kate Papadopoulos",
    role: "Client Relations & Advisory",
    bio: "Specialises in mortgage broking and property advisory for trade business owners. Helps Tradie clients leverage their business assets to build long-term wealth.",
    credentials: ["Mortgage broker", "Property advisory", "Wealth specialist"],
  },
];

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <section className="px-6 mb-32 relative">
        <div className="absolute -top-20 left-1/4 w-[32rem] h-[32rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <p className="text-primary text-xs font-semibold uppercase tracking-widest">About Tradie</p>
              </div>
              <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter leading-none">
                WE'RE NOT A STARTUP.<br />
                <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text">WE'RE ACCOUNTANTS</span><br />
                WHO WROTE CODE.
              </h1>
              <p className="text-white/50 text-lg font-mono leading-relaxed mb-8 max-w-lg">
                GBS Accountants has been lodging BAS for Australian tradies since 2003. After 20 years of watching the same mistakes cost our clients thousands of dollars a year, we stopped waiting for someone else to fix it.
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="glass-panel p-8 rounded-3xl relative">
                <div className="flex items-center justify-between mb-10">
                  <div className="font-display text-2xl font-bold text-white uppercase tracking-tighter">GBS<span className="text-primary">.</span> Accountants</div>
                  <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest border border-white/10 px-2 py-1 rounded-full">est. <AnimatedNumber value={2003} /></span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Calendar, label: "Founded", isNumber: true, value: 2003 },
                    { icon: MapPin, label: "HQ", value: "Sydney, NSW" },
                    { icon: Users, label: "Tradies", isNumber: true, value: 500, suffix: "+" },
                    { icon: Award, label: "Tax Agent", value: "Registered" },
                  ].map((item, i) => (
                    <div key={item.label} className="bg-white/5 border border-white/5 rounded-2xl p-6 group hover:border-primary/50 transition-colors">
                      <item.icon className="w-5 h-5 text-primary mb-4 group-hover:scale-110 transition-transform" />
                      <div className="text-white/40 font-mono text-[10px] uppercase tracking-widest mb-2">{item.label}</div>
                      <div className="font-display text-xl font-bold text-white uppercase">
                        {item.isNumber ? <><AnimatedNumber value={item.value as number} />{item.suffix}</> : item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-white uppercase tracking-tighter mb-4">Real CPAs. Real accountability.</h2>
              <p className="text-white/50 font-mono">The leadership team behind the platform.</p>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.1}>
                <div className="glass-panel p-8 rounded-3xl h-full flex flex-col group hover:border-primary/50 transition-colors">
                  <div className="flex items-start gap-6 mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-display text-2xl font-bold text-white group-hover:bg-primary/20 transition-colors flex-shrink-0">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight">{member.name}</h3>
                      <div className="text-primary font-mono text-xs uppercase tracking-widest mt-1">{member.role}</div>
                    </div>
                  </div>
                  <p className="text-white/60 font-mono text-sm leading-relaxed mb-8 flex-1">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.credentials.map(c => (
                      <span key={c} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-widest text-white/50">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="font-display text-5xl md:text-6xl text-white mb-6 uppercase tracking-tighter">Talk to the team.</h2>
            <p className="text-white/50 font-mono mb-10">Book a call with one of our CPAs. No obligation. Just a straight conversation about your business.</p>
            <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-primary text-white font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white hover:text-black transition-colors neon-border">
              Book a call <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
