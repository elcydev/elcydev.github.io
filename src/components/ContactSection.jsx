import { Instagram, Linkedin, Github, MapPin } from 'lucide-react';
import { m } from 'framer-motion';
import EmailCard from '@/components/contact/EmailCard';

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/elcymarchiori', label: 'LinkedIn', color: 'hover:text-blue-400' },
  { icon: Github, href: 'https://github.com/elcydev', label: 'GitHub', color: 'hover:text-gray-300' },
  { icon: Instagram, href: 'https://www.instagram.com/marchiorielcy', label: 'Instagram', color: 'hover:text-pink-400' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#0d1117] relative overflow-clip">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Entre em <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Contato</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto items-center"
        >
          <div className="space-y-8 min-w-0">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Localização</p>
                <p className="font-medium">Linhares, ES</p>
              </div>
            </div>

            <div>
              <h3 className="text-white font-medium mb-4">Me encontre nas redes</h3>
              <div className="flex gap-4">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 ${social.color} hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300`}
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0">
            <EmailCard />
          </div>
        </m.div>
      </div>
    </section>
  );
}
