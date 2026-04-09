"use client";

import {
  History as HistoryIcon,
  CheckCircle2,
} from "lucide-react";

export function History() {
  // 🔹 dados fixos só pra UI
  const completedWorkouts = [
    {
      id: "1",
      date: new Date(),
      workout: {
        activity: "Peito e Tríceps",
        duration: "60min",
        intensity: "Alta",
        instructions: `1. Supino reto 4x10
2. Supino inclinado 3x12
3. Tríceps corda 3x15`,
      },
    },
    {
      id: "2",
      date: new Date(Date.now() - 86400000),
      workout: {
        activity: "Costas",
        duration: "55min",
        intensity: "Média",
        instructions: `1. Puxada alta 4x10
2. Remada 3x12`,
      },
    },
  ];

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    });
  };

  return (
    <div className="flex flex-col gap-12">
      
      {/* Header */}
      <header>
        <div className="status-label mb-2">Histórico</div>
        <h1 className="text-4xl font-bold">
          Histórico de Performance
        </h1>
        <p className="text-slate-500 text-sm mt-2">
          Registros de treinos concluídos
        </p>
      </header>

      <div className="flex flex-col gap-4">
        
        {completedWorkouts.length === 0 ? (
          <div className="glass-card p-16 text-center border-dashed border-2">
            <HistoryIcon className="w-12 h-12 mx-auto mb-6 text-slate-300" />
            <h3 className="text-xl font-bold mb-2">
              Nenhum registro
            </h3>
            <p className="text-slate-400 text-sm">
              Complete seu primeiro treino
            </p>
          </div>
        ) : (
          completedWorkouts.map((cw) => (
            <div
              key={cw.id}
              className="glass-card p-8 border-l-4 border-brand"
            >
              
              <div className="flex flex-col md:flex-row justify-between gap-6">
                
                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-brand" />

                    <span className="status-label text-brand">
                      Concluído
                    </span>

                    <span className="text-xs text-slate-400">
                      {formatDate(cw.date)}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-4">
                    {cw.workout.activity}
                  </h3>

                  <div className="flex flex-col gap-2">
                    {cw.workout.instructions
                      .split("\n")
                      .map((line, i) => (
                        <div
                          key={i}
                          className="p-3 bg-slate-50 border rounded flex gap-3"
                        >
                          <span className="text-brand font-bold text-xs">
                            {String(i + 1).padStart(2, "0")}
                          </span>

                          <span className="text-sm text-slate-600">
                            {line.replace(/^(\d+[-.]\s*|-\s*)/, "")}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-col gap-4 min-w-[140px]">
                  <div className="p-4 border rounded">
                    <div className="status-label">Duração</div>
                    <div className="font-bold">
                      {cw.workout.duration}
                    </div>
                  </div>

                  <div className="p-4 border rounded">
                    <div className="status-label">Intensidade</div>
                    <div className="font-bold text-brand">
                      {cw.workout.intensity}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}