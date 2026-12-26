import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { m } from 'framer-motion';

const experiences = [
  {
    title: 'Analista Field Service',
    company: '3AM IT Services',
    location: 'Linhares, ES',
    period: 'mar 2026 - Presente',
    description: 'Suporte avançado e sustentação de ambientes corporativos: investigação de incidentes, análise de causa raiz, chamados críticos com foco em SLA e documentação das soluções.',
    color: 'from-cyan-500 to-emerald-500'
  },
  {
    title: 'Analista de Suporte Técnico N2',
    company: 'Ilha Service Tecnologia e Serviços',
    location: 'Linhares, ES',
    period: 'fev 2026 - Presente',
    description: 'Cobertura sob demanda do suporte técnico na Justiça Federal do Espírito Santo: estações Windows, sistemas corporativos, conectividade de rede e automação com PowerShell.',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    title: 'Analista de Infraestrutura e Suporte N2',
    company: 'BL INFO',
    location: 'Linhares, ES',
    period: 'out 2025 - abr 2026',
    description: 'Administração de Proxmox, firewall OPNsense, VLANs, VPNs e Active Directory, além de suporte N2/N3 a clientes corporativos.',
    color: 'from-cyan-500 to-blue-500'
  },
  {
    title: 'Analista de Cibersegurança',
    company: 'Lol. Tecnologia',
    location: 'Linhares, ES',
    period: 'jan 2024 - nov 2025',
    description: 'Monitoramento de servidores cloud e colocation, administração de FreeBSD, firewall, proxy, DNS, backups corporativos e Active Directory.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Analista de Suporte ERP',
    company: 'Neski Softwares Inteligentes',
    location: 'Linhares, ES',
    period: 'jun 2023 - jan 2024',
    description: 'Instalação, configuração e manutenção de ERP, treinamento de usuários e desenvolvimento de relatórios e consultas.',
    color: 'from-emerald-500 to-cyan-500'
  }
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent hidden lg:block" style={{ left: '50%', transform: 'translateX(-50%)' }} />

      <div className="container mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Experiência <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Profissional</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </m.div>

        <div className="relative">
          {/* Timeline line - desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-emerald-500/50 to-cyan-500/50 transform -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <m.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`relative flex flex-col lg:flex-row gap-8 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Timeline dot */}
                <div className="hidden lg:flex absolute left-1/2 top-8 transform -translate-x-1/2 z-10">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} shadow-lg shadow-cyan-500/30`} />
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden lg:block lg:w-1/2" />

                {/* Card */}
                <div className="lg:w-1/2">
                  <div className="group relative bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10 hover:border-cyan-500/50 transition-all duration-500 overflow-hidden">
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                    {/* Period badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-4">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      <span className="text-cyan-400 text-sm font-medium">{exp.period}</span>
                    </div>

                    {/* Title and Company */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400 font-medium">{exp.company}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{exp.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-400 leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </m.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
