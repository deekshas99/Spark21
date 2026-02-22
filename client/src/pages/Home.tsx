import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap, Users, Trophy, TrendingUp, Star, ArrowRight, Flame, ExternalLink, ArrowUpRight } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import type { Product } from "@shared/schema";

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [email, setEmail] = useState("");
  const [question1, setQuestion1] = useState("");
  const [question2, setQuestion2] = useState("");
  const [question3, setQuestion3] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, navigate] = useLocation();

  const { data: products = [], isLoading: isLoadingProducts } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  // Demo products to showcase the leaderboard
  const demoProducts: Product[] = [
    {
      id: -1,
      name: "AI Code Assistant Pro",
      category: "LLM",
      author: "Alex Chen",
      upvotes: 12450,
      url: null,
    },
    {
      id: -2,
      name: "Lightning Payment Gateway",
      category: "Lightning",
      author: "Sarah Martinez",
      upvotes: 8920,
      url: null,
    },
    {
      id: -3,
      name: "Auto Agent Builder",
      category: "Agents",
      author: "Jordan Kim",
      upvotes: 7650,
      url: null,
    },
    {
      id: -4,
      name: "Vector DB Optimizer",
      category: "Dev Tools",
      author: "Taylor Swift",
      upvotes: 5430,
      url: null,
    },
    {
      id: -5,
      name: "RAG Pipeline Studio",
      category: "LLM",
      author: "Morgan Lee",
      upvotes: 4320,
      url: null,
    },
    {
      id: -6,
      name: "Lightning Wallet SDK",
      category: "Lightning",
      author: "Casey Brown",
      upvotes: 3890,
      url: null,
    },
    {
      id: -7,
      name: "AI Data Analyzer",
      category: "Data",
      author: "Riley Davis",
      upvotes: 3210,
      url: null,
    },
  ];

  // Combine real products with demo products, prioritizing real ones
  // Sort demo products by upvotes in descending order
  const sortedDemoProducts = [...demoProducts].sort((a, b) => b.upvotes - a.upvotes);
  const hasRealProducts = Array.isArray(products) && products.length > 0;
  const displayProducts = hasRealProducts ? products : sortedDemoProducts;

  const waitlistMutation = useMutation({
    mutationFn: async (data: { email: string; question1?: string; question2?: string; question3?: string }) => {
      const res = await apiRequest("POST", "/api/waitlist", data);
      return res.json();
    },
    onSuccess: (_, variables) => {
      // If only email was submitted, show confirmation and open the dialog
      if (!variables.question1 && !variables.question2 && !variables.question3) {
        toast({ 
          title: "Email confirmed! ✓", 
          description: "Help us make the product better by answering a few quick questions.",
          duration: 3000,
        });
        // Small delay for smooth transition
        setTimeout(() => {
          setIsDialogOpen(true);
          setCurrentQuestion(1);
        }, 500);
      } else {
        // All questions answered, close dialog and reset
        setIsDialogOpen(false);
      setEmail("");
        setQuestion1("");
        setQuestion2("");
        setQuestion3("");
        setCurrentQuestion(1);
      toast({ title: "You're on the list!", description: "We'll notify you when Matrix Stack launches." });
      }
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

  const handleEmailSubmit = () => {
    if (!email.trim()) return;
    waitlistMutation.mutate({ email });
  };

  const handleQuestionNext = async () => {
    // Check if current question is answered
    const isAnswered = 
      (currentQuestion === 1 && question1) ||
      (currentQuestion === 2 && question2) ||
      (currentQuestion === 3 && question3);
    
    if (!isAnswered) return;
    
    if (currentQuestion < 3) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Submit all answers via PATCH
      try {
        const res = await apiRequest("PATCH", "/api/waitlist", {
          email,
          question1: question1.trim() || undefined,
          question2: question2.trim() || undefined,
          question3: question3.trim() || undefined,
        });
        await res.json();
        setIsDialogOpen(false);
        setShowSuccess(true);
        setEmail("");
        setQuestion1("");
        setQuestion2("");
        setQuestion3("");
        setCurrentQuestion(1);
        // Auto-hide success message after 3 seconds
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      } catch (error: any) {
        console.error("Error submitting questions:", error);
        let message = "Failed to save answers. Please try again.";
        
        if (error?.message?.includes("Failed to fetch") || error?.message?.includes("NetworkError")) {
          message = "Network error. Please check your connection and try again.";
        } else {
          const errorMessage = error?.message || "";
          const is404 = errorMessage.includes("404") || errorMessage.includes("not found");
          const is400 = errorMessage.includes("400");
          
          if (is404) {
            message = "Waitlist entry not found. Please try submitting your email again.";
          } else if (is400) {
            message = "Invalid data. Please check your answers and try again.";
          } else if (errorMessage) {
            message = errorMessage;
          }
        }
        
        toast({ title: "Oops", description: message, variant: "destructive" });
      }
    }
  };

  // Keyboard support
  useEffect(() => {
    if (!isDialogOpen) return;
    
    const handleKeyPress = async (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        const isAnswered = 
          (currentQuestion === 1 && question1) ||
          (currentQuestion === 2 && question2) ||
          (currentQuestion === 3 && question3);
        
        if (isAnswered) {
          if (currentQuestion < 3) {
            setCurrentQuestion(currentQuestion + 1);
          } else {
            // Submit all answers via PATCH
            try {
              const res = await apiRequest("PATCH", "/api/waitlist", {
                email,
                question1: question1.trim() || undefined,
                question2: question2.trim() || undefined,
                question3: question3.trim() || undefined,
              });
              await res.json();
              setIsDialogOpen(false);
              setEmail("");
              setQuestion1("");
              setQuestion2("");
              setQuestion3("");
              setCurrentQuestion(1);
              toast({ title: "You're on the list!", description: "We'll notify you when Matrix Stack launches." });
            } catch (error: any) {
              console.error("Error submitting questions:", error);
              let message = "Failed to save answers. Please try again.";
              
              if (error?.message?.includes("Failed to fetch") || error?.message?.includes("NetworkError")) {
                message = "Network error. Please check your connection and try again.";
              } else {
                const errorMessage = error?.message || "";
                const is404 = errorMessage.includes("404") || errorMessage.includes("not found");
                const is400 = errorMessage.includes("400");
                
                if (is404) {
                  message = "Waitlist entry not found. Please try submitting your email again.";
                } else if (is400) {
                  message = "Invalid data. Please check your answers and try again.";
                } else if (errorMessage) {
                  message = errorMessage;
                }
              }
              
              toast({ title: "Oops", description: message, variant: "destructive" });
            }
          }
        }
      }
    };
    
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [isDialogOpen, currentQuestion, question1, question2, question3, email, toast]);

  const handleSkipDialog = () => {
    setIsDialogOpen(false);
    setShowSuccess(true);
    setEmail("");
    setQuestion1("");
    setQuestion2("");
    setQuestion3("");
    setCurrentQuestion(1);
    // Auto-hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const handleQuestionSelect = async (value: string) => {
    if (currentQuestion === 1) {
      setQuestion1(value);
      // Smooth transition to next question
      setTimeout(() => {
        setCurrentQuestion(2);
      }, 500);
    } else if (currentQuestion === 2) {
      setQuestion2(value);
      // Smooth transition to next question
      setTimeout(() => {
        setCurrentQuestion(3);
      }, 500);
    } else if (currentQuestion === 3) {
      setQuestion3(value);
      // Auto-submit immediately on 3rd question
      setTimeout(async () => {
        try {
          const res = await apiRequest("PATCH", "/api/waitlist", {
            email,
            question1: question1.trim() || undefined,
            question2: question2.trim() || undefined,
            question3: value.trim() || undefined,
          });
          await res.json();
          setIsDialogOpen(false);
          setShowSuccess(true);
          setEmail("");
          setQuestion1("");
          setQuestion2("");
          setQuestion3("");
          setCurrentQuestion(1);
          // Auto-hide success message after 3 seconds
          setTimeout(() => {
            setShowSuccess(false);
          }, 3000);
        } catch (error: any) {
          console.error("Error submitting questions:", error);
          let errorMessage = "Failed to save answers. Please try again.";
          
          if (error?.message?.includes("Failed to fetch") || error?.message?.includes("NetworkError")) {
            errorMessage = "Network error. Please check your connection and try again.";
          } else if (error?.message) {
            errorMessage = error.message;
          }
          
          toast({ title: "Oops", description: errorMessage, variant: "destructive" });
        }
      }, 500);
    }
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
          
          <div className="max-w-[1040px] mx-auto px-6 py-24 flex flex-col items-center text-center z-10 pt-[64px] pb-[64px]">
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
                    onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
                    className="bg-transparent border-none outline-none px-6 py-2 text-sm text-white placeholder:text-white/20 w-full sm:w-64"
                    data-testid="input-waitlist-email"
                  />
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                      className="btn-gradient text-white rounded-full h-12 px-8 text-[12px] font-bold tracking-widest whitespace-nowrap border border-[hsl(215_50%_30%/0.4)]" 
                    data-testid="button-join-waitlist"
                      onClick={handleEmailSubmit}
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
          className="py-20 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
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
          className="py-20 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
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
                  className="group flex flex-wrap p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.5)] hover:bg-[hsl(215_25%_10%/0.6)] hover:border-[hsl(215_40%_25%)] transition-all relative overflow-hidden card-hover" 
                  data-testid={`stat-card-${i}`}
                  variants={cardVariants}
                  whileHover={{ y: -4, scale: 1.02, transition: { duration: 0.2 } }}
                >
                  <div className="mb-3">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter text-white mb-1.5" data-testid={`stat-value-${i}`}>{stat.value}</div>
                        <div className="text-xs text-white/50 font-light">{stat.subtitle}</div>
                  </div>
                      <div className="px-2 md:px-2.5 py-1 bg-[hsl(215_40%_20%/0.5)] rounded-full text-[9px] md:text-[10px] font-bold text-[hsl(215_70%_60%)] tracking-wide md:tracking-widest uppercase whitespace-nowrap self-start sm:self-auto">{stat.trend}</div>
                    </div>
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
                      <div className="relative flex-shrink-0 w-10 h-10 rounded-xl bg-[hsl(215_60%_50%/0.2)] border border-[hsl(215_60%_50%/0.4)] flex items-center justify-center text-lg font-bold text-[hsl(215_70%_60%)] z-10">
                        {item.icon}
                  </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">{item.step}</span>
                          <span className="px-2 py-0.5 bg-[hsl(40_80%_50%/0.15)] border border-[hsl(40_80%_50%/0.3)] rounded-full text-[9px] font-bold tracking-widest uppercase text-[hsl(40_80%_60%)]">{item.sats}</span>
                    </div>
                        <h4 className="text-lg font-bold mb-2 tracking-tight">{item.title}</h4>
                        <p className="text-sm text-white/50 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  </div>
                    {i < 2 && (
                      <div className="hidden md:block absolute top-5 left-10 right-[-3rem] h-0.5 border-t-2 border-dashed border-[hsl(215_30%_20%)] z-0"></div>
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
          className="py-20 border-b border-[hsl(215_30%_12%)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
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
          className="py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
              <div className="max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-gradient-to-r from-white/10 to-white/5 rounded-full backdrop-blur-sm"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center">
                    <Trophy className="h-4 w-4 text-white" />
                  </div>
                  <span className="text-[11px] font-bold tracking-widest uppercase text-white/90">Leaderboard</span>
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="text-5xl md:text-7xl font-grotesk tracking-tighter mb-6 text-white"
                >
                  Launched Products
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-xl text-white/70 font-light leading-relaxed mb-4"
                >
                  Launch your AI product, get community feedback, and climb the leaderboard. Top-ranked products earn recognition and sats from the community.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, duration: 0.5 }}
                  className="text-base text-white/50 font-light"
                >
                  See what the community is building, vote with sats, and showcase your own creations.
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                    <Button 
                  className="group bg-gradient-to-r from-white to-white/90 text-black rounded-full h-14 px-8 text-sm font-bold tracking-wide shadow-2xl shadow-white/20 hover:shadow-white/30 transition-all duration-300 whitespace-nowrap" 
                  data-testid="button-view-all-products" 
                  onClick={() => navigate("/leaderboard")}
                >
                  <span className="flex items-center gap-2">
                    View Full Leaderboard
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </motion.div>
            </div>

            {/* Products in Single Row */}
            {displayProducts.length > 0 ? (
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={containerVariants}
              >
                {/* Featured Product */}
                <motion.div
                  key={displayProducts[0].id}
                  variants={itemVariants}
                  className="w-full sm:col-span-2 xl:col-span-1"
                >
                  <div className="relative bg-gradient-to-br from-black via-gray-900 to-black rounded-3xl overflow-hidden p-1 h-full w-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 via-transparent to-transparent opacity-50"></div>
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-gradient-to-br from-yellow-500/30 to-transparent blur-3xl rounded-full"></div>
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-gradient-to-tl from-yellow-500/20 to-transparent blur-3xl rounded-full"></div>
                    
                    <div className="relative bg-black/80 backdrop-blur-xl rounded-3xl p-6 md:p-8 h-full w-full flex flex-col overflow-hidden">
                      {/* Button in top right corner */}
                      <div className="absolute top-6 right-6 z-10">
                        {hasRealProducts ? (
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button 
                              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-full h-10 px-6 text-sm font-bold shadow-lg shadow-yellow-500/30 hover:shadow-yellow-500/50 transition-all"
                              onClick={() => upvoteMutation.mutate(displayProducts[0].id)}
                              disabled={upvoteMutation.isPending}
                              data-testid={`button-upvote-${displayProducts[0].id}`}
                            >
                              <span className="flex items-center gap-2">
                                <Zap className="h-3.5 w-3.5" />
                                Vote
                              </span>
                            </Button>
                          </motion.div>
                        ) : (
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              className="bg-gradient-to-r from-white to-white/90 text-black rounded-full h-10 px-6 text-sm font-bold shadow-lg shadow-white/20 hover:shadow-white/30 transition-all"
                              onClick={() => navigate("/leaderboard")}
                            >
                              <span className="flex items-center gap-2">
                                <ExternalLink className="h-3.5 w-3.5" />
                                View Product
                              </span>
                            </Button>
                          </motion.div>
                        )}
                      </div>
                      <div className="flex-1 w-full min-w-0">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500/30 to-yellow-600/20 flex items-center justify-center border border-yellow-500/20 flex-shrink-0">
                            <Trophy className="h-5 w-5 text-yellow-400" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[10px] font-bold tracking-widest uppercase text-yellow-400 mb-0.5">#1 Top Product</div>
                            <div className="flex items-center gap-1.5">
                              <Flame className="h-3.5 w-3.5 text-yellow-400 flex-shrink-0" />
                              <span className="text-xs text-white/60 truncate">Most Voted</span>
                            </div>
                          </div>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight line-clamp-2 break-words" data-testid={`text-product-name-${displayProducts[0].id}`}>
                          {displayProducts[0].name}
                        </h3>
                        <p className="text-xs text-white/50 uppercase tracking-wider mb-4 truncate">
                          {displayProducts[0].category} • by {displayProducts[0].author}
                        </p>
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl px-4 py-3 backdrop-blur-sm border border-white/10 min-w-0">
                            <div className="text-2xl md:text-3xl font-bold text-white mb-0.5 truncate" data-testid={`text-upvotes-${displayProducts[0].id}`}>
                              ${displayProducts[0].upvotes.toLocaleString()}
                            </div>
                            <div className="text-[10px] text-white/50 uppercase tracking-wider">Total Dollars</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Other Products */}
                {displayProducts.slice(1, 4).map((product, i) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group relative w-full"
                >
                  <div className="relative bg-gradient-to-br from-black via-gray-900 to-black rounded-2xl overflow-hidden p-1 h-full w-full">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-white/10 to-transparent blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="relative bg-black/80 backdrop-blur-sm rounded-2xl p-6 h-full w-full flex flex-col border border-white/10 group-hover:border-white/20 transition-all duration-300 overflow-hidden">
                      {/* Rank Badge */}
                      <div className="flex items-center justify-between mb-4 gap-2 min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0 ${
                            i === 0 ? 'bg-gradient-to-br from-yellow-500/30 to-yellow-600/20 text-yellow-400 border border-yellow-500/20' :
                            i === 1 ? 'bg-gradient-to-br from-gray-400/30 to-gray-500/20 text-gray-300 border border-gray-400/20' :
                            i === 2 ? 'bg-gradient-to-br from-orange-500/30 to-orange-600/20 text-orange-400 border border-orange-500/20' :
                            'bg-gradient-to-br from-white/10 to-white/5 text-white/60 border border-white/10'
                          }`}>
                            #{i + 2}
                          </div>
                          {i < 3 && (
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <TrendingUp className="h-4 w-4 text-white/60" />
                              <span className="text-xs text-white/60 font-medium">Trending</span>
                            </div>
                          )}
                        </div>
                        <div className="text-right flex-shrink-0 min-w-0">
                          <div className="text-xl md:text-2xl font-bold text-white mb-1 truncate" data-testid={`text-upvotes-${product.id}`}>
                            ${product.upvotes.toLocaleString()}
                          </div>
                          <div className="text-[10px] text-white/50 uppercase tracking-wider">Dollars</div>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 mb-4 min-w-0 w-full">
                        <h4 className="font-bold text-base md:text-lg mb-2 text-white line-clamp-2 break-words" data-testid={`text-product-name-${product.id}`}>
                          {product.name}
                        </h4>
                        <p className="text-xs text-white/50 uppercase tracking-wider mb-3 truncate">
                          {product.category}
                        </p>
                        <p className="text-sm text-white/60 truncate">
                          by {product.author}
                        </p>
                      </div>

                      {/* Action Button */}
                      {hasRealProducts ? (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            className="w-full bg-gradient-to-r from-white/10 to-white/5 text-white rounded-xl h-11 font-medium border border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300"
                      onClick={() => upvoteMutation.mutate(product.id)}
                      disabled={upvoteMutation.isPending}
                      data-testid={`button-upvote-${product.id}`}
                    >
                            <span className="flex items-center justify-center gap-2">
                      <Zap className="h-4 w-4" />
                              Vote with Dollars
                            </span>
                    </Button>
                        </motion.div>
                      ) : (
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button
                            className="w-full bg-gradient-to-r from-white/10 to-white/5 text-white rounded-xl h-11 font-medium border border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300"
                            onClick={() => navigate("/leaderboard")}
                          >
                            <span className="flex items-center justify-center gap-2">
                              <ExternalLink className="h-4 w-4" />
                              View Product
                            </span>
                          </Button>
                        </motion.div>
                      )}
                  </div>
                </div>
                </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center py-16"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-white/10 to-white/5 mb-6 border border-white/10">
                  <Trophy className="h-10 w-10 text-white/40" />
            </div>
                <h3 className="text-2xl font-bold text-white mb-3">No products yet</h3>
                <p className="text-white/60 mb-6">Be the first to launch your product on the leaderboard!</p>
                <Button
                  className="bg-gradient-to-r from-white to-white/90 text-black rounded-full h-12 px-8 font-bold shadow-lg shadow-white/20 hover:shadow-white/30 transition-all"
                  onClick={() => navigate("/leaderboard")}
                >
                  Launch Your Product
                </Button>
              </motion.div>
            )}

            {/* Show More Products Link */}
            {displayProducts.length > 7 && (
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="text-center mt-12"
              >
                <Button
                  variant="ghost"
                  className="text-white/60 hover:text-white hover:bg-white/5 rounded-full px-8 py-6"
                  onClick={() => navigate("/leaderboard")}
                >
                  <span className="flex items-center gap-2">
                    View All {displayProducts.length} Products
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Button>
              </motion.div>
            )}
          </div>
        </motion.section>

        <motion.section 
          className="py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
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
          className="py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionVariants}
        >
          <div className="max-w-[1040px] mx-auto px-6">
            <div className="max-w-6xl mx-auto relative">
              {/* Background Gradient Container */}
              <div className="relative bg-gradient-to-br from-black via-gray-900 to-black rounded-[3rem] overflow-hidden p-1">
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-white/5 to-transparent opacity-50"></div>
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-br from-white/20 to-transparent blur-3xl rounded-full"></div>
                <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-white/15 to-transparent blur-3xl rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, transparent 70%)' }}></div>
                
                <div className="relative bg-black/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-16 lg:p-24">
                  {/* Header Section */}
                  <div className="text-center mb-12 relative z-10">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-gradient-to-r from-white/10 to-white/5 rounded-full relative z-10 backdrop-blur-sm"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/20 to-white/10 flex items-center justify-center">
                        <Trophy className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-[11px] font-bold tracking-widest uppercase text-white/90">Leaderboard</span>
                    </motion.div>
                    
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1, duration: 0.5 }}
                      className="text-5xl lg:text-8xl font-bold tracking-tighter mb-6 leading-none text-white relative z-10"
                    >
                      Join the <br className="hidden md:block" /> Leaderboard
                    </motion.h2>
                    
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="text-xl text-white/70 mb-3 font-light max-w-2xl mx-auto leading-relaxed relative z-10"
                    >
                      Launch your product, get community feedback, and compete for the top spot.
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25, duration: 0.5 }}
                      className="text-base text-white/50 mb-12 font-light max-w-xl mx-auto relative z-10"
                    >
                      Vote with sats, share feedback, and watch your product climb the ranks.
                    </motion.p>
                  </div>

                  {/* Stats Cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 relative z-10"
                  >
                    {[
                      { icon: Trophy, label: "Top Products", value: "50+", color: "from-yellow-500/20 to-yellow-600/10" },
                      { icon: TrendingUp, label: "Active Builders", value: "200+", color: "from-blue-500/20 to-blue-600/10" },
                      { icon: Star, label: "Total Votes", value: "1.2K+", color: "from-purple-500/20 to-purple-600/10" }
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="relative group"
                      >
                        <div className={`bg-gradient-to-br ${stat.color} backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300`}>
                          <div className="flex items-center gap-4 mb-3">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center border border-white/10`}>
                              <stat.icon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                              <div className="text-xs text-white/60 font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* CTA Buttons */}
                  <motion.div 
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        size="lg" 
                        className="group bg-gradient-to-r from-white to-white/90 text-black rounded-full h-14 px-10 text-sm font-bold tracking-wide shadow-2xl shadow-white/20 hover:shadow-white/30 transition-all duration-300" 
                        data-testid="button-explore-leaderboard"
                        onClick={() => navigate("/leaderboard")}
                      >
                        <span className="flex items-center gap-2">
                  Explore Leaderboard
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        size="lg" 
                        variant="outline"
                        className="bg-white/5 text-white rounded-full h-14 px-10 text-sm font-bold tracking-wide border-2 border-white/20 hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all duration-300"
                        onClick={() => navigate("/leaderboard")}
                      >
                        <span className="flex items-center gap-2">
                          Launch Your Product
                          <Zap className="h-4 w-4" />
                        </span>
                      </Button>
                    </motion.div>
                  </motion.div>
            </div>
          </div>
            </div>
          </div>
        </motion.section>
      </main>
      <footer className="border-t border-[hsl(215_30%_12%)] bg-[hsl(215_20%_6%/0.3)]">
        <div className="max-w-[1040px] mx-auto px-6 py-16">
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-black text-white max-w-2xl backdrop-blur-xl shadow-2xl p-10">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <DialogHeader>
              <div className="flex items-start justify-between mb-8">
                <div className="flex-1">
                  <div className="text-xs text-white/40 uppercase tracking-widest mb-3 font-medium">
                    Question {currentQuestion} of 3
                  </div>
                  <DialogTitle className="text-3xl font-bold text-white mb-0 leading-tight tracking-tight">
                    {currentQuestion === 1 && "What stage are you currently in?"}
                    {currentQuestion === 2 && "What is your biggest problem you face right now while creating an AI product?"}
                    {currentQuestion === 3 && "What best describes your build intensity?"}
                  </DialogTitle>
                </div>
                <div className="relative w-20 h-20 ml-6 flex-shrink-0">
                  <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="8"
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="none"
                      stroke="white"
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: currentQuestion / 3 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      strokeDasharray={`${2 * Math.PI * 45}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{currentQuestion}</span>
                  </div>
                </div>
              </div>
            </DialogHeader>
            
            <div className="space-y-4 mb-10">
              {currentQuestion === 1 && (
                <>
                  {["Idea stage (0–1 prototype)", "MVP built, iterating", "Generating revenue", "Scaling (>$5k MRR / funded)"].map((option, index) => (
                    <motion.button
                      key={option}
                      onClick={() => handleQuestionSelect(option)}
                      className={`w-full text-left px-8 py-6 rounded-2xl transition-all duration-300 relative overflow-hidden group ${
                        question1 === option
                          ? "bg-white text-black shadow-2xl shadow-white/30"
                          : "bg-gray-900/50 text-white/80 hover:bg-gray-800/70 hover:text-white backdrop-blur-sm"
                      }`}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                          question1 === option
                            ? "bg-black text-white"
                            : "bg-white/10 text-white/40 group-hover:bg-white/20"
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className={`flex-1 font-medium text-base ${question1 === option ? "text-black" : "text-white"}`}>
                          {option}
                        </span>
                        {question1 === option && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className="flex-shrink-0 w-6 h-6 rounded-full bg-black flex items-center justify-center"
                          >
                            <span className="text-white text-sm">✓</span>
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </>
              )}
              {currentQuestion === 2 && (
                <>
                  {["Finding collaborators", "Clarity on product direction", "Capital / funding", "Distribution / growth"].map((option, index) => (
                    <motion.button
                      key={option}
                      onClick={() => handleQuestionSelect(option)}
                      className={`w-full text-left px-8 py-6 rounded-2xl transition-all duration-300 relative overflow-hidden group ${
                        question2 === option
                          ? "bg-white text-black shadow-2xl shadow-white/30"
                          : "bg-gray-900/50 text-white/80 hover:bg-gray-800/70 hover:text-white backdrop-blur-sm"
                      }`}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                          question2 === option
                            ? "bg-black text-white"
                            : "bg-white/10 text-white/40 group-hover:bg-white/20"
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className={`flex-1 font-medium text-base ${question2 === option ? "text-black" : "text-white"}`}>
                          {option}
                        </span>
                        {question2 === option && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className="flex-shrink-0 w-6 h-6 rounded-full bg-black flex items-center justify-center"
                          >
                            <span className="text-white text-sm">✓</span>
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </>
              )}
              {currentQuestion === 3 && (
                <>
                  {["Building occasionally", "Shipping monthly", "Shipping weekly", "Shipping daily / full-time"].map((option, index) => (
                    <motion.button
                      key={option}
                      onClick={() => handleQuestionSelect(option)}
                      className={`w-full text-left px-8 py-6 rounded-2xl transition-all duration-300 relative overflow-hidden group ${
                        question3 === option
                          ? "bg-white text-black shadow-2xl shadow-white/30"
                          : "bg-gray-900/50 text-white/80 hover:bg-gray-800/70 hover:text-white backdrop-blur-sm"
                      }`}
                      whileHover={{ scale: 1.01, x: 4 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold transition-all ${
                          question3 === option
                            ? "bg-black text-white"
                            : "bg-white/10 text-white/40 group-hover:bg-white/20"
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className={`flex-1 font-medium text-base ${question3 === option ? "text-black" : "text-white"}`}>
                          {option}
                        </span>
                        {question3 === option && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 200 }}
                            className="flex-shrink-0 w-6 h-6 rounded-full bg-black flex items-center justify-center"
                          >
                            <span className="text-white text-sm">✓</span>
                          </motion.div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </>
              )}
            </div>

            <div className="flex gap-3 justify-start items-center pt-8 border-t border-white/10">
              <Button
                variant="ghost"
                onClick={handleSkipDialog}
                className="text-white/40 hover:text-white/80 hover:bg-white/5 px-8 py-3 rounded-xl transition-all duration-200 text-sm font-medium tracking-wide"
              >
                Skip
              </Button>
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Centered Success Message */}
      {showSuccess && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="pointer-events-auto bg-black rounded-3xl p-12 max-w-lg mx-4 shadow-2xl backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
              className="w-24 h-24 mx-auto mb-8 bg-white rounded-full flex items-center justify-center shadow-2xl"
            >
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="w-12 h-12 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </motion.svg>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl font-bold text-white text-center mb-4 tracking-tight"
            >
              You're on the list!
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white/50 text-center text-lg leading-relaxed"
            >
              We'll notify you when Matrix Stack launches.
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
