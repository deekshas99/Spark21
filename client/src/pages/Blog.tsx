import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, Clock, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/blogData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const } },
};

const categories = ["All", "Crash Course", "Lightning", "Agents", "LLM", "Community", "Dev Tools"];

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [, navigate] = useLocation();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="border-b border-white/[0.06] fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="/" className="flex items-center gap-2" onClick={(e) => { e.preventDefault(); navigate("/"); }}>
              <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </a>
            <div className="hidden lg:flex items-center gap-8 text-[12px] font-bold tracking-widest text-white/50">
              <a href="/" onClick={(e) => { 
                e.preventDefault(); 
                navigate("/");
                setTimeout(() => {
                  const element = document.getElementById("waitlist-input");
                  const input = document.querySelector('[data-testid="input-waitlist-email"]') as HTMLInputElement;
                  if (element) {
                    const yOffset = -100; // Account for fixed navbar
                    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                    setTimeout(() => {
                      input?.focus();
                    }, 500);
                  }
                }, 100);
              }} className="hover:text-[hsl(215_70%_60%)] transition-colors cursor-pointer" data-testid="link-waitlist">Waitlist</a>
              <a href="/leaderboard" onClick={(e) => { e.preventDefault(); navigate("/leaderboard"); }} className="hover:text-[hsl(215_70%_60%)] transition-colors cursor-pointer" data-testid="link-leaderboard">Leaderboard</a>
              <span className="text-[hsl(215_70%_60%)]" data-testid="link-blog-active">Blog</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-white text-black hover:bg-white/90 rounded-full h-11 px-6 text-[12px] font-bold tracking-widest" onClick={() => navigate("/demo")} data-testid="button-explore-demo">
                Explore Demo
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        <section className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '150px 150px' }} />
          <div className="max-w-[1040px] mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="text-[11px] font-bold tracking-[0.25em] uppercase text-[hsl(215_70%_60%)] mb-4">
                Resources & Guides
              </div>
              <h1 className="text-5xl md:text-6xl font-light tracking-tight text-white mb-6">
                Blog
              </h1>
              <p className="text-lg text-white/50 font-normal max-w-xl leading-relaxed">
                Practical guides, crash courses, and deep dives for AI builders. Learn to ship faster, earn sats, and build products that matter.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-2 mt-10"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase transition-all duration-300 ${
                    activeCategory === cat
                      ? "bg-white text-black"
                      : "bg-white/[0.06] text-white/50 hover:bg-white/[0.1] hover:text-white/70"
                  }`}
                  data-testid={`button-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {cat}
                </button>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="pb-24">
          <div className="max-w-[1040px] mx-auto px-6">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              key={activeCategory}
            >
              {filteredPosts.map((post) => (
                <motion.article
                  key={post.slug}
                  variants={itemVariants}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  data-testid={`card-blog-${post.slug}`}
                >
                  <div className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] group-hover:border-white/[0.12] transition-all duration-300">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={post.banner}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <div className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase backdrop-blur-md bg-[hsl(215_60%_50%/0.85)] text-white">
                          {post.category}
                        </div>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3 text-[11px] text-white/35">
                        <span>{post.date}</span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="font-light text-lg tracking-tight text-white mb-2 group-hover:text-[hsl(215_70%_60%)] transition-colors line-clamp-2" data-testid={`text-blog-title-${post.slug}`}>
                        {post.title}
                      </h3>
                      <p className="text-sm text-white/40 font-normal leading-relaxed line-clamp-3 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-white/30">by {post.author}</span>
                        <ArrowRight className="h-4 w-4 text-white/20 group-hover:text-[hsl(215_70%_60%)] group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/40 text-lg font-light">No posts in this category yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] bg-black">
        <div className="max-w-[1040px] mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">lightning.ai</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/30">
              <span>Built with</span>
              <Zap className="h-3 w-3 text-[hsl(215_60%_50%)]" />
              <span>Lightning Network</span>
            </div>
            <div className="text-xs text-white/40 font-light">
              © 2026 Lightning Protocol
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

