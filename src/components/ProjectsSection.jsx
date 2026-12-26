import { Truck, ShoppingBag, Bug } from 'lucide-react';
import { m } from 'framer-motion';
import ProjectCard from '@/components/projects/ProjectCard';

const projects = [
  {
    title: 'Sistema de gestão de locação e frota',
    tag: 'Projeto para cliente',
    description: 'Sistema interno para empresa de transporte e locação de equipamentos, com aplicativo para motoristas registrarem check-list, quilometragem e abastecimento, com leitura de fotos por IA.',
    technologies: ['React', 'Tailwind', 'Base44'],
    icon: Truck,
    color: 'from-cyan-600 to-emerald-600',
  },
  {
    title: 'E-commerce de moda',
    tag: 'Projeto para cliente',
    description: 'Loja virtual com pagamento e frete integrados, controle de estoque e banco de dados próprio.',
    technologies: ['Supabase', 'PostgreSQL', 'Mercado Pago', 'Melhor Envio'],
    icon: ShoppingBag,
    color: 'from-emerald-600 to-teal-700',
  },
  {
    title: 'WebFuzzer',
    tag: 'Código aberto',
    description: 'Fuzzer modular para aplicações web, inspirado no ffuf: testa diretórios e endpoints a partir de wordlists, com requisições paralelas, filtros por status HTTP e plugins.',
    technologies: ['Python'],
    icon: Bug,
    color: 'from-sky-700 to-cyan-500',
    link: 'https://github.com/elcydev/webfuzzer',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#0d1117] relative">
      <div className="container mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Projetos & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Portfólio</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto">Sistemas para empresas e ferramentas de segurança.</p>
        </m.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
