const highlights = [
  {
    label: "Issues resolvidas",
    value: "128",
    change: "+18%",
    status: "up",
    description: "na última sprint",
  },
  {
    label: "Pull requests",
    value: "42",
    change: "-6%",
    status: "down",
    description: "aguardando revisão",
  },
  {
    label: "Tempo médio",
    value: "3.2d",
    change: "-23%",
    status: "up",
    description: "de ciclo",
  },
  {
    label: "Satisfação equipe",
    value: "9.1",
    change: "+0.6",
    status: "up",
    description: "última retro",
  },
];

export function StatusGrid() {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {highlights.map((highlight) => (
        <article
          key={highlight.label}
          className="glass-panel rounded-2xl px-5 py-4"
        >
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
            <span>{highlight.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                highlight.status === "up"
                  ? "bg-emerald-400/10 text-emerald-300"
                  : "bg-rose-400/10 text-rose-300"
              }`}
            >
              {highlight.change}
            </span>
          </div>
          <p className="mt-5 text-3xl font-semibold text-white">
            {highlight.value}
          </p>
          <p className="mt-2 text-sm text-slate-400">{highlight.description}</p>
        </article>
      ))}
    </section>
  );
}
