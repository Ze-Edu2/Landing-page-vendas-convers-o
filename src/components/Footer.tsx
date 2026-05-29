import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer_main" className="bg-slate-950 text-white border-t border-slate-900 pt-16 pb-12 text-left">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Left column brand details */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-slate-950 font-mono text-sm font-extrabold">
              F
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base tracking-tight text-white">
                Fokus OS
              </span>
              <span className="font-mono text-[9px] text-slate-500 tracking-wider uppercase leading-none font-bold">
                WORKSPACE
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm font-light">
            O ecossistema minimalista definitivo corporativo no Notion para você focar no que realmente gera receita de alto ticket. Sem distrações.
          </p>
        </div>

        {/* Center columns links */}
        <div className="md:col-span-4 grid grid-cols-2 gap-6 text-xs sm:text-sm">
          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase">Metodologias</h4>
            <ul className="space-y-2 text-slate-400 font-light">
              <li className="hover:text-white transition-colors cursor-pointer">Método Kanban</li>
              <li className="hover:text-white transition-colors cursor-pointer">Fórmula P.A.R.A</li>
              <li className="hover:text-white transition-colors cursor-pointer">Segundo Cérebro</li>
              <li className="hover:text-white transition-colors cursor-pointer">Sprints de 25m</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase">Políticas</h4>
            <ul className="space-y-2 text-slate-400 text-xs font-light">
              <li className="hover:text-white transition-colors cursor-pointer">Termos de Uso</li>
              <li className="hover:text-white transition-colors cursor-pointer">Políticas de Privacidade</li>
              <li className="hover:text-white transition-colors cursor-pointer">Garantia 7 Dias</li>
              <li className="hover:text-white transition-colors cursor-pointer">Aviso de Isenção</li>
            </ul>
          </div>
        </div>

        {/* Right column legal / warning signals */}
        <div className="md:col-span-3 space-y-4 text-xs text-slate-400">
          <h4 className="font-mono text-[10px] text-slate-400 font-bold tracking-wider uppercase">Aviso de Direitos</h4>
          <p className="leading-relaxed font-light">
            Notion® é uma marca registrada da Notion Labs Inc. Nosso produto é um ecossistema independente construído para otimizar fluxos dentro do software e não possui qualquer afiliação direta oficial à marca Notion Labs Inc.
          </p>
        </div>

      </div>

      {/* Under line copy */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p className="font-light">© {currentYear} Fokus OS • Todos os direitos reservados.</p>
        <p className="font-mono text-[9px] uppercase tracking-wider font-bold">Desenvolvido com Foco Máximo & Estética Minimalista</p>
      </div>
    </footer>
  );
}
