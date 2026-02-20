import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import {
  Zap, TrendingUp, Trophy, Users, Search, ArrowUpRight,
  Flame, Clock, Star, ChevronRight, ExternalLink, Filter
} from "lucide-react";
import type { Product } from "@shared/schema";

const categories = ["All", "LLM", "Agents", "Lightning", "Dev Tools", "Data"];

export default function Leaderboard() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"trending" | "newest" | "top">("trending");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const upvoteMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("POST", `/api/products/${id}/upvote`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });

  const filteredProducts = products
    .filter((p) => activeCategory === "All" || p.category === activeCategory)
    .filter((p) => searchQuery === "" || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.author.toLowerCase().includes(searchQuery.toLowerCase()));

  const featuredProduct = products.length > 0 ? products.reduce((a, b) => a.upvotes > b.upvotes ? a : b) : null;

  return (
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-accent-foreground">
      <nav className="border-b border-[hsl(215_30%_15%)] sticky top-0 z-50 bg-black/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity" data-testid="leaderboard-logo">
              <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-[12px] font-bold tracking-widest text-white hover:bg-[hsl(215_30%_15%)] rounded-full"
              onClick={() => navigate("/demo")}
              data-testid="button-dashboard"
            >
              Dashboard
            </Button>
            <Button
              className="btn-gradient text-white rounded-full h-11 px-6 text-[12px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]"
              onClick={() => navigate("/")}
              data-testid="button-submit-product"
            >
              Submit Product
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {featuredProduct && (
          <section className="container mx-auto px-6 pt-10 pb-4">
            <div className="rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.5)] p-6 md:p-8 relative overflow-hidden">
              <div className="absolute inset-0 hero-gradient opacity-40 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <Trophy className="h-4 w-4 text-[hsl(215_70%_60%)]" />
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">Product of the Day</span>
                </div>
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-[hsl(215_30%_15%)] flex items-center justify-center border border-[hsl(215_40%_20%)]">
                      <Zap className="h-7 w-7 text-[hsl(215_70%_60%)]" />
                    </div>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1" data-testid="featured-product-name">{featuredProduct.name}</h2>
                      <p className="text-white/40 text-sm">
                        {featuredProduct.category} · Built by <span className="text-white/60">{featuredProduct.author}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-2xl font-bold tracking-tighter flex items-center gap-2" data-testid="featured-upvotes">
                        <Zap className="h-4 w-4 text-[hsl(215_70%_60%)]" />
                        {featuredProduct.upvotes.toLocaleString()}
                      </div>
                      <div className="text-[9px] text-white/40 uppercase tracking-widest mt-1">Sats Voted</div>
                    </div>
                    <Button
                      className="btn-gradient text-white rounded-xl h-12 w-12 p-0 flex flex-col items-center justify-center border border-[hsl(215_50%_30%/0.4)]"
                      onClick={() => upvoteMutation.mutate(featuredProduct.id)}
                      disabled={upvoteMutation.isPending}
                      data-testid="featured-upvote"
                    >
                      <ChevronRight className="h-4 w-4 rotate-[-90deg]" />
                      <span className="text-[7px] font-bold tracking-wider">VOTE</span>
                    </Button>
                    {featuredProduct.url ? (
                      <a href={featuredProduct.url} target="_blank" rel="noopener noreferrer">
                        <Button
                          className="btn-gradient-subtle text-white rounded-xl h-12 px-5 text-[11px] font-bold tracking-widest border border-[hsl(215_40%_20%/0.5)] flex items-center gap-2"
                          data-testid="featured-discover"
                        >
                          Discover Product
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Button>
                      </a>
                    ) : (
                      <Button
                        className="btn-gradient-subtle text-white rounded-xl h-12 px-5 text-[11px] font-bold tracking-widest border border-[hsl(215_40%_20%/0.5)] flex items-center gap-2"
                        data-testid="featured-discover"
                      >
                        Discover Product
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
              <input
                type="text"
                placeholder="Search products, makers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[hsl(215_20%_6%/0.5)] border border-[hsl(215_30%_15%)] rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[hsl(215_60%_50%/0.5)] transition-colors"
                data-testid="input-search"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(["trending", "newest", "top"] as const).map((sort) => (
                <button
                  key={sort}
                  onClick={() => setSortBy(sort)}
                  className={`px-4 py-2.5 rounded-xl text-[11px] font-bold tracking-widest uppercase whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    sortBy === sort
                      ? "btn-gradient text-white border border-[hsl(215_50%_30%/0.3)]"
                      : "bg-[hsl(215_20%_8%)] text-white/40 hover:text-white border border-[hsl(215_30%_15%)] hover:border-[hsl(215_40%_20%)]"
                  }`}
                  data-testid={`sort-${sort}`}
                >
                  {sort === "trending" && <Flame className="h-3 w-3" />}
                  {sort === "newest" && <Clock className="h-3 w-3" />}
                  {sort === "top" && <Star className="h-3 w-3" />}
                  {sort}
                </button>
              ))}
              <div className="w-px h-6 bg-[hsl(215_30%_15%)] mx-1"></div>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-[11px] font-bold tracking-widest uppercase whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "btn-gradient text-white border border-[hsl(215_50%_30%/0.3)]"
                      : "bg-[hsl(215_20%_8%)] text-white/40 hover:text-white border border-[hsl(215_30%_15%)] hover:border-[hsl(215_40%_20%)]"
                  }`}
                  data-testid={`category-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight">Today's Products</h2>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)] bg-[hsl(215_30%_15%/0.6)] px-2 py-1 rounded-full">
                {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {filteredProducts.map((product, i) => (
              <div
                key={product.id}
                className="group flex items-center justify-between p-5 md:p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.4)] hover:bg-[hsl(215_25%_10%/0.5)] transition-all"
                data-testid={`product-row-${product.id}`}
              >
                <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
                  <div className={`text-2xl font-bold w-8 text-center shrink-0 ${
                    i === 0 ? "text-[hsl(215_70%_60%)]" : i === 1 ? "text-[hsl(215_50%_45%)]" : i === 2 ? "text-[hsl(215_40%_35%)]" : "text-white/15"
                  }`}>{i + 1}</div>
                  <div className="w-12 h-12 rounded-xl bg-[hsl(215_30%_15%/0.6)] flex items-center justify-center shrink-0 border border-[hsl(215_30%_18%)]">
                    <TrendingUp className="h-5 w-5 text-[hsl(215_60%_50%/0.5)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-base md:text-lg truncate" data-testid={`text-product-name-${product.id}`}>{product.name}</h4>
                      {product.url && (
                        <ExternalLink className="h-3 w-3 text-white/20 shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-[hsl(215_30%_15%/0.6)] rounded text-[hsl(215_70%_60%)]">{product.category}</span>
                      <span className="text-xs text-white/40">by {product.author}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6 shrink-0 ml-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-xl font-bold tracking-tighter" data-testid={`text-upvotes-${product.id}`}>{product.upvotes.toLocaleString()}</div>
                    <div className="text-[9px] text-white/30 uppercase tracking-widest">Sats</div>
                  </div>
                  <Button
                    variant="secondary"
                    className="rounded-full h-12 w-12 p-0 flex flex-col items-center justify-center bg-white text-black hover:bg-white/90"
                    onClick={() => upvoteMutation.mutate(product.id)}
                    disabled={upvoteMutation.isPending}
                    data-testid={`button-upvote-${product.id}`}
                  >
                    <ChevronRight className="h-4 w-4 rotate-[-90deg]" />
                    <span className="text-[7px] font-bold">{product.upvotes}</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-[hsl(215_30%_15%/0.4)] flex items-center justify-center mx-auto mb-6">
                <Search className="h-6 w-6 text-white/20" />
              </div>
              <h3 className="text-xl font-bold mb-2">No products found</h3>
              <p className="text-white/40 text-sm">Try a different search or category.</p>
            </div>
          )}
        </section>

        <section className="border-t border-[hsl(215_30%_12%)] mt-8">
          <div className="container mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: <Trophy className="h-5 w-5" />, title: "Launch Your Product", desc: "Submit your AI tool and get upvotes from the community." },
                { icon: <Zap className="h-5 w-5" />, title: "Earn Sats", desc: "Every upvote translates to Lightning sats for builders." },
                { icon: <Users className="h-5 w-5" />, title: "Join the Community", desc: "Connect with AI builders and discover the best tools." },
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)] text-center">
                  <div className="w-12 h-12 rounded-xl bg-[hsl(215_30%_15%)] flex items-center justify-center mx-auto mb-4 text-[hsl(215_70%_60%)]">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-base mb-2">{item.title}</h4>
                  <p className="text-sm text-white/40">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[hsl(215_30%_12%)] py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-[hsl(215_60%_50%)]" />
            <span className="text-sm font-bold tracking-widest text-white uppercase">lightning.ai</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold tracking-widest text-white/30">
            <button onClick={() => navigate("/")} className="hover:text-[hsl(215_70%_60%)] transition-colors">Home</button>
            <button onClick={() => navigate("/demo")} className="hover:text-[hsl(215_70%_60%)] transition-colors">Dashboard</button>
            <button onClick={() => navigate("/leaderboard")} className="hover:text-[hsl(215_70%_60%)] transition-colors">Leaderboard</button>
          </div>
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
            © 2026 Powered by Lightning Protocol
          </div>
        </div>
      </footer>
    </div>
  );
}
