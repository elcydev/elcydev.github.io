import { Award, GraduationCap } from 'lucide-react';

const certifications = [
  'Certified Phishing Prevention Specialist (CPPS)',
  'Google Cybersecurity',
  'Junior Cybersecurity Analyst Career Path (Cisco)',
  'Formação em Cibersegurança (FIAP)',
  'MikroTik for Beginners',
];

export default function Credentials() {
  return (
    <div>
      <h3 className="text-xl font-semibold text-white mt-10 mb-6 flex items-center gap-3">
        <Award className="w-5 h-5 text-emerald-400" />
        Certificações
      </h3>
      <ul className="grid sm:grid-cols-2 gap-3">
        {certifications.map((cert) => (
          <li
            key={cert}
            className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 mt-2 flex-shrink-0" />
            <span className="text-sm text-gray-200">{cert}</span>
          </li>
        ))}
      </ul>

      <h3 className="text-xl font-semibold text-white mt-10 mb-6 flex items-center gap-3">
        <GraduationCap className="w-5 h-5 text-emerald-400" />
        Formação
      </h3>
      <div className="p-5 rounded-xl bg-white/5 border border-white/10">
        <p className="text-white font-medium">Bacharelado em Engenharia de Software</p>
        <p className="text-sm text-gray-400 mt-1">Estácio · 2021 - 2026</p>
      </div>
    </div>
  );
}
