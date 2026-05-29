import React, { useState } from "react";
import { PlanType } from "../types";
import { Check, ShieldAlert, Sparkles, Flame, CheckCircle2 } from "lucide-react";

interface PricingProps {
  onOpenLeadModal: (packageName: string) => void;
}

export default function Pricing({ onOpenLeadModal }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  const plans: PlanType[] = [
    {
      id: "p1",
      name: "Fokus Start",
      description: "A solução perfeita para quem está iniciando na metodologia de foco único.",
      priceMonthly: 47,
      priceAnnual: 37,
      features: [
        "Dashboard Fokus Hub principal no Notion",
        "Agenda integrada com lembretes diários",
        "Rastreador de hábitos básico (até 5 hábitos)",
        "Guia de início rápido em vídeo",
        "Suporte padrão por e-mail (48h úteis)",
        "Atualizações secundárias gratuitas"
      ],
      cta: "Quero o Fokus Start",
      badge: "Iniciante"
    },
    {
      id: "p2",
      name: "Fokus Pro OS",
      description: "Nosso plano mais cobiçado. O sistema de Segundo Cérebro completo e automatizado.",
      priceMonthly: 97,
      priceAnnual: 77,
      features: [
        "Tudo do Fokus Start Incluso",
        "Central Segundo Cérebro Completa (Método P.A.R.A)",
        "Rastreador de Hábitos com Gráficos Automatizados",
        "Visualizadores e quadros Kanban de Sprints ilimitados",
        "Gestor Financeiro Pessoal acoplado",
        "Acesso à Comunidade VIP de Alta Performance",
        "Atualizações vitalícias gratuitas garantidas",
        "Suporte prioritário via WhatsApp (em até 4h)"
      ],
      cta: "Quero o Fokus Pro OS",
      popular: true,
      badge: "Mais Vendido"
    },
    {
      id: "p3",
      name: "Fokus Ultimate Hub",
      description: "A infraestrutura máxima para agências, estúdios ou equipes de alto desempenho.",
      priceMonthly: 197,
      priceAnnual: 157,
      features: [
        "Tudo do Fokus Pro OS Incluso",
        "Banco de dados multi-user com controle de acessos",
        "Área de Clientes Premium integrada (Aprovador)",
        "Sistema de faturamento e CRM de leads acoplado",
        "Sessão de consultoria individual (1h de Setup Inicial Zoom)",
        "Sincronização assistida do fluxo de trabalho da equipe"
      ],
      cta: "Quero o Fokus Ultimate",
      badge: "Negócios"
    }
  ];

  return (
    <section id="pricing" className="py-20 md:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block  */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4" id="pricing_header">
          <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 px-3.5 py-1 rounded-full inline-block">
            PLANOS DE ACESSO VITALÍCIO
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Transparência absoluta. <br />Sem pegadinhas ou cobranças mensais.
          </h2>
          <p className="text-slate-500 font-light text-sm sm:text-base">
            Todos os planos abaixo possuem <strong>acesso vitalício</strong>. Você faz o investimento único hoje e recebe todas as futuras otimizações de graça.
          </p>

          {/* Billing Toggle Switch */}
          <div className="flex items-center justify-center gap-4 pt-6" id="pricing_toggle_container">
            <span className={`text-sm ${billingCycle === "monthly" ? "text-slate-900 font-bold" : "text-slate-400"}`}>
              Mensal Equivalente
            </span>
            
            <button
              onClick={() => setBillingCycle(billingCycle === "monthly" ? "annual" : "monthly")}
              className="relative w-12 h-6 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors duration-300 flex items-center p-1 cursor-pointer border border-slate-200"
            >
              <div
                className={`w-4 h-4 bg-slate-900 rounded-full transition-all duration-300 ${
                  billingCycle === "annual" ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>

            <span className="flex items-center gap-1.5 text-sm">
              <span className={`font-medium ${billingCycle === "annual" ? "text-slate-900 font-bold" : "text-slate-400"}`}>
                Anual Equivalente
              </span>
              <span className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-sm">
                SALVE 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start" id="pricing_cards">
          {plans.map((p) => {
            const currentPrice = billingCycle === "annual" ? p.priceAnnual : p.priceMonthly;

            return (
              <div
                key={p.id}
                className={`rounded-3xl p-6 sm:p-8 border transition-all duration-500 flex flex-col justify-between h-full relative ${
                  p.popular
                    ? "bg-slate-900 text-white border-slate-900 shadow-md shadow-slate-950/5 scale-[1.02]"
                    : "bg-slate-50/50 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-800"
                }`}
              >
                {/* Visual Popular Flag */}
                {p.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-slate-900 text-white border border-slate-750 text-[9px] font-mono tracking-widest uppercase font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Flame className="w-3 h-3 fill-white animate-pulse" /> {p.badge}
                  </span>
                )}

                <div className="space-y-6 text-left">
                  {/* Category Card Header */}
                  <div>
                    {!p.popular && p.badge && (
                      <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                        {p.badge}
                      </span>
                    )}
                    <h3 className="font-display font-semibold text-xl tracking-tight mt-1">{p.name}</h3>
                    <p className={`text-xs mt-2 leading-relaxed font-light ${p.popular ? "text-slate-300" : "text-slate-500"}`}>
                      {p.description}
                    </p>
                  </div>

                  {/* Pricing metrics */}
                  <div className="py-4 border-y border-slate-100/10" id={`price_display_${p.id}`}>
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm font-medium text-slate-400 font-sans">R$</span>
                      <span className="text-4xl sm:text-5xl font-display font-bold tracking-tight">
                        {currentPrice}
                      </span>
                      <span className="text-xs font-mono text-slate-400">/ equivalente mês</span>
                    </div>

                    <p className={`text-[11px] font-mono mt-2 font-light ${p.popular ? "text-slate-300" : "text-slate-500"}`}>
                      {billingCycle === "annual" 
                        ? `Faturado anualmente por 12x R$ ${Math.round(currentPrice * 1.15)} (R$ ${currentPrice * 12}/ano)`
                        : `Faturado mensalmente por R$ ${currentPrice}/mês`
                      }
                    </p>
                  </div>

                  {/* Features Bullet list */}
                  <div className="space-y-3.5 text-left">
                    <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block">
                      RECURSOS E ATIVOS
                    </span>
                    <ul className="space-y-2.5 text-xs text-slate-600">
                      {p.features.map((feat, index) => (
                        <li key={index} className="flex gap-2 items-start">
                          <Check className={`w-4 h-4 shrink-0 mt-0.5 ${
                            p.popular ? "text-white" : "text-slate-900"
                          }`} />
                          <span className={`font-light ${p.popular ? "text-slate-200" : "text-slate-600"}`}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Select Package CTA trigger button */}
                <button
                  onClick={() => onOpenLeadModal(p.name)}
                  className={`w-full font-semibold text-xs sm:text-sm py-3.5 px-4 rounded-xl mt-8 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
                    p.popular
                      ? "bg-white hover:bg-slate-50 text-slate-900 shadow-sm"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  {p.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Security / Quality Assurance under footer */}
        <div className="mt-12 text-center text-xs text-slate-400 font-sans flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 font-light" id="pricing_guarantee">
          <span className="flex items-center gap-1">
            🔒 Checkout com Criptografia SSL
          </span>
          <span className="flex items-center gap-1">
            🤝 Garantia Absoluta de Satisfação de 7 dias
          </span>
          <span className="flex items-center gap-1">
            ⚡ Entrega imediata no seu e-mail de compra
          </span>
        </div>

      </div>
    </section>
  );
}
