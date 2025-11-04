import { Activity, GitPullRequest, MessageCircle, Star } from "lucide-react";

const updates = [
  {
    avatar: "MC",
    name: "Mariana Costa",
    action: "mergeou",
    target: "Feature/zero-trust-auth",
    time: "há 12 minutos",
    icon: GitPullRequest,
    highlight: "bg-emerald-400/10 text-emerald-300",
  },
  {
    avatar: "LM",
    name: "Lucas Mota",
    action: "comentou em",
    target: "RR-1429 • Analytics lakehouse",
    time: "há 27 minutos",
    icon: MessageCircle,
    highlight: "bg-sky-400/10 text-sky-300",
  },
  {
    avatar: "EV",
    name: "Equipe Velocity",
    action: "promoveu",
    target: "Build de expansão 2.4",
    time: "há 1 hora",
    icon: Activity,
    highlight: "bg-amber-400/10 text-amber-300",
  },
];

export function LiveUpdates() {
  return (
    <section className="glass-panel flex h-full flex-col gap-5 rounded-3xl px-6 py-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            fluxo em tempo real
          </p>
          <h2 className="text-lg font-semibold text-white">
            Atualizações ao vivo
          </h2>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10">
          <Star className="h-4 w-4 text-slate-300" />
          Favoritar señales
        </button>
      </header>

      <ul className="space-y-4">
        {updates.map((update) => (
          <li
            key={update.target}
            className="flex items-start gap-3 rounded-2xl border border-white/5 bg-black/20 px-4 py-4 transition hover:border-white/15 hover:bg-white/[0.08]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
              {update.avatar}
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <p className="text-sm text-slate-200">
                <span className="font-medium text-white">{update.name}</span>{" "}
                {update.action}{" "}
                <span className="font-medium text-white">{update.target}</span>
              </p>
              <span className="text-xs text-slate-500">{update.time}</span>
            </div>
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full ${update.highlight}`}
            >
              <update.icon className="h-4 w-4" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
