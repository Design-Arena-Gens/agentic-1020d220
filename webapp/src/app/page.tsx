import { ArrowRight, Sparkles } from "lucide-react";
import { ActiveProjects } from "@/components/active-projects";
import { Header } from "@/components/header";
import { LiveUpdates } from "@/components/live-updates";
import { PerformancePulse } from "@/components/performance-pulse";
import { Sidebar } from "@/components/sidebar";
import { SprintBoard } from "@/components/sprint-board";
import { StatusGrid } from "@/components/status-grid";
import { Timeline } from "@/components/timeline";

const spotlight = [
  {
    title: "North Star",
    description:
      "Reduzir o tempo médio de entrega para 2 dias até o fim do trimestre.",
    result: "72% do objetivo alcançado",
  },
  {
    title: "Aprendizados chave",
    description:
      "IA Assist desbloqueou 18% mais produtividade no squads de atendimento.",
    result: "Experimento validado",
  },
];

const backlog = [
  {
    label: "Priorizado",
    description: "Migrar triggers para eventos globais",
    focus: "infraestrutura",
  },
  {
    label: "Explorar",
    description: "Hub de automations para jornada sales",
    focus: "revenue",
  },
  {
    label: "Descoberta",
    description: "SDK self-service para parceiros",
    focus: "parcerias",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black/50 via-[#0B0F1C] to-black/70 text-slate-100">
      <Sidebar />

      <main className="relative flex-1 px-6 py-10 md:px-10">
        <Header />

        <div className="mt-10 space-y-6">
          <StatusGrid />
          <SprintBoard />

          <div className="grid gap-6 xl:grid-cols-[1.8fr_1fr]">
            <ActiveProjects />
            <PerformancePulse />
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
            <Timeline />
            <LiveUpdates />
          </div>

          <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="glass-panel flex flex-col gap-5 rounded-3xl px-6 py-6">
              <header className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    foco estratégia
                  </p>
                  <h2 className="text-lg font-semibold text-white">
                    Spotlight de resultados
                  </h2>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-white/20 hover:bg-white/10">
                  <Sparkles className="h-4 w-4 text-slate-300" />
                  Auto Story
                </button>
              </header>

              <div className="grid gap-4 md:grid-cols-2">
                {spotlight.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-white/5 bg-white/[0.05] px-5 py-5 transition hover:border-white/15 hover:bg-white/[0.08]"
                  >
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-3 text-sm text-slate-300">
                      {item.description}
                    </p>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      {item.result}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="glass-panel flex flex-col gap-4 rounded-3xl px-6 py-6">
              <header>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  next backlog
                </p>
                <h2 className="text-lg font-semibold text-white">
                  Sinais inteligentes
                </h2>
              </header>

              <ul className="space-y-4">
                {backlog.map((item) => (
                  <li
                    key={item.label}
                    className="rounded-2xl border border-white/5 bg-white/[0.05] px-5 py-4 transition hover:border-white/15 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-500">
                      <span>{item.label}</span>
                      <span className="text-[10px] font-semibold text-slate-300">
                        {item.focus}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-slate-200">
                      {item.description}
                    </p>
                    <button className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-primary transition hover:text-white">
                      Priorizar agora
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
