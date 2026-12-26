import { Shield, Heart, Linkedin, Github, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socials = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/elcymarchiori', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/elcydev', label: 'GitHub' },
    { icon: Instagram, href: 'https://www.instagram.com/marchiorielcy', label: 'Instagram' },
  ];

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold text-white">Elcy Marchiori</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Infraestrutura, segurança e desenvolvimento de sistemas.
            </p>
          </div>

            {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Conecte-se</h4>
            <div className="flex gap-3 mb-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <a href="mailto:elcy_neto@hotmail.com" className="text-gray-500 text-sm hover:text-cyan-400 transition-colors break-all">
              elcy_neto@hotmail.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} Elcy Marchiori. Todos os direitos reservados.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-2">
              Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500" /> por Elcy Marchiori
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
