import {
  LucideIcon,
  Bell,
  Boxes,
  Gauge,
  Layers,
  MessageSquare,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";

type NavItem = {
  label: string;
  icon: LucideIcon;
  href: string;
  counter?: string;
};

const primaryNav: NavItem[] = [
  { label: "Visão Geral", icon: Gauge, href: "#" },
  { label: "Projetos", icon: Boxes, href: "#", counter: "12" },
  { label: "Sprints", icon: Layers, href: "#" },
  { label: "Conversas", icon: MessageSquare, href: "#", counter: "4" },
];

const secondaryNav: NavItem[] = [
  { label: "Equipes", icon: Users, href: "#" },
  { label: "Automations", icon: Sparkles, href: "#" },
  { label: "Notificações", icon: Bell, href: "#", counter: "9" },
  { label: "Configurações", icon: Settings, href: "#" },
];

const teamAvatars = [
  { initials: "AL", color: "bg-[#6C5DD3]" },
  { initials: "RB", color: "bg-[#FF6E91]" },
  { initials: "TV", color: "bg-[#4DB5FF]" },
  { initials: "+6", color: "bg-slate-700" },
];

const WorkspaceSwitcher = () => (
  <button className="flex w-full items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-left transition hover:border-white/15 hover:bg-white/10">
    <div>
      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
        workspace
      </p>
      <p className="mt-1 text-sm font-medium text-white">Studio Linear</p>
    </div>
    <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
      Live
    </span>
  </button>
);

const NavSection = ({
  title,
  items,
}: {
  title: string;
  items: NavItem[];
}) => (
  <div>
    <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
      {title}
    </p>
    <nav className="space-y-1.5">
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:text-white hover:shadow-[0_0_20px_rgba(138,86,255,0.25)] hover:bg-white/5"
        >
          <item.icon className="h-4 w-4 text-slate-400" />
          <span className="flex-1">{item.label}</span>
          {item.counter ? (
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-white">
              {item.counter}
            </span>
          ) : null}
        </Link>
      ))}
    </nav>
  </div>
);

const TeamPreview = () => (
  <div className="glass-panel flex flex-col gap-4 rounded-2xl px-4 py-4">
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
        Equipe ativa
      </p>
      <p className="mt-2 text-sm font-semibold text-white">
        Squad Expansion 2.4
      </p>
    </div>
    <div className="flex items-center gap-3">
      {teamAvatars.map((member) => (
        <div
          key={member.initials}
          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white ${member.color}`}
        >
          {member.initials}
        </div>
      ))}
    </div>
    <button className="group relative flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/10">
      Convidar membro
      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em]">
        Novo
      </span>
    </button>
  </div>
);

export function Sidebar() {
  return (
    <aside className="flex h-full min-h-screen w-[270px] flex-col justify-between border-r border-white/5 bg-black/20 px-6 py-8 backdrop-blur-2xl">
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-lg font-semibold text-white shadow-[0_12px_35px_rgba(74,71,255,0.45)]">
            λ
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
              linear flow
            </p>
            <p className="text-sm font-semibold text-white">Painel avançado</p>
          </div>
        </div>

        <WorkspaceSwitcher />

        <NavSection title="principal" items={primaryNav} />
        <NavSection title="organização" items={secondaryNav} />
      </div>

      <div className="space-y-4">
        <TeamPreview />
        <div className="rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-xs text-slate-400">
          <p className="text-white/80">Atualização 2.4.11</p>
          <p className="mt-1 leading-relaxed text-slate-400">
            Novas automations liberadas para toda a empresa e filtros de
            sprint mais rápidos.
          </p>
        </div>
      </div>
    </aside>
  );
}
