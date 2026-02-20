import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Terminal, Zap, Trophy, ShieldAlert, Rocket, Search, ArrowUpCircle } from "lucide-react";
import heroBg from "@/assets/images/hero-bg.png";
import dashboardMockup from "@/assets/images/dashboard-mockup.png";
import communityBoard from "@/assets/images/community-board.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground scanline pb-20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary animate-pulse" />
            <span className="font-display font-bold text-xl tracking-wider uppercase">L/GHTNING<span className="text-primary">.AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground font-medium uppercase tracking-widest">
            <a href="#workspace" className="hover:text-primary transition-colors">Workspace</a>
            <a href="#community" className="hover:text-primary transition-colors">Community</a>
            <a href="#docs" className="hover:text-primary transition-colors">Docs</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1 text-sm bg-primary/10 px-3 py-1.5 rounded-none border border-primary/20 text-primary">
              <Zap className="h-3.5 w-3.5" />
              <span className="font-mono">1,250 SATS</span>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest rounded-none box-glow border-none" data-testid="button-launch-app">
              Launch App
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background to-background z-10" />
          <img src={heroBg} alt="Cyberpunk Grid" className="w-full h-full object-cover object-top" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="outline" className="mb-6 border-primary/50 text-primary uppercase tracking-widest px-4 py-1.5 bg-primary/5 rounded-none">
            System Online v2.4.0
          </Badge>
          
          <h1 className="text-5xl md:text-8xl font-black font-display mb-6 tracking-tighter max-w-5xl mx-auto uppercase">
            Build AI Tools at <br />
            <span className="text-primary text-glow">
              Lightning Speed
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            The milestone-driven workspace for developers. Access workflows, document guides, and lightning apks to launch your next AI product.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-10 bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest rounded-none box-glow text-lg border-none" data-testid="button-start-building">
              Initialize Project
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-10 font-display uppercase tracking-widest rounded-none border-white/20 text-white hover:bg-white/5 box-glow text-lg" data-testid="button-view-community">
              Explore Community
            </Button>
          </div>

          <div className="mt-20 relative max-w-6xl mx-auto">
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full"></div>
            <div className="relative border border-white/5 bg-white/5 p-1 backdrop-blur-xl rounded-none overflow-hidden">
               {/* Decorative corner elements */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary"></div>
              
              <img src={dashboardMockup} alt="Workspace Dashboard" className="w-full h-auto opacity-90 mix-blend-screen" />
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Milestones */}
      <section id="workspace" className="py-24 relative border-t border-white/5 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 border-l-4 border-primary pl-6">
            <div>
              <h2 className="text-4xl font-display font-bold uppercase tracking-tighter mb-2 text-primary">Active Mission</h2>
              <p className="text-muted-foreground text-lg font-light">Track your progress to public launch.</p>
            </div>
            <div className="mt-6 md:mt-0 text-right">
              <div className="text-sm font-mono text-primary mb-2 tracking-widest uppercase">GLOBAL PROGRESS: 65%</div>
              <div className="w-64 h-1 bg-white/5 relative">
                <div className="absolute top-0 left-0 h-full bg-primary box-glow" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Milestone 1 */}
            <Card className="bg-white/5 border-white/5 rounded-none relative overflow-hidden group hover:bg-white/10 transition-all border-l-2 border-l-primary/50">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-primary/10 text-primary p-3">
                    <Terminal className="h-6 w-6" />
                  </div>
                  <Badge className="bg-primary/20 text-primary border-none rounded-none font-mono uppercase tracking-widest">DONE</Badge>
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 uppercase tracking-tight">Project Init</h3>
                <p className="text-muted-foreground text-sm mb-8 font-light leading-relaxed">
                  Set up AI environment, configure Lightning APKs, and establish basic workflow documentation.
                </p>
                <div className="flex justify-between items-center text-xs font-mono text-primary border-t border-white/5 pt-6 uppercase tracking-widest">
                  <span>REWARD CLAIMED</span>
                  <span className="flex items-center font-bold"><Zap className="h-3 w-3 mr-1" /> +500 SATS</span>
                </div>
              </CardContent>
            </Card>

            {/* Milestone 2 */}
            <Card className="bg-white/5 border-primary/50 rounded-none relative overflow-hidden box-glow transform -translate-y-4 transition-all group border-l-2 border-l-primary">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-primary text-primary-foreground p-3">
                    <Zap className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="text-primary border-primary/50 rounded-none font-mono uppercase tracking-widest animate-pulse">ACTIVE</Badge>
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 uppercase tracking-tight text-primary">Lightning Integration</h3>
                <p className="text-muted-foreground text-sm mb-8 font-light leading-relaxed">
                  Implement L402 payment walls, integrate lightning node connection, and test micro-transactions.
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
                    <span className="text-muted-foreground">SUBTASKS</span>
                    <span className="text-primary font-bold">2 / 3</span>
                  </div>
                  <div className="h-1 bg-black relative">
                     <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: '66%' }}></div>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-muted-foreground border-t border-white/5 pt-6 uppercase tracking-widest">
                  <span>POTENTIAL</span>
                  <span className="flex items-center text-primary font-bold"><Zap className="h-3 w-3 mr-1" /> 1,500 SATS</span>
                </div>
                <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest rounded-none transition-all border-none">
                  Resume
                </Button>
              </CardContent>
            </Card>

            {/* Milestone 3 */}
            <Card className="bg-white/5 border-white/5 rounded-none relative overflow-hidden opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all border-l-2 border-l-muted">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-white/5 text-muted-foreground p-3">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="bg-white/10 text-muted-foreground border-none rounded-none font-mono uppercase tracking-widest">LOCKED</Badge>
                </div>
                <h3 className="text-2xl font-display font-bold mb-3 uppercase tracking-tight">Public Launch</h3>
                <p className="text-muted-foreground text-sm mb-8 font-light leading-relaxed">
                  Final security audit, publish to the community board, and activate live ranking systems.
                </p>
                <div className="flex justify-between items-center text-xs font-mono text-muted-foreground border-t border-white/5 pt-6 uppercase tracking-widest">
                  <span>POTENTIAL</span>
                  <span className="flex items-center font-bold"><Zap className="h-3 w-3 mr-1" /> 5,000 SATS</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Board */}
      <section id="community" className="py-24 relative border-t border-white/5 bg-black/60 overflow-hidden">
        {/* Decorative background element inspired by the floral/teapot assets */}
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <Badge variant="outline" className="mb-4 border-primary/30 text-primary uppercase tracking-widest px-6 py-2 bg-primary/5 rounded-none">
              Nexus Network
            </Badge>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-4 text-glow">Community Board</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-light">
              Rank, upvote, and discover the next generation of AI tools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-2xl uppercase tracking-widest">Top Launched</h3>
                <div className="flex gap-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary cursor-pointer border-b border-primary">Today</span>
                  <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground cursor-pointer hover:text-white transition-colors">All Time</span>
                </div>
              </div>

              {[
                { name: "NeuralScribe", desc: "Lightning-fast AI copywriting assistant", tags: ["AI", "WRITING"], votes: 1248, rank: 1, upvoted: true },
                { name: "DataGrid.io", desc: "Automated datasets with L402 paywalls", tags: ["DATA", "LIGHTNING"], votes: 892, rank: 2, upvoted: false },
                { name: "SynthVoice", desc: "Voice generation API paid per second", tags: ["AUDIO", "API"], votes: 756, rank: 3, upvoted: false },
                { name: "QuantumVision", desc: "Image analysis for security cameras", tags: ["VISION"], votes: 541, rank: 4, upvoted: false },
              ].map((product, i) => (
                <div key={i} className="flex items-center gap-6 p-6 border border-white/5 bg-white/5 hover:bg-white/10 transition-all group relative">
                  {product.upvoted && <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>}
                  <div className="w-10 font-display text-3xl font-black text-white/10 text-center uppercase">
                    0{product.rank}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl uppercase tracking-tight group-hover:text-primary transition-colors">{product.name}</h4>
                    <p className="text-sm text-muted-foreground mb-4 font-light leading-relaxed">{product.desc}</p>
                    <div className="flex gap-3">
                      {product.tags.map((tag, j) => (
                        <span key={j} className="text-[10px] font-mono font-bold uppercase border border-white/10 px-2 py-1 text-muted-foreground">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className={`flex flex-col items-center justify-center w-16 h-16 border rounded-none cursor-pointer transition-all ${product.upvoted ? 'border-primary bg-primary text-primary-foreground box-glow' : 'border-white/10 bg-black/40 text-muted-foreground hover:border-white/30 hover:text-white'}`}>
                    <ArrowUpCircle className="h-6 w-6 mb-1" />
                    <span className="font-mono font-bold text-sm leading-none">{product.votes}</span>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-6 h-14 font-display uppercase tracking-widest rounded-none border-white/10 text-white hover:bg-white/5 text-lg">
                View Leaderboard
              </Button>
            </div>

            <div className="order-1 lg:order-2 relative">
               <div className="absolute -inset-10 bg-primary/5 blur-[100px] rounded-full"></div>
               <div className="relative border border-white/10 p-2 bg-black/40 backdrop-blur-md overflow-hidden">
                  <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary"></div>
                  
                  <img src={communityBoard} alt="Community Rankings" className="w-full h-auto opacity-70 hover:opacity-100 transition-opacity duration-700" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="h-6 w-6 text-primary" />
                <span className="font-display font-bold text-2xl tracking-wider uppercase">L/GHTNING<span className="text-primary">.AI</span></span>
              </div>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                The ultimate milestone-driven workspace for building lightning-integrated AI products. Modular, high-speed, decentralized.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-20">
              <div className="space-y-6">
                <h4 className="font-display uppercase tracking-widest text-xs font-black text-primary">System</h4>
                <ul className="space-y-3 text-sm text-muted-foreground font-light uppercase tracking-widest">
                  <li><a href="#" className="hover:text-primary transition-colors">Workspace</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Missions</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Ranking</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">API Keys</a></li>
                </ul>
              </div>
              <div className="space-y-6">
                <h4 className="font-display uppercase tracking-widest text-xs font-black text-primary">Resources</h4>
                <ul className="space-y-3 text-sm text-muted-foreground font-light uppercase tracking-widest">
                  <li><a href="#" className="hover:text-primary transition-colors">Node Docs</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">L402 Proto</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">APK Assets</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-muted-foreground font-mono uppercase tracking-[0.2em]">
            <p>© 2026 LIGHTNING.AI — BUILT FOR THE FUTURE OF VALUE.</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                 <span className="h-1.5 w-1.5 rounded-full bg-primary box-glow animate-pulse"></span>
                 <span>CORE NETWORK: ACTIVE</span>
              </div>
              <span className="text-white/20">|</span>
              <span>Uptime: 99.99%</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}