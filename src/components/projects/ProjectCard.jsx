import { Github } from 'lucide-react';
import { m } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  const Icon = project.icon;
  return (
    <m.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group flex flex-col bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/50 transition-colors duration-500"
    >
      <div className={`relative h-40 flex items-center justify-center bg-gradient-to-br ${project.color}`}>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="relative w-16 h-16 rounded-2xl bg-black/30 border border-white/20 flex items-center justify-center backdrop-blur-sm">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <span className="self-start px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium mb-3">
          {project.tag}
        </span>
        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span key={tech} className="px-2 py-1 rounded-md bg-white/5 text-gray-300 text-xs font-mono border border-white/10">
              {tech}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 self-start inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-300/60 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 text-sm font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            Ver no GitHub
          </a>
        )}
      </div>
    </m.article>
  );
}
