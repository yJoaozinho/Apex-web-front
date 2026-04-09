"use client";

import { useState, useRef, useEffect } from "react";
import {
  Send,
  User,
  Bot,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";

type Message = {
  role: "user" | "model";
  text: string;
  timestamp: Date;
};

interface Props {
  profile: any;
  currentPlan?: any;
  user?: {
    name?: string;
    photoURL?: string;
  } | null;
}

export function Chat({ profile, currentPlan, user }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "Olá! Eu sou o seu Apex Performance Coach. Como posso ajudar hoje?",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    // 🔹 resposta fake só pra UI
    setTimeout(() => {
      const response: Message = {
        role: "model",
        text:
          "Interessante. Com base no seu perfil, recomendo focar em progressão de carga e recuperação adequada. Quer que eu monte um ajuste no seu treino?",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, response]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] glass-card rounded-none border border-light-border">
      
      {/* Header */}
      <div className="p-4 border-b border-light-border flex items-center justify-between bg-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand flex items-center justify-center">
            <Bot className="text-white w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-sm uppercase">Apex Coach</h2>
            <span className="text-[10px] text-slate-400">
              Online
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[10px] text-yellow-500">
          <AlertTriangle className="w-3 h-3" />
          <span>Treine com segurança</span>
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 apex-grid"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-4 ${
              msg.role === "user" ? "flex-row-reverse" : ""
            }`}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden bg-brand">
              {msg.role === "user" ? (
                user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-5 h-5 text-white" />
                )
              ) : (
                <Bot className="w-5 h-5 text-white" />
              )}
            </div>

            <div
              className={`max-w-[80%] p-4 border ${
                msg.role === "user"
                  ? "bg-blue-100 border-blue-200"
                  : "bg-white border-slate-200"
              }`}
            >
              <div className="text-sm">
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>

              <div className="mt-2 text-[10px] text-right text-slate-400">
                {msg.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-4">
            <div className="w-8 h-8 bg-brand flex items-center justify-center">
              <Bot className="text-white w-5 h-5" />
            </div>

            <div className="bg-white border border-slate-200 p-4 flex gap-1.5">
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-brand rounded-full"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                className="w-1.5 h-1.5 bg-brand rounded-full"
              />
              <motion.div
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                className="w-1.5 h-1.5 bg-brand rounded-full"
              />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 border-t border-light-border bg-white">
        <div className="relative flex items-center">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte algo..."
            className="input-field w-full pr-12"
          />

          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2 p-2 text-brand disabled:opacity-30"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}