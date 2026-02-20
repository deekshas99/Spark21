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
            <span className="font-display font-bold text-xl tracking-wider">L/GHTNING<span className="text-primary">.AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground font-medium">
            <a href="#workspace" className="hover:text-primary transition-colors">Workspace</a>
            <a href="#community" className="hover:text-primary transition-colors">Community</a>
            <a href="#docs" className="hover:text-primary transition-colors">Docs</a>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1 text-sm bg-secondary/10 px-3 py-1.5 rounded-full border border-secondary/20 text-secondary">
              <Zap className="h-3.5 w-3.5" />
              <span className="font-mono">1,250 SATS</span>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest rounded-none border-t border-l border-white/20 box-glow" data-testid="button-launch-app">
              Launch App
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background to-background z-10" />
          <img src={heroBg} alt="Cyberpunk Grid" className="w-full h-full object-cover object-top" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge variant="outline" className="mb-6 border-primary/50 text-primary uppercase tracking-widest px-4 py-1.5 bg-primary/5">
            System Online v2.4.0
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-black font-display mb-6 tracking-tight max-w-4xl mx-auto uppercase">
            Build AI Tools at <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-secondary text-glow">
              Lightning Speed
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            The milestone-driven workspace for developers. Access workflows, document guides, and lightning apks to launch your next AI product.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 bg-primary text-primary-foreground hover:bg-primary/90 font-display uppercase tracking-widest rounded-none border-t border-l border-white/20 box-glow text-lg" data-testid="button-start-building">
              <Terminal className="mr-2 h-5 w-5" /> Initialize Project
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 font-display uppercase tracking-widest rounded-none border-secondary/50 text-secondary hover:bg-secondary/10 hover:text-secondary box-glow-purple" data-testid="button-view-community">
              Explore Community
            </Button>
          </div>

          <div className="mt-20 relative max-w-5xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl"></div>
            <div className="relative border border-white/10 bg-black/50 p-2 backdrop-blur-xl rounded-lg">
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary"></div>
              <img src={dashboardMockup} alt="Workspace Dashboard" className="w-full h-auto rounded-md opacity-90 mix-blend-screen" />
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Milestones */}
      <section id="workspace" className="py-24 relative border-t border-white/5 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold uppercase tracking-wider mb-2 text-glow">Active Mission</h2>
              <p className="text-muted-foreground text-lg">Track your progress to public launch.</p>
            </div>
            <div className="mt-4 md:mt-0 text-right">
              <div className="text-sm font-mono text-primary mb-1">GLOBAL PROGRESS: 65%</div>
              <Progress value={65} className="w-48 h-2 bg-white/5 [&>div]:bg-primary" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Milestone 1 */}
            <Card className="bg-white/5 border-white/10 rounded-none relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/20 text-primary p-2">
                    <Terminal className="h-6 w-6" />
                  </div>
                  <Badge className="bg-primary/20 text-primary border-primary/30 rounded-none font-mono">COMPLETED</Badge>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 uppercase">Project Init</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Set up AI environment, configure Lightning APKs, and establish basic workflow documentation.
                </p>
                <div className="flex justify-between items-center text-sm font-mono text-primary border-t border-white/5 pt-4">
                  <span>REWARD CLAIMED</span>
                  <span className="flex items-center"><Zap className="h-3 w-3 mr-1" /> +500 SATS</span>
                </div>
              </CardContent>
            </Card>

            {/* Milestone 2 */}
            <Card className="bg-white/5 border-primary/50 rounded-none relative overflow-hidden box-glow transform -translate-y-2 transition-transform">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-primary/20 text-primary p-2 animate-pulse">
                    <Zap className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="text-primary border-primary/50 rounded-none font-mono animate-pulse">IN PROGRESS</Badge>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 uppercase text-glow">Lightning Integration</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Implement L402 payment walls, integrate lightning node connection, and test micro-transactions.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-muted-foreground">TASKS</span>
                    <span className="text-primary">2/3</span>
                  </div>
                  <Progress value={66} className="h-1.5 bg-black [&>div]:bg-primary" />
                </div>
                <div className="flex justify-between items-center text-sm font-mono text-muted-foreground border-t border-white/5 pt-4">
                  <span>POTENTIAL REWARD</span>
                  <span className="flex items-center text-primary"><Zap className="h-3 w-3 mr-1" /> 1,500 SATS</span>
                </div>
                <Button className="w-full mt-4 bg-primary/20 text-primary hover:bg-primary hover:text-black font-display uppercase tracking-wider rounded-none transition-all">
                  Resume Work
                </Button>
              </CardContent>
            </Card>

            {/* Milestone 3 */}
            <Card className="bg-white/5 border-white/10 rounded-none relative overflow-hidden opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
              <div className="absolute top-0 left-0 w-1 h-full bg-muted-foreground"></div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-white/10 text-muted-foreground p-2">
                    <Rocket className="h-6 w-6" />
                  </div>
                  <Badge variant="secondary" className="bg-white/10 text-muted-foreground rounded-none font-mono">LOCKED</Badge>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 uppercase">Public Launch</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Final security audit, publish to the community board, and activate live ranking systems.
                </p>
                <div className="flex justify-between items-center text-sm font-mono text-muted-foreground border-t border-white/5 pt-4">
                  <span>POTENTIAL REWARD</span>
                  <span className="flex items-center"><Zap className="h-3 w-3 mr-1" /> 5,000 SATS</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Board */}
      <section id="community" className="py-24 relative border-t border-white/5 bg-black/40">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-secondary/5 to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 border-secondary/50 text-secondary uppercase tracking-widest px-4 py-1.5 bg-secondary/5">
              Nexus Network
            </Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-wider mb-4 text-glow-purple">Community Board</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover, rank, and upvote the top AI products launched by the Lightning network community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 space-y-4">
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/10">
                <h3 className="font-display font-bold text-xl text-white">Top Products Today</h3>
                <div className="flex gap-2">
                  <Badge className="bg-secondary text-white rounded-none cursor-pointer">Today</Badge>
                  <Badge variant="outline" className="text-muted-foreground border-white/20 rounded-none cursor-pointer hover:text-white">Week</Badge>
                </div>
              </div>

              {[
                { name: "NeuralScribe", desc: "Lightning-fast AI copywriting assistant", tags: ["AI", "Writing"], votes: 1248, rank: 1, upvoted: true },
                { name: "DataGrid.io", desc: "Automated datasets with L402 paywalls", tags: ["Data", "Lightning"], votes: 892, rank: 2, upvoted: false },
                { name: "SynthVoice", desc: "Voice generation API paid per second", tags: ["Audio", "API"], votes: 756, rank: 3, upvoted: false },
                { name: "QuantumVision", desc: "Image analysis for security cameras", tags: ["Computer Vision"], votes: 541, rank: 4, upvoted: false },
              ].map((product, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group">
                  <div className="w-8 font-display text-2xl font-bold text-muted-foreground/50 text-center">
                    0{product.rank}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{product.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{product.desc}</p>
                    <div className="flex gap-2">
                      {product.tags.map((tag, j) => (
                        <span key={j} className="text-[10px] font-mono uppercase bg-white/10 text-muted-foreground px-2 py-0.5">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <div className={`flex flex-col items-center justify-center p-3 border rounded-none cursor-pointer transition-all ${product.upvoted ? 'border-primary/50 bg-primary/10 text-primary' : 'border-white/10 bg-black/40 text-muted-foreground hover:border-white/30 hover:text-white'}`}>
                    <ArrowUpCircle className="h-5 w-5 mb-1" />
                    <span className="font-mono font-bold text-sm">{product.votes}</span>
                  </div>
                </div>
              ))}
              
              <Button variant="outline" className="w-full mt-4 font-display uppercase tracking-widest rounded-none border-white/10 text-white hover:bg-white/5">
                View All Rankings
              </Button>
            </div>

            <div className="order-1 lg:order-2 relative">
               <div className="absolute -inset-1 bg-gradient-to-r from-secondary to-primary opacity-20 blur-xl"></div>
               <div className="relative border border-secondary/30 p-2 bg-black/60 backdrop-blur-md">
                 <div className="absolute top-0 right-0 p-2 bg-secondary text-white font-mono text-xs uppercase tracking-wider font-bold z-10">
                   LIVE FEED
                 </div>
                 <img src={communityBoard} alt="Community Rankings" className="w-full h-auto opacity-80 mix-blend-screen grayscale-[20%] hover:grayscale-0 transition-all duration-500" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                <Zap className="h-5 w-5 text-primary" />
                <span className="font-display font-bold text-lg tracking-wider">L/GHTNING<span className="text-primary">.AI</span></span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
                The ultimate milestone-driven workspace for building lightning-integrated AI products.
              </p>
            </div>
            
            <div className="flex gap-12">
              <div className="space-y-4">
                <h4 className="font-display uppercase tracking-wider text-sm font-bold">Platform</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Workspace</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Milestones</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Leaderboard</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="font-display uppercase tracking-wider text-sm font-bold">Resources</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Lightning SDK</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">L402 Guide</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">API Reference</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
            <p>© 2026 LIGHTNING.AI WORKSPACE. ALL RIGHTS RESERVED.</p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse"></span>
              SYSTEM STATUS: OPTIMAL
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}