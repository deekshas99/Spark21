import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Zap, Terminal, Rocket, ArrowUpCircle } from "lucide-react";
import heroIsometric from "@/assets/images/hero-isometric.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-dashed border-gray-200">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">lightning.ai</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-gray-600">
              <a href="#" className="hover:text-black transition-colors">Product</a>
              <a href="#" className="hover:text-black transition-colors">Platform</a>
              <a href="#" className="hover:text-black transition-colors">Developer</a>
              <a href="#" className="hover:text-black transition-colors">Resources</a>
              <a href="#" className="hover:text-black transition-colors">Research</a>
              <a href="#" className="hover:text-black transition-colors">Customers</a>
              <a href="#" className="hover:text-black transition-colors">Pricing</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-[13px] font-bold uppercase tracking-wider">Log In</Button>
            <Button className="bg-black text-white hover:bg-black/90 rounded-none h-11 px-6 text-[13px] font-bold uppercase tracking-wider">Get Started</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative border-b border-dashed border-gray-200 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 py-24 flex flex-col lg:flex-row items-center min-h-[70vh]">
          {/* Content */}
          <div className="w-full lg:w-1/2 pr-12 z-10">
            <h1 className="text-6xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              Lightning is <br /> everything
            </h1>
            <p className="text-xl text-gray-600 max-w-xl mb-12 leading-relaxed">
              The fastest AI workflows, cross-chain high availability, and seamless developer experiences. Powered by the Lightning stack.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-black text-white hover:bg-black/90 rounded-none h-14 px-8 text-[13px] font-bold uppercase tracking-wider flex items-center gap-2">
                Get Started <ChevronRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-gray-200 hover:bg-gray-50 rounded-none h-14 px-8 text-[13px] font-bold uppercase tracking-wider flex items-center gap-2">
                Talk to an engineer <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Isometric Illustration Area */}
          <div className="w-full lg:w-1/2 relative mt-16 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-xl aspect-square">
              {/* Decorative elements to mimic Baseten style */}
              <div className="absolute inset-0 flex items-center justify-center">
                <img src={heroIsometric} alt="AI Infrastructure" className="w-full h-auto" />
              </div>
              
              {/* Floating Labels */}
              <div className="absolute top-1/4 right-10 bg-[#e6fff2] border border-[#2ecc71] text-[#27ae60] px-3 py-1 text-[10px] font-mono font-bold">
                LIGHTNING INFRA
              </div>
              <div className="absolute bottom-1/3 left-10 bg-gray-50 border border-gray-200 text-gray-500 px-3 py-1 text-[10px] font-mono font-bold">
                YOUR MODELS
              </div>
            </div>
          </div>
        </div>
        
        {/* Vertical divider line like in the image */}
        <div className="absolute top-0 bottom-0 left-1/2 w-px border-l border-dashed border-gray-200 hidden lg:block"></div>
      </section>

      {/* Stats/Milestones area inspired by same style */}
      <section className="py-24 border-b border-dashed border-gray-200 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="text-4xl font-bold tracking-tighter">65%</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-gray-400">Global Progress</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Milestone-driven workflows optimized for speed.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold tracking-tighter">1,250</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-gray-400">Sats Earned</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Real-time value settlement via Lightning.
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold tracking-tighter">Instant</div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-gray-400">Public Launch</div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Deploy to the community in one click.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}