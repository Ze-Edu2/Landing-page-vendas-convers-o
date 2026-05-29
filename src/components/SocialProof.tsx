import React, { useState } from "react";
import { TestimonialType } from "../types";
import { Star, ShieldCheck, ThumbsUp } from "lucide-react";

export default function SocialProof() {
  const [selectedProfile, setSelectedProfile] = useState<string>("all");

  const testimonials: TestimonialType[] = [
    {
      id: "t1",
      name: "Rodrigo Vasconcelos",
      role: "Desenvolvedor Full-Stack Senior",
      company: "Estúdio Alfa",
      rating: 5,
      text: "Eu gastava muito tempo tentando gerenciar minhas pendências no Trello, notas no Keep e agenda no Calendar. O Fokus OS organizou minha cabeça. Sinto que ganhei pelo menos uma hora livre extra por dia para focar no código principal.",
      avatarLetter: "RV",
      avatarBg: "bg-blue-600"
    },
    {
      id: "t2",
      name: "Mariana Mendes",
      role: "Founder & Product Manager",
      company: "Sinergia Bloom",
      rating: 5,
      text: "O visual minimalista reduz absurdamente a ansiedade de ver dezenas de notificações. A central de Segundo Cérebro baseada no método P.A.R.A mudou a forma como documento pesquisas de mercado.",
      avatarLetter: "MM",
      avatarBg: "bg-purple-600"
    },
    {
      id: "t3",
      name: "Guilherme Santos",
      role: "Consultor de Tráfego de Alta Performance",
      company: "santos.co",
      rating: 5,
      text: "Investimento que se paga nos primeiros 3 dias. A calculadora de ROI do site estava certa: o tempo que eu perdia procurando faturas e briefings do cliente foi zerado com o painel centralizado de projetos.",
      avatarLetter: "GS",
      avatarBg: "bg-amber-600"
    },
    {
      id: "t4",
      name: "Ana Beatriz Costa",
      role: "Designer UI/UX Freelance",
      company: "Aura Creative",
      rating: 5,
      text: "Como freelancer, gerenciar 4 projetos ao mesmo tempo era enlouquecedor. Agora consigo ter cards visíveis com cronômetros acoplados e notas rápidas do Figma no mesmo local. Clientes elogiam minha organização.",
      avatarLetter: "AC",
      avatarBg: "bg-emerald-600"
    },
    {
      id: "t5",
      name: "Thiago Ramos",
      role: "Fundador",
      company: "Scale UP SaaS",
      rating: 4,
      text: "O sistema de rastreamento de hábitos e rotinas diárias me ajuda a manter a cabeça sã enquanto escalo a operação da minha startup. Um ecossistema impecável e direto ao ponto.",
      avatarLetter: "TR",
      avatarBg: "bg-rose-600"
    },
    {
      id: "t6",
      name: "Clara Fonseca",
      role: "Copywriter Autônoma",
      company: "Palavra Ativa",
      rating: 5,
      text: "Sempre achei os templates do Notion excessivamente pesados ou complexos de mexer no celular. O Fokus OS é absurdamente limpo e ágil. Um verdadeiro refúgio produtivo contra as distrações cotidianas.",
      avatarLetter: "CF",
      avatarBg: "bg-indigo-600"
    }
  ];

  const profilesList = [
    { id: "all", label: "Todos os Clientes" },
    { id: "dev-freelance", label: "Devs & Designers" },
    { id: "founder", label: "Fundadores / PMs" },
    { id: "consultant", label: "Consultores / Autônomos" }
  ];

  const filteredTestimonials = testimonials.filter((t) => {
    if (selectedProfile === "all") return true;
    if (selectedProfile === "dev-freelance") return t.role.includes("desenvolvedor") || t.role.includes("Design") || t.role.includes("Copywriter") || t.role.includes("Desenvolvedor");
    if (selectedProfile === "founder") return t.role.includes("Founder") || t.role.includes("Fundador");
    if (selectedProfile === "consultant") return t.role.includes("Consultor") || t.role.includes("Freelance") || t.role.includes("PM");
    return true;
  });

  return (
    <section id="social" className="py-20 md:py-28 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Visual Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 text-left" id="social_header">
          <div className="space-y-4 max-w-xl">
            <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 px-3.5 py-1 rounded-full inline-block">
              REPUTAÇÃO E DEPOIMENTOS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Aprovado por profissionais obcecados por foco.
            </h2>
            <p className="text-slate-500 font-light text-sm sm:text-base">
              Fundadores de startups, desenvolvedores faturando em dólar e criadores de conteúdo que escolheram otimizar cada segundo.
            </p>
          </div>

          {/* Core Trust Seals */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 shrink-0 select-none">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-slate-900" />
              <div className="text-left font-sans text-xs">
                <span className="font-semibold text-slate-950 block">Compra 100% Segura</span>
                <span className="text-slate-500 font-light">Garantia incondicional de 7 dias</span>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 border-b border-slate-100" id="social_filters">
          {profilesList.map((prof) => (
            <button
              key={prof.id}
              onClick={() => setSelectedProfile(prof.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-300 border ${
                selectedProfile === prof.id
                  ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                  : "bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-500"
              }`}
            >
              {prof.label}
            </button>
          ))}
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="testimonials_grid">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-slate-100 hover:border-slate-200 p-6 rounded-2xl flex flex-col justify-between space-y-6 transition-all duration-300 text-left hover:shadow-xs relative"
            >
              <div className="space-y-4">
                {/* Score Stars */}
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      className={`w-3.5 h-3.5 ${
                        index < t.rating ? "fill-slate-900 text-slate-900" : "fill-slate-200 text-slate-200"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 font-light text-xs sm:text-sm leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              {/* Client Profile */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className={`w-9 h-9 rounded-full bg-slate-100 text-slate-750 font-display text-xs font-bold flex items-center justify-center shrink-0 border border-slate-200/50`}>
                  {t.avatarLetter}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-xs text-slate-900 leading-tight">{t.name}</h4>
                  <p className="text-[10px] text-slate-500 font-mono leading-tight mt-0.5">
                    {t.role} • <strong className="text-slate-700">{t.company}</strong>
                  </p>
                </div>
              </div>

              <ThumbsUp className="absolute right-6 bottom-6 w-3.5 h-3.5 text-slate-300 pointer-events-none" />
            </div>
          ))}

          {filteredTestimonials.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400 text-sm font-light">
              Nenhum depoimento encontrado para este filtro específico.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
