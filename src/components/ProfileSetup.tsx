"use client";

import { useState } from "react";
import {
  User,
  Target,
  Zap,
  Clock,
  Save,
  Loader2,
  Ruler,
  Weight,
} from "lucide-react";

interface Props {
  profile: any;
  onComplete: () => void;

  // 🔹 opcional (pra futuro)
  user?: {
    name?: string;
    email?: string;
    photoURL?: string;
  } | null;
}

export function ProfileSetup({ profile, onComplete, user }: Props) {
  const [formData, setFormData] = useState({
    displayName: profile?.displayName || user?.name || "",
    sport: profile?.sport || "",
    level: profile?.level || "Beginner",
    goals: profile?.goals || "",
    availability: profile?.availability || "",
    height: profile?.height || 170,
    weight: profile?.weight || 70,
    sex: profile?.sex || "Masculino",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    // 🔹 simulação só pra UI (sem backend)
    setTimeout(() => {
      console.log("Dados do perfil:", formData);
      setLoading(false);
      onComplete();
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      
      <header className="mb-10">
        <div className="status-label mb-1">Perfil</div>
        <h1 className="text-3xl font-bold text-slate-900">
          Seu Perfil Apex
        </h1>
      </header>

      <div className="glass-card p-8 md:p-12 bg-white">
        
        {/* Avatar */}
        <div className="flex items-center gap-6 mb-12">
          <div className="w-20 h-20 bg-brand/10 rounded-2xl flex items-center justify-center border overflow-hidden">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="text-brand w-10 h-10" />
            )}
          </div>

          <div>
            <h2 className="text-xl font-bold">
              {formData.displayName || "Atleta Apex"}
            </h2>
            <p className="text-xs text-slate-400">
              {user?.email || "usuario@email.com"}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          
          {/* Nome + esporte */}
          <div className="grid md:grid-cols-2 gap-8">
            
            <input
              className="input-field"
              placeholder="Nome"
              value={formData.displayName}
              onChange={(e) =>
                setFormData({ ...formData, displayName: e.target.value })
              }
            />

            <input
              className="input-field"
              placeholder="Modalidade"
              value={formData.sport}
              onChange={(e) =>
                setFormData({ ...formData, sport: e.target.value })
              }
            />
          </div>

          {/* Altura / peso */}
          <div className="grid md:grid-cols-3 gap-8">
            <input
              type="number"
              className="input-field"
              value={formData.height}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  height: Number(e.target.value),
                })
              }
            />

            <input
              type="number"
              className="input-field"
              value={formData.weight}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  weight: Number(e.target.value),
                })
              }
            />

            <select
              className="input-field"
              value={formData.sex}
              onChange={(e) =>
                setFormData({ ...formData, sex: e.target.value })
              }
            >
              <option>Masculino</option>
              <option>Feminino</option>
            </select>
          </div>

          {/* Nível */}
          <select
            className="input-field"
            value={formData.level}
            onChange={(e) =>
              setFormData({ ...formData, level: e.target.value })
            }
          >
            <option value="Beginner">Iniciante</option>
            <option value="Intermediate">Intermediário</option>
            <option value="Advanced">Avançado</option>
          </select>

          {/* Objetivos */}
          <textarea
            className="input-field h-28"
            placeholder="Objetivos"
            value={formData.goals}
            onChange={(e) =>
              setFormData({ ...formData, goals: e.target.value })
            }
          />

          {/* Disponibilidade */}
          <input
            className="input-field"
            placeholder="Disponibilidade"
            value={formData.availability}
            onChange={(e) =>
              setFormData({
                ...formData,
                availability: e.target.value,
              })
            }
          />

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary py-4 flex items-center justify-center gap-3"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}

            {loading ? "Salvando..." : "Salvar Perfil"}
          </button>
        </form>
      </div>
    </div>
  );
}