import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import heroIsometric from "@/assets/images/hero-isometric.png";

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-primary-foreground flex flex-col">
      {/* Navigation */}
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
              <a href="#product" className="hover:text-white transition-colors">Product</a>
              <a href="#workspace" className="hover:text-white transition-colors">Workspace</a>
              <a href="#community" className="hover:text-white transition-colors">Community</a>
              <a href="#docs" className="hover:text-white transition-colors">Docs</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-[12px] font-bold uppercase tracking-widest text-white hover:bg-white/5">Log In</Button>
            <Button className="bg-white text-black hover:bg-white/90 rounded-none h-11 px-6 text-[12px] font-bold uppercase tracking-widest">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[90vh] flex items-center border-b border-dashed border-white/5">
          <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-white"></div>
          
          <div className="container mx-auto px-6 py-24 flex flex-col lg:flex-row items-center z-10">
            {/* Content */}
            <div className="w-full lg:w-1/2 lg:pr-12 text-center lg:text-left">
              <div className="inline-block border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.4em] mb-8 bg-white/5">
                Matrix Stack v1.0
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter leading-[0.85] mb-8 uppercase drop-shadow-2xl">
                See Through <br /> The Matrix
              </h1>
              <p className="text-lg md:text-xl text-white/50 max-w-xl mb-12 leading-relaxed font-light mx-auto lg:mx-0">
                Move through the chaos with the absolute zero-latency stack. Built for high-performance AI integration.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-white/90 rounded-none h-14 px-12 text-[12px] font-bold uppercase tracking-widest">
                  Initialize
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 rounded-none h-14 px-12 text-[12px] font-bold uppercase tracking-widest">
                  Documentation
                </Button>
              </div>
            </div>

            {/* Illustration Area */}
            <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
                  <img src={heroIsometric} alt="AI Infrastructure" className="w-full h-auto drop-shadow-[0_0_150px_rgba(255,255,255,0.1)] brightness-110" />
                  
                  {/* Floating Elements for visual complexity */}
                  <div className="absolute top-0 right-0 p-4 border border-white/10 bg-black/40 backdrop-blur-md hidden md:block">
                    <div className="text-[10px] font-mono text-white/40 mb-1 tracking-widest uppercase">Status</div>
                    <div className="text-[12px] font-mono text-white font-bold uppercase">System Optimal</div>
                  </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section id="workspace" className="py-32 border-b border-dashed border-white/5">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24">
              {[
                { label: "Global Progress", value: "65%", desc: "Milestone-driven workflows optimized for speed." },
                { label: "Sats Earned", value: "1,250", desc: "Real-time value settlement via Lightning." },
                { label: "Public Launch", value: "Instant", desc: "Deploy to the community in one click." }
              ].map((stat, i) => (
                <div key={i} className="space-y-6 group">
                  <div className="text-5xl lg:text-7xl font-bold tracking-tighter transition-transform group-hover:-translate-y-2 text-white">{stat.value}</div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.3em] text-white/40">{stat.label}</div>
                  <div className="w-16 h-px bg-white/20 group-hover:w-24 transition-all duration-300"></div>
                  <p className="text-sm text-white/60 leading-relaxed font-light max-w-xs">
                    {stat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community CTA Section */}
        <section id="community" className="py-40">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto border border-dashed border-white/10 p-12 md:p-24 bg-white/[0.02] text-center relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 blur-3xl rounded-full"></div>
                
                <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-10 uppercase leading-none text-white relative z-10">
                  Join the <br className="hidden md:block" /> community
                </h2>
                <p className="text-xl text-white/40 mb-16 font-light max-w-xl mx-auto relative z-10">
                  The next generation of AI tools are being built here. Collaborate, launch, and earn.
                </p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none h-16 px-16 text-[12px] font-bold uppercase tracking-widest relative z-10">
                  Explore Leaderboard
                </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-dashed border-white/5 py-12 bg-black/20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-white" />
            <span className="text-sm font-bold tracking-widest text-white uppercase">lightning.ai</span>
          </div>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/30">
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