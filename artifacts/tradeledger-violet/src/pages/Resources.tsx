import { useState, useRef } from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, Tag } from "lucide-react";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

// Mocking articles since the actual data folder might not be present or easily importable in the new structure
const categories = ["All", "Tax & BAS", "Job Management", "Industry News", "Tradie Spotlights"];
const articles = [
  {
    id: "1",
    title: "ATO Benchmarks 2024-25: Are you in the red zone?",
    slug: "ato-benchmarks-2024-25",
    summary: "How the ATO uses industry benchmarks to select tradies for audit, and what to do if your margins fall outside the acceptable range.",
    category: "Tax & BAS",
    readTime: "4 min read",
    author: "Sarah Rawlings",
    featured: true,
  },
  {
    id: "2",
    title: "The 12-Week Vehicle Logbook Rule Explained",
    slug: "vehicle-logbook-rule",
    summary: "Why most tradies miss out on thousands in vehicle deductions by getting the 12-week logbook rule wrong.",
    category: "Tax & BAS",
    readTime: "5 min read",
    author: "James Chen",
    featured: true,
  },
  {
    id: "3",
    title: "SOPA: Getting Paid on Time Without Lawyers",
    slug: "sopa-explained",
    summary: "A plain-English guide to the Security of Payment Act and how to use it on every invoice you send.",
    category: "Job Management",
    readTime: "6 min read",
    author: "Michael Tran",
    featured: false,
  },
  {
    id: "4",
    title: "TPAR Reporting for Subcontractors",
    slug: "tpar-explainer",
    summary: "Paying subbies? Here is what you need to know about the Taxable Payments Annual Report to avoid fines.",
    category: "Tax & BAS",
    readTime: "3 min read",
    author: "Sarah Rawlings",
    featured: false,
  },
  {
    id: "5",
    title: "Builder Spotlight: From $200k to $1.5m in 2 Years",
    slug: "spotlight-builder",
    summary: "How one Sydney builder used real-time job costing to stop losing money on variations.",
    category: "Tradie Spotlights",
    readTime: "5 min read",
    author: "Kate Papadopoulos",
    featured: false,
  }
];

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? articles : articles.filter(a => a.category === activeCategory);
  const featured = filtered.filter(a => a.featured);
  const rest = filtered.filter(a => !a.featured);

  return (
    <div className="pt-32 pb-20">
      <section className="relative px-6 mb-20 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <p className="text-primary text-xs font-semibold uppercase tracking-widest">Resources & Insights</p>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-white mb-6 uppercase tracking-tighter">
              TAX KNOWLEDGE.<br />
              <em className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 neon-text">PLAIN ENGLISH.</em>
            </h1>
            <p className="text-white/50 text-lg font-mono mb-10 max-w-2xl mx-auto">
              Written by CPAs who spend their days in the construction and trades sector. No generic accounting blog content, everything here is specific to Australian tradies.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 mb-12 sticky top-24 z-40 bg-background/80 backdrop-blur-xl py-4 border-y border-white/5">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-6 py-2 rounded-full font-mono text-xs uppercase tracking-widest transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white neon-border"
                    : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto">
          {featured.length > 0 && (
            <div className="mb-16">
              <h2 className="font-display text-2xl text-white mb-8 uppercase tracking-tighter">Featured Intelligence</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featured.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.1}>
                    <div className="glass-panel p-8 rounded-3xl group hover:border-primary/50 transition-colors h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] uppercase tracking-widest text-primary">
                          {article.category}
                        </span>
                      </div>
                      <h3 className="font-display text-3xl font-bold text-white mb-4 uppercase tracking-tighter group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-white/50 font-mono text-sm leading-relaxed mb-8 flex-1">
                        {article.summary}
                      </p>
                      <div className="flex items-center justify-between border-t border-white/5 pt-6">
                        <div className="flex items-center gap-4 text-xs font-mono text-white/40 uppercase tracking-widest">
                          <span>{article.author}</span>
                          <span className="w-1 h-1 rounded-full bg-white/20" />
                          <span className="flex items-center gap-2"><Clock className="w-3 h-3" /> {article.readTime}</span>
                        </div>
                        <Link href={`#`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                          <ArrowRight className="w-4 h-4 text-white" />
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {rest.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-white mb-8 uppercase tracking-tighter">Latest Transmissions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {rest.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.1}>
                    <div className="bg-white/5 border border-white/5 hover:border-primary/30 p-6 rounded-2xl group transition-colors h-full flex flex-col">
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-primary text-[10px] font-mono uppercase tracking-widest">[{article.category}]</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white mb-3 uppercase tracking-tighter group-hover:text-primary transition-colors flex-1">
                        {article.title}
                      </h3>
                      <p className="text-white/40 font-mono text-xs leading-relaxed mb-6 line-clamp-3">
                        {article.summary}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-white/30 font-mono text-[10px] uppercase tracking-widest">{article.readTime}</span>
                        <Link href={`#`} className="text-primary font-bold text-xs uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2">
                          Read <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h2 className="font-display text-5xl md:text-6xl text-white mb-6 uppercase tracking-tighter">Get the Intel.</h2>
            <p className="text-white/50 font-mono mb-10">Five days. Five of our most important tax lessons for Australian tradies. Free.</p>
            <Link href="/tax-survival-pack" className="inline-flex items-center justify-center gap-3 bg-primary text-white font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-white hover:text-black transition-colors neon-border">
              Get Tax Survival Pack <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
