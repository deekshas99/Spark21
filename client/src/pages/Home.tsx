import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Home as HomeIcon, FolderOpen, Layers, FileText, Users, Trophy, BookOpen, Menu, X } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import type { Product } from "@shared/schema";

const sidebarLinks = [
  { id: "hero", label: "Home", icon: <HomeIcon className="h-4 w-4" />, prominent: false },
  { id: "workspace", label: "Workspace", icon: <Layers className="h-4 w-4" />, prominent: false },
  { id: "product", label: "Products", icon: <FolderOpen className="h-4 w-4" />, prominent: false },
  { id: "workflows", label: "Workflows", icon: <FileText className="h-4 w-4" />, prominent: false },
  { id: "leaderboard", label: "Leaderboard", icon: <Trophy className="h-4 w-4" />, prominent: true },
  { id: "community", label: "Community", icon: <Users className="h-4 w-4" />, prominent: false },
  { id: "docs", label: "Docs", icon: <BookOpen className="h-4 w-4" />, prominent: false },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();
  const [activeSection, setActiveSection] = useState("hero");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const waitlistMutation = useMutation({
    mutationFn: async (email: string) => {
      const res = await apiRequest("POST", "/api/waitlist", { email });
      return res.json();
    },
    onSuccess: () => {
      setEmail("");
      toast({ title: "You're on the list!", description: "We'll notify you when Matrix Stack launches." });
    },
    onError: (error: Error) => {
      const msg = error.message.includes("409")
        ? "This email is already on the waitlist."
        : "Please enter a valid email address.";
      toast({ title: "Oops", description: msg, variant: "destructive" });
    },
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

  const handleWaitlist = () => {
    if (!email.trim()) return;
    waitlistMutation.mutate(email);
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    setSidebarOpen(false);
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen selection:bg-accent selection:text-accent-foreground flex">
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-60 z-50 flex-col border-r border-[hsl(215_30%_12%)] bg-[hsl(215_15%_4%)] backdrop-blur-xl">
        <div className="p-6 pb-4 border-b border-[hsl(215_30%_12%)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">lightning.ai</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              data-testid={`sidebar-${link.id}`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                link.prominent
                  ? activeSection === link.id
                    ? "btn-gradient text-white border border-[hsl(215_50%_30%/0.4)] font-bold text-sm tracking-wide"
                    : "btn-gradient-subtle text-white border border-[hsl(215_40%_20%/0.4)] font-bold text-sm tracking-wide hover:border-[hsl(215_50%_30%/0.5)]"
                  : activeSection === link.id
                    ? "bg-[hsl(215_30%_15%)] text-white font-semibold text-sm"
                    : "text-white/40 hover:text-white hover:bg-[hsl(215_25%_12%)] text-sm"
              }`}
            >
              <span className={link.prominent && activeSection !== link.id ? "text-[hsl(215_70%_60%)]" : ""}>{link.icon}</span>
              <span>{link.label}</span>
              {link.prominent && (
                <span className="ml-auto text-[8px] font-bold tracking-widest uppercase bg-[hsl(215_60%_50%/0.2)] text-[hsl(215_70%_60%)] px-1.5 py-0.5 rounded">HOT</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[hsl(215_30%_12%)]">
          <button
            onClick={() => navigate("/demo")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-[hsl(215_25%_12%)] transition-all"
            data-testid="sidebar-my-projects"
          >
            <FolderOpen className="h-4 w-4" />
            <span>My Projects</span>
          </button>
          <button
            onClick={() => navigate("/demo")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-[hsl(215_25%_12%)] transition-all mt-1"
            data-testid="sidebar-demo"
          >
            <Layers className="h-4 w-4" />
            <span>Demo Dashboard</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 flex flex-col border-r border-[hsl(215_30%_12%)] bg-[hsl(215_15%_4%)]">
            <div className="p-6 pb-4 border-b border-[hsl(215_30%_12%)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-lg tracking-tight text-white">lightning.ai</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-white/40 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
              {sidebarLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                    link.prominent
                      ? activeSection === link.id
                        ? "btn-gradient text-white border border-[hsl(215_50%_30%/0.4)] font-bold text-sm tracking-wide"
                        : "btn-gradient-subtle text-white border border-[hsl(215_40%_20%/0.4)] font-bold text-sm tracking-wide"
                      : activeSection === link.id
                        ? "bg-[hsl(215_30%_15%)] text-white font-semibold text-sm"
                        : "text-white/40 hover:text-white hover:bg-[hsl(215_25%_12%)] text-sm"
                  }`}
                >
                  <span>{link.icon}</span>
                  <span>{link.label}</span>
                  {link.prominent && (
                    <span className="ml-auto text-[8px] font-bold tracking-widest uppercase bg-[hsl(215_60%_50%/0.2)] text-[hsl(215_70%_60%)] px-1.5 py-0.5 rounded">HOT</span>
                  )}
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-[hsl(215_30%_12%)]">
              <button onClick={() => { navigate("/demo"); setSidebarOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-white/40 hover:text-white hover:bg-[hsl(215_25%_12%)] transition-all">
                <FolderOpen className="h-4 w-4" />
                <span>My Projects</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-60 flex flex-col">
        <header className="sticky top-0 z-40 border-b border-[hsl(215_30%_12%)] bg-black/60 backdrop-blur-xl">
          <div className="px-6 h-16 flex items-center justify-between">
            <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(true)} data-testid="button-menu">
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden flex items-center gap-2">
              <div className="w-7 h-7 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-base tracking-tight text-white">lightning.ai</span>
            </div>
            <div className="hidden lg:block" />
            <Button
              className="btn-gradient text-white rounded-full h-10 px-6 text-[11px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="button-join-waitlist-header"
            >
              Join Waitlist
            </Button>
          </div>
        </header>

        <main className="flex-grow">
          <section id="hero" className="relative overflow-hidden min-h-[90vh] flex items-center border-b border-[hsl(215_30%_15%)] hero-gradient">
            <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-[hsl(215_70%_60%)]"></div>
            <div className="tech-bg-animation">
              <div className="tech-grid-animated"></div>
              <div className="tech-particles"></div>
              <div className="tech-circuit"></div>
            </div>
            
            <div className="w-full px-6 lg:px-16 py-24 flex flex-col items-center text-center z-10 pt-[64px] pb-[64px]">
              <div className="w-full max-w-4xl flex flex-col items-center">
                <div className="inline-block border border-[hsl(215_40%_30%)] px-3 py-1 text-[10px] font-bold tracking-[0.4em] mb-8 bg-[hsl(215_30%_15%/0.5)] text-[hsl(215_70%_60%)] rounded-full">
                  Matrix Stack v1.0
                </div>
                <h1 className="md:text-7xl lg:text-8xl xl:text-9xl tracking-tighter mb-8 drop-shadow-2xl font-normal font-grotesk text-[60px]">
                  Build. Launch. <br /> Earn in Sats.
                </h1>
                <p className="text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light text-white/70">
                  The ultimate milestone-driven dashboard for AI builders. Get workflows, document guides, and Lightning APKs in one unified workspace.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                  <div className="flex w-full sm:w-auto p-1 bg-[hsl(215_20%_10%/0.6)] rounded-full border border-[hsl(215_40%_25%)] backdrop-blur-md">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleWaitlist()}
                      className="bg-transparent border-none outline-none px-6 py-2 text-sm text-white placeholder:text-white/20 w-full sm:w-64"
                      data-testid="input-waitlist-email"
                    />
                    <Button 
                      size="lg" 
                      className="btn-gradient text-white rounded-full h-12 px-8 text-[12px] font-bold tracking-widest whitespace-nowrap border border-[hsl(215_50%_30%/0.4)]" 
                      data-testid="button-join-waitlist"
                      onClick={handleWaitlist}
                      disabled={waitlistMutation.isPending}
                    >
                      {waitlistMutation.isPending ? "Joining..." : "Join Waitlist"}
                    </Button>
                  </div>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full sm:w-auto btn-gradient-subtle text-white rounded-full h-14 px-12 text-[12px] font-bold uppercase tracking-widest border border-[hsl(215_40%_20%/0.5)]" 
                    data-testid="button-discover-demo"
                    onClick={() => navigate("/demo")}
                  >
                    Discover Demo
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section id="workspace" className="py-32 border-b border-[hsl(215_30%_12%)]">
            <div className="px-6 lg:px-16">
              <div className="mb-20">
                <h2 className="text-4xl md:text-6xl font-grotesk tracking-tighter mb-4">Milestone Workspace</h2>
                <p className="text-white/40 max-w-xl">Track your progress from concept to Lightning-powered public launch.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  { label: "Project Status", value: "Phase 3", desc: "Currently optimizing Lightning APK integration and node stability.", trend: "On Track" },
                  { label: "Sats Earned", value: "48,250", desc: "Real-time value settlement across all active micro-services.", trend: "+12% today" },
                  { label: "Launch Readiness", value: "82%", desc: "Final workflows and document guides completion in progress.", trend: "Ready soon" }
                ].map((stat, i) => (
                  <div key={i} className="space-y-6 group p-8 rounded-[2rem] border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.5)] hover:bg-[hsl(215_25%_10%/0.6)] transition-all" data-testid={`stat-card-${i}`}>
                    <div className="flex justify-between items-start">
                      <div className="text-5xl lg:text-6xl font-bold tracking-tighter text-white" data-testid={`stat-value-${i}`}>{stat.value}</div>
                      <div className="px-3 py-1 bg-[hsl(215_40%_20%/0.5)] rounded-full text-[10px] font-bold text-[hsl(215_70%_60%)] tracking-widest uppercase">{stat.trend}</div>
                    </div>
                    <div className="text-[11px] font-bold tracking-[0.3em] text-white/40 uppercase">{stat.label}</div>
                    <div className="w-16 h-px bg-[hsl(215_60%_50%/0.3)] group-hover:w-24 group-hover:bg-[hsl(215_60%_50%/0.6)] transition-all duration-300"></div>
                    <p className="text-sm text-white/60 leading-relaxed font-light">
                      {stat.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="product" className="py-32 border-b border-[hsl(215_30%_12%)]">
            <div className="px-6 lg:px-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="p-12 rounded-[3rem] bg-gradient-to-br from-[hsl(215_30%_12%/0.5)] to-transparent border border-[hsl(215_30%_15%)]">
                  <div className="w-12 h-12 bg-[hsl(215_60%_50%)] rounded-2xl flex items-center justify-center mb-8">
                    <Zap className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 tracking-tight">Lightning APKs</h3>
                  <p className="text-white/40 leading-relaxed mb-8">Deploy native Android packages with integrated Lightning payments. Scale your AI tool with global, instant settlement.</p>
                  <ul className="space-y-4 text-sm text-white/60">
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Automated build pipeline</li>
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Pre-built SATs wallet integration</li>
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Zero-config deployment</li>
                  </ul>
                </div>
                <div className="p-12 rounded-[3rem] bg-gradient-to-br from-[hsl(215_30%_12%/0.5)] to-transparent border border-[hsl(215_30%_15%)]">
                  <div className="w-12 h-12 bg-[hsl(215_30%_15%)] rounded-2xl flex items-center justify-center mb-8">
                    <ChevronRight className="text-[hsl(215_70%_60%)] h-6 w-6" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 tracking-tight">Workflows & Guides</h3>
                  <p className="text-white/40 leading-relaxed mb-8">A comprehensive library of AI development blueprints. Move from idea to execution with milestone-driven guidance.</p>
                  <ul className="space-y-4 text-sm text-white/60">
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Visual workflow builder</li>
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Interactive document guides</li>
                    <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-[hsl(215_70%_60%)]" /> Real-time status sync</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="workflows" className="py-32 border-b border-[hsl(215_30%_12%)]">
            <div className="px-6 lg:px-16">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div className="max-w-xl">
                  <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Workflows</h2>
                  <p className="text-xl text-white/40 font-light">Battle-tested blueprints for rapid AI development.</p>
                </div>
                <Button className="rounded-full btn-gradient-subtle text-white px-8 border border-[hsl(215_40%_20%/0.5)]" onClick={() => document.getElementById("workflows")?.scrollIntoView({ behavior: "smooth" })} data-testid="button-browse-workflows">Browse All Workflows</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { 
                    title: "RAG Pipeline Setup", 
                    steps: 12, 
                    time: "45m", 
                    difficulty: "Intermediate",
                    icon: <Zap className="h-5 w-5" />,
                    tags: ["Vector DB", "LLM", "Python"]
                  },
                  { 
                    title: "Lightning APK Deploy", 
                    steps: 8, 
                    time: "20m", 
                    difficulty: "Beginner",
                    icon: <Zap className="h-5 w-5" />,
                    tags: ["Android", "Lightning", "Build"]
                  },
                  { 
                    title: "Multi-Agent Orchestration", 
                    steps: 24, 
                    time: "2h", 
                    difficulty: "Advanced",
                    icon: <Zap className="h-5 w-5" />,
                    tags: ["Agents", "Async", "Scale"]
                  }
                ].map((workflow, i) => (
                  <div key={i} className="group p-8 rounded-[2.5rem] border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)] hover:bg-[hsl(215_25%_10%/0.5)] transition-all relative overflow-hidden" data-testid={`workflow-card-${i}`}>
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-[hsl(215_60%_50%)]">
                      {workflow.icon}
                    </div>
                    <div className="flex gap-2 mb-6">
                      {workflow.tags.map((tag, j) => (
                        <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-1 bg-[hsl(215_30%_15%/0.6)] rounded-md text-[hsl(215_70%_60%)]">{tag}</span>
                      ))}
                    </div>
                    <h4 className="text-2xl font-bold mb-4 tracking-tight">{workflow.title}</h4>
                    <div className="flex items-center gap-6 text-sm text-white/40 mb-8">
                      <div className="flex items-center gap-2">
                        <ChevronRight className="h-4 w-4 text-[hsl(215_60%_50%/0.6)]" /> {workflow.steps} steps
                      </div>
                      <div className="flex items-center gap-2">
                        <ChevronRight className="h-4 w-4 text-[hsl(215_60%_50%/0.6)]" /> {workflow.time}
                      </div>
                    </div>
                    <Button className="w-full rounded-xl btn-gradient-subtle text-white border border-[hsl(215_40%_20%/0.3)] h-12" data-testid={`button-start-workflow-${i}`}>Start Workflow</Button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="leaderboard" className="py-32">
            <div className="px-6 lg:px-16">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                <div className="max-w-xl">
                  <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Launched Products</h2>
                  <p className="text-xl text-white/40 font-light">The community's top-ranked AI tools, powered by Lightning.</p>
                </div>
                <Button className="rounded-full btn-gradient-subtle text-white px-8 border border-[hsl(215_40%_20%/0.5)]" data-testid="button-view-all-products" onClick={() => document.getElementById("leaderboard")?.scrollIntoView({ behavior: "smooth" })}>View All Products</Button>
              </div>
              
              <div className="space-y-4">
                {products.map((product, i) => (
                  <div key={product.id} className="group flex items-center justify-between p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.4)] hover:bg-[hsl(215_25%_10%/0.5)] transition-all" data-testid={`product-row-${product.id}`}>
                    <div className="flex items-center gap-6">
                      <div className="text-2xl font-bold text-[hsl(215_40%_30%)] w-8">{i + 1}</div>
                      <div>
                        <h4 className="font-bold text-lg" data-testid={`text-product-name-${product.id}`}>{product.name}</h4>
                        <p className="text-xs text-white/40 uppercase tracking-widest">{product.category} • by {product.author}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right mr-4">
                        <div className="text-xl font-bold tracking-tighter" data-testid={`text-upvotes-${product.id}`}>{product.upvotes.toLocaleString()}</div>
                        <div className="text-[10px] text-white/40 uppercase tracking-widest">Sats Voted</div>
                      </div>
                      <Button 
                        variant="secondary" 
                        className="rounded-full h-12 w-12 p-0 flex flex-col items-center justify-center bg-white text-black hover:bg-white/90"
                        onClick={() => upvoteMutation.mutate(product.id)}
                        disabled={upvoteMutation.isPending}
                        data-testid={`button-upvote-${product.id}`}
                      >
                        <Zap className="h-4 w-4" />
                        <span className="text-[8px] font-bold">UP</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="community" className="py-40">
            <div className="px-6 lg:px-16">
              <div className="max-w-5xl mx-auto border border-dashed border-[hsl(215_30%_20%)] p-12 md:p-24 bg-[hsl(215_20%_6%/0.3)] text-center relative overflow-hidden rounded-[3rem]">
                  <div className="absolute -top-24 -left-24 w-64 h-64 bg-[hsl(215_60%_50%/0.08)] blur-3xl rounded-full"></div>
                  <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[hsl(215_50%_40%/0.06)] blur-3xl rounded-full"></div>
                  
                  <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-10 leading-none text-white relative z-10">
                    Join the <br className="hidden md:block" /> community
                  </h2>
                  <p className="text-xl text-white/40 mb-16 font-light max-w-xl mx-auto relative z-10">
                    The next generation of AI tools are being built here. Collaborate, launch, and earn.
                  </p>
                  <Button 
                    size="lg" 
                    className="btn-gradient text-white rounded-full h-16 px-16 text-[12px] font-bold tracking-widest relative z-10 border border-[hsl(215_50%_30%/0.4)]" 
                    data-testid="button-explore-leaderboard"
                    onClick={() => scrollTo("leaderboard")}
                  >
                    Explore Leaderboard
                  </Button>
              </div>
            </div>
          </section>
        </main>
        <footer className="border-t border-[hsl(215_30%_12%)] py-12">
          <div className="px-6 lg:px-16 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-[hsl(215_60%_50%)]" />
              <span className="text-sm font-bold tracking-widest text-white uppercase">lightning.ai</span>
            </div>
            <div className="flex gap-8 text-[10px] font-bold tracking-widest text-white/30">
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Terms</a>
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Contact</a>
            </div>
            <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
              © 2026 Powered by Lightning Protocol
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
