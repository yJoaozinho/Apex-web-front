"use client";

import { useState } from "react";
import {
  Loader2,
  CheckCircle2,
  Calendar,
  Trophy,
  Zap,
} from "lucide-react";

export function TodayWorkout() {
  const [completing, setCompleting] = useState(false);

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

  // 🔹 plano fixo só pra UI
  const latestPlan = {
    title: "Hipertrofia Estratégica",
    feedback: {
      capabilities:
        "Foco em ganho de força e volume muscular com progressão controlada.",
    },
    workouts: [
      {
        day: "Segunda-feira",
        activity: "Peito e Tríceps",
        duration: "60min",
        intensity: "Alta",
        instructions: `1. Supino reto 4x10
2. Supino inclinado 3x12
3. Tríceps corda 3x15`,
      },
      {
        day: "Terça-feira",
        activity: "Costas",
        duration: "60min",
        intensity: "Alta",
        instructions: `1. Puxada alta 4x10
2. Remada curvada 3x12`,
      },
    ],
  };

  const todayWorkout =
    latestPlan.workouts.find((w) => w.day === currentDayName) ||
    latestPlan.workouts[0];

  const handleCompleteWorkout = async () => {
    setCompleting(true);

    // 🔹 simulação visual
    setTimeout(() => {
      alert("Treino concluído (simulação)");
      setCompleting(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col gap-6 md:gap-10">
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <div className="status-label mb-1">Hoje</div>
          <h1 className="text-3xl font-bold">
            Treino do Dia
          </h1>
        </div>

        <div className="flex gap-6">
          <div>
            <div className="status-label">Data</div>
            <div className="text-brand font-semibold">
              {currentDayName}
            </div>
          </div>

          <div>
            <div className="status-label">Plano</div>
            <div className="font-semibold">
              {latestPlan.title}
            </div>
          </div>
        </div>
      </header>

      {/* Card */}
      <section className="glass-card p-6 border-l-4 border-brand">
        {todayWorkout ? (
          <div className="flex flex-col gap-10">

            <div>
              <div className="flex items-center gap-2 mb-3">
                <Zap className="text-brand w-4 h-4" />
                <span className="status-label text-brand">
                  Atividade
                </span>
              </div>

              <h3 className="text-3xl font-bold mb-6">
                {todayWorkout.activity}
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-xl">
                  <div className="status-label">Duração</div>
                  <div className="text-xl font-bold">
                    {todayWorkout.duration}
                  </div>
                </div>

                <div className="p-4 bg-brand/10 rounded-xl">
                  <div className="status-label text-brand">
                    Intensidade
                  </div>
                  <div className="text-xl font-bold text-brand">
                    {todayWorkout.intensity}
                  </div>
                </div>
              </div>

              <button
                onClick={handleCompleteWorkout}
                disabled={completing}
                className="btn-primary w-full py-4 flex items-center justify-center gap-3"
              >
                {completing ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}

                {completing
                  ? "Salvando..."
                  : "Concluir Treino"}
              </button>
            </div>

            {/* Instruções */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4" />
                <span className="status-label">
                  Execução
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {todayWorkout.instructions
                  .split("\n")
                  .map((line, i) => (
                    <div
                      key={i}
                      className="p-3 border rounded-lg flex gap-3"
                    >
                      <span className="w-6 h-6 bg-brand/10 text-brand flex items-center justify-center rounded-full text-xs font-bold">
                        {i + 1}
                      </span>

                      <span className="text-sm">
                        {line.replace(/^(\d+[-.]\s*|-\s*)/, "")}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Feedback */}
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="status-label mb-2">
                Foco do ciclo
              </div>
              <p className="text-sm text-slate-500">
                {latestPlan.feedback.capabilities}
              </p>
            </div>

          </div>
        ) : (
          <div className="text-center py-16">
            <Trophy className="w-10 h-10 mx-auto text-slate-300 mb-4" />
            <p className="text-slate-400">
              Nenhum treino hoje
            </p>
          </div>
        )}
      </section>
    </div>
  );
}