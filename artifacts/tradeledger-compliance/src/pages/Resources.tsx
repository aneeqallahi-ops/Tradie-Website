import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock, Tag, Calendar as CalendarIcon } from "lucide-react";
import { articles, categories } from "@/data/articles";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}


const categoryColours: Record<string, string> = {
  "Tax & BAS": "#E8610A",
  "Job Management": "#001232",
  "Industry News": "#CDAB30",
  "Tradie Spotlights": "#2D6A4F",
};

function ComplianceCalendarWidget() {
  const dates = [
    { date: "28 Jul", title: "Q4 BAS Due", desc: "Don't get caught out." },
    { date: "28 Aug", title: "TPAR Lodgement", desc: "Report subcontractor payments." },
    { date: "28 Oct", title: "Q1 BAS Due", desc: "Quarterly check-in." },
  ];

  return (
    <div className="bg-[#001232] rounded-2xl p-6 border border-white/10 h-full">
      <div className="flex items-center gap-3 mb-6">
        <CalendarIcon className="w-5 h-5 text-[#CDAB30]" />
        <h3 className="font-display text-xl text-white">Upcoming ATO Deadlines</h3>
      </div>
      <div className="space-y-4">
        {dates.map(d => (
          <div key={d.title} className="flex gap-4 border-b border-white/10 pb-4 last:border-0 last:pb-0">
            <div className="flex flex-col items-center justify-center w-12 h-12 bg-white/5 rounded-lg flex-shrink-0">
              <span className="text-[#CDAB30] font-bold text-sm leading-tight">{d.date.split(' ')[0]}</span>
              <span className="text-white/60 text-[10px] uppercase">{d.date.split(' ')[1]}</span>
            </div>
            <div>
              <div className="text-white font-semibold text-sm mb-0.5">{d.title}</div>
              <div className="text-white/50 text-xs">{d.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? articles : articles.filter(a => a.category === activeCategory);
  const featured = filtered.filter(a => a.featured);
  const rest = filtered.filter(a => !a.featured);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="relative bg-[#001232] pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse 70% 50% at 30% 50%, black, transparent)" }} />
        <div className="absolute -top-20 right-1/4 w-[32rem] h-[32rem] bg-[#CDAB30]/12 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30] animate-pulse" />
                <p className="text-[#CDAB30] text-xs font-semibold uppercase tracking-widest">Compliance Knowledge</p>
              </div>
              <h1 className="font-display text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.02] tracking-[-0.02em]">
                Destroy the fear with <br />
                <em className="italic text-[#CDAB30]">plain</em> English.
              </h1>
              <p className="text-white/60 text-lg max-w-xl leading-relaxed mb-8">
                Learn exactly what the ATO looks for, what you can legally claim, and how to price your jobs so you never fall behind.
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30]" />
                  Updated weekly
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30]" />
                  Australian tax law only
                </span>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-white/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CDAB30]" />
                  CPA-reviewed
                </span>
              </div>
            </motion.div>

            {/* Right: Compliance Calendar Widget */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <ComplianceCalendarWidget />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category filters */}
      <section className="bg-white border-b border-[#E8E3DC] sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 py-3 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-[#CDAB30] text-[#001232]"
                    : "text-[#1A1A1A]/60 hover:bg-[#F2EDE8] hover:text-[#1A1A1A]"
                }`}
                data-testid={`button-category-${cat.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F2EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          {featured.length > 0 && (
            <div className="mb-12">
              <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">Featured reading</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.1}>
                    <div className="bg-white rounded-lg overflow-hidden border border-[#E8E3DC] hover:shadow-xl hover:-translate-y-1 transition-all group" data-testid={`card-article-featured-${i}`}>
                      <div className="bg-[#001232] px-6 py-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#CDAB30]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                          style={{ backgroundColor: categoryColours[article.category] || "#E8610A" }}
                        >
                          {article.category}
                        </span>
                        <h3 className="font-display text-2xl text-white group-hover:text-[#CDAB30] transition-colors">{article.title}</h3>
                      </div>
                      <div className="p-6">
                        <p className="text-[#1A1A1A]/60 text-sm leading-relaxed mb-4">{article.summary}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-xs text-[#1A1A1A]/40">
                            <span>{article.author}</span>
                            <span>&middot;</span>
                            <Clock className="w-3 h-3" />
                            <span>{article.readTime}</span>
                          </div>
                          <Link to={`/resources/${article.slug}`} className="flex items-center gap-1 text-[#CDAB30] text-sm font-semibold hover:gap-2 transition-all" data-testid={`link-article-${article.id}`}>
                            Read <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {/* Rest */}
          {rest.length > 0 && (
            <div>
              <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">{featured.length > 0 ? "More guides" : "Guides"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.07}>
                    <div className="bg-white rounded-lg p-6 border border-[#E8E3DC] hover:shadow-lg hover:-translate-y-1 transition-all h-full flex flex-col group" data-testid={`card-article-${i}`}>
                      <div className="flex items-center gap-2 mb-4">
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: categoryColours[article.category] || "#E8610A" }}
                        >
                          <Tag className="w-3 h-3" />
                          {article.category}
                        </span>
                      </div>
                      <h3 className="font-display text-lg text-[#1A1A1A] mb-2 group-hover:text-[#CDAB30] transition-colors flex-1">{article.title}</h3>
                      <p className="text-[#1A1A1A]/50 text-xs leading-relaxed mb-4 line-clamp-3">{article.summary}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="text-xs text-[#1A1A1A]/40">
                          <div>{article.author}</div>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </div>
                        </div>
                        <Link to={`/resources/${article.slug}`} className="flex items-center gap-1 text-[#CDAB30] text-xs font-semibold" data-testid={`link-article-small-${article.id}`}>
                          Read <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20 text-[#1A1A1A]/40">
              <p className="font-display text-2xl mb-2">No articles in this category yet.</p>
              <p className="text-sm">Check back soon, we publish weekly.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lead magnet */}
      <section className="py-20 bg-[#001232]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-4xl text-white mb-4">Get the full Survival Pack</h2>
            <p className="text-white/60 mb-8">Five days of intense, actionable compliance education. Free.</p>
            <Link to="/tax-survival-pack" className="inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-bold px-10 py-5 rounded-lg hover:bg-[#B8961F] transition-all hover:-translate-y-0.5" data-testid="button-resources-cta">
              Get the Survival Pack <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
