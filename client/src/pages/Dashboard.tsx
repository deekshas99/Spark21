import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import {
  Zap, ArrowLeft, TrendingUp, Target, Clock, FileText, Search,
  ChevronRight, Trophy, Users, Activity, BarChart3, Layers,
  CheckCircle2, Circle, ArrowUpRight, Home as HomeIcon,
  FolderOpen, BookOpen, Menu, X
} from "lucide-react";
import type { Product } from "@shared/schema";

const PixelIcon = ({ type, className = "" }: { type: "lightning" | "rocket" | "trophy" | "code" | "chart"; className?: string }) => {
  const icons: Record<string, string> = {
    lightning: "M6 1V5H3V7H6V9H4V11H6V15H8V11H11V9H8V7H10V5H8V1H6Z",
    rocket: "M7 1H9V3H11V5H13V7H15V9H13V11H11V13H9V15H7V13H5V11H3V9H1V7H3V5H5V3H7V1ZM7 5V7H5V9H7V11H9V9H11V7H9V5H7Z",
    trophy: "M4 1H12V3H14V5H14V7H12V9H10V11H10V13H12V15H4V13H6V11H6V9H4V7H2V5H2V3H4V1ZM6 3V7H10V3H6Z",
    code: "M5 3L3 5V7L5 9V7H7V5H5V3ZM11 3V5H9V7H11V9L13 7V5L11 3ZM7 11H9V13H7V11Z",
    chart: "M2 13V15H14V13H2ZM2 7H4V12H2V7ZM6 9H8V12H6V9ZM10 5H12V12H10V5ZM6 3H8V5H6V3Z",
  };
  return (
    <svg viewBox="0 0 16 16" className={`pixel-icon ${className}`} fill="currentColor">
      <path d={icons[type]} />
    </svg>
  );
};

const milestones = [
  { phase: "Phase 1", title: "Foundation", progress: 100, tasks: ["Schema Design", "Auth Setup", "Base UI"], status: "complete" },
  { phase: "Phase 2", title: "Core Features", progress: 100, tasks: ["Workflows Engine", "Doc Guides", "API Layer"], status: "complete" },
  { phase: "Phase 3", title: "Lightning Integration", progress: 68, tasks: ["APK Builder", "Sats Wallet", "Node Config"], status: "active" },
  { phase: "Phase 4", title: "Public Launch", progress: 0, tasks: ["Community Beta", "Leaderboard", "Marketing"], status: "locked" },
];

const recentActivity = [
  { action: "Deployed Lightning APK v0.3.1", time: "2 hours ago", type: "deploy" },
  { action: "Earned 1,250 sats from workflow completion", time: "5 hours ago", type: "sats" },
  { action: "Published RAG Pipeline guide", time: "1 day ago", type: "doc" },
  { action: "Reached Phase 3 milestone", time: "2 days ago", type: "milestone" },
  { action: "Connected Lightning node", time: "3 days ago", type: "deploy" },
];

const workflows = [
  { title: "From Idea to MVP in 7 Days", progress: 100, steps: 8, completed: 8, category: "Beginner", description: "Step-by-step guide to shipping your first AI product from scratch." },
  { title: "Integrating Lightning Payments", progress: 62, steps: 6, completed: 4, category: "Lightning", description: "Learn how to accept sats in your app using the Lightning Network." },
  { title: "Building & Deploying AI Agents", progress: 25, steps: 10, completed: 3, category: "Agents", description: "Crash course on creating autonomous AI agents that solve real problems." },
  { title: "Monetizing Your AI Tool", progress: 0, steps: 5, completed: 0, category: "Growth", description: "Strategies to go from side project to revenue-generating product." },
  { title: "Prompt Engineering Masterclass", progress: 0, steps: 7, completed: 0, category: "LLM", description: "Craft high-quality prompts that unlock the full potential of LLMs." },
];

const sidebarLinks = [
  { id: "dashboard", label: "Dashboard", icon: <Layers className="h-4 w-4" />, isExternal: false },
  { id: "my-projects", label: "My Projects", icon: <FolderOpen className="h-4 w-4" />, isExternal: false },
  { id: "workflows", label: "Workflows", icon: <FileText className="h-4 w-4" />, isExternal: false },
  { id: "blogs", label: "Blogs", icon: <BookOpen className="h-4 w-4" />, isExternal: false },
];

const myProjects = [
  { name: "Lightning Tip Bot", description: "Telegram bot for sending Lightning tips", status: "active" as const, progress: 45, satsEarned: 6800, phase: "Phase 2" },
  { name: "AI Image Classifier", description: "Custom image classification model with fine-tuning", status: "completed" as const, progress: 100, satsEarned: 24500, phase: "" },
  { name: "LN Payment Gateway", description: "Lightning Network payment integration API", status: "paused" as const, progress: 38, satsEarned: 4100, phase: "Phase 2" },
];

