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

const categories = ["All", "Tax & BAS", "Job Management", "Industry News", "Tradie Spotlights"];

const articles = [
  {
    id: 1,
    category: "Tax & BAS",
    title: "The 12-Week ATO Vehicle Logbook Rule — What It Means and How to Do It",
    summary: "Most tradies know they can claim vehicle expenses. Far fewer know exactly how the 12-week logbook rule works, what the ATO actually needs to see, and how much a compliant logbook is worth at tax time. We break it down in plain English.",
    date: "12 April 2025",
    readTime: "6 min read",
    author: "Sarah Rawlings, CPA",
    slug: "ato-vehicle-logbook-rule",
    featured: true,
  },
  {
    id: 2,
    category: "Tax & BAS",
    title: "ATO Construction Industry Benchmarks for 2024–25: Where Does Your Business Sit?",
    summary: "The ATO publishes financial benchmarks for every trade type. If your figures sit outside the expected range, you're more likely to attract scrutiny. Here's how to read the benchmarks, what they mean for your business, and what to do if you're outside the range.",
    date: "28 March 2025",
    readTime: "8 min read",
    author: "James Chen, CPA",
    slug: "ato-benchmarks-2024-25",
    featured: true,
  },
  {
    id: 3,
    category: "Tax & BAS",
    title: "TPAR: What Is the Taxable Payments Annual Report and Do You Need to Lodge One?",
    summary: "If you've paid subcontractors this year, you may have a TPAR obligation you don't know about. This article explains who needs to lodge, what information is required, and the penalties for missing the 28 August deadline.",
    date: "15 March 2025",
    readTime: "5 min read",
    author: "Sarah Rawlings, CPA",
    slug: "tpar-explainer",
    featured: false,
  },
  {
    id: 4,
    category: "Job Management",
    title: "SOPA in Plain English: Your Payment Rights on Every Job",
    summary: "The Security of Payment Act protects your right to be paid for completed work — but only if you use it correctly. Most tradies have no idea the protections exist. Here's how it works in your state and how to make your invoices SOPA-compliant.",
    date: "2 March 2025",
    readTime: "7 min read",
    author: "Michael Tran",
    slug: "sopa-explained",
    featured: false,
  },
  {
    id: 5,
    category: "Industry News",
    title: "ATO's 2024–25 Focus Areas for the Construction Sector: What's Changed",
    summary: "The ATO has flagged several new focus areas for the 2024–25 financial year, including income-matching for cash payments, subcontractor payment verification, and motor vehicle claims. Here's what the ATO is actually looking for and how to make sure your records hold up.",
    date: "18 February 2025",
    readTime: "9 min read",
    author: "James Chen, CPA",
    slug: "ato-focus-areas-2024-25",
    featured: false,
  },
  {
    id: 6,
    category: "Tradie Spotlights",
    title: "How a Penrith Electrician Went from $19K BAS Surprise to Zero Surprises",
    summary: "Dave Hennessy had a $19,000 BAS bill arrive two weeks before Christmas in 2023. He had the money — just not earmarked for it. Twelve months later, he knows his BAS liability to within a few hundred dollars at all times. Here's what changed.",
    date: "5 February 2025",
    readTime: "5 min read",
    author: "TradeLedger Team",
    slug: "dave-hennessy-spotlight",
    featured: false,
  },
  {
    id: 7,
    category: "Tax & BAS",
    title: "Super Contributions Before 30 June: The Deduction Most Sole Traders Miss",
    summary: "Concessional super contributions are one of the most effective tax minimisation strategies available to sole traders — and one of the most underused. Here's the cut-off dates, the caps, and the calculation you need before the end of the financial year.",
    date: "20 January 2025",
    readTime: "6 min read",
    author: "Sarah Rawlings, CPA",
    slug: "super-contributions-deadline",
    featured: false,
  },
  {
    id: 8,
    category: "Job Management",
    title: "Cash Flow for Tradies: Why Having Jobs Isn't the Same as Having Money",
    summary: "Tradies with full order books regularly struggle with cash flow. The gap between invoice and payment can mean covering wages, materials, and running costs out of pocket for weeks. Here's the cash flow framework we use with clients to fix this.",
    date: "8 January 2025",
    readTime: "8 min read",
    author: "Kate Papadopoulos",
    slug: "cash-flow-tradies",
    featured: false,
  },
];

