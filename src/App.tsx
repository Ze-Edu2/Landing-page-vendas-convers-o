import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import ROICalculator from "./components/ROICalculator";
import SocialProof from "./components/SocialProof";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import LeadCapture from "./components/LeadCapture";
import Footer from "./components/Footer";

import { 
  Sparkles, 
  Database, 
  Trash2, 
  CheckCircle, 
  Zap, 
  Lock, 
  Bell, 
  Terminal,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface LeadEntry {
  id: string;
  name: string;
  email: string;
  phone: string;
  packageName: string;
  timestamp: string;
  source: string;
}

export default function App() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState("Fokus Pro OS Table");
  const [capturedLeads, setCapturedLeads] = useState<LeadEntry[]>([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Load existing leads from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("fokus_captured_leads");
      if (stored) {
        setCapturedLeads(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Erro carregando leads simulados:", e);
    }
  }, []);

  const handleOpenLeadModal = (packageName: string = "Fokus Pro OS") => {
    setSelectedPackage(packageName);
    setIsLeadModalOpen(true);
  };

  const handleCaptureLead = (name: string, email: string, phone: string, packageName: string) => {
    const newLead: LeadEntry = {
      id: "lead_" + Date.now(),
      name,
      email,
      phone: phone || "Não informado",
      packageName,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      source: "Modal de Checkout"
    };

    const updated = [newLead, ...capturedLeads];
    setCapturedLeads(updated);
    localStorage.setItem("fokus_captured_leads", JSON.stringify(updated));

    // Display beautiful notification toast
    setToastMessage(`Conversão de Sucesso! Lead ${name} registrado no plano ${packageName}.`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4500);
  };

  const handleCaptureHeroEmail = (email: string, source: string) => {
    const nameFromEmail = email.split("@")[0];
    const newLead: LeadEntry = {
      id: "lead_" + Date.now(),
      name: nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1),
      email,
      phone: "Não informado",
      packageName: "Interesse Geral / Desconto 20%",
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      source: "Inscrição Cupom Hero"
    };

    const updated = [newLead, ...capturedLeads];
    setCapturedLeads(updated);
    localStorage.setItem("fokus_captured_leads", JSON.stringify(updated));

    setToastMessage(`Cupom de 20% enviado para ${email}. Lead registrado!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4500);
  };

  const clearSimulationDatabase = () => {
    localStorage.removeItem("fokus_captured_leads");
    setCapturedLeads([]);
    setToastMessage("O banco de dados de simulação local foi limpo.");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col justify-between selection:bg-neutral-900 selection:text-white antialiased">
      
      {/* Dynamic Animated CSS Toast */}
      {showToast && (
        <div id="toast_notification" className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-neutral-900 text-white p-4 rounded-xl shadow-2xl border border-neutral-800 flex items-start gap-3 animate-slide-in">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <Zap className="w-4.5 h-4.5 animate-pulse" />
          </div>
          <div className="flex-1 text-left space-y-0.5">
            <h5 className="font-display font-semibold text-xs text-white flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-400" /> Conversor Fokus OS Ativo
            </h5>
            <p className="text-[11px] text-neutral-300 leading-normal">{toastMessage}</p>
          </div>
          <button 
            onClick={() => setShowToast(false)} 
            className="text-neutral-400 hover:text-white transition-colors text-xs font-mono shrink-0 cursor-pointer"
          >
            fechar
          </button>
        </div>
      )}

      {/* Modern Sticky Navigation */}
      <Header onOpenLeadModal={handleOpenLeadModal} />

      {/* Main Sections Body Container */}
      <main className="flex-grow">
        {/* Hero Section with value proposition opt-in */}
        <Hero onCaptureLead={handleCaptureHeroEmail} />

        {/* Dynamic product features component */}
        <Features />

        {/* Dynamic financial and temporal ROI Estimator */}
        <ROICalculator onOpenLeadModal={handleOpenLeadModal} />

        {/* Testimonials with profile filters */}
        <SocialProof />

        {/* Dynamic packages grids & checkout trigger */}
        <Pricing onOpenLeadModal={handleOpenLeadModal} />

        {/* Interactive accordion FAQ handling objections */}
        <FAQ />
      </main>

      {/* Pre-filled Objections / Urgency Bar */}
      <div className="bg-neutral-100 border-y border-neutral-200/50 py-4 px-6 text-center text-xs text-neutral-600 font-medium">
        ⭐ Promoção limitada de relançamento vitalício. Restam poucas licenças com cupom <strong className="text-neutral-950 font-bold">FOKUS20</strong>.
      </div>

      {/* Simulated Lead Controller Console (Perfect for local validation of high-conversion flows) */}
      <section className="bg-neutral-50 border-t border-neutral-200 p-6 text-left">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
            className="flex items-center justify-between w-full text-neutral-700 hover:text-black transition-colors"
          >
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-neutral-500" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                Console de Simulação de Leads ({capturedLeads.length} registrados)
              </span>
            </div>
            {isAdminPanelOpen ? (
              <ChevronUp className="w-4.5 h-4.5" />
            ) : (
              <ChevronDown className="w-4.5 h-4.5" />
            )}
          </button>

          {isAdminPanelOpen && (
            <div className="mt-4 pt-4 border-t border-neutral-200 space-y-4 animate-fade-in">
              <div className="flex justify-between items-center text-xs">
                <p className="text-neutral-400">
                  Os leads capturados no formulário acima são gravados localmente em tempo real no seu <code className="bg-neutral-200 px-1 py-0.5 rounded">localStorage</code> para que você valide as taxas de cliques e conversões perfeitamente.
                </p>
                {capturedLeads.length > 0 && (
                  <button
                    onClick={clearSimulationDatabase}
                    className="flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-medium cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Limpar Registros
                  </button>
                )}
              </div>

              {capturedLeads.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {capturedLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="bg-white p-4 rounded-xl border border-neutral-200 space-y-2 text-xs shadow-xs text-left"
                    >
                      <div className="flex justify-between items-center pb-2 border-b border-neutral-100">
                        <span className="font-bold text-neutral-900 block truncate max-w-[150px]">{lead.name}</span>
                        <span className="text-[9px] font-mono text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded">
                          {lead.timestamp}
                        </span>
                      </div>
                      <div className="space-y-1 text-neutral-600 leading-normal">
                        <p>📧 <strong className="text-neutral-800">E-mail:</strong> {lead.email}</p>
                        <p>📱 <strong className="text-neutral-800">Telefone:</strong> {lead.phone}</p>
                        <p>📦 <strong className="text-neutral-800">Pacote:</strong> {lead.packageName}</p>
                        <p className="text-[9px] text-neutral-400">Origem: {lead.source}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 bg-white border border-dashed border-neutral-300 rounded-xl text-center text-neutral-400 text-xs">
                  Ainda nenhum registro efetuado. Insira um e-mail no formulário do Hero acima ou clique em qualquer botão de compra para simular!
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Global Sales Landing Footer */}
      <Footer />

      {/* Lead capture dynamic Overlay Modal */}
      <LeadCapture
        isOpen={isLeadModalOpen}
        onClose={() => setIsLeadModalOpen(false)}
        selectedPackageName={selectedPackage}
        onCaptureLead={handleCaptureLead}
      />

    </div>
  );
}