export default function Dashboard() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<"dashboard" | "my-projects" | "workflows">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalProgress = Math.round(milestones.reduce((sum, m) => sum + m.progress, 0) / milestones.length);

  const handleSidebarClick = (link: typeof sidebarLinks[0]) => {
    setSidebarOpen(false);
    if (link.id === "dashboard") {
      setActiveTab("dashboard");
    } else if (link.id === "my-projects") {
      setActiveTab("my-projects");
    } else if (link.id === "workflows") {
      setActiveTab("workflows");
    }
  };

  const getActiveId = () => activeTab;

  const SidebarContent = ({ onClose }: { onClose?: () => void }) => (
    <>
      <div className="p-6 pb-4 border-b border-white/[0.06]">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer" data-testid="sidebar-logo">
            <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
              <PixelIcon type="lightning" className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white">lightning.ai</span>
          </button>
          {onClose && (
            <button onClick={onClose} className="text-white/40 hover:text-white">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 pt-4 pb-2">
        <button
          onClick={() => { setSidebarOpen(false); navigate("/leaderboard"); }}
          data-testid="sidebar-leaderboard"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left bg-[hsl(215_60%_50%)] text-white font-bold text-sm tracking-wide"
        >
          <Trophy className="h-4 w-4" />
          <span>Leaderboard</span>
          <span className="ml-auto text-[8px] font-bold tracking-widest uppercase bg-[hsl(25_80%_50%/0.2)] text-[hsl(25_90%_60%)] px-1.5 py-0.5 rounded">HOT</span>
        </button>
      </div>

      <nav className="flex-1 p-4 pt-2 space-y-1 overflow-y-auto">
        {sidebarLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => handleSidebarClick(link)}
            data-testid={`sidebar-${link.id}`}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all text-sm ${
              getActiveId() === link.id
                ? "text-[hsl(215_70%_60%)] font-bold"
                : "text-white/40 hover:text-white/60"
            }`}
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/[0.06]">
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest px-3">Demo Mode</div>
      </div>
    </>
  );

  return (
    <div>
      <div className="fixed top-0 left-0 right-0 z-[60] w-full bg-[hsl(215_20%_14%)] border-b border-white/[0.06] px-6 py-2.5 flex items-center gap-3" data-testid="banner-demo">
        <div className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center">
          <Zap className="h-3 w-3 text-white/40" />
        </div>
        <span className="text-[12px] text-white/50 tracking-wide">Explore the Lightning AI Demo.</span>
        <button className="text-[12px] text-white/60 underline underline-offset-2 hover:text-white/80 transition-colors" onClick={() => navigate("/")} data-testid="link-join-waitlist-banner">Join waitlist</button>
      </div>
      <aside className="hidden lg:flex fixed left-0 top-[41px] bottom-0 w-60 z-50 flex-col border-r border-white/[0.06] bg-[hsl(220_25%_5%)] backdrop-blur-xl">
        <SidebarContent />
      </aside>
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 flex flex-col border-r border-white/[0.06] bg-[hsl(220_25%_5%)]">
            <SidebarContent onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}
      <div className="lg:ml-60 flex flex-col min-h-screen pt-[41px]">
        <header className="sticky top-[41px] z-40 border-b border-white/[0.06] bg-[hsl(220_25%_5%/0.8)] backdrop-blur-xl">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(true)} data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </button>
              <div className="lg:hidden flex items-center gap-2">
                <div className="w-7 h-7 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                  <PixelIcon type="lightning" className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-base tracking-tight text-white">Demo Dashboard</span>
              </div>
              <div className="hidden lg:flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[hsl(215_60%_50%)] flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-bold tracking-tight text-white">Demo User</span>
              </div>
            </div>
            <Button
              className="bg-white text-black hover:bg-white/90 rounded-full h-10 px-6 text-[11px] font-bold tracking-widest border-0"
              onClick={() => navigate("/")}
              data-testid="button-join-waitlist-header"
            >
              Join Waitlist
            </Button>
          </div>
        </header>

        <main className="flex-1 px-6 lg:px-8 py-8 section-radial">
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: "Overall Progress", value: `${totalProgress}%`, icon: <Target className="h-4 w-4" />, trend: "On Track", pixelIcon: false },
                  { label: "Sats Earned", value: "48,250", icon: null, trend: "+1,250 today", pixelIcon: true },
                  { label: "Workflows Done", value: "1 / 4", icon: <Layers className="h-4 w-4" />, trend: "3 in progress", pixelIcon: false },
                  { label: "Active Phase", value: "Phase 3", icon: <Activity className="h-4 w-4" />, trend: "Lightning", pixelIcon: false },
                ].map((stat, i) => (
                  <div key={i} className="p-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all" data-testid={`dashboard-stat-${i}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-white/50">
                        {stat.pixelIcon ? <PixelIcon type="lightning" className="h-4 w-4" /> : stat.icon}
                      </div>
                      <span className="text-[9px] font-bold tracking-widest uppercase text-white/50 bg-white/5 px-2 py-0.5 rounded-full">{stat.trend}</span>
                    </div>
                    <div className="text-3xl font-light tracking-tight text-white mb-1">{stat.value}</div>
                    <div className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-light tracking-tight">Milestone Progress</h3>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">4 Phases</span>
                  </div>
                  <div className="space-y-4">
                    {milestones.map((m, i) => (
                      <div key={i} className={`p-4 rounded-xl border transition-all ${
                        m.status === "active" ? "border-[hsl(215_60%_50%/0.3)] bg-[hsl(215_40%_15%/0.2)]" : "border-white/[0.06] bg-white/[0.02]"
                      }`} data-testid={`milestone-${i}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {m.status === "complete" ? (
                              <CheckCircle2 className="h-4 w-4 text-white/60" />
                            ) : m.status === "active" ? (
                              <Activity className="h-4 w-4 text-white/70" />
                            ) : (
                              <Circle className="h-4 w-4 text-white/20" />
                            )}
                            <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">{m.phase}</span>
                            <span className="font-normal text-sm">{m.title}</span>
                          </div>
                          <span className={`text-sm font-bold tracking-tight ${
                            m.progress === 100 ? "text-white/60" : m.progress > 0 ? "text-white" : "text-white/20"
                          }`}>{m.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              m.progress === 100 ? "bg-[hsl(25_80%_50%)]" : m.progress > 0 ? "bg-[hsl(215_60%_50%/0.6)]" : "bg-transparent"
                            }`}
                            style={{ width: `${m.progress}%` }}
                          />
                        </div>
                        <div className="flex gap-2">
                          {m.tasks.map((task, j) => (
                            <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-white/[0.05] rounded text-white/30">{task}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-light tracking-tight">Recent Activity</h3>
                    <Clock className="h-4 w-4 text-white/30" />
                  </div>
                  <div className="space-y-4">
                    {recentActivity.map((item, i) => (
                      <div key={i} className="flex gap-3 items-start" data-testid={`activity-${i}`}>
                        <div className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                          item.type === "sats" ? "bg-white/5 text-white/50" :
                          item.type === "deploy" ? "bg-white/5 text-white/50" :
                          item.type === "doc" ? "bg-white/5 text-white/50" :
                          "bg-white/5 text-white/50"
                        }`}>
                          {item.type === "sats" ? <PixelIcon type="lightning" className="h-3 w-3" /> :
                           item.type === "deploy" ? <ArrowUpRight className="h-3 w-3" /> :
                           item.type === "doc" ? <FileText className="h-3 w-3" /> :
                           <Trophy className="h-3 w-3" />}
                        </div>
                        <div>
                          <p className="text-sm text-white/80 leading-snug">{item.action}</p>
                          <p className="text-[10px] text-white/30 mt-0.5">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-light tracking-tight">Sats Rewards Summary</h3>
                  <BarChart3 className="h-4 w-4 text-white/30" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Workflow Completions", amount: "24,500" },
                    { label: "Guide Contributions", amount: "12,300" },
                    { label: "Community Upvotes", amount: "8,200" },
                    { label: "Milestone Bonuses", amount: "3,250" },
                  ].map((reward, i) => (
                    <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                      <div className="flex items-center gap-1 text-[hsl(25_90%_55%)] mb-2">
                        <PixelIcon type="lightning" className="h-3 w-3" />
                        <span className="text-lg font-light tracking-tight">{reward.amount}</span>
                      </div>
                      <div className="text-[10px] font-bold tracking-widest uppercase text-white/30">{reward.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "my-projects" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-light tracking-tight mb-1">My Projects</h2>
                  <p className="text-sm text-white/40">Your ongoing and completed builds.</p>
                </div>
                <Button className="bg-white text-black hover:bg-white/90 rounded-xl h-10 px-5 text-[11px] font-bold tracking-widest border-0" data-testid="button-start-new-project">
                  + Start New Project
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-white/5 border border-white/[0.08] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors"
                    data-testid="input-search-projects"
                  />
                </div>
                <div className="flex items-center gap-1">
                  {["All", "Active", "Completed", "Paused"].map((filter) => (
                    <button
                      key={filter}
                      className="px-3 py-2 rounded-lg text-[11px] font-bold tracking-widest uppercase text-white/40 hover:text-white/60 hover:bg-white/5 transition-colors"
                      data-testid={`filter-${filter.toLowerCase()}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myProjects.map((project, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all flex flex-col" data-testid={`project-card-${i}`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
                        project.status === "active" ? "bg-[hsl(215_60%_50%/0.15)] text-[hsl(215_70%_60%)]" :
                        project.status === "completed" ? "bg-[hsl(25_80%_50%/0.15)] text-[hsl(25_90%_60%)]" :
                        "bg-white/10 text-white/50"
                      }`}>
                        {project.status}
                      </span>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-white/50">{project.phase}</span>
                    </div>
                    <h4 className="text-lg font-light tracking-tight mb-1">{project.name}</h4>
                    <p className="text-xs text-white/40 mb-4 flex-1">{project.description}</p>
                    <div className="w-full h-1.5 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full rounded-full transition-all ${
                          project.progress === 100 ? "bg-[hsl(25_80%_50%)]" : "bg-[hsl(215_60%_50%/0.6)]"
                        }`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/30">{project.progress}% complete</span>
                      {project.status === "completed" && (
                        <div className="flex items-center gap-1 text-[hsl(25_90%_55%)]">
                          <PixelIcon type="lightning" className="h-3 w-3" />
                          <span className="text-xs font-bold">{project.satsEarned.toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "workflows" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-light tracking-tight mb-1">Workflows</h2>
                  <p className="text-sm text-white/40">Guides and crash courses to take your product from 0 to 1.</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                  <input
                    type="text"
                    placeholder="Search workflows..."
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-white/5 border border-white/[0.08] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors"
                    data-testid="input-search-workflows"
                  />
                </div>
                <div className="flex items-center gap-1">
                  {["All", "Beginner", "Lightning", "Agents", "LLM", "Growth"].map((filter) => (
                    <button
                      key={filter}
                      className="px-3 py-2 rounded-lg text-[11px] font-bold tracking-widest uppercase text-white/40 hover:text-white/60 hover:bg-white/5 transition-colors whitespace-nowrap"
                      data-testid={`filter-workflow-${filter.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {workflows.map((wf, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all" data-testid={`dashboard-workflow-${i}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-white/5 rounded text-white/50">{wf.category}</span>
                      {wf.progress === 100 ? (
                        <CheckCircle2 className="h-4 w-4 text-white/60" />
                      ) : wf.progress > 0 ? (
                        <Activity className="h-4 w-4 text-white/40" />
                      ) : (
                        <Circle className="h-4 w-4 text-white/20" />
                      )}
                    </div>
                    <h4 className="text-xl font-light tracking-tight mb-2">{wf.title}</h4>
                    <p className="text-xs text-white/35 mb-3">{wf.description}</p>
                    <div className="text-sm text-white/40 mb-4">{wf.completed} of {wf.steps} lessons completed</div>
                    <div className="w-full h-2 bg-white/[0.06] rounded-full overflow-hidden mb-4">
                      <div
                        className={`h-full rounded-full transition-all ${
                          wf.progress === 100 ? "bg-[hsl(25_80%_50%)]" : wf.progress > 0 ? "bg-[hsl(215_60%_50%/0.6)]" : "bg-transparent"
                        }`}
                        style={{ width: `${wf.progress}%` }}
                      />
                    </div>
                    <Button
                      className={`w-full rounded-xl h-10 text-[11px] font-bold tracking-widest uppercase ${
                        wf.progress === 100
                          ? "bg-[hsl(215_60%_50%)] text-white hover:bg-[hsl(215_60%_45%)]"
                          : "bg-white/5 border border-white/10 text-white hover:bg-white/10"
                      }`}
                      data-testid={`button-workflow-action-${i}`}
                    >
                      {wf.progress === 100 ? "Review" : wf.progress > 0 ? "Continue" : "Start"}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        <footer className="border-t border-white/[0.06] py-6 mt-auto pt-[5px] pb-[5px]">
          <div className="px-6 lg:px-8 flex items-center justify-between">
            <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Demo Mode · Data resets periodically</div>
            <Button variant="ghost" className="text-[10px] font-bold tracking-widest text-white/30 hover:text-[hsl(215_70%_60%)] rounded-full" onClick={() => navigate("/")} data-testid="button-footer-home">
              Back to Home
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
