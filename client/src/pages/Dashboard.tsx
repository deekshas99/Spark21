import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useLocation } from "wouter";
import {
  Zap, ArrowLeft, TrendingUp, Target, Clock, FileText,
  ChevronRight, Trophy, Users, Activity, BarChart3, Layers,
  CheckCircle2, Circle, ArrowUpRight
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

export default function Dashboard() {
  const [, navigate] = useLocation();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<"overview" | "workflows" | "leaderboard">("overview");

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

  const totalProgress = Math.round(milestones.reduce((sum, m) => sum + m.progress, 0) / milestones.length);

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-white/5 sticky top-0 z-50 bg-black/60 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              className="rounded-full text-white/60 hover:text-white hover:bg-white/5 gap-2 px-3"
              onClick={() => navigate("/")}
              data-testid="button-back-home"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="text-xs font-bold tracking-widest uppercase">Back</span>
            </Button>
            <div className="h-6 w-px bg-white/10" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white flex items-center justify-center rounded-lg">
                <Zap className="h-4 w-4 text-black" />
              </div>
              <span className="font-bold text-sm tracking-tight text-white">Demo Dashboard</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white/5 rounded-full p-1">
            {(["overview", "workflows", "leaderboard"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest uppercase transition-all ${
                  activeTab === tab ? "bg-white text-black" : "text-white/50 hover:text-white"
                }`}
                data-testid={`tab-${tab}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="flex-grow container mx-auto px-6 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Overall Progress", value: `${totalProgress}%`, icon: <Target className="h-4 w-4" />, trend: "On Track" },
                { label: "Sats Earned", value: "48,250", icon: <Zap className="h-4 w-4" />, trend: "+1,250 today" },
                { label: "Workflows Done", value: "1 / 4", icon: <Layers className="h-4 w-4" />, trend: "3 in progress" },
                { label: "Active Phase", value: "Phase 3", icon: <Activity className="h-4 w-4" />, trend: "Lightning" },
              ].map((stat, i) => (
                <div key={i} className="p-5 rounded-2xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.05] transition-all" data-testid={`dashboard-stat-${i}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-white/40">{stat.icon}</div>
                    <span className="text-[9px] font-bold tracking-widest uppercase text-white/30 bg-white/5 px-2 py-0.5 rounded-full">{stat.trend}</span>
                  </div>
                  <div className="text-3xl font-bold tracking-tighter text-white mb-1">{stat.value}</div>
                  <div className="text-[10px] font-bold tracking-[0.3em] text-white/30 uppercase">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold tracking-tight">Milestone Progress</h3>
                  <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">4 Phases</span>
                </div>
                <div className="space-y-4">
                  {milestones.map((m, i) => (
                    <div key={i} className={`p-4 rounded-xl border transition-all ${
                      m.status === "active" ? "border-white/20 bg-white/[0.05]" : "border-white/5 bg-white/[0.01]"
                    }`} data-testid={`milestone-${i}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {m.status === "complete" ? (
                            <CheckCircle2 className="h-4 w-4 text-green-400" />
                          ) : m.status === "active" ? (
                            <Activity className="h-4 w-4 text-white" />
                          ) : (
                            <Circle className="h-4 w-4 text-white/20" />
                          )}
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white/40">{m.phase}</span>
                          <span className="font-bold text-sm">{m.title}</span>
                        </div>
                        <span className={`text-sm font-bold tracking-tight ${
                          m.progress === 100 ? "text-green-400" : m.progress > 0 ? "text-white" : "text-white/20"
                        }`}>{m.progress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-3">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            m.progress === 100 ? "bg-green-400/60" : m.progress > 0 ? "bg-white/40" : "bg-transparent"
                          }`}
                          style={{ width: `${m.progress}%` }}
                        />
                      </div>
                      <div className="flex gap-2">
                        {m.tasks.map((task, j) => (
                          <span key={j} className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-white/5 rounded text-white/30">{task}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold tracking-tight">Recent Activity</h3>
                  <Clock className="h-4 w-4 text-white/30" />
                </div>
                <div className="space-y-4">
                  {recentActivity.map((item, i) => (
                    <div key={i} className="flex gap-3 items-start" data-testid={`activity-${i}`}>
                      <div className={`mt-1 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        item.type === "sats" ? "bg-yellow-500/10 text-yellow-400" :
                        item.type === "deploy" ? "bg-blue-500/10 text-blue-400" :
                        item.type === "doc" ? "bg-purple-500/10 text-purple-400" :
                        "bg-green-500/10 text-green-400"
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

            <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold tracking-tight">Sats Rewards Summary</h3>
                <BarChart3 className="h-4 w-4 text-white/30" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Workflow Completions", amount: "24,500" },
                  { label: "Guide Contributions", amount: "12,300" },
                  { label: "Community Upvotes", amount: "8,200" },
                  { label: "Milestone Bonuses", amount: "3,250" },
                ].map((reward, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.03] border border-white/5">
                    <div className="flex items-center gap-1 text-yellow-400 mb-2">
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

        {activeTab === "workflows" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-1">Workflows</h2>
                <p className="text-sm text-white/40">Track and manage your AI development blueprints.</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/40">
                <span className="text-white font-bold">1</span> completed
                <span className="mx-1">·</span>
                <span className="text-white font-bold">2</span> in progress
                <span className="mx-1">·</span>
                <span className="text-white font-bold">1</span> not started
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workflows.map((wf, i) => (
                <div key={i} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all" data-testid={`dashboard-workflow-${i}`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 bg-white/5 rounded text-white/40">{wf.category}</span>
                    {wf.progress === 100 ? (
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                    ) : wf.progress > 0 ? (
                      <Activity className="h-4 w-4 text-white/40" />
                    ) : (
                      <Circle className="h-4 w-4 text-white/20" />
                    )}
                  </div>
                  <h4 className="text-xl font-bold tracking-tight mb-2">{wf.title}</h4>
                  <div className="text-sm text-white/40 mb-4">{wf.completed} of {wf.steps} steps completed</div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-4">
                    <div
                      className={`h-full rounded-full transition-all ${
                        wf.progress === 100 ? "bg-green-400/60" : wf.progress > 0 ? "bg-white/30" : "bg-transparent"
                      }`}
                      style={{ width: `${wf.progress}%` }}
                    />
                  </div>
                  <Button
                    className={`w-full rounded-xl h-10 text-[11px] font-bold tracking-widest uppercase ${
                      wf.progress === 100
                        ? "bg-green-400/10 text-green-400 hover:bg-green-400/20 border-none"
                        : "bg-white/5 hover:bg-white/10 text-white border-none"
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

        {activeTab === "leaderboard" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight mb-1">Community Leaderboard</h2>
                <p className="text-sm text-white/40">Top-ranked AI tools built by the community.</p>
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-white/30" />
                <span className="text-sm text-white/40">{products.length} products</span>
              </div>
            </div>
            <div className="space-y-3">
              {products.map((product, i) => (
                <div key={product.id} className="group flex items-center justify-between p-5 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all" data-testid={`leaderboard-product-${product.id}`}>
                  <div className="flex items-center gap-5">
                    <div className={`text-2xl font-bold w-8 text-center ${
                      i === 0 ? "text-yellow-400" : i === 1 ? "text-white/40" : i === 2 ? "text-amber-600" : "text-white/15"
                    }`}>{i + 1}</div>
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <TrendingUp className="h-4 w-4 text-white/30" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base" data-testid={`leaderboard-name-${product.id}`}>{product.name}</h4>
                      <p className="text-xs text-white/40">{product.category} · {product.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="text-right">
                      <div className="text-lg font-bold tracking-tighter flex items-center gap-1" data-testid={`leaderboard-upvotes-${product.id}`}>
                        <Zap className="h-3 w-3 text-yellow-400" />
                        {product.upvotes.toLocaleString()}
                      </div>
                      <div className="text-[9px] text-white/30 uppercase tracking-widest">Sats Voted</div>
                    </div>
                    <Button
                      variant="secondary"
                      className="rounded-full h-10 w-10 p-0 flex flex-col items-center justify-center group-hover:bg-white group-hover:text-black transition-colors"
                      onClick={() => upvoteMutation.mutate(product.id)}
                      disabled={upvoteMutation.isPending}
                      data-testid={`leaderboard-upvote-${product.id}`}
                    >
                      <ChevronRight className="h-4 w-4 rotate-[-90deg]" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 py-6 mt-auto">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Demo Mode · Data resets periodically</div>
          <Button variant="ghost" className="text-[10px] font-bold tracking-widest text-white/30 hover:text-white rounded-full" onClick={() => navigate("/")} data-testid="button-footer-home">
            Back to Home
          </Button>
        </div>
      </footer>
    </div>
  );
}