const categoryColours: Record<string, string> = {
  "Tax & BAS": "#E8610A",
  "Job Management": "#001232",
  "Industry News": "#CDAB30",
  "Tradie Spotlights": "#2D6A4F",
};

export default function Resources() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? articles : articles.filter(a => a.category === activeCategory);
  const featured = filtered.filter(a => a.featured);
  const rest = filtered.filter(a => !a.featured);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-[#001232] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-[#E8610A] text-sm font-semibold uppercase tracking-widest mb-4">Resources</p>
            <h1 className="font-display text-5xl sm:text-6xl text-white mb-6">
              Tax knowledge,<br />plain English.
            </h1>
            <p className="text-white/60 text-xl max-w-2xl">
              Written by CPAs who spend their days in the construction and trades sector. No generic accounting blog content — everything here is specific to Australian tradies.
            </p>
          </motion.div>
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
                    ? "bg-[#E8610A] text-white"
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
              <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">Featured</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featured.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.1}>
                    <div className="bg-white rounded-2xl overflow-hidden border border-[#E8E3DC] hover:shadow-xl hover:-translate-y-1 transition-all group" data-testid={`card-article-featured-${i}`}>
                      <div className="bg-[#001232] px-6 py-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E8610A]/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-3"
                          style={{ backgroundColor: categoryColours[article.category] || "#E8610A" }}
                        >
                          {article.category}
                        </span>
                        <h3 className="font-display text-2xl text-white group-hover:text-[#E8610A] transition-colors">{article.title}</h3>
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
                          <Link href={`/resources/${article.slug}`} className="flex items-center gap-1 text-[#E8610A] text-sm font-semibold hover:gap-2 transition-all" data-testid={`link-article-${article.id}`}>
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
              <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">{featured.length > 0 ? "More articles" : "Articles"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rest.map((article, i) => (
                  <FadeIn key={article.id} delay={i * 0.07}>
                    <div className="bg-white rounded-2xl p-6 border border-[#E8E3DC] hover:shadow-lg hover:-translate-y-1 transition-all h-full flex flex-col group" data-testid={`card-article-${i}`}>
                      <div className="flex items-center gap-2 mb-4">
                        <span
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: categoryColours[article.category] || "#E8610A" }}
                        >
                          <Tag className="w-3 h-3" />
                          {article.category}
                        </span>
                      </div>
                      <h3 className="font-display text-lg text-[#1A1A1A] mb-2 group-hover:text-[#E8610A] transition-colors flex-1">{article.title}</h3>
                      <p className="text-[#1A1A1A]/50 text-xs leading-relaxed mb-4 line-clamp-3">{article.summary}</p>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="text-xs text-[#1A1A1A]/40">
                          <div>{article.author}</div>
                          <div className="flex items-center gap-1 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </div>
                        </div>
                        <Link href={`/resources/${article.slug}`} className="flex items-center gap-1 text-[#E8610A] text-xs font-semibold" data-testid={`link-article-small-${article.id}`}>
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
              <p className="text-sm">Check back soon — we publish weekly.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lead magnet */}
      <section className="py-20 bg-[#001232]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h2 className="font-display text-4xl text-white mb-4">Get our best content in your inbox</h2>
            <p className="text-white/60 mb-8">Five days. Five of our most important tax lessons for Australian tradies. Free.</p>
            <Link href="/tax-survival-pack" className="inline-flex items-center gap-2 bg-[#E8610A] text-white font-bold px-10 py-5 rounded-2xl hover:bg-[#C9520A] transition-all hover:-translate-y-0.5" data-testid="button-resources-cta">
              Get the Tax Survival Pack <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
