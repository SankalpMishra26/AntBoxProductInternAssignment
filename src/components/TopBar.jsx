import {
  Activity,
  Inbox,
  Lock,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'

export default function TopBar({
  activeView,
  setActiveView,
  pendingCount,
  auditCount,
  threshold,
  trustMetrics,
  onReset,
}) {
  return (
    <header className="h-14 border-b border-slate-200 bg-white px-4 flex items-center justify-between gap-4 shrink-0 z-20">
      {/* Brand + Navigation */}
      <div className="flex items-center gap-5 min-w-0">
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-white">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="leading-none">
            <span className="text-sm font-semibold tracking-tight text-slate-900">
              TrustDesk
            </span>
            <span className="hidden sm:inline-block ml-2 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
              Refunds &amp; Escalations
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-1 rounded-lg bg-slate-100/90 p-0.5 border border-slate-200/70">
          <button
            type="button"
            onClick={() => setActiveView('triage')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              activeView === 'triage'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Inbox className="h-3.5 w-3.5" />
            <span>Triage Queue</span>
            <span
              className={`ml-0.5 rounded-full px-1.5 py-0.2 text-[10px] tabular-nums font-semibold ${
                pendingCount > 0
                  ? 'bg-slate-900 text-white'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {pendingCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveView('audit')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
              activeView === 'audit'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>Audit Log &amp; Trust</span>
            {auditCount > 0 && (
              <span className="ml-0.5 rounded-full bg-indigo-100 px-1.5 py-0.2 text-[10px] tabular-nums font-semibold text-indigo-700">
                {auditCount}
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Right side: compact Trust widget + threshold pill + Reset Demo */}
      <div className="flex items-center gap-2.5 shrink-0">
        {/* Compact Team Trust & Calibration pill */}
        <button
          type="button"
          onClick={() => setActiveView('audit')}
          title="View Team Trust & Calibration"
          className="hidden lg:flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs hover:bg-slate-100/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Agreement</span>
            <span className="font-semibold tabular-nums text-slate-900">
              {trustMetrics.agreementRate === null
                ? '—'
                : `${trustMetrics.agreementRate}%`}
            </span>
          </div>
          <span className="h-3 w-px bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Overrides</span>
            <span className="font-semibold tabular-nums text-indigo-700">
              {trustMetrics.overridesLearned}
            </span>
          </div>
          <span className="h-3 w-px bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Guardrails</span>
            <span className="font-semibold tabular-nums text-rose-700">
              {trustMetrics.guardrailsTriggered}
            </span>
          </div>
        </button>

        <div className="hidden md:flex items-center gap-1.5 rounded-lg border border-rose-200/80 bg-rose-50/60 px-2.5 py-1.5 text-[11px] font-medium text-rose-700">
          <Lock className="h-3 w-3" />
          <span className="tabular-nums">Lock &gt;${threshold.toLocaleString()}</span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Reset Demo</span>
        </button>
      </div>
    </header>
  )
}
