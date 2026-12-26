import { Network, Shield, Boxes, Wrench, Code2 } from 'lucide-react';
import { m } from 'framer-motion';

const groups = [
  { title: 'Infraestrutura e Redes', icon: Network, items: ['Active Directory', 'GPO', 'Windows Server', 'Linux', 'FreeBSD', 'VLANs', 'VPN', 'DNS'] },
  { title: 'Segurança', icon: Shield, items: ['OPNsense', 'MikroTik', 'Segmentação de rede', 'Filtro de conteúdo', 'Backup e recuperação'] },
  { title: 'Virtualização', icon: Boxes, items: ['Proxmox', 'LXC', 'Máquinas virtuais'] },
  { title: 'Suporte e Automação', icon: Wrench, items: ['N2/N3', 'Field Service', 'Análise de causa raiz', 'PowerShell'] },
  { title: 'Desenvolvimento', icon: Code2, items: ['React', 'PostgreSQL', 'Supabase', 'Python', 'Base44'] },
];

export default function SkillGroups() {
  return (
    <div className="space-y-6">
      {groups.map((group, index) => (
        <m.div
          key={group.title}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <group.icon className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            <h4 className="text-white font-medium">{group.title}</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 text-sm"
              >
                {item}
              </span>
            ))}
          </div>
        </m.div>
      ))}
    </div>
  );
}
