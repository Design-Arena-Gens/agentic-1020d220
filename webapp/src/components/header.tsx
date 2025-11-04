import { CalendarClock, ChevronDown, Command, Search, Zap } from "lucide-react";

export function Header() {
  return (
    <header className="flex items-center justify-between gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
          dashboard
        </p>
        <h1 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
          Controle total da execução
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Sprints automatizadas, prioridades claras e insights em tempo real
          sobre todas as frentes.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-white/20 hover:bg-white/10 lg:flex">
          <Search className="h-4 w-4 text-slate-400" />
          Buscar
          <span className="flex items-center gap-1 rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
            <Command className="h-3 w-3" />
            K
          </span>
        </button>

        <button className="hidden items-center gap-2 rounded-full border border-accent/40 bg-gradient-to-br from-primary/80 to-accent/80 px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_25px_rgba(74,71,255,0.4)] transition hover:from-primary hover:to-accent lg:flex">
          <Zap className="h-4 w-4" />
          Auto Priorizar
        </button>

        <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90 transition hover:border-white/20 hover:bg-white/10">
          <CalendarClock className="h-4 w-4 text-slate-300" />
          Esta semana
          <ChevronDown className="h-4 w-4 text-slate-400" />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-sm font-semibold text-white shadow-[0_12px_24px_rgba(74,71,255,0.45)]">
          AC
        </button>
      </div>
    </header>
  );
}
