import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Users } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import type { Product } from "@shared/schema";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [email, setEmail] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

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

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <div className="min-h-screen selection:bg-accent selection:text-accent-foreground flex flex-col">
      <nav className="border-b border-[hsl(215_30%_15%)] sticky top-0 z-50 bg-black/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">lightning.ai</span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-[12px] font-bold tracking-widest text-white/50">
              {["Product", "Workspace", "Leaderboard", "Docs"].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-[hsl(215_70%_60%)] transition-colors"
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" className="text-[12px] font-bold tracking-widest text-white hover:bg-[hsl(215_30%_15%)] rounded-full" data-testid="button-login">Log In</Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="btn-gradient text-white rounded-full h-11 px-6 text-[12px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} data-testid="button-get-started">Get Started</Button>
            </motion.div>
          </div>
        </div>
      </nav>
      <main className="flex-grow">
        <section className="relative overflow-hidden min-h-[90vh] flex items-center border-b border-[hsl(215_30%_15%)] hero-gradient">
          <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none text-[hsl(215_70%_60%)]"></div>
          <div className="tech-bg-animation">
            <div className="tech-grid-animated"></div>
            <div className="tech-particles"></div>
            <div className="tech-circuit"></div>
          </div>
          
          <div className="container mx-auto px-6 py-24 flex flex-col items-center text-center z-10 pt-[64px] pb-[64px]">
            <motion.div 
              className="w-full max-w-4xl flex flex-col items-center"
              initial="hidden"
              animate="visible"
              variants={containerVariants}
            >
              <motion.div 
                className="inline-block border border-[hsl(215_40%_30%)] px-3 py-1 text-[10px] font-bold tracking-[0.4em] mb-8 bg-[hsl(215_30%_15%/0.5)] text-[hsl(215_70%_60%)] rounded-full"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
              >
                Matrix Stack v1.0
              </motion.div>
              <motion.h1 
                className="md:text-7xl lg:text-9xl tracking-tighter mb-8 drop-shadow-2xl font-normal font-grotesk text-[92px]"
                variants={itemVariants}
              >
                Build. Launch. <br /> Earn in Sats.
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl max-w-xl mb-12 leading-relaxed font-light text-white/70"
                variants={itemVariants}
              >
                The ultimate milestone-driven dashboard for AI builders. Get workflows, document guides, and Lightning APKs in one unified workspace.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
                variants={itemVariants}
              >
                <motion.div 
                  className="flex w-full sm:w-auto p-1 bg-[hsl(215_20%_10%/0.6)] rounded-full border border-[hsl(215_40%_25%)] backdrop-blur-md"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <input 
                    type="email" 
                    placeholder="Enter your email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleWaitlist()}
                    className="bg-transparent border-none outline-none px-6 py-2 text-sm text-white placeholder:text-white/20 w-full sm:w-64"
                    data-testid="input-waitlist-email"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      size="lg" 
                      className="btn-gradient text-white rounded-full h-12 px-8 text-[12px] font-bold tracking-widest whitespace-nowrap border border-[hsl(215_50%_30%/0.4)]" 
                      data-testid="button-join-waitlist"
                      onClick={handleWaitlist}
                      disabled={waitlistMutation.isPending}
                    >
                      {waitlistMutation.isPending ? "Joining..." : "Join Waitlist"}
                    </Button>
                  </motion.div>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="w-full sm:w-auto btn-gradient-subtle text-white rounded-full h-14 px-12 text-[12px] font-bold uppercase tracking-widest border border-[hsl(215_40%_20%/0.5)]" 
                    data-testid="button-discover-demo"
                    onClick={() => navigate("/demo")}
                  >
                    Discover Demo
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>

          </div>
        </section>

        <motion.section 
          id="workflows" 
          className="py-32 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <motion.div 
              className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8"
              variants={itemVariants}
            >
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-[hsl(215_60%_50%/0.15)] border border-[hsl(215_60%_50%/0.3)] rounded-full">
                  <Zap className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">Tested & Proven</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Tested Workflows</h2>
                <p className="text-xl text-white/60 font-light leading-relaxed mb-4">
                  Dedicated workflows to build and launch your AI product from <span className="text-[hsl(215_70%_60%)] font-medium">0 to 1</span> using tested methods and proven approaches.
                </p>
                <p className="text-base text-white/40 font-light">
                  Each workflow is a complete blueprint—from initial concept to production launch. Follow step-by-step guides that have been validated by successful AI products.
                </p>
              </div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="rounded-full btn-gradient text-white px-8 border border-[hsl(215_50%_30%/0.4)] whitespace-nowrap" onClick={() => document.getElementById("workflows")?.scrollIntoView({ behavior: "smooth" })} data-testid="button-browse-workflows">Explore All Workflows</Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
            >
              {[
                { 
                  title: "Build Your First AI Product", 
                  description: "Complete 0-to-1 journey from idea to launch",
                  steps: 18, 
                  time: "2-3 weeks", 
                  difficulty: "Beginner",
                  icon: <Zap className="h-5 w-5" />,
                  tags: ["Foundation", "MVP", "Launch"],
                  tested: true
                },
                { 
                  title: "RAG-Powered AI Assistant", 
                  description: "Build a production-ready RAG system with vector search",
                  steps: 24, 
                  time: "3-4 weeks", 
                  difficulty: "Intermediate",
                  icon: <Zap className="h-5 w-5" />,
                  tags: ["Vector DB", "LLM", "Production"],
                  tested: true
                },
                { 
                  title: "Lightning-Powered Launch", 
                  description: "Deploy with integrated payments and monetization",
                  steps: 12, 
                  time: "1-2 weeks", 
                  difficulty: "Intermediate",
                  icon: <Zap className="h-5 w-5" />,
                  tags: ["Lightning", "Deploy", "Monetize"],
                  tested: true
                }
              ].map((workflow, i) => (
                <motion.div 
                  key={i} 
                  className="group p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.4)] hover:bg-[hsl(215_25%_10%/0.6)] hover:border-[hsl(215_40%_25%)] transition-all relative overflow-hidden card-hover" 
                  data-testid={`workflow-card-${i}`}
                  variants={cardVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  {workflow.tested && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 bg-[hsl(215_60%_50%/0.2)] border border-[hsl(215_60%_50%/0.4)] rounded-full">
                      <span className="text-[8px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">Tested</span>
                    </div>
                  )}
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-[hsl(215_60%_50%)]">
                    {workflow.icon}
                  </div>
                  <div className="flex gap-1.5 mb-3">
                    {workflow.tags.map((tag, j) => (
                      <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-[hsl(215_30%_15%/0.7)] rounded text-[hsl(215_70%_60%)]">{tag}</span>
                    ))}
                  </div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">{workflow.title}</h4>
                  <p className="text-sm text-white/50 mb-4 leading-relaxed font-light">{workflow.description}</p>
                  <div className="flex items-center gap-4 text-xs text-white/40 mb-4">
                    <div className="flex items-center gap-1.5">
                      <ChevronRight className="h-3.5 w-3.5 text-[hsl(215_60%_50%/0.6)]" /> <span>{workflow.steps} steps</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <ChevronRight className="h-3.5 w-3.5 text-[hsl(215_60%_50%/0.6)]" /> <span>{workflow.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full ${
                      workflow.difficulty === "Beginner" ? "bg-[hsl(120_50%_30%/0.2)] text-[hsl(120_60%_50%)]" :
                      workflow.difficulty === "Intermediate" ? "bg-[hsl(40_70%_40%/0.2)] text-[hsl(40_80%_55%)]" :
                      "bg-[hsl(0_70%_40%/0.2)] text-[hsl(0_80%_55%)]"
                    }`}>
                      {workflow.difficulty}
                    </span>
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full rounded-xl btn-gradient text-white border border-[hsl(215_50%_30%/0.4)] h-10 text-xs font-bold tracking-wider" data-testid={`button-start-workflow-${i}`}>Start 0→1 Journey</Button>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          id="workspace" 
          className="py-32 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <div className="mb-20">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-[hsl(40_80%_50%/0.15)] border border-[hsl(40_80%_50%/0.3)] rounded-full">
                <Zap className="h-3.5 w-3.5 text-[hsl(40_80%_60%)]" />
                <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(40_80%_60%)]">Gamified Earning</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-grotesk tracking-tighter mb-6">Milestone Workspace</h2>
              <p className="text-xl text-white/60 max-w-3xl leading-relaxed mb-4">
                <span className="text-[hsl(215_70%_60%)] font-medium">Earn sats as you build.</span> Complete steps in your workflows to unlock dedicated sats that power your product development. Every milestone reached = more sats earned.
              </p>
              <p className="text-base text-white/40 max-w-2xl">
                A gamified journey where progress rewards you with real value. Use your earned sats to deploy, scale, and launch your AI products.
              </p>
            </div>

            {/* Main Stats Grid */}
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {[
                { 
                  label: "Total Sats Earned", 
                  value: "12,500", 
                  subtitle: "From 47 completed steps",
                  desc: "Accumulated across all active workflows", 
                  trend: "+850 this week",
                  icon: <Zap className="h-5 w-5" />,
                  color: "hsl(40_80%_60%)"
                },
                { 
                  label: "Active Workflows", 
                  value: "3", 
                  subtitle: "18 steps remaining",
                  desc: "Continue building to unlock more sats", 
                  trend: "2 milestones ahead",
                  icon: <Zap className="h-5 w-5" />,
                  color: "hsl(215_70%_60%)"
                },
                { 
                  label: "Sats Available", 
                  value: "9,800", 
                  subtitle: "Ready to use for deployment",
                  desc: "Use these sats to build and launch products", 
                  trend: "Ready to deploy",
                  icon: <Zap className="h-5 w-5" />,
                  color: "hsl(120_60%_50%)"
                }
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  className="group p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.5)] hover:bg-[hsl(215_25%_10%/0.6)] hover:border-[hsl(215_40%_25%)] transition-all relative overflow-hidden card-hover" 
                  data-testid={`stat-card-${i}`}
                  variants={cardVariants}
                  whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity" style={{ color: stat.color }}>
                    {stat.icon}
                  </div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-1.5" data-testid={`stat-value-${i}`}>{stat.value}</div>
                      <div className="text-xs text-white/50 font-light">{stat.subtitle}</div>
                    </div>
                    <div className="px-2.5 py-1 bg-[hsl(215_40%_20%/0.5)] rounded-full text-[10px] font-bold text-[hsl(215_70%_60%)] tracking-widest uppercase whitespace-nowrap">{stat.trend}</div>
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mb-2">{stat.label}</div>
                  <div className="w-12 h-px bg-[hsl(215_60%_50%/0.3)] group-hover:w-20 group-hover:bg-[hsl(215_60%_50%/0.6)] transition-all duration-300 mb-3"></div>
                  <p className="text-xs text-white/60 leading-relaxed font-light">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* How It Works Section */}
            <div className="bg-[hsl(215_20%_6%/0.4)] border border-[hsl(215_30%_15%)] rounded-2xl p-8 mb-12">
              <h3 className="text-2xl md:text-3xl font-grotesk tracking-tighter mb-8 text-center">How Step-Based Earning Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    step: "01",
                    title: "Complete Steps",
                    desc: "Follow your workflow step-by-step. Each completed step unlocks dedicated sats automatically.",
                    sats: "+150-300 sats",
                    icon: "✓"
                  },
                  {
                    step: "02",
                    title: "Earn Milestones",
                    desc: "Reach major milestones to earn bonus sats. The bigger the milestone, the bigger the reward.",
                    sats: "+500-1,500 sats",
                    icon: "🏆"
                  },
                  {
                    step: "03",
                    title: "Build Your Product",
                    desc: "Use your earned sats to deploy, scale, and launch. Every sat you earn goes directly into building.",
                    sats: "Use sats",
                    icon: "⚡"
                  }
                ].map((item, i) => (
                  <div key={i} className="relative">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[hsl(215_60%_50%/0.2)] border border-[hsl(215_60%_50%/0.4)] flex items-center justify-center text-lg font-bold text-[hsl(215_70%_60%)]">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">{item.step}</span>
                          <span className="px-2 py-0.5 bg-[hsl(40_80%_50%/0.15)] border border-[hsl(40_80%_50%/0.3)] rounded-full text-[9px] font-bold tracking-widest uppercase text-[hsl(40_80%_60%)]">{item.sats}</span>
                        </div>
                        <h4 className="text-lg font-bold mb-1.5 tracking-tight">{item.title}</h4>
                        <p className="text-sm text-white/50 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                    {i < 2 && (
                      <div className="hidden md:block absolute top-5 left-[calc(50%+1.5rem)] w-full h-0.5 border-t-2 border-dashed border-[hsl(215_30%_20%)]"></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Example Progress Card - Compact */}
            <div className="bg-gradient-to-br from-[hsl(215_30%_12%/0.6)] to-[hsl(215_20%_6%/0.4)] border border-[hsl(215_30%_15%)] rounded-[2rem] p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight mb-1">Example: Building Your First AI Product</h3>
                  <p className="text-sm text-white/50">See how sats accumulate as you progress</p>
                </div>
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-[hsl(215_60%_50%/0.15)] border border-[hsl(215_60%_50%/0.3)] rounded-full">
                  <Zap className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" />
                  <span className="text-xs font-bold text-[hsl(215_70%_60%)]">750 sats earned</span>
                </div>
              </div>
              
              <div className="space-y-2.5 mb-6">
                {[
                  { step: "Setup Project Foundation", completed: true, sats: 200, progress: 100 },
                  { step: "Configure Vector Database", completed: true, sats: 250, progress: 100 },
                  { step: "Integrate LLM API", completed: true, sats: 300, progress: 100 },
                  { step: "Build RAG Pipeline", completed: false, sats: 400, progress: 65 },
                  { step: "Add Lightning Payments", completed: false, sats: 500, progress: 0 },
                  { step: "Deploy to Production", completed: false, sats: 600, progress: 0 }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    className="group flex items-center gap-3 p-3 rounded-xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)] hover:bg-[hsl(215_25%_10%/0.4)] transition-all"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.3 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  >
                    <div className={`flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold ${
                      item.completed 
                        ? "bg-[hsl(120_60%_40%/0.2)] border border-[hsl(120_60%_50%/0.4)] text-[hsl(120_60%_55%)]" 
                        : "bg-[hsl(215_30%_15%)] border border-[hsl(215_30%_20%)] text-white/30"
                    }`}>
                      {item.completed ? "✓" : i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <h4 className="text-sm font-bold text-white truncate">{item.step}</h4>
                        <div className={`ml-2 px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap ${
                          item.completed 
                            ? "bg-[hsl(40_80%_50%/0.2)] border border-[hsl(40_80%_50%/0.4)] text-[hsl(40_80%_60%)]" 
                            : "bg-[hsl(215_30%_15%/0.5)] border border-[hsl(215_30%_20%)] text-white/30"
                        }`}>
                          {item.completed ? `+${item.sats.toLocaleString()}` : `${item.sats.toLocaleString()}`}
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-[hsl(215_20%_12%)] rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[hsl(215_60%_50%)] to-[hsl(215_70%_60%)] rounded-full transition-all duration-500"
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-[10px] text-white/40 w-8 text-right">{item.progress}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="pt-6 border-t border-[hsl(215_30%_15%)] flex items-center justify-between">
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Total Potential Earnings</div>
                  <div className="text-2xl font-bold text-[hsl(40_80%_60%)]">2,250 sats</div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="btn-gradient text-white rounded-xl px-6 h-10 text-xs font-bold tracking-wider border border-[hsl(215_50%_30%/0.4)]" data-testid="button-start-earning">
                    Start Earning
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          id="product" 
          className="py-32 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="p-8 rounded-2xl bg-gradient-to-br from-[hsl(215_30%_12%/0.5)] to-transparent border border-[hsl(215_30%_15%)] hover:border-[hsl(215_40%_25%)] transition-all">
                <div className="w-10 h-10 bg-[hsl(215_60%_50%)] rounded-xl flex items-center justify-center mb-6">
                  <Zap className="text-white h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">Lightning APKs</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-6">Deploy native Android packages with integrated Lightning payments. Scale your AI tool with global, instant settlement.</p>
                <ul className="space-y-3 text-sm text-white/60">
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Automated build pipeline</span></li>
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Pre-built SATs wallet integration</span></li>
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Zero-config deployment</span></li>
                </ul>
              </div>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-[hsl(215_30%_12%/0.5)] to-transparent border border-[hsl(215_30%_15%)] hover:border-[hsl(215_40%_25%)] transition-all">
                <div className="w-10 h-10 bg-[hsl(215_30%_15%)] rounded-xl flex items-center justify-center mb-6">
                  <ChevronRight className="text-[hsl(215_70%_60%)] h-5 w-5" />
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">Workflows & Guides</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-6">A comprehensive library of AI development blueprints. Move from idea to execution with milestone-driven guidance.</p>
                <ul className="space-y-3 text-sm text-white/60">
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Visual workflow builder</span></li>
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Interactive document guides</span></li>
                  <li className="flex items-center gap-2.5"><ChevronRight className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" /> <span>Real-time status sync</span></li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section 
          id="leaderboard" 
          className="py-32"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-[hsl(215_60%_50%/0.15)] border border-[hsl(215_60%_50%/0.3)] rounded-full">
                  <Users className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">Leaderboard</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Launched Products</h2>
                <p className="text-xl text-white/60 font-light leading-relaxed mb-4">
                  Launch your AI product, get community feedback, and climb the leaderboard. Top-ranked products earn recognition and sats from the community.
                </p>
                <p className="text-base text-white/40 font-light">
                  See what the community is building, vote with sats, and showcase your own creations.
                </p>
              </div>
              <Button className="rounded-full btn-gradient text-white px-8 border border-[hsl(215_50%_30%/0.4)] whitespace-nowrap" data-testid="button-view-all-products" onClick={() => navigate("/leaderboard")}>View Full Leaderboard</Button>
            </div>
            
            <motion.div 
              className="space-y-3"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
            >
              {products.map((product, i) => (
                <motion.div 
                  key={product.id} 
                  className="group flex items-center justify-between p-5 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.4)] hover:bg-[hsl(215_25%_10%/0.5)] hover:border-[hsl(215_40%_25%)] transition-all card-hover" 
                  data-testid={`product-row-${product.id}`}
                  variants={itemVariants}
                  whileHover={{ x: 4, transition: { duration: 0.2 } }}
                >
                  <div className="flex items-center gap-5">
                    <div className="text-xl font-bold text-[hsl(215_40%_30%)] w-7">{i + 1}</div>
                    <div>
                      <h4 className="font-bold text-base mb-0.5" data-testid={`text-product-name-${product.id}`}>{product.name}</h4>
                      <p className="text-xs text-white/40 uppercase tracking-widest">{product.category} • by {product.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-lg font-bold tracking-tighter" data-testid={`text-upvotes-${product.id}`}>{product.upvotes.toLocaleString()}</div>
                      <div className="text-[10px] text-white/40 uppercase tracking-widest">Sats</div>
                    </div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button 
                        variant="secondary" 
                        className="rounded-full h-10 w-10 p-0 flex flex-col items-center justify-center bg-white text-black hover:bg-white/90"
                        onClick={() => upvoteMutation.mutate(product.id)}
                        disabled={upvoteMutation.isPending}
                        data-testid={`button-upvote-${product.id}`}
                      >
                        <Zap className="h-3.5 w-3.5" />
                        <span className="text-[8px] font-bold">UP</span>
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section 
          className="py-32"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-5 h-5 rounded-md bg-[hsl(215_60%_50%)] flex items-center justify-center">
                    <Users className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-[hsl(215_60%_50%)]">Ongoing Cohorts</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6">Join a Builder Cohort</h2>
                <p className="text-xl text-white/40 font-light max-w-xl">Structured programs for creators and developers to build, ship, and earn together.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "AI Agents Sprint", duration: "4 weeks", seats: 12, totalSeats: 20, features: ["Build an AI agent from scratch", "Weekly live reviews", "800 sats on completion"], status: "Enrolling" },
                { title: "Lightning Integration Lab", duration: "6 weeks", seats: 5, totalSeats: 15, features: ["Integrate Lightning payments", "Access to testnet sats", "Ship to production"], status: "Enrolling" },
                { title: "LLM Ops Bootcamp", duration: "8 weeks", seats: 18, totalSeats: 25, features: ["Deploy LLM pipelines", "Monitoring & observability", "3,500 sats prize pool"], status: "Starting Soon" },
              ].map((cohort, i) => (
                <div key={i} className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.4)] hover:bg-[hsl(215_25%_10%/0.5)] hover:border-[hsl(215_40%_25%)] transition-all flex flex-col" data-testid={`cohort-card-${i}`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${cohort.status === "Enrolling" ? "bg-[hsl(215_60%_50%/0.15)] text-[hsl(215_70%_60%)]" : "bg-[hsl(40_80%_50%/0.15)] text-[hsl(40_80%_60%)]"}`}>
                      {cohort.status}
                    </span>
                    <span className="text-[10px] text-white/30 font-bold tracking-widest uppercase">{cohort.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight mb-3">{cohort.title}</h3>
                  <div className="space-y-2 mb-5 flex-1">
                    {cohort.features.map((feature, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-white/50">
                        <ChevronRight className="h-3.5 w-3.5 text-[hsl(215_60%_50%)] shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">{cohort.seats} / {cohort.totalSeats} seats</span>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">{cohort.totalSeats - cohort.seats} left</span>
                    </div>
                    <div className="h-1.5 bg-[hsl(215_20%_12%)] rounded-full overflow-hidden">
                      <div className="h-full bg-[hsl(215_60%_50%)] rounded-full transition-all" style={{ width: `${(cohort.seats / cohort.totalSeats) * 100}%` }}></div>
                    </div>
                  </div>
                  <Button className="w-full btn-gradient text-white rounded-xl h-10 text-xs font-bold tracking-wider border border-[hsl(215_50%_30%/0.4)]" data-testid={`button-join-cohort-${i}`}>
                    Join Now
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section 
          id="community" 
          className="py-40"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto border border-dashed border-[hsl(215_30%_20%)] p-12 md:p-24 bg-[hsl(215_20%_6%/0.3)] text-center relative overflow-hidden rounded-[3rem]">
                <div className="absolute -top-24 -left-24 w-64 h-64 bg-[hsl(215_60%_50%/0.08)] blur-3xl rounded-full"></div>
                <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-[hsl(215_50%_40%/0.06)] blur-3xl rounded-full"></div>
                
                <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-[hsl(215_60%_50%/0.15)] border border-[hsl(215_60%_50%/0.3)] rounded-full relative z-10">
                  <Users className="h-3.5 w-3.5 text-[hsl(215_70%_60%)]" />
                  <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">Leaderboard</span>
                </div>
                
                <h2 className="text-5xl lg:text-8xl font-bold tracking-tighter mb-6 leading-none text-white relative z-10">
                  Join the <br className="hidden md:block" /> Leaderboard
                </h2>
                <p className="text-xl text-white/60 mb-4 font-light max-w-2xl mx-auto leading-relaxed relative z-10">
                  Launch your product, get community feedback, and compete for the top spot. The leaderboard is where builders showcase their AI tools and earn recognition.
                </p>
                <p className="text-base text-white/40 mb-12 font-light max-w-xl mx-auto relative z-10">
                  Vote with sats, share feedback, and watch your product climb the ranks.
                </p>
                <motion.div 
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      size="lg" 
                      className="btn-gradient text-white rounded-full h-14 px-12 text-[12px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]" 
                      data-testid="button-explore-leaderboard"
                      onClick={() => navigate("/leaderboard")}
                    >
                      Explore Leaderboard
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="btn-gradient-subtle text-white rounded-full h-14 px-12 text-[12px] font-bold tracking-widest border border-[hsl(215_40%_20%/0.5)]"
                      onClick={() => navigate("/leaderboard")}
                    >
                      Launch Your Product
                    </Button>
                  </motion.div>
                </motion.div>
            </div>
          </div>
        </motion.section>
      </main>
      <footer className="border-t border-[hsl(215_30%_12%)] bg-[hsl(215_20%_6%/0.3)]">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold tracking-tight text-white">lightning.ai</span>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-4">
                Build, launch, and earn with AI products powered by Lightning.
              </p>
              <div className="text-xs text-white/40 font-light">
                © 2026 Lightning Protocol
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white/60 mb-4">Product</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#workflows" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Tested Workflows</a>
                </li>
                <li>
                  <a href="#workspace" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Milestone Workspace</a>
                </li>
                <li>
                  <a href="#product" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Lightning APKs</a>
                </li>
                <li>
                  <a href="#leaderboard" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Leaderboard</a>
                </li>
              </ul>
            </div>

            {/* Community Links */}
            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white/60 mb-4">Community</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#leaderboard" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">View Leaderboard</a>
                </li>
                <li>
                  <a href="#community" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Join Community</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Builder Cohorts</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Discord</a>
                </li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-white/60 mb-4">Resources</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#docs" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Documentation</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">API Reference</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Guides</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-white/50 hover:text-[hsl(215_70%_60%)] transition-colors">Support</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[hsl(215_30%_15%)] flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-wrap items-center gap-6 text-xs text-white/40">
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-[hsl(215_70%_60%)] transition-colors">Contact</a>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/30">
              <span>Built with</span>
              <Zap className="h-3 w-3 text-[hsl(215_60%_50%)]" />
              <span>Lightning Network</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
