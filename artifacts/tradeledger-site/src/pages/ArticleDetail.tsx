import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar, User } from "lucide-react";
import { articles } from "@/data/articles";

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#F2EDE8] pt-16">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-6xl font-display font-bold text-[#001232] mb-4">404</div>
          <h1 className="text-2xl font-semibold text-[#1A1A1A] mb-3">Article not found</h1>
          <p className="text-[#1A1A1A]/60 mb-8">This article doesn't exist or may have been removed.</p>
          <Link
            to="/resources"
            className="inline-flex items-center gap-2 bg-[#CDAB30] text-[#001232] font-semibold px-8 py-4 rounded-xl hover:bg-[#B8961F] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  const categoryColours: Record<string, string> = {
    "Tax & BAS": "#E8610A",
    "Job Management": "#001232",
    "Industry News": "#CDAB30",
    "Tradie Spotlights": "#2D6A4F",
  };
  const categoryColour = categoryColours[article.category] ?? "#E8610A";

  const relatedArticles = articles
    .filter(a => a.slug !== slug && a.category === article.category)
    .slice(0, 3);

  return (
    <div className="pt-16 bg-[#F2EDE8] min-h-screen">
      {/* Article header */}
      <section className="bg-[#001232] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link
              to="/resources"
              className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm mb-8 transition-colors"
              data-testid="link-back-to-resources"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Resources
            </Link>

            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-4"
              style={{ backgroundColor: categoryColour }}
            >
              {article.category}
            </span>

            <h1 className="font-display text-4xl sm:text-5xl text-white mb-6 leading-tight">
              {article.title}
            </h1>

            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-2xl">
              {article.summary}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-white/40">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article body placeholder */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="bg-white rounded-2xl p-10 border border-[#E8E3DC]" data-testid="article-body">
              <div className="space-y-4">
                {article.body.split("\n\n").map((para, i) => {
                  if (para.startsWith("**") && para.endsWith("**")) {
                    return (
                      <h2 key={i} className="font-display text-xl text-[#001232] pt-4">
                        {para.replace(/\*\*/g, "")}
                      </h2>
                    );
                  }
                  const parts = para.split(/(\*\*[^*]+\*\*)/g);
                  return (
                    <p key={i} className="text-[#1A1A1A]/80 leading-relaxed">
                      {parts.map((part, j) =>
                        part.startsWith("**") && part.endsWith("**") ? (
                          <strong key={j} className="font-semibold text-[#1A1A1A]">
                            {part.replace(/\*\*/g, "")}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </p>
                  );
                })}
                <div className="mt-8 pt-8 border-t border-[#E8E3DC] bg-[#F2EDE8] rounded-xl p-6">
                  <p className="text-sm text-[#1A1A1A]/60">
                    Sign up for the Tax Survival Pack to be notified when the full version goes live.
                  </p>
                  <Link
                    to="/tax-survival-pack"
                    className="inline-flex items-center gap-2 mt-4 bg-[#CDAB30] text-[#001232] font-semibold px-6 py-3 rounded-xl hover:bg-[#B8961F] transition-colors text-sm"
                    data-testid="link-article-cta"
                  >
                    Get the Tax Survival Pack
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Related articles */}
          {relatedArticles.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-12"
            >
              <h2 className="font-display text-2xl text-[#1A1A1A] mb-6">Related articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map(related => (
                  <Link
                    key={related.slug}
                    to={`/resources/${related.slug}`}
                    className="bg-white rounded-2xl p-6 border border-[#E8E3DC] hover:shadow-lg hover:-translate-y-1 transition-all group"
                    data-testid={`link-related-${related.slug}`}
                  >
                    <span
                      className="inline-block px-2.5 py-1 rounded-full text-xs font-bold text-white mb-3"
                      style={{ backgroundColor: categoryColour }}
                    >
                      {related.category}
                    </span>
                    <h3 className="font-display text-base text-[#1A1A1A] group-hover:text-[#CDAB30] transition-colors mb-2 leading-snug">
                      {related.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs text-[#1A1A1A]/40 mt-3">
                      <Clock className="w-3 h-3" />
                      {related.readTime}
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
