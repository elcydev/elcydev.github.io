import { Shield, ChevronDown } from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import foto from '@/assets/foto.webp';

export default function HeroSection() {
  const reduceMotion = useReducedMotion();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] via-[#0d1117] to-[#1a1a2e]">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {!reduceMotion && [...Array(20)].map((_, i) => (
          <m.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/30 rounded-full"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              opacity: 0 
            }}
            animate={{ 
              y: [null, Math.random() * -500],
              opacity: [0, 0.8, 0]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Profile Image */}
          <m.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-cyan-500/30 shadow-[0_0_60px_rgba(0,212,255,0.3)] relative">
              <img
                src={foto}
                width="576"
                height="576"
                alt="Elcy Marchiori"
                loading="eager"
                fetchpriority="high"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Rotating ring */}
            <m.div
              className="absolute -inset-4 border-2 border-dashed border-cyan-500/20 rounded-full pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            {/* Shield icon */}
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-cyan-500 to-emerald-500 p-3 rounded-full shadow-lg pointer-events-none">
              <Shield className="w-6 h-6 text-black" />
            </div>
          </m.div>

          {/* Text Content */}
          <m.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left max-w-2xl"
          >
            <m.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 mb-6"
            >
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-cyan-400 text-sm font-medium">Disponível para trabalhos</span>
            </m.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Elcy Marchiori
            </h1>
            <h2 className="text-xl md:text-2xl font-light mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                Infraestrutura, Segurança e Desenvolvimento
              </span>
            </h2>
            
            <p className="text-gray-400 text-sm md:text-base mb-4 font-mono">
              Analista de Infraestrutura e Suporte N2/N3 | Engenheiro de Software
            </p>
            
            <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
              Mais de 3 anos em TI, com atuação em ambientes corporativos de saúde, judiciário, transporte e comércio. Trabalho com redes, firewall, Active Directory e virtualização, e desenvolvo sistemas web para empresas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap text-sm shadow bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-black font-semibold px-8 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.4)]"
              >
                Entre em Contato
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex h-12 items-center justify-center whitespace-nowrap text-sm font-medium shadow-sm border bg-transparent border-cyan-300/70 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 px-8 rounded-full transition-all duration-300"
              >
                Ver Projetos
              </button>
            </div>
          </m.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <m.button
        type="button"
        aria-label="Ir para a seção Sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className="absolute bottom-8 inset-x-0 mx-auto w-8"
        onClick={() => scrollToSection('about')}
      >
        <ChevronDown className="w-8 h-8 text-cyan-400/50" />
      </m.button>
    </section>
  );
}
