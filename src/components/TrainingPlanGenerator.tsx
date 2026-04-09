"use client";

import { useState, useEffect } from "react";
import {
  Sparkles,
  Loader2,
  CheckCircle2,
  Calendar,
  Plus,
  Target,
  Zap,
  TrendingUp,
  Info
} from "lucide-react";

interface UserProfile {
  uid?: string;
  sport: string;
}

interface TrainingPlan {
  title: string;
  description: string;
  durationWeeks: number;
  createdAt?: any;
  feedback?: {
    purpose: string;
    capabilities: string;
    evolution: string;
  };
  workouts: {
    day: string;
    activity: string;
    intensity: string;
    duration: string;
    instructions: string;
  }[];
}

interface CompletedWorkout {
  id: string;
  date?: any;
}

interface Props {
  profile: UserProfile;
}

export function TrainingPlanGenerator({ profile }: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<Partial<TrainingPlan> | null>(null);
  const [activePlan, setActivePlan] = useState<TrainingPlan | null>(null);
  const [history, setHistory] = useState<CompletedWorkout[]>([]);
  const [showGenerator, setShowGenerator] = useState(false);
  const [step, setStep] = useState<'initial' | 'interview' | 'review'>('initial');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");

  const daysOfWeek = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
  const currentDayName = daysOfWeek[new Date().getDay()];

  // 🔥 MOCK: carregar dados (futuro: API)
  useEffect(() => {
    setHistory([]);
    setActivePlan(null);
  }, []);

  // 🔥 MOCK: substitui IA
  const generateTrainingPlanMock = async (
    profile: UserProfile,
    history: CompletedWorkout[],
    answers: Record<string, string>
  ): Promise<TrainingPlan> => {
    await new Promise(r => setTimeout(r, 2000));

    return {
      title: `Plano de ${profile.sport}`,
      description: "Plano gerado com base no seu perfil, histórico e respostas.",
      durationWeeks: 4,
      feedback: {
        purpose: "Melhorar performance",
        capabilities: "Resistência e força",
        evolution: "Progressiva"
      },
      workouts: [
        {
          day: "Segunda-feira",
          activity: "Treino Base",
          intensity: "Moderado",
          duration: "45 min",
          instructions: "Execução controlada focando técnica."
        },
        {
          day: "Quarta-feira",
          activity: "Treino Intervalado",
          intensity: "Alta",
          duration: "30 min",
          instructions: "Séries intensas com descanso ativo."
        }
      ]
    };
  };

  // ✅ FUNÇÃO ORIGINAL (mantida)
  const getQuestions = () => {
    const sport = profile.sport?.toLowerCase() || "";

    const sportQuestions = [
      ...(sport.includes("corrida") ? [
        "Qual seu pace médio atual (min/km)?",
        "Qual sua maior distância percorrida nos últimos 30 dias?",
        "Você treina em asfalto, trilha ou esteira?",
        "Qual seu próximo objetivo (ex: completar 5km, baixar tempo nos 10km)?"
      ] : []),

      ...(sport.includes("ciclismo") || sport.includes("bike") ? [
        "Você usa medidor de potência (FTP)? Se sim, qual seu valor atual?",
        "Qual o tipo de sua bike (Speed, MTB, Urbana)?",
        "Prefere treinos de endurance longa ou explosão/subida?"
      ] : []),

      ...(sport.includes("musculação") || sport.includes("academia") ? [
        "Onde você treina (Academia completa, Box, Home Gym ou Peso do Corpo)?",
        "Quais equipamentos você tem acesso (Halteres, Barra, Máquinas, Kettlebell)?",
        "Qual seu foco principal (Hipertrofia, Força Pura, Condicionamento)?"
      ] : []),

      ...(sport.includes("crossfit") ? [
        "Qual seu nível de domínio dos movimentos ginásticos (Pull-up, Muscle-up)?",
        "Quais equipamentos você tem acesso (Box completo, Home Gym)?",
        "Qual seu foco principal (WODs, Força, Técnica)?"
      ] : []),

      ...(sport.includes("natação") ? [
        "Qual seu tempo médio para 100m?",
        "Treina em piscina (25m/50m) ou mar aberto?"
      ] : []),

      "Tem alguma lesão ou limitação física no momento?",
      "Como está seu nível de cansaço/recuperação nesta semana (1-10)?"
    ];

    return sportQuestions.length > 2
      ? sportQuestions
      : [
          "Qual seu nível de experiência atual no esporte?",
          "Quais equipamentos você tem disponível?",
          "Tem alguma lesão ou limitação física no momento?",
          "Como está seu nível de cansaço/recuperação nesta semana (1-10)?"
        ];
  };

  const questions = getQuestions();

  const handleGenerate = async () => {
    setLoading(true);
    setSuccess(false);
    try {
      const newPlan = await generateTrainingPlanMock(profile, history, answers);
      setGeneratedPlan(newPlan);
      setStep("review");
    } catch (error) {
      console.error(error);
      alert("Erro ao gerar plano.");
    } finally {
      setLoading(false);
    }
  };

  const handleNextQuestion = (answer: string) => {
    const currentQuestion = questions[currentQuestionIndex];
    setAnswers(prev => ({ ...prev, [currentQuestion]: answer }));

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleGenerate();
    }
  };

  const handleStartGenerator = () => {
    setShowGenerator(true);
    setStep("interview");
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleConfirm = async () => {
    if (!generatedPlan) return;

    setLoading(true);

    try {
      // 🔌 FUTURO: API
      // await fetch('/api/training-plans', { method: 'POST', body: JSON.stringify(generatedPlan) });

      setActivePlan({
        ...generatedPlan,
        createdAt: new Date()
      } as TrainingPlan);

      setSuccess(true);
      setGeneratedPlan(null);
      setShowGenerator(false);
      setStep("initial");
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar plano.");
    } finally {
      setLoading(false);
    }
  };

  const onAnswerSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const answer = currentAnswer.trim() || "Não informado";
    handleNextQuestion(answer);
    setCurrentAnswer("");
  };

  // ================= UI ORIGINAL =================

  if (!activePlan && !showGenerator) {
    return (
      <div className="text-center py-24 glass-card border-dashed border-2 border-light-border bg-white">
        <div className="w-20 h-20 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <Sparkles className="w-10 h-10 text-brand" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
          Pronto para o Próximo Nível?
        </h3>
        <button onClick={handleStartGenerator} className="btn-primary px-10 py-4">
          Inicializar Motor Apex
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between">
        <h1 className="text-3xl font-bold">
          {showGenerator ? "Gerador de Protocolos" : "Seu Plano de Elite"}
        </h1>

        {!showGenerator && (
          <button onClick={handleStartGenerator} className="btn-primary flex gap-2">
            <Plus className="w-5 h-5" />
            Novo
          </button>
        )}
      </header>

      {showGenerator && step === "interview" && (
        <form onSubmit={onAnswerSubmit} className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold">
            {questions[currentQuestionIndex]}
          </h2>

          <input
            autoFocus
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            className="input-field"
          />

          <button type="submit" className="btn-primary">
            {loading
              ? "Gerando..."
              : currentQuestionIndex === questions.length - 1
              ? "Finalizar"
              : "Próxima"}
          </button>
        </form>
      )}

      {step === "review" && generatedPlan && (
        <div>
          <h2 className="text-2xl font-bold">{generatedPlan.title}</h2>
          <p>{generatedPlan.description}</p>

          <button onClick={handleConfirm} className="btn-primary mt-4">
            Confirmar
          </button>
        </div>
      )}

      {activePlan && (
        <div>
          <h2 className="text-2xl font-bold">{activePlan.title}</h2>

          {activePlan.workouts.map((w, i) => (
            <div key={i}>
              <strong>{w.day}</strong> - {w.activity}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}