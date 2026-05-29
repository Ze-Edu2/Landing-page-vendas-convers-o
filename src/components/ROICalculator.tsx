import React, { useState } from "react";
import { ArrowUpRight, Calculator, Check, Hourglass, Landmark, Flame } from "lucide-react";

interface ROICalculatorProps {
  onOpenLeadModal: (packageName?: string) => void;
}

export default function ROICalculator({ onOpenLeadModal }: ROICalculatorProps) {
  const [weeklyHours, setWeeklyHours] = useState<number>(40);
  const [hourlyRate, setHourlyRate] = useState<number>(75);
  const [wastedHours, setWastedHours] = useState<number>(8);

  // Formula constants (scientific estimation: Fokus OS saves ~65% of organizing, searching, and distraction overhead hours)
  const savingEfficiency = 0.65;
  const rescuedWeeklyHours = Math.round(wastedHours * savingEfficiency * 10) / 10;
  
  // Weekly earnings rescued
  const weeklySavingCash = rescuedWeeklyHours * hourlyRate;
  
  // Monthly earnings rescued inside 4.33 weeks avg
  const monthlySavingCash = Math.round(weeklySavingCash * 4.33);
  
  // Yearly equivalent hours saved
  const yearlySavedHours = Math.round(rescuedWeeklyHours * 52);
  
  // Vacation days won back (Based on standard 8-hour workday focus block)
  const vacationDaysEquivalent = Math.round((yearlySavedHours / 8) * 10) / 10;

  return (
    <section id="roi" className="py-20 md:py-28 bg-slate-50/50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Main Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="roi_header">
          <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 px-3.5 py-1 rounded-full inline-block">
            CALCULADORA DE RETORNO (ROI)
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Descubra o valor invisível do seu tempo.
          </h2>
          <p className="text-slate-500 font-light text-sm sm:text-base">
            Profissionais desorganizados gastam até 30% do dia de trabalho procurando informações ou corrigindo duplicidades. Quanto tempo e dinheiro você está deixando na mesa?
          </p>
        </div>

        {/* Dynamic Calculator Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white rounded-3xl border border-slate-100 p-6 sm:p-10 shadow-xs" id="roi_content_box">
          
          {/* Left Column: Sliding Inputs */}
          <div className="lg:col-span-6 space-y-8" id="roi_inputs">
            <div className="flex items-center gap-2 pb-4 border-b border-slate-150">
              <Calculator className="w-5 h-5 text-slate-900" />
              <h3 className="font-display font-semibold text-lg text-slate-950">Configure suas Métricas Atuais</h3>
            </div>

            {/* Slider 1: Hours worked */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline font-sans text-sm">
                <span className="text-slate-600 font-medium">Horas de trabalho semanais:</span>
                <span className="font-mono font-bold text-slate-900 text-base">{weeklyHours} horas</span>
              </div>
              <input
                type="range"
                min="10"
                max="80"
                step="1"
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between font-mono text-[9px] text-slate-400">
                <span>10h (Part-time)</span>
                <span>40h (Padrão)</span>
                <span>80h+ (Overtime)</span>
              </div>
            </div>

            {/* Slider 2: Hourly Rate */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline font-sans text-sm">
                <span className="text-slate-600 font-medium">Sua média de ganho por hora (R$):</span>
                <span className="font-mono font-bold text-slate-900 text-base">R$ {hourlyRate}/hora</span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between font-mono text-[9px] text-slate-400">
                <span>R$ 20/h</span>
                <span>R$ 150/h</span>
                <span>R$ 300h+</span>
              </div>
            </div>

            {/* Slider 3: Friction Level */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline font-sans text-sm">
                <span className="text-slate-600 font-medium whitespace-normal sm:whitespace-nowrap">
                  Tempo desperdiçado com organização/desfoco:
                </span>
                <span className="font-mono font-bold text-slate-900 text-base flex sm:inline-flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-slate-900" />
                  {wastedHours}h / sem
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                step="1"
                value={wastedHours}
                onChange={(e) => setWastedHours(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-slate-900"
              />
              <div className="flex justify-between font-mono text-[9px] text-slate-400">
                <span>2h (Extremamente focado)</span>
                <span>10h (Organização caótica)</span>
                <span>25h (Estresse absoluto)</span>
              </div>
            </div>

            {/* Explanatory Callout */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 text-left leading-relaxed">
              💡 <strong>Base de Cálculo:</strong> Estimamos empiricamente que usuários ativos de sistemas minimalistas integrados conseguem recuperar <strong>65% de suas horas de desfoco</strong> através de menus otimizados, busca simplificada e sprints estruturadas de atenção plena.
            </div>
          </div>

          {/* Right Column: Visual Return Stats */}
          <div className="lg:col-span-6 bg-slate-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-8 text-left" id="roi_display">
            <div className="space-y-6">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 inline-block" />
                <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  ESTIMATIVA DE RETORNO DO INVESTIMENTO
                </span>
              </div>

              {/* Huge Numbers Display */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-1.5 border-l border-white/10 pl-4">
                  <span className="text-xs text-slate-400 font-mono uppercase block">Tempo Recuperado</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">{rescuedWeeklyHours}h</span>
                    <span className="text-xs font-mono text-slate-400">/ semana</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-normal font-light">Horas úteis salvas de reuniões desnecessárias e planilhas lentas.</p>
                </div>

                <div className="space-y-1.5 border-l border-white/10 pl-4">
                  <span className="text-xs text-slate-400 font-mono uppercase block">Ganho Monetário Equivalente</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">R$ {monthlySavingCash}</span>
                    <span className="text-xs font-mono text-slate-400">/ mês</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-normal font-light font-sans">Seu tempo convertido em entregas reais faturáveis de alto ticket.</p>
                </div>
              </div>

              {/* Yearly stat line and holiday equivalent illustration */}
              <div className="p-4 bg-white/5 rounded-xl flex items-center gap-4 border border-white/5 mt-4">
                <div className="w-11 h-11 rounded-lg bg-white/10 text-white flex items-center justify-center shrink-0">
                  <Hourglass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-white">Anualmente: +{yearlySavedHours} horas de foco extra</h4>
                  <p className="text-xs text-slate-400 mt-0.5 font-light font-sans">
                    O equivalente a <strong className="text-white">{vacationDaysEquivalent} dias inteiros de descanso</strong> recuperados por ano.
                  </p>
                </div>
              </div>
            </div>

            {/* Core checkout hook action */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 font-mono">
                  <Check className="w-4 h-4 text-white shrink-0" /> Ativação Vitalícia
                </span>
                <span className="flex items-center gap-1.5 font-mono">
                  <Check className="w-4 h-4 text-white shrink-0" /> Sem taxas recorrentes ou mensais
                </span>
              </div>

              <button
                onClick={() => onOpenLeadModal("Fokus Advanced Workspace")}
                className="group w-full bg-white hover:bg-slate-100 text-slate-950 font-semibold text-sm py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-md cursor-pointer active:scale-95"
              >
                Garantir Minhas Horas de Volta
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
