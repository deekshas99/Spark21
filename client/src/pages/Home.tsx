import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import heroIsometric from "@/assets/images/hero-isometric.png";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-primary-foreground">
      {/* Navigation - Darker/Black focused */}
      <nav className="border-b border-dashed border-white/5 sticky top-0 z-50 bg-black/40 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <Zap className="h-5 w-5 text-black" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white uppercase">lightning.ai</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-[12px] font-bold uppercase tracking-widest text-white/50">
              <a href="#" className="hover:text-white transition-colors">Product</a>
              <a href="#" className="hover:text-white transition-colors">Platform</a>
              <a href="#" className="hover:text-white transition-colors">Developer</a>
              <a href="#" className="hover:text-white transition-colors">Resources</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-[12px] font-bold uppercase tracking-widest text-white hover:bg-white/5">Log In</Button>
            <Button className="bg-white text-black hover:bg-white/90 rounded-none h-11 px-6 text-[12px] font-bold uppercase tracking-widest">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Deep Black/Navy focus */}
      <section className="relative overflow-hidden border-b border-dashed border-white/5">
        <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-white"></div>
        
        <div className="container mx-auto px-6 py-32 flex flex-col lg:flex-row items-center min-h-[90vh]">
          {/* Content */}
          <div className="w-full lg:w-1/2 pr-12 z-10 text-white">
            <div className="inline-block border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.3em] mb-8 bg-white/5">
              Available Now
            </div>
            <h1 className="text-6xl lg:text-9xl font-bold tracking-tighter leading-[0.85] mb-8 uppercase">
              Lightning <br /> is everything
            </h1>
            <p className="text-xl text-white/60 max-w-xl mb-12 leading-relaxed font-light">
              The fastest AI workflows, cross-chain high availability, and seamless developer experiences. Powered by the Lightning stack.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none h-14 px-10 text-[12px] font-bold uppercase tracking-widest flex items-center gap-2">
                Get Started <ChevronRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 text-white hover:bg-white/5 rounded-none h-14 px-10 text-[12px] font-bold uppercase tracking-widest flex items-center gap-2">
                Talk to an engineer <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Isometric Illustration Area */}
          <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-xl aspect-square">
              <div className="absolute inset-0 flex items-center justify-center">
                <img src={heroIsometric} alt="AI Infrastructure" className="w-full h-auto drop-shadow-[0_0_50px_rgba(255,255,255,0.1)] brightness-125" />
              </div>
              
              {/* Floating Labels */}
              <div className="absolute top-1/4 right-10 bg-white/5 backdrop-blur-2xl border border-white/10 text-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                LIGHTNING INFRA
              </div>
              <div className="absolute bottom-1/3 left-10 bg-black/40 backdrop-blur-2xl border border-white/5 text-white/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
                YOUR MODELS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Deeper colors */}
      <section className="py-40 border-b border-dashed border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
            <div className="space-y-6 group">
              <div className="text-6xl font-bold tracking-tighter transition-transform group-hover:-translate-y-2 text-white">65%</div>
              <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40">Global Progress</div>
              <div className="w-16 h-px bg-white/20"></div>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Milestone-driven workflows optimized for speed.
              </p>
            </div>
            <div className="space-y-6 group">
              <div className="text-6xl font-bold tracking-tighter transition-transform group-hover:-translate-y-2 text-white">1,250</div>
              <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40">Sats Earned</div>
              <div className="w-16 h-px bg-white/20"></div>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Real-time value settlement via Lightning.
              </p>
            </div>
            <div className="space-y-6 group">
              <div className="text-6xl font-bold tracking-tighter transition-transform group-hover:-translate-y-2 text-white">Instant</div>
              <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40">Public Launch</div>
              <div className="w-16 h-px bg-white/20"></div>
              <p className="text-sm text-white/60 leading-relaxed font-light">
                Deploy to the community in one click.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action - Very dark transition */}
      <section className="py-40">
        <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto border border-dashed border-white/10 p-24 bg-white/[0.02]">
                <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-10 uppercase leading-none text-white">Join the <br /> community</h2>
                <p className="text-xl text-white/40 mb-16 font-light">The next generation of AI tools are being built here.</p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none h-16 px-16 text-[12px] font-bold uppercase tracking-widest">Explore Leaderboard</Button>
            </div>
        </div>
      </section>
    </div>
  );
}