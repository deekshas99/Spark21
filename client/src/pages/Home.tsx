import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import aiWorkspaceHero from "@/assets/images/ai-workspace-hero.png";
import type { Product } from "@shared/schema";

export default function Home() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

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

  return (
    <div className="min-h-screen selection:bg-primary selection:text-primary-foreground flex flex-col">
      <nav className="border-b border-dashed border-white/5 sticky top-0 z-50 bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center rounded-lg">
                <Zap className="h-5 w-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-[12px] font-bold tracking-widest text-white/50">
              <a href="#product" className="hover:text-white transition-colors">Product</a>
              <a href="#workspace" className="hover:text-white transition-colors">Workspace</a>
              <a href="#community" className="hover:text-white transition-colors">Community</a>
              <a href="#docs" className="hover:text-white transition-colors">Docs</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-[12px] font-bold tracking-widest text-white hover:bg-white/5 rounded-full">Log In</Button>
            <Button className="bg-white text-black hover:bg-white/90 rounded-full h-11 px-6 text-[12px] font-bold tracking-widest">Get Started</Button>
          </div>
        </div>
      </nav>
      <main className="flex-grow">
        <section className="relative overflow-hidden min-h-[90vh] flex items-center border-b border-dashed border-white/5">
          <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-white"></div>
          
          <div className="container mx-auto px-6 py-24 flex flex-col items-center text-center z-10 pt-[64px] pb-[64px]">
            <div className="w-full max-w-4xl flex flex-col items-center">
              <div className="inline-block border border-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.4em] mb-8 bg-white/5 rounded-full">
                Matrix Stack v1.0
              </div>
              <h1 className="md:text-7xl lg:text-9xl tracking-tighter mb-8 drop-shadow-2xl font-normal font-grotesk text-[92px]">
                Build. Launch. <br /> Earn in Sats.
              </h1>
              <p className="text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light text-[#fffffff7]">
                The ultimate milestone-driven dashboard for AI builders. Get workflows, document guides, and Lightning APKs in one unified workspace.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <div className="flex w-full sm:w-auto p-1 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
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
                    className="bg-white text-black hover:bg-white/90 rounded-full h-12 px-8 text-[12px] font-bold tracking-widest whitespace-nowrap" 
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
                  className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 rounded-full h-14 px-12 text-[12px] font-bold uppercase tracking-widest" 
                  data-testid="button-discover-demo"
                  onClick={() => document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Discover Demo
                </Button>
              </div>
            </div>

            <div className="w-full max-w-2xl relative flex justify-center">
              <div className="relative w-full aspect-square flex items-center justify-center">
                  <img src={aiWorkspaceHero} alt="AI Workspace Dashboard" className="w-full h-auto drop-shadow-[0_0_150px_rgba(255,255,255,0.1)] brightness-110" />
                  
                  <div className="absolute top-0 right-0 p-4 border border-white/10 bg-black/40 backdrop-blur-md hidden md:block rounded-2xl">
                    <div className="text-[10px] font-mono text-white/40 mb-1 tracking-widest uppercase">Status</div>
                    <div className="text-[12px] font-mono text-white font-bold uppercase">System Optimal</div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workspace" className="py-32 border-b border-dashed border-white/5 bg-white/[0.01]">
          <div className="container mx-auto px-6">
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
                <div key={i} className="space-y-6 group p-8 rounded-[2rem] border border-white/5 bg-black/40 hover:bg-white/[0.05] transition-all" data-testid={`stat-card-${i}`}>
                  <div className="flex justify-between items-start">
                    <div className="text-5xl lg:text-6xl font-bold tracking-tighter text-white" data-testid={`stat-value-${i}`}>{stat.value}</div>
                    <div className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold text-white/60 tracking-widest uppercase">{stat.trend}</div>
                  </div>
                  <div className="text-[11px] font-bold tracking-[0.3em] text-white/40 uppercase">{stat.label}</div>
                  <div className="w-16 h-px bg-white/20 group-hover:w-24 transition-all duration-300"></div>
                  <p className="text-sm text-white/60 leading-relaxed font-light">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="product" className="py-32 border-b border-dashed border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="p-12 rounded-[3rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-8">
                  <Zap className="text-black h-6 w-6" />
                </div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight">Lightning APKs</h3>
                <p className="text-white/40 leading-relaxed mb-8">Deploy native Android packages with integrated Lightning payments. Scale your AI tool with global, instant settlement.</p>
                <ul className="space-y-4 text-sm text-white/60">
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Automated build pipeline</li>
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Pre-built SATs wallet integration</li>
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Zero-config deployment</li>
                </ul>
              </div>
              <div className="p-12 rounded-[3rem] bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                  <ChevronRight className="text-white h-6 w-6" />
                </div>
                <h3 className="text-3xl font-bold mb-4 tracking-tight">Workflows & Guides</h3>
                <p className="text-white/40 leading-relaxed mb-8">A comprehensive library of AI development blueprints. Move from idea to execution with milestone-driven guidance.</p>
                <ul className="space-y-4 text-sm text-white/60">
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Visual workflow builder</li>
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Interactive document guides</li>
                  <li className="flex items-center gap-3"><ChevronRight className="h-4 w-4 text-white" /> Real-time status sync</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="workflows" className="py-32 border-b border-dashed border-white/5">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Workflows</h2>
                <p className="text-xl text-white/40 font-light">Battle-tested blueprints for rapid AI development.</p>
              </div>
              <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5 px-8">Browse All Workflows</Button>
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
                <div key={i} className="group p-8 rounded-[2.5rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all relative overflow-hidden" data-testid={`workflow-card-${i}`}>
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    {workflow.icon}
                  </div>
                  <div className="flex gap-2 mb-6">
                    {workflow.tags.map((tag, j) => (
                      <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-1 bg-white/5 rounded-md text-white/40">{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-2xl font-bold mb-4 tracking-tight">{workflow.title}</h4>
                  <div className="flex items-center gap-6 text-sm text-white/40 mb-8">
                    <div className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4" /> {workflow.steps} steps
                    </div>
                    <div className="flex items-center gap-2">
                      <ChevronRight className="h-4 w-4" /> {workflow.time}
                    </div>
                  </div>
                  <Button className="w-full rounded-xl bg-white/5 hover:bg-white/10 text-white border-none h-12" data-testid={`button-start-workflow-${i}`}>Start Workflow</Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="leaderboard" className="py-32 bg-white/[0.01]">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Launched Products</h2>
                <p className="text-xl text-white/40 font-light">The community's top-ranked AI tools, powered by Lightning.</p>
              </div>
              <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5 px-8" data-testid="button-view-all-products">View All Products</Button>
            </div>
            
            <div className="space-y-4">
              {products.map((product, i) => (
                <div key={product.id} className="group flex items-center justify-between p-6 rounded-2xl border border-white/5 bg-black/40 hover:bg-white/[0.05] transition-all" data-testid={`product-row-${product.id}`}>
                  <div className="flex items-center gap-6">
                    <div className="text-2xl font-bold text-white/20 w-8">{i + 1}</div>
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
                      className="rounded-full h-12 w-12 p-0 flex flex-col items-center justify-center group-hover:bg-white group-hover:text-black transition-colors"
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
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto border border-dashed border-white/10 p-12 md:p-24 bg-white/[0.02] text-center relative overflow-hidden rounded-[3rem]">
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 blur-3xl rounded-full"></div>
                
                <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-10 tracking-tighter leading-none text-white relative z-10">
                  Join the <br className="hidden md:block" /> community
                </h2>
                <p className="text-xl text-white/40 mb-16 font-light max-w-xl mx-auto relative z-10">
                  The next generation of AI tools are being built here. Collaborate, launch, and earn.
                </p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full h-16 px-16 text-[12px] font-bold tracking-widest relative z-10" data-testid="button-explore-leaderboard">
                  Explore Leaderboard
                </Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-dashed border-white/5 py-12 bg-black/20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-white" />
            <span className="text-sm font-bold tracking-widest text-white uppercase">lightning.ai</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold tracking-widest text-white/30">
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
            © 2026 Powered by Lightning Protocol
          </div>
        </div>
      </footer>
    </div>
  );
}
