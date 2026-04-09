"use client";

import { LogIn, LogOut, User } from "lucide-react";

type UserType = {
  name?: string;
  photoURL?: string;
};

type AuthButtonProps = {
  user: UserType | null;
  loading?: boolean;
  onLogin?: () => void;
  onLogout?: () => void;
};

export function AuthButton({
  user,
  loading,
  onLogin,
  onLogout,
}: AuthButtonProps) {
  if (loading) {
    return (
      <div className="w-8 h-8 animate-pulse bg-slate-200 rounded-full" />
    );
  }

  if (user) {
    return (
      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-slate-100 overflow-hidden shadow-sm">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.name || ""}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-slate-400" />
            )}
          </div>

          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-900 truncate max-w-[100px]">
              {user.name || "Usuário"}
            </span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
              Atleta
            </span>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="Sair"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={onLogin}
      className="btn-primary w-full py-4 flex items-center justify-center gap-3 shadow-lg shadow-brand/20"
    >
      <LogIn className="w-5 h-5" />
      <span className="font-bold">Acessar Apex</span>
    </button>
  );
}