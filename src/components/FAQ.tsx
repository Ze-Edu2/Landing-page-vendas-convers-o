import React, { useState } from "react";
import { FAQType } from "../types";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";

export default function FAQ() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>("faq-1");

  const faqs: FAQType[] = [
    {
      id: "faq-1",
      question: "Preciso ter uma conta paga do Notion para utilizar o Fokus OS?",
      answer: "Absolutamente não! O Fokus OS funciona perfeitamente na versão 100% gratuita do Notion. Você não terá nenhuma cobrança adicional de assinatura por parte do Notion para gerenciar sua rotina.",
      category: "Geral"
    },
    {
      id: "faq-2",
      question: "Como funciona o sistema de acesso vitalício?",
      answer: "Após a aprovação do pagamento, você recebe um link exclusivo de duplicação do template no seu e-mail. Uma vez que você duplica para o seu workspace, o template é seu para sempre. Sem anuidades ou de taxas recorrentes.",
      category: "Compra"
    },
    {
      id: "faq-3",
      question: "Sou um iniciante completo no Notion. Conseguirei usar?",
      answer: "Sim! O Fokus OS foi planejado justamente para simplificar. Nós removemos as fórmulas bizarras de programação e incluímos um tutorial em vídeo passo-a-passo explicando os atalhos diários essenciais em menos de 15 minutos.",
      category: "Geral"
    },
    {
      id: "faq-4",
      question: "Posso personalizar as cores, colunas e fontes do template?",
      answer: "Com certeza. Como o Notion é um documento vivo e modular, você tem total liberdade para mudar nomes de seções, alterar ícones, cadastrar novas prioridades de tarefas ou acoplar novos bancos de dados.",
      category: "Customização"
    },
    {
      id: "faq-5",
      question: "Como funciona a garantia incondicional de reembolso?",
      answer: "Se por qualquer motivo dentro do prazo de 7 dias você perceber que o template não se adaptou à sua rotina, basta nos enviar um único e-mail ou mensagem direta que devolveremos 100% do valor pago. Sem questionamentos chatos.",
      category: "Compra"
    },
    {
      id: "faq-6",
      question: "Consigo acessar meu Fokus OS offline ou pelo celular?",
      answer: "Sim! O Notion possui aplicativo oficial ultra rápido para iOS e Android. Os dados salvos offline sincronizam de forma instantânea quando você recupera conexão à internet.",
      category: "Uso"
    }
  ];

  const handleToggle = (id: string) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-slate-50/50 border-b border-slate-100 text-left">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Title */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4" id="faq_header">
          <span className="font-mono text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 px-3.5 py-1 rounded-full inline-block">
            DÚVIDAS FREQUENTES
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-500 font-light text-xs sm:text-sm">
            Ficou com alguma dúvida pendente antes de tomar sua decisão? Confira as respostas rápidas abaixo.
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4" id="faq_accordions">
          {faqs.map((f) => {
            const isOpen = activeFAQ === f.id;
            return (
              <div
                key={f.id}
                className="bg-white border border-slate-100 rounded-xl transition-all duration-350 overflow-hidden shadow-xs"
              >
                <button
                  onClick={() => handleToggle(f.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-semibold text-sm sm:text-base text-slate-900 hover:bg-slate-50 cursor-pointer select-none"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-slate-400 shrink-0" />
                    {f.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-slate-900" : ""
                    }`}
                  />
                </button>

                {/* Animated Inner body */}
                <div
                  className={`transition-all duration-350 ease-in-out ${
                    isOpen ? "max-h-60 border-t border-slate-100" : "max-h-0 pointer-events-none"
                  }`}
                >
                  <p className="p-5 text-xs sm:text-sm text-slate-500 leading-relaxed bg-slate-50/30 font-light">
                    {f.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Extra contact box */}
        <div className="mt-12 p-6 bg-white rounded-xl border border-slate-100 text-center space-y-4 shadow-xs" id="faq_contact_box">
          <p className="text-xs sm:text-sm text-slate-500 font-light">
            Ainda possui alguma pergunta específica? Fale diretamente com o nosso time de suporte comercial.
          </p>
          <a
            href="mailto:suporte@fokusos.com"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-950 hover:underline"
          >
            <MessageCircle className="w-4 h-4" /> falar-com-suporte@fokusos.com
          </a>
        </div>

      </div>
    </section>
  );
}
