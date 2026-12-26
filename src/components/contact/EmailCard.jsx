import { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';

const EMAIL = 'elcy_neto@hotmail.com';

export default function EmailCard() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return; // navegador bloqueou a área de transferência: o e-mail segue visível para copiar
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white/5 rounded-2xl p-6 sm:p-8 border border-white/10">
      <div className="w-14 h-14 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6">
        <Mail className="w-6 h-6 text-cyan-400" />
      </div>
      <p className="text-sm text-gray-500 mb-1">E-mail</p>
      <p className="text-lg sm:text-xl font-semibold text-white break-all mb-8">{EMAIL}</p>

      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-black font-semibold transition-all duration-300"
        >
          <Mail className="w-5 h-5" />
          Enviar e-mail
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-xl border border-cyan-300/60 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 font-medium transition-colors"
        >
          {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          {copied ? 'E-mail copiado' : 'Copiar e-mail'}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">{copied ? 'E-mail copiado' : ''}</p>
    </div>
  );
}
