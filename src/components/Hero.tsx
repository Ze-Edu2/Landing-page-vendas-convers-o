import React, { useState } from "react";
import { ArrowRight, CheckCircle, Sparkles, Star, Users } from "lucide-react";

interface HeroProps {
  onCaptureLead: (email: string, source: string) => void;
}

export default function Hero({ onCaptureLead }: HeroProps) {
  const [emailInput, setEmailInput] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorStatus, setErrorStatus] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) {
      setErrorStatus(true);
      setTimeout(() => setErrorStatus(false), 2000);
      return;
    }
    onCaptureLead(emailInput, "Hero Secção Principal");
    setSubmitted(true);
    setEmailInput("");
  };  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Absolute ambient blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-slate-50 mix-blend-multiply filter blur-3xl opacity-80 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-slate-100/50 mix-blend-multiply filter blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Text and Copy Elements */}
        <div className="lg:col-span-7 flex flex-col space-y-6 md:space-y-8 text-left" id="hero_left_content">
          {/* Trust badge */}
          <div className="inline-flex self-start items-center gap-2 px-4 py-1.5 bg-slate-50 text-slate-500 rounded-full text-[11px] font-bold tracking-widest uppercase border border-slate-100" id="hero_badge">
            <Sparkles className="w-3.5 h-3.5 text-slate-900 animate-pulse" />
            <span className="font-mono tracking-wider">
              Versão 3.0 • Sistema Comprovado de Foco
            </span>
          </div>

          {/* Core high-converting display title */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]" id="hero_title">
            Domine sua rotina. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-slate-500 to-slate-950">
              Elimine o caos do dia.
            </span>
          </h1>

          {/* Pain point resolver */}
          <p className="text-lg text-slate-500 font-light leading-relaxed max-w-xl" id="hero_description">
            O **Fokus OS** é o sistema integrado de produtividade definitivo no Notion desenvolvido para profissionais autônomos e gestores que precisam organizar projetos, tarefas críticas, hábitos e notas diárias em uma só tela. Sem distrações.
          </p>

          {/* Features check list before opt-in */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="hero_checklist">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle className="w-4 h-4 text-slate-950 shrink-0" />
              <span>Acesso vitalício instantâneo</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle className="w-4 h-4 text-slate-950 shrink-0" />
              <span>Painel central unificado (Uma Tela)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle className="w-4 h-4 text-slate-950 shrink-0" />
              <span>Método Kanban de alta performance</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <CheckCircle className="w-4 h-4 text-slate-950 shrink-0" />
              <span>+37 templates inclusos no ecossistema</span>
            </div>
          </div>

          {/* Dynamic Opt-in Form */}
          <div className="max-w-md w-full" id="hero_form_wrapper">
            {submitted ? (
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm animate-fade-in flex items-center gap-3">
                <CheckCircle className="w-5 h-5 shrink-0 text-slate-900" />
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900">Obrigado pelo seu interesse!</span>
                  <span>Enviamos o cupom de 20% OFF para o seu e-mail de imediato.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="email"
                    placeholder="Seu melhor e-mail corporativo..."
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className={`w-full px-4 py-3 text-sm bg-white border rounded-xl outline-hidden focus:ring-1 transition-all duration-300 ${
                      errorStatus 
                        ? "border-red-400 focus:ring-red-400" 
                        : "border-slate-200 focus:border-slate-900 focus:ring-slate-900"
                    }`}
                  />
                  {errorStatus && (
                    <span className="absolute left-1 -bottom-4.5 text-[10px] text-red-500 font-medium">
                      Insira um e-mail válido *
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className="group flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm px-6 py-3.5 sm:py-3 rounded-xl transition-all duration-300 whitespace-nowrap shadow-md cursor-pointer active:scale-95"
                >
                  Liberar 20% OFF
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
            )}
            <p className="font-mono text-[10px] text-slate-400 mt-2.5">
              🛡️ Zero spam. Cancele o envio quando quiser a um clique.
            </p>
          </div>

          {/* Social Proof Stats */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4 border-t border-slate-100" id="hero_social_stats">
            <div className="flex items-center -space-x-2.5">
              <div className="w-8 h-8 rounded-full ring-2 ring-white bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white">JE</div>
              <div className="w-8 h-8 rounded-full ring-2 ring-white bg-slate-500 flex items-center justify-center text-[10px] font-bold text-white">AM</div>
              <div className="w-8 h-8 rounded-full ring-2 ring-white bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-700">PR</div>
              <div className="w-8 h-8 rounded-full ring-2 ring-white bg-slate-900 flex items-center justify-center text-[10px] font-mono leading-none font-bold text-white">+12k</div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-slate-900 text-slate-900" />
                ))}
                <span className="text-xs font-mono font-bold text-slate-850 ml-1">4.9/5</span>
              </div>
              <p className="text-xs text-slate-500 font-light">
                Escolha ideal para freelancers, devs e fundadores.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Mockup / Interactive Representation */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center" id="hero_right_visual">
          <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none bg-white p-4 sm:p-5 rounded-2xl border border-slate-100 shadow-xl relative transition-transform duration-500 hover:scale-[1.01]">
            
            {/* Window header */}
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-slate-200 inline-block" />
                <span className="w-3 h-3 rounded-full bg-slate-200 inline-block" />
                <span className="w-3 h-3 rounded-full bg-slate-200 inline-block" />
              </div>
              <div className="px-3 py-0.5 rounded-full bg-slate-50 text-slate-400 text-[10px] font-mono select-none">
                notion.so/fokus-workspace-v3
              </div>
              <span className="w-4" />
            </div>

            {/* Simulated Notion Layout */}
            <div className="space-y-4 font-sans text-left">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display font-semibold text-slate-950 text-lg leading-tight">⚡ Fokus Hub</h3>
                  <p className="font-mono text-[9px] text-slate-400 uppercase tracking-widest leading-none mt-0.5">TERÇA-FEIRA • HOJE</p>
                </div>
                <span className="px-2 py-1 bg-slate-900 text-white rounded-md font-mono text-[9px] leading-none">Modo Foco Ativo</span>
              </div>

              {/* Grid Widgets */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase leading-none">Cronômetro Pomodoro</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-medium text-2xl text-slate-950 tracking-tight">21:40</span>
                    <span className="text-[9px] text-slate-400">min</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-slate-900 h-full w-[80%]" />
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col justify-between space-y-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase leading-none">Metas de Hoje (Prod)</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-medium text-2xl text-slate-950 tracking-tight">3 de 4</span>
                  </div>
                  <div className="flex gap-1">
                    <span className="w-3 h-3 rounded-sm bg-slate-900 inline-block" />
                    <span className="w-3 h-3 rounded-sm bg-slate-900 inline-block" />
                    <span className="w-3 h-3 rounded-sm bg-slate-900 inline-block" />
                    <span className="w-3 h-3 rounded-sm bg-slate-200 inline-block" />
                  </div>
                </div>
              </div>

              {/* Task list container */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-2.5">
                <span className="text-[10px] font-mono text-slate-400 uppercase leading-none block">Tarefas Críticas Rápidas</span>
                
                <div className="flex items-center gap-2.5 text-xs check-item transition-all duration-300">
                  <div className="w-4.5 h-4.5 rounded-sm border border-slate-200 hover:border-slate-900 flex items-center justify-center bg-white cursor-pointer select-none">
                    <span className="text-[10px] leading-none text-slate-900">✓</span>
                  </div>
                  <span className="text-slate-400 line-through">Lançar MVP do cliente de consultoria</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs check-item">
                  <div className="w-4.5 h-4.5 rounded-sm border border-slate-200 hover:border-slate-900 flex items-center justify-center bg-white cursor-pointer select-none">
                    <span className="text-[10px] leading-none text-white hover:text-slate-500">✓</span>
                  </div>
                  <span className="text-slate-800 font-medium">Revisar métricas de tráfego orgânico</span>
                </div>

                <div className="flex items-center gap-2.5 text-xs check-item">
                  <div className="w-4.5 h-4.5 rounded-sm border border-slate-200 hover:border-slate-900 flex items-center justify-center bg-white cursor-pointer select-none">
                    <span className="text-[10px] leading-none text-white">✓</span>
                  </div>
                  <span className="text-slate-800 font-medium">Design Sprint: Wireframing da nova Home</span>
                </div>
              </div>

              {/* Micro interactive indicator */}
              <div className="p-3 bg-slate-950 text-white rounded-xl space-y-1.5 flex items-center justify-between">
                <div>
                  <span className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">MINISTRANDO MÉTODO</span>
                  <p className="text-xs font-semibold">Garantia vitalícia incondicional</p>
                </div>
                <span className="text-[9px] font-mono bg-white/20 px-2 py-0.5 rounded-sm uppercase tracking-wider">7 dias Grátis</span>
              </div>
            </div>

            {/* Subtle Nordic drop offset background line */}
            <div className="absolute -z-10 -bottom-3 -right-3 w-full h-full rounded-2xl border border-slate-100 bg-slate-50" />
          </div>
        </div>
      </div>
    </section>
  );
}
