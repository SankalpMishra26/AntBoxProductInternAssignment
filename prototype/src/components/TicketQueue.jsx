import {
  AlertTriangle,
  CheckCircle2,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'

function getQueueBadge(ticket, isResolved, isHighStakesLocked) {
  if (isResolved) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
        <CheckCircle2 className="h-2.5 w-2.5" />
        Resolved
      </span>
    )
  }

  if (ticket.type === 'high-confidence' && !isHighStakesLocked) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        Safe · {ticket.confidence}%
      </span>
    )
  }

  if (ticket.type === 'conflict') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-medium text-rose-700">
        <AlertTriangle className="h-2.5 w-2.5" />
        Conflict
      </span>
    )
  }

  if (ticket.type === 'low-confidence') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-medium text-amber-800">
        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Low · {ticket.confidence}%
      </span>
    )
  }

  if (isHighStakesLocked) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200 px-2 py-0.5 text-[10px] font-medium text-rose-700">
        <Lock className="h-2.5 w-2.5" />
        High-Stakes
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      {ticket.confidence}%
    </span>
  )
}

export default function TicketQueue({
  tickets,
  selectedTicketId,
  onSelectTicket,
  resolvedMap,
  threshold,
  trustMetrics,
  onOpenAudit,
}) {
  const remainingCount = tickets.filter((t) => !resolvedMap[t.id]).length

  return (
    <aside className="w-full lg:w-[272px] xl:w-[292px] border-b lg:border-b-0 lg:border-r border-slate-200/90 bg-white flex flex-col shrink-0 min-h-0">
      {/* Queue header */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Queue
          </h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {remainingCount} awaiting review · {tickets.length} total
          </p>
        </div>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 tabular-nums">
          {tickets.length - remainingCount}/{tickets.length}
        </span>
      </div>

      {/* Ticket list */}
      <div className="max-h-[260px] lg:max-h-none lg:flex-1 overflow-y-auto divide-y divide-slate-100">
        {tickets.map((ticket) => {
          const isSelected = ticket.id === selectedTicketId
          const isResolved = Boolean(resolvedMap[ticket.id])
          const isHighStakesLocked = ticket.amount > threshold

          return (
            <button
              key={ticket.id}
              type="button"
              onClick={() => onSelectTicket(ticket.id)}
              className={`w-full text-left px-4 py-3.5 transition-colors relative cursor-pointer ${
                isSelected
                  ? 'bg-indigo-50/55'
                  : 'bg-white hover:bg-slate-50/80'
              }`}
            >
              {isSelected && (
                <span className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-600 rounded-r" />
              )}

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0 ${ticket.avatarColor}`}
                  >
                    {ticket.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">
                      {ticket.customerName}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {ticket.company} · {ticket.shortId}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold font-mono text-slate-900 shrink-0">
                  ${ticket.amount.toLocaleString()}
                </span>
              </div>

              <p
                className={`text-xs mt-2 line-clamp-1 ${
                  isResolved ? 'text-slate-400 line-through' : 'text-slate-600'
                }`}
              >
                {ticket.subject}
              </p>

              <div className="flex items-center justify-between gap-2 mt-2.5">
                {getQueueBadge(ticket, isResolved, isHighStakesLocked)}
                <span className="text-[10px] text-slate-400 shrink-0">
                  {ticket.receivedAt}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Persistent compact Team Trust & Calibration widget */}
      <div className="border-t border-slate-200 bg-slate-50/80 p-3.5 shrink-0">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-slate-700" />
            <span className="text-[11px] font-semibold text-slate-700">
              Team Trust
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenAudit}
            className="text-[10px] font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer"
          >
            Audit log →
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-2">
            <p className="text-[10px] text-slate-400 leading-tight">Agreement</p>
            <p className="text-sm font-semibold tabular-nums text-slate-900 mt-0.5">
              {trustMetrics.agreementRate === null
                ? '—'
                : `${trustMetrics.agreementRate}%`}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-2">
            <p className="text-[10px] text-slate-400 leading-tight">Overrides</p>
            <p className="text-sm font-semibold tabular-nums text-indigo-700 mt-0.5">
              {trustMetrics.overridesLearned}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-2">
            <p className="text-[10px] text-slate-400 leading-tight flex items-center gap-0.5">
              Guardrails
            </p>
            <p className="text-sm font-semibold tabular-nums text-rose-700 mt-0.5 flex items-center gap-1">
              {trustMetrics.guardrailsTriggered}
              {trustMetrics.guardrailsTriggered > 0 && (
                <ShieldAlert className="h-3 w-3 text-rose-500" />
              )}
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
