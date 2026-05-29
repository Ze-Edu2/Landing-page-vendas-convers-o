import React, { useState, useEffect } from "react";
import { ArrowRight, Compass, Layers } from "lucide-react";

interface HeaderProps {
  onOpenLeadModal: (packageName?: string) => void;
}

export default function Header({ onOpenLeadModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="header_main"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-slate-100 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="header_logo"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white font-mono text-sm font-bold group-hover:scale-105 transition-transform duration-300">
            F
          </div>
          <div className="flex flex-col">
            <span className="font-display font-semibold text-base tracking-tight text-slate-900 group-hover:text-slate-950 transition-colors">
              Fokus OS
            </span>
            <span className="font-mono text-[9px] text-slate-400 tracking-wider uppercase leading-none font-bold">
              WORKSPACE
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm" id="header_nav">
          <button
            onClick={() => scrollToSection("features")}
            className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
          >
            Funcionalidades
          </button>
          <button
            onClick={() => scrollToSection("roi")}
            className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
          >
            Calculadora de Ganho
          </button>
          <button
            onClick={() => scrollToSection("social")}
            className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
          >
            Depoimentos
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
          >
            Preço
          </button>
          <button
            onClick={() => scrollToSection("faq")}
            className="text-slate-500 hover:text-slate-900 font-medium transition-colors cursor-pointer"
          >
            Dúvidas
          </button>
        </nav>

        {/* Call to Action Button */}
        <div className="flex items-center gap-3" id="header_actions">
          <button
            onClick={() => scrollToSection("pricing")}
            className="hidden sm:inline-block text-xs font-mono font-medium text-slate-400 hover:text-slate-900 transition-colors"
          >
            Acessar Demo
          </button>
          <button
            onClick={() => onOpenLeadModal("Fokus Ultimate Pack")}
            className="group flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 shadow-sm cursor-pointer active:scale-95"
            id="header_cta_btn"
          >
            Garantir Desconto
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
