"use client";

import {
  Activity as ActivityIcon,
  Calendar,
  TrendingUp,
  Plus,
} from "lucide-react";

export function Dashboard() {
  // 🔹 dados fixos só pra UI
  const profile = {
    displayName: "João Silva",
    sport: "Musculação",
    level: "Intermediário",
  };

  const activities = [
    { id: 1, type: "Treino A", duration: 60, perceivedExertion: 8 },
    { id: 2, type: "Cardio", duration: 30, perceivedExertion: 6 },
  ];

  const latestPlan = {
    title: "Hipertrofia 4x",
    workouts: [
      { day: "Segunda-feira", activity: "Peito e Tríceps", duration: "60min", intensity: "Alta" },
      { day: "Terça-feira", activity: "Costas", duration: "60min", intensity: "Alta" },
      { day: "Quarta-feira", activity: "Descanso", duration: "-", intensity: "-" },
      { day: "Quinta-feira", activity: "Perna", duration: "70min", intensity: "Alta" },
      { day: "Sexta-feira", activity: "Ombro", duration: "50min", intensity: "Média" },
      { day: "Sábado", activity: "Cardio", duration: "30min", intensity: "Leve" },
      { day: "Domingo", activity: "Descanso", duration: "-", intensity: "-" },
    ],
  };

  const daysOfWeek = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado",
  ];

  const currentDayName = daysOfWeek[new Date().getDay()];

  return (
    <div className="flex flex-col gap-8">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="status-label mb-1">Central de Comando</div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Olá, {profile.displayName.split(" ")[0]}
          </h1>
        </div>

        <div className="flex gap-6">
          <div className="text-right">
            <div className="status-label">Modalidade</div>
            <div className="font-semibold text-brand">
              {profile.sport}
            </div>
          </div>

          <div className="text-right">
            <div className="status-label">Status</div>
            <div className="flex items-center gap-1.5 font-semibold">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Ativo
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="glass-card p-6 border-l-4 border-brand">
          <div className="flex items-center gap-3 mb-4">
            <ActivityIcon className="text-brand w-4 h-4" />
            <span className="status-label">Volume</span>
          </div>
          <div className="text-3xl font-bold">
            {activities.length}
          </div>
          <div className="text-xs text-slate-400">
            Sessões
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-blue-500">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="text-blue-500 w-4 h-4" />
            <span className="status-label">Plano</span>
          </div>
          <div className="font-bold">
            {latestPlan.title}
          </div>
        </div>

        <div className="glass-card p-6 border-l-4 border-slate-900">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-4 h-4" />
            <span className="status-label">Nível</span>
          </div>
          <div className="text-2xl font-bold">
            {profile.level}
          </div>
        </div>
      </div>

      {/* Weekly */}
      <section className="glass-card p-6">
        <h2 className="text-sm font-bold mb-4">
          Visão Semanal
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
          {latestPlan.workouts.map((w, idx) => (
            <div
              key={idx}
              className={`p-3 border rounded-lg ${
                w.day === currentDayName
                  ? "border-brand bg-brand/10"
                  : "border-slate-200"
              }`}
            >
              <div className="text-xs font-bold">
                {w.day.split("-")[0]}
              </div>

              <div className="text-sm mt-2">
                {w.activity}
              </div>

              <div className="text-xs text-slate-400 mt-1">
                {w.duration} • {w.intensity}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activities */}
      <section className="glass-card p-6">
        <div className="flex justify-between mb-4">
          <h2 className="text-sm font-bold">
            Atividades
          </h2>

          <button className="p-2 text-brand">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {activities.map((act) => (
            <div
              key={act.id}
              className="p-4 border rounded-lg"
            >
              <div className="text-xs font-bold">
                {act.type}
              </div>

              <div className="text-2xl font-bold text-brand">
                {act.duration}m
              </div>

              <div className="text-xs text-slate-400">
                RPE: {act.perceivedExertion}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}