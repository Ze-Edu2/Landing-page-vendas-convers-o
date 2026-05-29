import React, { useState } from "react";
import { FeatureType } from "../types";
import { 
  Briefcase, 
  CheckSquare, 
  Clock, 
  Compass, 
  HelpCircle, 
  Inbox, 
  LayoutGrid, 
  Plus, 
  Sparkles, 
  TrendingUp 
} from "lucide-react";

export default function Features() {
  const [activeTab, setActiveTab] = useState<string>("screen-1");

  const featuresList: FeatureType[] = [
    {
      id: "screen-1",
      badge: "CONCENTRAÇÃO",
      title: "Painel de Vista Única",
      description: "Tenha controle absoluto sem precisar pular entre abas ou abrir múltiplos aplicativos lentos.",
      details: [
        "Projetos, tarefas e calendário dispostos lado a lado com harmonia visual.",
        "Integração do cronômetro direto na interface para focar em sprints de 25min.",
        "Menu de atalhos rápidos para anotações instantâneas na lateral."
      ],
      metric: "-40%",
      metricLabel: "Tempo gasto procurando arquivos"
    },
    {
      id: "screen-2",
      badge: "METODOLOGIA",
      title: "Kanban Adaptativo de Sprints",
      description: "Planeje seus projetos semanais dividindo metas em passos executáveis e de fácil triagem.",
      details: [
        "Fluxo visual simples de arrastar: Backlog, Em Andamento, Concluído.",
        "Medidor automático de carga de estresse baseado em tarefas pendentes.",
        "Priorização automática por nível de criticidade (Baixa, Média, Crítica)."
      ],
      metric: "3x+",
      metricLabel: "Mais entregas no prazo estipulado"
    },
    {
      id: "screen-3",
      badge: "CONHECIMENTO",
      title: "Central Segundo Cérebro (P.A.R.A)",
      description: "Nunca mais perca uma boa ideia. Uma infraestrutura impecável para armazenar notas e referências.",
      details: [
        "Separação automática por Projetos, Áreas, Recursos e Arquivos.",
        "Clipping rápido de artigos e links úteis direto do navegador.",
        "Banco de dados relacional que vincula estudos de caso a projetos ativos."
      ],
      metric: "100%",
      metricLabel: "Segurança de retenção de insights"
    },
    {
      id: "screen-4",
      badge: "CONSTÂNCIA",
      title: "Rastreador de Rotinas Automatizado",
      description: "A constância gera progresso. Monitore seus micro-hábitos diários com facilidade implacável.",
      details: [
        "Checklist flexível que redefine diariamente de forma automática.",
        "Gráficos de constância semanal para verificar sequências ativas.",
        "Sistema de recompensas virtuais focado em gamificação de tarefas."
      ],
      metric: "88%",
      metricLabel: "Melhoria média na disciplina diária"
    }
  ];

  const activeFeature = featuresList.find(f => f.id === activeTab) || featuresList[0];

  return (
    <section id="features" className="py-20 md:py-28 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="features_heading">
          <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 px-3.5 py-1 rounded-full">
            COMO FUNCIONA O ECOSSISTEMA
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Projetado cirurgicamente contra as distrações.
          </h2>
          <p className="text-slate-500 font-light text-sm sm:text-base">
            Esqueça sistemas complexos com centenas de botões redundantes. O Fokus OS traz apenas o essencial para que você comece a produzir imediatamente.
          </p>
        </div>

        {/* Features Content Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="features_interactive_block">
          
          {/* Left Column: List/Tabs */}
          <div className="lg:col-span-5 space-y-3" id="features_tabs_list">
            {featuresList.map((feat) => {
              const isSelected = feat.id === activeTab;
              return (
                <button
                  key={feat.id}
                  onClick={() => setActiveTab(feat.id)}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex gap-4 cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-950/5 scale-[1.01]"
                      : "bg-slate-50/50 border-slate-100 hover:bg-slate-50 hover:border-slate-200 text-slate-800"
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    isSelected ? "bg-white/10 text-white" : "bg-white text-slate-900 border border-slate-100"
                  }`}>
                    {feat.id === "screen-1" && <LayoutGrid className="w-4.5 h-4.5" />}
                    {feat.id === "screen-2" && <TrendingUp className="w-4.5 h-4.5" />}
                    {feat.id === "screen-3" && <Inbox className="w-4.5 h-4.5" />}
                    {feat.id === "screen-4" && <Clock className="w-4.5 h-4.5" />}
                  </div>
                  <div className="space-y-1">
                    <span className={`font-mono text-[9px] font-bold tracking-wider uppercase ${
                      isSelected ? "text-slate-400" : "text-slate-500"
                    }`}>
                      {feat.badge}
                    </span>
                    <h3 className="font-display font-semibold text-base tracking-tight leading-snug">
                      {feat.title}
                    </h3>
                    <p className={`text-xs font-light leading-relaxed ${
                      isSelected ? "text-slate-300" : "text-slate-500"
                    }`}>
                      {feat.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Interactive Details Pane & Visual Representation */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-2xl p-6 sm:p-8 space-y-8 h-full flex flex-col justify-between" id="features_pane">
            <div className="space-y-6">
              {/* Feature Copy */}
              <div>
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  EXPLORAÇÃO DE DESTAQUE
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-slate-950 mt-1">
                  {activeFeature.title}
                </h3>
              </div>

              {/* Bullet Detailed Points */}
              <ul className="space-y-3.5 text-sm my-4 text-slate-600 font-light">
                {activeFeature.details.map((detail, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white font-mono text-[9px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Simulated Live Action UI Sandbox Area */}
            <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-4 shadow-xs" id="features_sandbox">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <span className="font-mono text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  Módulo Interativo Live Preview ({activeFeature.title})
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              {activeTab === "screen-1" && (
                <div className="grid grid-cols-3 gap-2 text-left">
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-mono text-slate-400">FAZER HOJE</p>
                    <p className="text-xs font-semibold text-slate-800 mt-1">Review de Copy</p>
                    <span className="inline-block mt-2 text-[8px] font-mono bg-red-50 text-red-600 px-1.5 py-0.5 rounded">Prioritário</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <p className="text-[9px] font-mono text-slate-400">FAZER HOJE</p>
                    <p className="text-xs font-semibold text-slate-800 mt-1">Reunião MVP</p>
                    <span className="inline-block mt-2 text-[8px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">14:00</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex flex-col justify-between">
                    <p className="text-[9px] font-mono text-slate-400">TEMPO TOTAL</p>
                    <p className="text-sm font-bold font-mono text-slate-900 mt-1">3h 40m</p>
                    <span className="text-[8px] text-slate-400 mt-1">Foco puro</span>
                  </div>
                </div>
              )}

              {activeTab === "screen-2" && (
                <div className="space-y-2 text-left">
                  <div className="flex gap-2 items-center text-xs justify-between bg-slate-50 p-2.5 rounded border border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      <span className="font-semibold">Sprints de Tráfego Pago</span>
                    </div>
                    <span className="text-[9px] font-mono bg-slate-250 px-1.5 rounded">Passo 3/5</span>
                  </div>
                  <div className="flex gap-2 items-center text-xs justify-between bg-slate-50 p-2.5 rounded border border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      <span className="font-semibold">Reestruturação do Funil de Upsell</span>
                    </div>
                    <span className="text-[9px] font-mono bg-emerald-50 text-emerald-800 px-1.5 rounded font-bold">Concluído</span>
                  </div>
                </div>
              )}

              {activeTab === "screen-3" && (
                <div className="grid grid-cols-2 gap-2 text-left">
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1">
                    <span className="text-[8px] font-mono text-slate-400">PASTA: RECURSOS</span>
                    <p className="text-xs font-semibold text-slate-800">Referências de UI Design</p>
                    <p className="text-[10px] text-slate-500">14 bookmarks salvos</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1">
                    <span className="text-[8px] font-mono text-slate-400">REGISTRO: ÁREAS</span>
                    <p className="text-xs font-semibold text-slate-800">Contabilidade do Negócio</p>
                    <p className="text-[10px] text-slate-500">Último envio em 12/05</p>
                  </div>
                </div>
              )}

              {activeTab === "screen-4" && (
                <div className="space-y-2 text-left">
                  <div className="flex justify-between text-xs font-mono text-slate-400">
                    <span>SEU PRODUTO ATUAL</span>
                    <span className="text-slate-950 font-semibold">HÁBITOS DE HOJE</span>
                  </div>
                  <div className="flex justify-between gap-1">
                    {["Leitura (15m)", "Meditação", "Treino Físico", "Sem Açúcar"].map((h, i) => (
                      <div key={i} className="flex-1 bg-slate-50 border border-slate-100 rounded p-1.5 text-center">
                        <p className="text-[9px] truncate font-medium text-slate-700">{h}</p>
                        <span className="inline-block mt-1 w-2 h-2 rounded-full bg-emerald-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Metric Banner for Conversion Hook */}
            <div className="border-t border-slate-150 pt-5 flex items-center gap-4 text-left" id="features_pane_metric">
              <div className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-950 shrink-0">
                {activeFeature.metric}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-mono leading-tight">
                {activeFeature.metricLabel}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
