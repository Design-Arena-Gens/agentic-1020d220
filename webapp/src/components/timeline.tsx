import { ArrowUpRight, CalendarRange, Clock, MoveRight } from "lucide-react";

const timeline = [
  {
    title: "Release Expansion 2.4",
    description: "Deploy final às 18h com observabilidade ativa.",
    time: "Hoje • 18:00",
    emphasis: "bg-emerald-400/10 text-emerald-300",
  },
  {
    title: "Reunião de alinhamento IA Assist",
    description: "Validação de prompts e trilha de rollout.",
    time: "Amanhã • 10:30",
    emphasis: "bg-sky-400/10 text-sky-300",
  },
  {
    title: "Retro Squad Monetização",
    description: "Revisão dos experimentos e métricas de adesão.",
    time: "Sex • 15:00",
    emphasis: "bg-amber-400/10 text-amber-300",
  },
];

export function Timeline() {
  return (
    <section className="glass-panel flex h-full flex-col gap-5 rounded-3xl px-6 py-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            agenda crítica
          </p>
          <h2 className="text-lg font-semibold text-white">Linha do tempo</h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10">
          <CalendarRange className="h-4 w-4 text-slate-300" />
          Sincronizar calendários
        </button>
      </header>

      <ul className="space-y-4">
        {timeline.map((item) => (
          <li
            key={item.title}
            className="group relative rounded-2xl border border-white/5 bg-black/15 px-4 py-4 transition hover:border-white/15 hover:bg-white/[0.08]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-2 text-xs text-slate-400">{item.description}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${item.emphasis}`}
              >
                <Clock className="h-3.5 w-3.5" />
                {item.time}
              </span>
            </div>
            <button className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition hover:text-white">
              Abrir briefing
              <MoveRight className="h-4 w-4" />
            </button>
            <ArrowUpRight className="absolute -right-2 -top-2 h-6 w-6 text-white/10 transition group-hover:text-white/30" />
          </li>
        ))}
      </ul>
    </section>
  );
}
