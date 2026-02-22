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

const PixelIcon = ({ type, className = "" }: { type: "lightning" | "rocket" | "trophy" | "code" | "chart"; className?: string }) => {
  const icons: Record<string, string> = {
    lightning: "M6 1V5H3V7H6V9H4V11H6V15H8V11H11V9H8V7H10V5H8V1H6Z",
    rocket: "M7 1H9V3H11V5H13V7H15V9H13V11H11V13H9V15H7V13H5V11H3V9H1V7H3V5H5V3H7V1ZM7 5V7H5V9H7V11H9V9H11V7H9V5H7Z",
    trophy: "M4 1H12V3H14V5H14V7H12V9H10V11H10V13H12V15H4V13H6V11H6V9H4V7H2V5H2V3H4V1ZM6 3V7H10V3H6Z",
    code: "M5 3L3 5V7L5 9V7H7V5H5V3ZM11 3V5H9V7H11V9L13 7V5L11 3ZM7 11H9V13H7V11Z",
    chart: "M2 13V15H14V13H2ZM2 7H4V12H2V7ZM6 9H8V12H6V9ZM10 5H12V12H10V5ZM6 3H8V5H6V3Z",
  };
  return (
    <svg viewBox="0 0 16 16" className={`pixel-icon ${className}`} fill="currentColor">
      <path d={icons[type]} />
    </svg>
  );
};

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
    <div className="min-h-screen flex flex-col selection:bg-accent selection:text-accent-foreground section-radial relative overflow-hidden">
      <div className="ambient-orb-blue" style={{ top: '-100px', right: '-100px' }}></div>
      <div className="ambient-orb-orange" style={{ bottom: '200px', left: '-100px' }}></div>

      <div className="w-full bg-[hsl(220_25%_8%)] border-b border-white/[0.06] px-6 py-2.5 flex items-center gap-3" data-testid="banner-demo">
        <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center">
          <PixelIcon type="lightning" className="h-3 w-3 text-white/40" />
        </div>
        <span className="text-[12px] text-white/50 tracking-wide">Explore the Lightning AI Demo.</span>
        <button className="text-[12px] text-white/60 underline underline-offset-2 hover:text-white/80 transition-colors" onClick={() => navigate("/")} data-testid="link-join-waitlist-banner">Join waitlist</button>
      </div>
      <nav className="border-b border-white/[0.06] sticky top-0 z-50 bg-[hsl(220_25%_5%/0.8)] backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity" data-testid="leaderboard-logo">
              <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <PixelIcon type="lightning" className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              className="text-[12px] font-bold tracking-widest text-white hover:bg-white/[0.06] rounded-full"
              onClick={() => navigate("/demo")}
              data-testid="button-dashboard"
            >
              Dashboard
            </Button>
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-full h-11 px-6 text-[12px] font-bold tracking-widest"
              onClick={() => navigate("/")}
              data-testid="button-submit-product"
            >
              Submit Product
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <section className="container mx-auto px-6 pt-6 pb-2">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
              <input
                type="text"
                placeholder="Search products, makers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-[hsl(215_60%_50%/0.4)] transition-colors"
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
                      ? "bg-[hsl(215_60%_50%)] text-white border border-[hsl(215_60%_50%/0.3)]"
                      : "bg-white/[0.03] text-white/40 hover:text-white border border-white/[0.08]"
                  }`}
                  data-testid={`sort-${sort}`}
                >
                  {sort === "trending" && <Flame className="h-3 w-3" />}
                  {sort === "newest" && <Clock className="h-3 w-3" />}
                  {sort === "top" && <Star className="h-3 w-3" />}
                  {sort}
                </button>
              ))}
              <div className="w-px h-6 bg-white/[0.08] mx-1"></div>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-[11px] font-bold tracking-widest uppercase whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-[hsl(215_60%_50%)] text-white border border-[hsl(215_60%_50%/0.3)]"
                      : "bg-white/[0.03] text-white/40 hover:text-white border border-white/[0.08]"
                  }`}
                  data-testid={`category-${cat.toLowerCase()}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {featuredProduct && (
          <section className="container mx-auto px-6 pt-10 pb-4">
            <div className="rounded-2xl bg-white p-6 md:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.08),0_8px_30px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-5 h-5 rounded-md bg-[hsl(215_60%_50%)] flex items-center justify-center">
                  <PixelIcon type="trophy" className="h-3 w-3 text-white" />
                </div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-[hsl(215_60%_50%)]">Product of the Day</span>
              </div>
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[hsl(215_95%_97%)] flex items-center justify-center border border-[hsl(215_60%_90%)]">
                    <PixelIcon type="lightning" className="h-7 w-7 text-[hsl(215_60%_50%)]" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-light tracking-tight mb-1 text-gray-900" data-testid="featured-product-name">{featuredProduct.name}</h2>
                    <p className="text-gray-400 text-sm">
                      {featuredProduct.category} · Built by <span className="text-gray-600">{featuredProduct.author}</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-2xl font-light tracking-tight flex items-center gap-2 text-gray-900" data-testid="featured-upvotes">
                      <PixelIcon type="lightning" className="h-4 w-4 text-[hsl(215_60%_50%)]" />
                      {featuredProduct.upvotes.toLocaleString()}
                    </div>
                    <div className="text-[9px] text-gray-400 uppercase tracking-widest mt-1">Sats Voted</div>
                  </div>
                  <Button
                    className="bg-gray-900 hover:bg-gray-800 text-white rounded-xl h-12 w-12 p-0 flex flex-col items-center justify-center"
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
                        className="bg-[hsl(215_60%_50%)] hover:bg-[hsl(215_60%_45%)] text-white rounded-xl h-12 px-5 text-[11px] font-bold tracking-widest flex items-center gap-2"
                        data-testid="featured-discover"
                      >
                        Discover Product
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    </a>
                  ) : (
                    <Button
                      className="bg-[hsl(215_60%_50%)] hover:bg-[hsl(215_60%_45%)] text-white rounded-xl h-12 px-5 text-[11px] font-bold tracking-widest flex items-center gap-2"
                      data-testid="featured-discover"
                    >
                      Discover Product
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-light tracking-tight">All Products</h2>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)] bg-white/[0.06] px-2 py-1 rounded-full">
                {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {filteredProducts.map((product, i) => (
              <div
                key={product.id}
                className="group flex items-center justify-between p-5 md:p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all"
                data-testid={`product-row-${product.id}`}
              >
                <div className="flex items-center gap-4 md:gap-6 flex-1 min-w-0">
                  <div className={`text-2xl font-light w-8 text-center shrink-0 ${
                    i === 0 ? "text-[hsl(215_70%_60%)]" : i === 1 ? "text-[hsl(215_50%_45%)]" : i === 2 ? "text-[hsl(25_70%_50%)]" : "text-white/15"
                  }`}>{i + 1}</div>
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center shrink-0 border border-white/[0.08]">
                    <TrendingUp className="h-5 w-5 text-[hsl(215_60%_50%/0.5)]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-normal text-base md:text-lg truncate" data-testid={`text-product-name-${product.id}`}>{product.name}</h4>
                      {product.url && (
                        <ExternalLink className="h-3 w-3 text-white/20 shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-white/[0.06] rounded text-[hsl(215_70%_60%)]">{product.category}</span>
                      <span className="text-xs text-white/40">by {product.author}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6 shrink-0 ml-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-xl font-light tracking-tight" data-testid={`text-upvotes-${product.id}`}>{product.upvotes.toLocaleString()}</div>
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
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] flex items-center justify-center mx-auto mb-6 border border-white/[0.08]">
                <Search className="h-6 w-6 text-white/20" />
              </div>
              <h3 className="text-xl font-light mb-2">No products found</h3>
              <p className="text-white/40 text-sm">Try a different search or category.</p>
            </div>
          )}
        </section>

        <section className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-light tracking-tight">Your Products</h2>
              <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)] bg-white/[0.06] px-2 py-1 rounded-full">
                {products.filter(p => p.author === "@satoshi_dev").length} launched
              </span>
            </div>
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-xl h-10 px-5 text-[11px] font-bold tracking-widest"
              data-testid="button-add-product"
            >
              + Add Product
            </Button>
          </div>

          {products.filter(p => p.author === "@satoshi_dev").length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.filter(p => p.author === "@satoshi_dev").map((product) => (
                <div
                  key={product.id}
                  className="p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all"
                  data-testid={`your-product-${product.id}`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center border border-white/[0.08]">
                      <PixelIcon type="lightning" className="h-4 w-4 text-[hsl(215_60%_50%)]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-normal text-sm truncate" data-testid={`your-product-name-${product.id}`}>{product.name}</h4>
                      <span className="text-[9px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">{product.category}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                      <div className="text-lg font-light tracking-tight">{product.upvotes.toLocaleString()}</div>
                      <div className="text-[8px] text-white/30 uppercase tracking-widest">Upvotes</div>
                    </div>
                    <div className="text-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                      <div className="text-lg font-light tracking-tight flex items-center justify-center gap-1">
                        <PixelIcon type="lightning" className="h-3 w-3 text-[hsl(25_90%_55%)]" />
                        {(product.upvotes * 21).toLocaleString()}
                      </div>
                      <div className="text-[8px] text-white/30 uppercase tracking-widest">Sats Earned</div>
                    </div>
                    <div className="text-center p-2 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                      <div className="text-lg font-light tracking-tight text-[hsl(25_90%_55%)]">
                        #{products.sort((a, b) => b.upvotes - a.upvotes).findIndex(p => p.id === product.id) + 1}
                      </div>
                      <div className="text-[8px] text-white/30 uppercase tracking-widest">Rank</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-2xl border border-dashed border-white/[0.08] bg-white/[0.03]">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.03] flex items-center justify-center mx-auto mb-4 border border-white/[0.08]">
                <PixelIcon type="lightning" className="h-6 w-6 text-white/20" />
              </div>
              <h3 className="text-lg font-light mb-2">No products yet</h3>
              <p className="text-white/40 text-sm mb-6">Launch your first AI product and start earning sats.</p>
              <Button className="bg-[hsl(25_90%_55%)] text-white hover:bg-[hsl(25_85%_50%)] rounded-xl h-10 px-6 text-[11px] font-bold tracking-widest" data-testid="button-launch-first">
                Launch Your First Product
              </Button>
            </div>
          )}
        </section>

        <section className="border-t border-white/[0.06] mt-8">
          <div className="container mx-auto px-6 py-16">
            <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-md bg-[hsl(215_60%_50%)] flex items-center justify-center">
                    <Users className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[hsl(215_60%_50%)]">Ongoing Cohorts</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-2">Join a Builder Cohort</h2>
                <p className="text-sm text-white/40 max-w-lg">Structured programs for creators and developers to build, ship, and earn together.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { title: "AI Agents Sprint", duration: "4 weeks", seats: 12, totalSeats: 20, features: ["Build an AI agent from scratch", "Weekly live reviews", "1,000 sats on completion"], status: "Enrolling", accent: "hsl(215_70%_60%)" },
                { title: "Lightning Integration Lab", duration: "6 weeks", seats: 5, totalSeats: 15, features: ["Integrate Lightning payments", "Access to testnet sats", "Ship to production"], status: "Enrolling", accent: "hsl(215_60%_50%)" },
                { title: "LLM Ops Bootcamp", duration: "8 weeks", seats: 18, totalSeats: 25, features: ["Deploy LLM pipelines", "Monitoring & observability", "5,000 sats prize pool"], status: "Starting Soon", accent: "hsl(215_50%_40%)" },
              ].map((cohort, i) => (
                <div key={i} className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all flex flex-col" data-testid={`cohort-card-${i}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[9px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${cohort.status === "Enrolling" ? "bg-[hsl(215_60%_50%/0.15)] text-[hsl(215_70%_60%)]" : "bg-[hsl(25_80%_50%/0.15)] text-[hsl(25_90%_60%)]"}`}>
                      {cohort.status}
                    </span>
                    <span className="text-[10px] text-white/30 font-bold tracking-widest uppercase">{cohort.duration}</span>
                  </div>
                  <h3 className="text-xl font-light tracking-tight mb-4">{cohort.title}</h3>
                  <div className="space-y-2.5 mb-6 flex-1">
                    {cohort.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2.5 text-sm text-white/50">
                        <ChevronRight className="h-3 w-3 text-[hsl(215_60%_50%)] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">{cohort.seats} / {cohort.totalSeats} seats filled</span>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">{cohort.totalSeats - cohort.seats} left</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-[hsl(215_60%_50%)] rounded-full transition-all" style={{ width: `${(cohort.seats / cohort.totalSeats) * 100}%` }}></div>
                    </div>
                  </div>
                  <Button className="w-full bg-[hsl(215_60%_50%)] text-white hover:bg-[hsl(215_60%_45%)] rounded-xl h-11 text-[11px] font-bold tracking-widest" data-testid={`button-join-cohort-${i}`}>
                    Join Now
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <PixelIcon type="lightning" className="h-4 w-4 text-[hsl(215_60%_50%)]" />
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
