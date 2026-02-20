import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import heroIsometric from "@/assets/images/hero-isometric.png";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-primary-foreground">
      {/* Navigation - Dynamic text color based on background position */}
      <nav className="border-b border-dashed border-white/10 sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <Zap className="h-5 w-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-white/70">
              <a href="#" className="hover:text-white transition-colors">Product</a>
              <a href="#" className="hover:text-white transition-colors">Platform</a>
              <a href="#" className="hover:text-white transition-colors">Developer</a>
              <a href="#" className="hover:text-white transition-colors">Resources</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-[13px] font-bold uppercase tracking-wider text-white">Log In</Button>
            <Button className="bg-white text-black hover:bg-white/90 rounded-none h-11 px-6 text-[13px] font-bold uppercase tracking-wider">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Subtle Grid overlay */}
        <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none text-white"></div>
        
        <div className="container mx-auto px-6 py-32 flex flex-col lg:flex-row items-center min-h-[85vh]">
          {/* Content */}
          <div className="w-full lg:w-1/2 pr-12 z-10 text-white">
            <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              Lightning is <br /> everything
            </h1>
            <p className="text-xl text-white/80 max-w-xl mb-12 leading-relaxed">
              The fastest AI workflows, cross-chain high availability, and seamless developer experiences. Powered by the Lightning stack.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none h-14 px-8 text-[13px] font-bold uppercase tracking-wider flex items-center gap-2">
                Get Started <ChevronRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-none h-14 px-8 text-[13px] font-bold uppercase tracking-wider flex items-center gap-2">
                Talk to an engineer <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Isometric Illustration Area */}
          <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-xl aspect-square">
              {/* Illustration with specific blending for the new gradient */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img src={heroIsometric} alt="AI Infrastructure" className="w-full h-auto drop-shadow-2xl brightness-110" />
              </div>
              
              {/* Floating Labels */}
              <div className="absolute top-1/4 right-10 bg-white/10 backdrop-blur-md border border-white/20 text-white px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest">
                LIGHTNING INFRA
              </div>
              <div className="absolute bottom-1/3 left-10 bg-black/20 backdrop-blur-md border border-white/10 text-white/70 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest">
                YOUR MODELS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Milestones area - Transitioning to the warm part of the gradient */}
      <section className="py-32 border-t border-dashed border-black/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-4 group">
              <div className="text-5xl font-bold tracking-tighter transition-transform group-hover:-translate-y-1">65%</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-primary/60">Global Progress</div>
              <div className="w-12 h-0.5 bg-primary/20"></div>
              <p className="text-sm text-primary/80 leading-relaxed font-medium">
                Milestone-driven workflows optimized for speed.
              </p>
            </div>
            <div className="space-y-4 group">
              <div className="text-5xl font-bold tracking-tighter transition-transform group-hover:-translate-y-1">1,250</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-primary/60">Sats Earned</div>
              <div className="w-12 h-0.5 bg-primary/20"></div>
              <p className="text-sm text-primary/80 leading-relaxed font-medium">
                Real-time value settlement via Lightning.
              </p>
            </div>
            <div className="space-y-4 group">
              <div className="text-5xl font-bold tracking-tighter transition-transform group-hover:-translate-y-1">Instant</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-primary/60">Public Launch</div>
              <div className="w-12 h-0.5 bg-primary/20"></div>
              <p className="text-sm text-primary/80 leading-relaxed font-medium">
                Deploy to the community in one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Community Preview Section */}
      <section className="py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter mb-8 uppercase">Join the community</h2>
                <p className="text-lg opacity-80 mb-12">The next generation of AI tools are being built here.</p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none h-14 px-12 text-[13px] font-bold uppercase tracking-wider">Explore Leaderboard</Button>
            </div>
        </div>
      </section>
    </div>
  );
}