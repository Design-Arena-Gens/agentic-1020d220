import { ArrowUpRight, CheckCircle2, Flame, PauseCircle } from "lucide-react";

const columns = [
  {
    title: "Descoberta",
    icon: Flame,
    accent: "text-amber-300",
    tasks: [
      {
        code: "RR-1429",
        title: "Mapear experiência trial com IA assistiva",
        points: "5 pts",
        owners: ["MC", "LM"],
      },
      {
        code: "RR-1468",
        title: "Bench de performance para streaming crítico",
        points: "3 pts",
        owners: ["TV"],
      },
    ],
  },
  {
    title: "Em progresso",
    icon: CheckCircle2,
    accent: "text-emerald-300",
    tasks: [
      {
        code: "RR-1551",
        title: "Integração billing internacional",
        points: "8 pts",
        owners: ["RB", "AC"],
      },
      {
        code: "RR-1559",
        title: "Monitoramento distribuído de jobs",
        points: "5 pts",
        owners: ["EV"],
      },
    ],
  },
  {
    title: "Review",
    icon: PauseCircle,
    accent: "text-sky-300",
    tasks: [
      {
        code: "RR-1562",
        title: "Feature flag rollout EMEA",
        points: "3 pts",
        owners: ["AL"],
      },
      {
        code: "RR-1565",
        title: "Playbook de incidentes multi região",
        points: "2 pts",
        owners: ["MC", "TV"],
      },
    ],
  },
];

export function SprintBoard() {
  return (
    <section className="glass-panel rounded-3xl px-6 py-6">
      <header className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
            sprint atual
          </p>
          <h2 className="text-lg font-semibold text-white">
            Expansion Sprint 12 • Burn 62%
          </h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10">
          Atualizar foco
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {columns.map((column) => (
          <div
            key={column.title}
            className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-black/25 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <column.icon className={`h-4 w-4 ${column.accent}`} />
                {column.title}
              </div>
              <span className="text-xs text-slate-500">
                {column.tasks.length} itens
              </span>
            </div>

            <div className="space-y-3">
              {column.tasks.map((task) => (
                <article
                  key={task.code}
                  className="rounded-xl border border-white/5 bg-white/[0.05] px-4 py-3 transition hover:border-white/15 hover:bg-white/[0.08]"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-white/70">{task.code}</span>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                      {task.points}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-100">{task.title}</p>
                  <div className="mt-3 flex items-center gap-2">
                    {task.owners.map((owner) => (
                      <span
                        key={owner}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white"
                      >
                        {owner}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
