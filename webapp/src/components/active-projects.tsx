import { ChevronRight, Flame, Loader, Rocket, ShieldCheck } from "lucide-react";

const statusConfig = {
  ontrack: { label: "On track", color: "text-emerald-300", icon: ShieldCheck },
  focus: { label: "Foco total", color: "text-sky-300", icon: Flame },
  risk: { label: "Atenção", color: "text-amber-300", icon: Loader },
} as const;

type ProjectStatus = keyof typeof statusConfig;

type Project = {
  name: string;
  progress: number;
  lead: string;
  leadAvatar: string;
  status: ProjectStatus;
  tags: string[];
};

const projects: Project[] = [
  {
    name: "Platform Access Unification",
    progress: 82,
    lead: "Ana Costa",
    leadAvatar: "AC",
    status: "ontrack",
    tags: ["Zero Trust", "Pulse"],
  },
  {
    name: "AI Assist Launchpad",
    progress: 64,
    lead: "Rafael Braga",
    leadAvatar: "RB",
    status: "focus",
    tags: ["Alpha", "Conversas"],
  },
  {
    name: "Expansion Paywall 2.0",
    progress: 47,
    lead: "Talita Vieira",
    leadAvatar: "TV",
    status: "risk",
    tags: ["Monetização"],
  },
];

const ProgressBar = ({ value }: { value: number }) => (
  <div className="mt-3 h-2 w-full rounded-full bg-white/5">
    <div
      className="h-2 rounded-full bg-gradient-to-r from-primary to-accent shadow-[0_0_14px_rgba(138,86,255,0.45)]"
      style={{ width: `${value}%` }}
    />
  </div>
);

const Tag = ({ label }: { label: string }) => (
  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
    {label}
  </span>
);

export function ActiveProjects() {
  return (
    <section className="glass-panel flex flex-col gap-6 rounded-3xl px-6 py-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            projetos ativos
          </p>
          <h2 className="text-lg font-semibold text-white">
            Alto impacto em tempo real
          </h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10">
          Ver roadmap
          <ChevronRight className="h-4 w-4 text-slate-300" />
        </button>
      </header>

      <div className="space-y-5">
        {projects.map((project) => {
          const status = statusConfig[project.status];

          const StatusIcon = status.icon;

          return (
            <article
              key={project.name}
              className="rounded-2xl border border-white/5 bg-black/20 px-5 py-4 transition hover:border-white/10 hover:bg-white/[0.06]"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    {project.name}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
                      {project.leadAvatar}
                    </span>
                    <span>{project.lead}</span>
                    <span className="hidden h-1 w-1 rounded-full bg-slate-600 md:block" />
                    {project.tags.map((tag) => (
                      <Tag key={tag} label={tag} />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  <StatusIcon className={`h-4 w-4 ${status.color}`} />
                  <span className={status.color}>{status.label}</span>
                </div>
              </div>

              <ProgressBar value={project.progress} />
            </article>
          );
        })}
      </div>

      <footer className="flex items-center justify-between rounded-2xl border border-dashed border-white/10 px-5 py-4 text-sm text-slate-400">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
            <Rocket className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-white">
              Playbook de lançamento disponível
            </p>
            <p className="text-xs text-slate-400">
              Defina a cadência ideal para as squads estratégicas.
            </p>
          </div>
        </div>
        <button className="text-xs font-semibold text-primary transition hover:text-white">
          Abrir
        </button>
      </footer>
    </section>
  );
}
