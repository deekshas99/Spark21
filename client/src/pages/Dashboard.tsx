import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import {
  Zap, ArrowLeft, TrendingUp, Target, Clock, FileText,
  ChevronRight, Trophy, Users, Activity, BarChart3, Layers,
  CheckCircle2, Circle, ArrowUpRight, Home as HomeIcon,
  FolderOpen, BookOpen, Menu, X
} from "lucide-react";
import type { Product } from "@shared/schema";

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
  { title: "RAG Pipeline Setup", progress: 100, steps: 12, completed: 12, category: "LLM" },
  { title: "Lightning APK Deploy", progress: 62, steps: 8, completed: 5, category: "Lightning" },
  { title: "Multi-Agent Orchestration", progress: 25, steps: 24, completed: 6, category: "Agents" },
  { title: "Fine-Tuning Pipeline", progress: 0, steps: 16, completed: 0, category: "ML" },
];

const sidebarLinks = [
  { id: "dashboard", label: "Dashboard", icon: <Layers className="h-4 w-4" />, isExternal: false },
  { id: "my-projects", label: "My Projects", icon: <FolderOpen className="h-4 w-4" />, isExternal: false },
  { id: "workflows", label: "Workflows", icon: <FileText className="h-4 w-4" />, isExternal: false },
  { id: "docs", label: "Docs", icon: <BookOpen className="h-4 w-4" />, isExternal: false },
];

