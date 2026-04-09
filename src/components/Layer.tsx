"use client";

import { ReactNode, useState, useEffect } from "react";
import { AuthButton } from "@/components/AuthButton";
import {
  Dumbbell,
  LayoutDashboard,
  Calendar,
  History,
  Trophy,
  MessageSquare,
  Menu,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;

  // 🔹 auth control (novo)
  user?: {
    name?: string;
    photoURL?: string;
  } | null;
  onLogin?: () => void;
  onLogout?: () => void;
}

export function Layout({
  children,
  activeTab,
  setActiveTab,
  user,
  onLogin,
  onLogout,
}: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "today", label: "Treino do Dia", icon: Calendar },
    { id: "plans", label: "Planos Apex", icon: Dumbbell },
    { id: "chat", label: "Apex Coach", icon: MessageSquare },
    { id: "history", label: "Histórico", icon: History },
    { id: "goals", label: "Perfil", icon: Trophy },
  ];

  return (
    <div className="h-screen flex flex-col md:flex-row bg-light-bg overflow-x-hidden">
      {/* Mobile Top Bar */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-light-border z-30 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shadow-sm">
            <Dumbbell className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            APEX
          </h1>
        </div>

        <button
          onClick={() => setIsMenuOpen(true)}
          className="p-2 text-slate-500 hover:text-brand transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 md:hidden"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-[80%] max-w-sm bg-white border-r border-light-border p-8 flex flex-col gap-10 z-50 md:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-md shadow-brand/20">
                    <Dumbbell className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-slate-900">
                      APEX
                    </h1>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider">
                      Performance Coach
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-brand"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 flex-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsMenuOpen(false);
                    }}
                    className={`flex items-center gap-4 p-3.5 rounded-xl transition-all ${
                      activeTab === item.id
                        ? "bg-brand/10 text-brand font-semibold"
                        : "hover:bg-slate-50 text-slate-500"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="pt-8 border-t border-light-border">
                <AuthButton
                  user={user || null}
                  onLogin={onLogin}
                  onLogout={onLogout}
                />
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-72 bg-white border-r border-light-border p-8 flex-col gap-10 sticky top-0 h-screen">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20">
            <Dumbbell className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">APEX</h1>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">
              Performance Coach
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 p-3.5 rounded-xl transition-all ${
                activeTab === item.id
                  ? "bg-brand/10 text-brand font-semibold"
                  : "hover:bg-slate-50 text-slate-500"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-light-border">
          <AuthButton
            user={user || null}
            onLogin={onLogin}
            onLogout={onLogout}
          />
        </div>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 p-4 md:p-12 overflow-y-auto apex-grid">
        <div className="max-w-6xl mx-auto w-full">{children}</div>
      </main>
    </div>
  );
}