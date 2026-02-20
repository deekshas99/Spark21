import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from "lucide-react";
import { useEffect, useRef } from "react";
import heroIsometric from "@/assets/images/hero-isometric.png";

const NeuroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let sparks: Spark[] = [];
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    // Configuration
    const GRID_SPACING = 70;
    const NODE_SIZE = 2;
    const NODE_COLOR = "#8ab4ff";
    const SPARK_COLOR = "#ffffff";
    const SPARK_FREQUENCY = 0.015; // Chance per frame to start a new spark
    const SPARK_SPEED = 0.04; // 0 to 1 progress per frame
    const MAX_ACTIVE_SPARKS = 4;

    class Particle {
      x: number;
      y: number;
      index: number;
      connections: number[];

      constructor(x: number, y: number, index: number) {
        this.x = x;
        this.y = y;
        this.index = index;
        this.connections = [];
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, NODE_SIZE, 0, Math.PI * 2);
        ctx.fillStyle = NODE_COLOR;
        ctx.globalAlpha = 0.25;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }

    class Spark {
      startNode: Particle;
      endNode: Particle;
      progress: number;
      active: boolean;

      constructor(start: Particle, end: Particle) {
        this.startNode = start;
        this.endNode = end;
        this.progress = 0;
        this.active = true;
      }

      update() {
        this.progress += SPARK_SPEED;
        if (this.progress >= 1) {
          this.active = false;
          // Small chance to continue the signal to a next node
          if (Math.random() < 0.4 && sparks.length < MAX_ACTIVE_SPARKS) {
            const nextNodeIndex = this.endNode.connections[Math.floor(Math.random() * this.endNode.connections.length)];
            const nextNode = particles[nextNodeIndex];
            if (nextNode && nextNode !== this.startNode) {
              sparks.push(new Spark(this.endNode, nextNode));
            }
          }
        }
      }

      draw() {
        if (!ctx) return;
        const x = this.startNode.x + (this.endNode.x - this.startNode.x) * this.progress;
        const y = this.startNode.y + (this.endNode.y - this.startNode.y) * this.progress;

        // Draw connection line
        ctx.beginPath();
        ctx.moveTo(this.startNode.x, this.startNode.y);
        ctx.lineTo(this.endNode.x, this.endNode.y);
        ctx.strokeStyle = NODE_COLOR;
        ctx.globalAlpha = (1 - Math.abs(this.progress - 0.5) * 2) * 0.2;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // Draw spark
        ctx.beginPath();
        ctx.arc(x, y, NODE_SIZE * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = SPARK_COLOR;
        ctx.globalAlpha = 0.8;
        ctx.fill();

        // Spark glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, NODE_SIZE * 6);
        gradient.addColorStop(0, `rgba(138, 180, 255, 0.4)`);
        gradient.addColorStop(1, "rgba(138, 180, 255, 0)");
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }
    }

    const init = () => {
      particles = [];
      sparks = [];
      const cols = Math.ceil(width / GRID_SPACING) + 1;
      const rows = Math.ceil(height / GRID_SPACING) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * GRID_SPACING + (r % 2 === 0 ? 0 : GRID_SPACING / 2);
          const y = r * GRID_SPACING;
          particles.push(new Particle(x, y, particles.length));
        }
      }

      // Pre-calculate connections
      particles.forEach((p, i) => {
        particles.forEach((p2, j) => {
          if (i === j) return;
          const dist = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (dist < GRID_SPACING * 1.2) {
            p.connections.push(j);
          }
        });
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Randomly trigger new sparks
      if (Math.random() < SPARK_FREQUENCY && sparks.length < MAX_ACTIVE_SPARKS) {
        const startNode = particles[Math.floor(Math.random() * particles.length)];
        if (startNode.connections.length > 0) {
          const endNodeIndex = startNode.connections[Math.floor(Math.random() * startNode.connections.length)];
          sparks.push(new Spark(startNode, particles[endNodeIndex]));
        }
      }

      particles.forEach(p => p.draw());
      
      sparks = sparks.filter(s => s.active);
      sparks.forEach(s => {
        s.update();
        s.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener("resize", handleResize);
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    window.addEventListener("resize", handleResize);
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary selection:text-primary-foreground flex flex-col">
      {/* Navigation */}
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

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden min-h-[90vh] flex items-center border-b border-dashed border-white/5">
          <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-white"></div>
          <NeuroBackground />
          
          <div className="container mx-auto px-6 py-24 flex flex-col items-center text-center z-10 pt-[84px] pb-[84px]">
            {/* Content */}
            <div className="w-full max-w-4xl flex flex-col items-center">
              <div className="inline-block border border-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.4em] mb-8 bg-white/5 rounded-full">
                Matrix Stack v1.0
              </div>
              <h1 className="md:text-7xl lg:text-9xl tracking-tighter mb-8 drop-shadow-2xl font-normal text-[82px] font-grotesk">
                See through <br /> the matrix
              </h1>
              <p className="text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light text-[#fffffff7]">
                Move through the chaos with the absolute zero-latency stack. Built for high-performance AI integration.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Button size="lg" className="w-full sm:w-auto bg-white text-black hover:bg-white/90 rounded-full h-14 px-12 text-[12px] font-bold tracking-widest">
                  Initialize
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/10 text-white hover:bg-white/5 rounded-full h-14 px-12 text-[12px] font-bold uppercase tracking-widest">
                  Documentation
                </Button>
              </div>
            </div>

            {/* Illustration Area */}
            <div className="w-full max-w-2xl relative flex justify-center">
              <div className="relative w-full aspect-square flex items-center justify-center">
                  <img src={heroIsometric} alt="AI Infrastructure" className="w-full h-auto drop-shadow-[0_0_150px_rgba(255,255,255,0.1)] brightness-110" />
                  
                  {/* Floating Elements */}
                  <div className="absolute top-0 right-0 p-4 border border-white/10 bg-black/40 backdrop-blur-md hidden md:block rounded-2xl">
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
                <div key={i} className="space-y-6 group p-8 rounded-[2rem] border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all">
                  <div className="text-5xl lg:text-7xl font-bold tracking-tighter transition-transform group-hover:-translate-y-2 text-white">{stat.value}</div>
                  <div className="text-[11px] font-bold tracking-[0.3em] text-white/40">{stat.label}</div>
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
            <div className="max-w-5xl mx-auto border border-dashed border-white/10 p-12 md:p-24 bg-white/[0.02] text-center relative overflow-hidden rounded-[3rem]">
                {/* Decorative background element */}
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/5 blur-3xl rounded-full"></div>
                
                <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-10 tracking-tighter leading-none text-white relative z-10">
                  Join the <br className="hidden md:block" /> community
                </h2>
                <p className="text-xl text-white/40 mb-16 font-light max-w-xl mx-auto relative z-10">
                  The next generation of AI tools are being built here. Collaborate, launch, and earn.
                </p>
                <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full h-16 px-16 text-[12px] font-bold tracking-widest relative z-10">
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