const myProjects = [
  { name: "RAG Knowledge Base", description: "AI-powered document search and retrieval system", status: "active" as const, progress: 72, satsEarned: 12400, phase: "Phase 3" },
  { name: "Lightning Tip Bot", description: "Telegram bot for sending Lightning tips", status: "active" as const, progress: 45, satsEarned: 6800, phase: "Phase 2" },
  { name: "AI Image Classifier", description: "Custom image classification model with fine-tuning", status: "completed" as const, progress: 100, satsEarned: 24500, phase: "Complete" },
  { name: "Multi-Agent Chat", description: "Orchestrated multi-agent conversation system", status: "active" as const, progress: 25, satsEarned: 3200, phase: "Phase 1" },
  { name: "Sentiment Analyzer", description: "Real-time social media sentiment analysis tool", status: "completed" as const, progress: 100, satsEarned: 18900, phase: "Complete" },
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
      <div className="p-6 pb-4 border-b border-[hsl(215_30%_12%)]">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer" data-testid="sidebar-logo">
            <div className="w-8 h-8 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
              <Zap className="h-5 w-5 text-white" />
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
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left btn-gradient text-white border border-[hsl(215_50%_30%/0.4)] font-bold text-sm tracking-wide"
        >
          <Trophy className="h-4 w-4" />
          <span>Leaderboard</span>
          <span className="ml-auto text-[8px] font-bold tracking-widest uppercase bg-white/15 text-white px-1.5 py-0.5 rounded">HOT</span>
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

      <div className="p-4 border-t border-[hsl(215_30%_12%)]">
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest px-3">Demo Mode</div>
      </div>
    </>
  );

  return (
    <div className="h-screen overflow-hidden flex">
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-60 z-50 flex-col border-r border-[hsl(215_30%_12%)] bg-[hsl(215_15%_4%)] backdrop-blur-xl">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-64 flex flex-col border-r border-[hsl(215_30%_12%)] bg-[hsl(215_15%_4%)]">
            <SidebarContent onClose={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-60 flex flex-col h-screen overflow-y-auto">
        <header className="sticky top-0 z-40 border-b border-[hsl(215_30%_12%)] bg-black/60 backdrop-blur-xl">
          <div className="px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(true)} data-testid="button-menu">
                <Menu className="h-5 w-5" />
              </button>
              <div className="lg:hidden flex items-center gap-2">
                <div className="w-7 h-7 bg-[hsl(215_60%_50%)] flex items-center justify-center rounded-lg">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-base tracking-tight text-white">Demo Dashboard</span>
              </div>
              <span className="hidden lg:block text-sm font-bold tracking-tight text-white">Demo Dashboard</span>
            </div>
            <Button
              className="btn-gradient text-white rounded-full h-10 px-6 text-[11px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]"
              onClick={() => navigate("/")}
              data-testid="button-join-waitlist-header"
            >
              Join Waitlist
            </Button>
          </div>
        </header>

        <main className="flex-grow px-6 lg:px-8 py-8">
          {activeTab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: "Overall Progress", value: `${totalProgress}%`, icon: <Target className="h-4 w-4" />, trend: "On Track" },
                  { label: "Sats Earned", value: "48,250", icon: <Zap className="h-4 w-4" />, trend: "+1,250 today" },
                  { label: "Workflows Done", value: "1 / 4", icon: <Layers className="h-4 w-4" />, trend: "3 in progress" },
                  { label: "Active Phase", value: "Phase 3", icon: <Activity className="h-4 w-4" />, trend: "Lightning" },
                ].map((stat, i) => (
                  <div key={i} className="p-5 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.5)] hover:bg-[hsl(215_25%_10%/0.6)] transition-all" data-testid={`dashboard-stat-${i}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-[hsl(215_60%_50%)]">{stat.icon}</div>
                      <span className="text-[9px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)] bg-[hsl(215_30%_15%/0.6)] px-2 py-0.5 rounded-full">{stat.trend}</span>
                    </div>
                    <div className="text-3xl font-bold tracking-tighter text-white mb-1">{stat.value}</div>
                    <div className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold tracking-tight">Milestone Progress</h3>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">4 Phases</span>
                  </div>
                  <div className="space-y-4">
                    {milestones.map((m, i) => (
                      <div key={i} className={`p-4 rounded-xl border transition-all ${
                        m.status === "active" ? "border-[hsl(215_60%_50%/0.4)] bg-[hsl(215_40%_15%/0.3)]" : "border-[hsl(215_30%_12%)] bg-[hsl(215_20%_5%/0.3)]"
                      }`} data-testid={`milestone-${i}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {m.status === "complete" ? (
                              <CheckCircle2 className="h-4 w-4 text-[hsl(215_70%_60%)]" />
                            ) : m.status === "active" ? (
                              <Activity className="h-4 w-4 text-[hsl(215_60%_50%)]" />
                            ) : (
                              <Circle className="h-4 w-4 text-white/20" />
                            )}
                            <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">{m.phase}</span>
                            <span className="font-bold text-sm">{m.title}</span>
                          </div>
                          <span className={`text-sm font-bold tracking-tight ${
                            m.progress === 100 ? "text-[hsl(215_70%_60%)]" : m.progress > 0 ? "text-white" : "text-white/20"
                          }`}>{m.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[hsl(215_20%_10%)] rounded-full overflow-hidden mb-3">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              m.progress === 100 ? "bg-[hsl(215_60%_50%)]" : m.progress > 0 ? "bg-[hsl(215_60%_50%/0.6)]" : "bg-transparent"
                            }`}
                            style={{ width: `${m.progress}%` }}
                          />
                        </div>
                        <div className="flex gap-2">
                          {m.tasks.map((task, j) => (
                            <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-[hsl(215_30%_15%/0.5)] rounded text-white/30">{task}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold tracking-tight">Recent Activity</h3>
                    <Clock className="h-4 w-4 text-[hsl(215_60%_50%/0.5)]" />
                  </div>
                  <div className="space-y-4">
                    {recentActivity.map((item, i) => (
                      <div key={i} className="flex gap-3 items-start" data-testid={`activity-${i}`}>
                        <div className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                          item.type === "sats" ? "bg-[hsl(215_50%_40%/0.2)] text-[hsl(215_70%_70%)]" :
                          item.type === "deploy" ? "bg-[hsl(215_60%_50%/0.15)] text-[hsl(215_70%_60%)]" :
                          item.type === "doc" ? "bg-[hsl(215_40%_35%/0.2)] text-[hsl(215_60%_65%)]" :
                          "bg-[hsl(215_50%_40%/0.15)] text-[hsl(215_70%_60%)]"
                        }`}>
                          {item.type === "sats" ? <Zap className="h-3 w-3" /> :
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

              <div className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold tracking-tight">Sats Rewards Summary</h3>
                  <BarChart3 className="h-4 w-4 text-[hsl(215_60%_50%/0.5)]" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Workflow Completions", amount: "24,500" },
                    { label: "Guide Contributions", amount: "12,300" },
                    { label: "Community Upvotes", amount: "8,200" },
                    { label: "Milestone Bonuses", amount: "3,250" },
                  ].map((reward, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[hsl(215_20%_8%/0.5)] border border-[hsl(215_30%_15%)]">
                      <div className="flex items-center gap-1 text-[hsl(215_70%_60%)] mb-2">
                        <Zap className="h-3 w-3" />
                        <span className="text-lg font-bold tracking-tight">{reward.amount}</span>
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
                  <h2 className="text-3xl font-bold tracking-tight mb-1">My Projects</h2>
                  <p className="text-sm text-white/40">Your ongoing and completed builds.</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <span className="text-[hsl(215_70%_60%)] font-bold">{myProjects.filter(p => p.status === "active").length}</span> active
                    <span className="mx-1">·</span>
                    <span className="text-white font-bold">{myProjects.filter(p => p.status === "completed").length}</span> completed
                    <span className="mx-1">·</span>
                    <span className="text-white/40 font-bold">{myProjects.filter(p => p.status === "paused").length}</span> paused
                  </div>
                  <Button className="btn-gradient text-white rounded-xl h-10 px-5 text-[11px] font-bold tracking-widest border border-[hsl(215_50%_30%/0.4)]" data-testid="button-start-new-project">
                    + Start New Project
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myProjects.map((project, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)] hover:bg-[hsl(215_25%_10%/0.4)] transition-all flex flex-col" data-testid={`project-card-${i}`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full ${
                        project.status === "active" ? "bg-[hsl(215_60%_50%/0.15)] text-[hsl(215_70%_60%)]" :
                        project.status === "completed" ? "bg-[hsl(140_50%_40%/0.15)] text-[hsl(140_60%_60%)]" :
                        "bg-[hsl(40_60%_50%/0.15)] text-[hsl(40_70%_60%)]"
                      }`}>
                        {project.status}
                      </span>
                      <span className="text-[10px] font-bold tracking-widest uppercase text-[hsl(215_70%_60%)]">{project.phase}</span>
                    </div>
                    <h4 className="text-lg font-bold tracking-tight mb-1">{project.name}</h4>
                    <p className="text-xs text-white/40 mb-4 flex-1">{project.description}</p>
                    <div className="w-full h-1.5 bg-[hsl(215_20%_10%)] rounded-full overflow-hidden mb-3">
                      <div
                        className={`h-full rounded-full transition-all ${
                          project.progress === 100 ? "bg-[hsl(140_50%_45%)]" : "bg-[hsl(215_60%_50%/0.6)]"
                        }`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/30">{project.progress}% complete</span>
                      <div className="flex items-center gap-1 text-[hsl(215_70%_60%)]">
                        <Zap className="h-3 w-3" />
                        <span className="text-xs font-bold">{project.satsEarned.toLocaleString()}</span>
                      </div>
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
                  <h2 className="text-3xl font-bold tracking-tight mb-1">Workflows</h2>
                  <p className="text-sm text-white/40">Track and manage your AI development blueprints.</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <span className="text-[hsl(215_70%_60%)] font-bold">1</span> completed
                  <span className="mx-1">·</span>
                  <span className="text-white font-bold">2</span> in progress
                  <span className="mx-1">·</span>
                  <span className="text-white font-bold">1</span> not started
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {workflows.map((wf, i) => (
                  <div key={i} className="p-6 rounded-2xl border border-[hsl(215_30%_15%)] bg-[hsl(215_20%_6%/0.3)] hover:bg-[hsl(215_25%_10%/0.4)] transition-all" data-testid={`dashboard-workflow-${i}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-[hsl(215_30%_15%/0.6)] rounded text-[hsl(215_70%_60%)]">{wf.category}</span>
                      {wf.progress === 100 ? (
                        <CheckCircle2 className="h-4 w-4 text-[hsl(215_70%_60%)]" />
                      ) : wf.progress > 0 ? (
                        <Activity className="h-4 w-4 text-[hsl(215_60%_50%/0.6)]" />
                      ) : (
                        <Circle className="h-4 w-4 text-white/20" />
                      )}
                    </div>
                    <h4 className="text-xl font-bold tracking-tight mb-2">{wf.title}</h4>
                    <div className="text-sm text-white/40 mb-4">{wf.completed} of {wf.steps} steps completed</div>
                    <div className="w-full h-2 bg-[hsl(215_20%_10%)] rounded-full overflow-hidden mb-4">
                      <div
                        className={`h-full rounded-full transition-all ${
                          wf.progress === 100 ? "bg-[hsl(215_60%_50%)]" : wf.progress > 0 ? "bg-[hsl(215_60%_50%/0.5)]" : "bg-transparent"
                        }`}
                        style={{ width: `${wf.progress}%` }}
                      />
                    </div>
                    <Button
                      className={`w-full rounded-xl h-10 text-[11px] font-bold tracking-widest uppercase ${
                        wf.progress === 100
                          ? "btn-gradient text-white border border-[hsl(215_50%_30%/0.3)]"
                          : "btn-gradient-subtle text-white border border-[hsl(215_40%_20%/0.3)]"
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

        <footer className="border-t border-[hsl(215_30%_12%)] py-6 mt-auto">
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
