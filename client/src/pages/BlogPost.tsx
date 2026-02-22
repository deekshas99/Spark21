import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Zap, ArrowLeft, Clock, ArrowRight } from "lucide-react";
import { useLocation, useParams } from "wouter";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/blogData";

export default function BlogPost() {
  const [, navigate] = useLocation();
  const params = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === params.slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.slug]);

  if (!post) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light tracking-tight mb-4">Post not found</h1>
          <Button onClick={() => navigate("/blog")} className="bg-white text-black hover:bg-white/90 rounded-full h-11 px-6 text-[12px] font-bold tracking-widest">
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  const currentIndex = blogPosts.findIndex((p) => p.slug === params.slug);
  const relatedPosts = blogPosts.filter((_, i) => i !== currentIndex).slice(0, 3);

  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactElement[] = [];
    let key = 0;
    let listBuffer: { type: "ul" | "ol"; items: string[] } | null = null;

    const flushList = () => {
      if (!listBuffer) return;
      const Tag = listBuffer.type === "ul" ? "ul" : "ol";
      const listClass = listBuffer.type === "ul" ? "list-disc" : "list-decimal";
      elements.push(
        <Tag key={key++} className={`${listClass} ml-6 mb-4 space-y-1`}>
          {listBuffer.items.map((item, i) => (
            <li key={i} className="text-base text-white/60 font-normal leading-[1.8]">
              {item}
            </li>
          ))}
        </Tag>
      );
      listBuffer = null;
    };

    for (const line of lines) {
      if (line.startsWith("- ")) {
        if (!listBuffer || listBuffer.type !== "ul") {
          flushList();
          listBuffer = { type: "ul", items: [] };
        }
        listBuffer.items.push(line.replace("- ", ""));
      } else if (line.match(/^\d+\. /)) {
        if (!listBuffer || listBuffer.type !== "ol") {
          flushList();
          listBuffer = { type: "ol", items: [] };
        }
        listBuffer.items.push(line.replace(/^\d+\. /, ""));
      } else {
        flushList();
        if (line.startsWith("## ")) {
          elements.push(
            <h2 key={key++} className="text-2xl font-light tracking-tight text-white mt-12 mb-4">
              {line.replace("## ", "")}
            </h2>
          );
        } else if (line.startsWith("**") && line.endsWith("**")) {
          elements.push(
            <p key={key++} className="text-base text-white/80 font-medium mt-6 mb-2">
              {line.replace(/\*\*/g, "")}
            </p>
          );
        } else if (line.startsWith("**")) {
          const parts = line.split("**");
          elements.push(
            <p key={key++} className="text-base text-white/60 font-normal leading-[1.8] mb-4">
              <strong className="text-white/80">{parts[1]}</strong>
              {parts[2]}
            </p>
          );
        } else if (line.trim() === "") {
          elements.push(<div key={key++} className="h-2" />);
        } else {
          elements.push(
            <p key={key++} className="text-base text-white/60 font-normal leading-[1.8] mb-4">
              {line}
            </p>
          );
        }
      }
    }
    flushList();

    return elements;
  };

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
              <a href="/blog" onClick={(e) => { e.preventDefault(); navigate("/blog"); }} className="text-[hsl(215_70%_60%)] cursor-pointer" data-testid="link-blog">Blog</a>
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
        <div className="relative h-[400px] overflow-hidden">
          <img
            src={post.banner}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundRepeat: 'repeat', backgroundSize: '150px 150px' }} />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="max-w-[720px] mx-auto">
              <button
                onClick={() => navigate("/blog")}
                className="flex items-center gap-2 text-[11px] font-bold tracking-widest uppercase text-white/50 hover:text-white/70 transition-colors mb-6"
                data-testid="button-back-blog"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Blog
              </button>
              <div className="px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-widest uppercase bg-[hsl(215_60%_50%/0.85)] text-white inline-block mb-4">
                {post.category}
              </div>
              <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-4" data-testid="text-blog-heading">
                {post.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-white/40">
                <span>by {post.author}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span>{post.date}</span>
                <span className="w-1 h-1 rounded-full bg-white/20" />
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-[720px] mx-auto px-6 py-16"
        >
          {renderContent(post.content)}
        </motion.article>

        <section className="border-t border-white/[0.06] py-20">
          <div className="max-w-[1040px] mx-auto px-6">
            <h3 className="text-2xl font-light tracking-tight text-white mb-10">More Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <motion.article
                  key={related.slug}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group cursor-pointer"
                  onClick={() => navigate(`/blog/${related.slug}`)}
                  data-testid={`card-related-${related.slug}`}
                >
                  <div className="rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] group-hover:border-white/[0.12] transition-all duration-300">
                    <div className="relative h-36 overflow-hidden">
                      <img
                        src={related.banner}
                        alt={related.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <div className="px-2 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase backdrop-blur-md bg-[hsl(215_60%_50%/0.85)] text-white">
                          {related.category}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-light text-base tracking-tight text-white mb-2 group-hover:text-[hsl(215_70%_60%)] transition-colors line-clamp-2">
                        {related.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-white/30">{related.readTime}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-white/20 group-hover:text-[hsl(215_70%_60%)] group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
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
