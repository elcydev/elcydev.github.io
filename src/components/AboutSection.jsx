import { Shield, FileCode } from 'lucide-react';
import { m } from 'framer-motion';
import SkillGroups from '@/components/about/SkillGroups';
import Credentials from '@/components/about/Credentials';

const tools = ['Burp Suite', 'Metasploit', 'Nmap', 'Wireshark', 'Nessus', 'OWASP ZAP', 'Hashcat', 'John the Ripper', 'SQLMap', 'Aircrack-ng'];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0d1117] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sobre <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Mim</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </m.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-cyan-400" />
              Minha Trajetória
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>Trabalhei com suporte a sistemas ERP e, depois, por quase dois anos como Analista de Cibersegurança, administrando firewalls, servidores FreeBSD, backups e ambientes virtualizados.</p>
              <p>Hoje atuo em suporte avançado e field service: investigo incidentes, faço análise de causa raiz e automatizo rotinas com PowerShell, com foco em disponibilidade, SLA e documentação.</p>
              <p>Sou formado em Engenharia de Software pela Estácio (2026) e também desenvolvo soluções web com apoio de IA, cuidando de requisitos, banco de dados, autenticação e publicação.</p>
            </div>
            <Credentials />
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-3">
              <FileCode className="w-6 h-6 text-emerald-400" />
              Habilidades Técnicas
            </h3>
            <SkillGroups />

            <h3 className="text-xl font-semibold text-white mt-10 mb-6">Ferramentas de estudo em segurança</h3>
            <div className="flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm font-mono hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300 cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
