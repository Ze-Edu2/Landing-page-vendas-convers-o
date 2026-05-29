import React, { useState, useEffect } from "react";
import { Check, X, ShieldCheck, Ticket, Calendar, AlertCircle } from "lucide-react";

interface LeadCaptureProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageName: string;
  onCaptureLead: (name: string, email: string, phone: string, packageName: string) => void;
}

export default function LeadCapture({
  isOpen,
  onClose,
  selectedPackageName,
  onCaptureLead
}: LeadCaptureProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [couponCode, setCouponCode] = useState("FOKUS20");
  const [isCouponApplied, setIsCouponApplied] = useState(true);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");

  const originalPrice = selectedPackageName.includes("Start") 
    ? 37 
    : selectedPackageName.includes("Pro") 
    ? 77 
    : 157;

  const discountedPrice = isCouponApplied ? Math.round(originalPrice * 0.8) : originalPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorText("Por favor, preencha seu nome corporativo.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorText("Por favor, preencha um e-mail corporativo válido.");
      return;
    }
    
    setErrorText("");
    setLoading(true);

    // Simulate server side request delay
    setTimeout(() => {
      onCaptureLead(name, email, phone, selectedPackageName);
      setLoading(false);
      setSuccess(true);
    }, 900);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-neutral-900/40 backdrop-blur-xs transition-opacity" 
      />

      {/* Modal Dialog Content */}
      <div className="relative bg-white max-w-lg w-full rounded-2xl border border-neutral-200 shadow-2xl overflow-hidden z-10 animate-scale-up">
        
        {/* Header decoration */}
        <div className="bg-neutral-950 text-white p-6 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="space-y-1 text-left">
            <span className="font-mono text-[9px] text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-sm">
              Inscrição Com Desconto Garantido
            </span>
            <h3 className="font-display font-semibold text-lg sm:text-xl tracking-tight">
              Preencha o Cupom no Checkout
            </h3>
            <p className="text-xs text-neutral-400">
              Complete pré-cadastro para gerar seu link de desconto exclusivo e cópia vitalícia.
            </p>
          </div>
        </div>

        {/* Success Visual Receipt */}
        {success ? (
          <div className="p-6 sm:p-8 space-y-6 text-center text-left-bullets animate-fade-in" id="modal_success_receipt">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <Check className="w-6 h-6 stroke-[3]" />
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-semibold text-lg text-neutral-900">Pré-cadastro Concluído!</h4>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-sm mx-auto leading-relaxed">
                Excelente escolha, <strong>{name}</strong>! O seu cupom de 20% OFF de entrada foi gerado com sucesso para o plano <strong>{selectedPackageName}</strong>.
              </p>
            </div>

            {/* Simulated Voucher Card */}
            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 max-w-xs mx-auto text-left relative overflow-hidden">
              <div className="flex justify-between items-center pb-2 border-b border-neutral-200/50">
                <span className="font-mono text-[9px] text-neutral-400 uppercase">Cupom de Desconto</span>
                <span className="text-[10px] text-emerald-600 font-bold">20% VITALÍCIO</span>
              </div>
              <div className="pt-3 flex justify-between items-baseline">
                <span className="font-mono text-sm tracking-wide font-bold text-neutral-800">FOKUS20-VIP</span>
                <span className="text-xs text-neutral-500 font-mono">Status: Ativo</span>
              </div>
              
              {/* Receipt side punctures style */}
              <div className="absolute top-1/2 -left-2 w-4 h-4 rounded-full bg-white border-r border-neutral-200" />
              <div className="absolute top-1/2 -right-2 w-4 h-4 rounded-full bg-white border-l border-neutral-200" />
            </div>

            <div className="space-y-3 pt-2 text-left text-xs text-neutral-600 bg-neutral-50 p-4 rounded-xl max-w-md mx-auto">
              <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">PRÓXIMOS PASSOS:</span>
              <div className="flex gap-2">
                <span className="bg-neutral-900 text-white font-bold w-4 h-4 rounded-full text-[9px] flex items-center justify-center shrink-0">1</span>
                <span>Enviamos o link de duplicação do Notion direto para <strong>{email}</strong>.</span>
              </div>
              <div className="flex gap-2">
                <span className="bg-neutral-900 text-white font-bold w-4 h-4 rounded-full text-[9px] flex items-center justify-center shrink-0">2</span>
                <span>Caso o e-mail não apareça em 2 minutos, verifique a pasta de Promoções ou Spam.</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full bg-neutral-950 hover:bg-neutral-800 text-white font-medium text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
            >
              Concluir & Voltar para a Página
            </button>
          </div>
        ) : (
          /* Main Interactive Form with live pricing adjustments */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 text-left">
            {errorText && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorText}</span>
              </div>
            )}

            {/* Dynamic Receipt Math details to trigger micro-trust */}
            <div className="bg-neutral-50 rounded-xl border border-neutral-200/60 p-4 space-y-1.5 leading-none">
              <div className="flex justify-between text-xs text-neutral-500">
                <span>Pacote Selecionado:</span>
                <strong className="text-neutral-900 font-medium">{selectedPackageName}</strong>
              </div>
              
              <div className="flex justify-between text-xs text-neutral-500 pt-1.5 border-t border-neutral-200/30">
                <span>Valor Equivalente Mensal:</span>
                <span className="font-mono text-neutral-900">R$ {originalPrice},00</span>
              </div>

              {isCouponApplied && (
                <div className="flex justify-between text-xs text-emerald-600">
                  <span className="flex items-center gap-1">
                    <Ticket className="w-3 h-3 text-emerald-500" /> Cupom Fokus (20% OFF):
                  </span>
                  <span className="font-mono font-medium">- R$ {originalPrice - discountedPrice},00</span>
                </div>
              )}

              <div className="flex justify-between text-sm pt-2 border-t border-neutral-200/50">
                <span className="font-semibold text-neutral-800">Total com desconto Vitalício:</span>
                <span className="font-mono font-bold text-neutral-950 text-base">R$ {discountedPrice},00 /vitalício</span>
              </div>
            </div>

            {/* Input fields */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">Nome Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: João da Silva"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-neutral-200 rounded-xl outline-hidden focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 transition-all duration-300"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block">E-mail para Envio do Workspace</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: joao@empresa.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-neutral-200 rounded-xl outline-hidden focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 transition-all duration-300"
                />
                <span className="text-[10px] text-neutral-400 font-mono block leading-none">O arquivo de ativação do Notion será enviado para este e-mail.</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700 block mt-1">Celular / WhatsApp <span className="text-neutral-400 font-normal">(Opcional)</span></label>
                <input
                  type="tel"
                  placeholder="Ex: (11) 99999-9999"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs sm:text-sm bg-white border border-neutral-200 rounded-xl outline-hidden focus:border-neutral-950 focus:ring-1 focus:ring-neutral-950 transition-all duration-300"
                />
              </div>
            </div>

            {/* Purchase CTA buttons */}
            <div className="space-y-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-neutral-900 hover:bg-neutral-800 disabled:bg-neutral-600 text-white font-medium text-xs sm:text-sm py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {loading ? (
                  <>
                    <span className="w-4.5 h-4.5 border-2 border-white/20 border-t-white rounded-full animate-spin inline-block" />
                    Buscando link de checkout...
                  </>
                ) : (
                  <>
                    Garantir Meu Acesso Vitalício
                  </>
                )}
              </button>

              {/* Secure Checkout Trust Metrics */}
              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-400 font-sans font-medium text-center py-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Ambiente Criptografado de Pagamento • Garantia Protegida de 7 dias</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
