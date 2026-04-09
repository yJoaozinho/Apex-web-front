"use client";

import { useState } from "react";
import { Layout } from "@/components/Layer"
import { Dashboard } from "@/components/Dashboard";
import { TrainingPlanGenerator } from "@/components/TrainingPlanGenerator";
import { ProfileSetup } from "@/components/ProfileSetup";
import { Chat } from "@/components/Chat";
import { History } from "@/components/History";
import { TodayWorkout } from "@/components/TodayWorkout";
import { Dumbbell, Loader2, LogIn } from "lucide-react";

export default function Home() {
  // 🔹 estados simulando fluxo (sem backend)
  const [isLogged, setIsLogged] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState(false);

  // 🔹 login fake só pra UI
  const handleSignIn = async () => {
    setLoading(true);

    setTimeout(() => {
      setIsLogged(true);
      setProfile({
        name: "João Silva",
        goal: "Hipertrofia",
      });
      setLoading(false);
    }, 1000);
  };

  // 🔹 loading inicial
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <div className="absolute inset-0 bg-brand/20 blur-3xl rounded-full animate-pulse" />
          <div className="relative w-20 h-20 bg-white rounded-2xl flex items-center justify-center border border-slate-100 shadow-xl">
            <Dumbbell className="w-10 h-10 text-brand animate-bounce" />
          </div>
        </div>

        <div className="flex items-center gap-3 text-slate-400 font-medium">
          <Loader2 className="w-4 h-4 animate-spin text-brand" />
          <span className="text-sm tracking-tight">Carregando interface...</span>
        </div>
      </div>
    );
  }

  // 🔹 tela de login
  if (!isLogged) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-md w-full glass-card p-10 md:p-14 bg-white text-center flex flex-col gap-10 relative z-10">
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-brand rounded-2xl flex items-center justify-center shadow-2xl shadow-brand/40">
              <Dumbbell className="text-white w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h1 className="text-5xl font-black tracking-tighter text-slate-900">
                APEX
              </h1>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">
                Performance Coach
              </p>
            </div>

            <p className="text-slate-500 text-sm leading-relaxed">
              O motor de treinamento de elite que utiliza ciência do esporte aplicada para maximizar seu potencial.
            </p>
          </div>

          <button
            onClick={handleSignIn}
            className="btn-primary w-full py-5 text-base flex items-center justify-center gap-3 shadow-xl shadow-brand/20"
          >
            <LogIn className="w-5 h-5" />
            <span>Inicializar Sistema</span>
          </button>
        </div>
      </div>
    );
  }

  // 🔹 se não tiver profile
  if (!profile && activeTab !== "goals") {
    return (
      <Layout activeTab="goals" setActiveTab={setActiveTab}>
        <ProfileSetup
          profile={null}
          onComplete={() => setActiveTab("dashboard")}
        />
      </Layout>
    );
  }

  // 🔹 app principal
  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "today" && <TodayWorkout />}
      {activeTab === "plans" && profile && (
        <TrainingPlanGenerator profile={profile} />
      )}
      {activeTab === "chat" && <Chat profile={profile} />}
      {activeTab === "goals" && (
        <ProfileSetup
          profile={profile}
          onComplete={() => setActiveTab("dashboard")}
        />
      )}
      {activeTab === "history" && <History />}
    </Layout>
  );
}