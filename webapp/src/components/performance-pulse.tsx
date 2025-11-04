const pulseData = [
  { label: "Cycle time", value: "3.2d", delta: "-23%" },
  { label: "Lead time", value: "7.8d", delta: "-11%" },
  { label: "Deploys/dia", value: "14", delta: "+3" },
];

const heatmap = [
  "bg-white/5",
  "bg-white/10",
  "bg-primary/30",
  "bg-accent/40",
  "bg-primary/20",
  "bg-white/8",
  "bg-white/4",
];

export function PerformancePulse() {
  return (
    <section className="glass-panel flex h-full flex-col gap-5 rounded-3xl px-6 py-6">
      <header>
        <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
          ritmo de execução
        </p>
        <h2 className="text-lg font-semibold text-white">Pulse operacional</h2>
      </header>

      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-black/20 px-4 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-white shadow-[0_10px_20px_rgba(138,86,255,0.35)]">
            92
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              Índice de confiança
            </p>
            <p className="text-xs text-slate-400">
              Melhor resultado das últimas 6 sprints.
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {pulseData.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/5 bg-white/[0.05] px-4 py-4"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                {item.label}
              </p>
              <p className="mt-3 text-xl font-semibold text-white">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-emerald-300">{item.delta}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2 rounded-2xl border border-white/5 bg-black/20 px-4 py-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>Matriz de energia</span>
            <span>Últimos 7 dias</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {heatmap.map((color, index) => (
              <div
                key={`${color}-${index}`}
                className={`h-12 rounded-xl ${color}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
