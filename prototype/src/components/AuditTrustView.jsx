import {
  CheckCircle2,
  Download,
  GitBranch,
  Inbox,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

function downloadAuditCsv(auditLog) {
  const headers = [
    'Timestamp',
    'Ticket ID',
    'Customer',
    'AI Suggestion',
    'Human Decision',
    'Override Reason',
    'Rule Learned',
  ]
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`
  const rows = auditLog.map((e) =>
    [
      e.timestamp,
      e.ticketId,
      e.customer,
      e.aiSuggestion,
      e.humanDecision,
      e.overrideReason,
      e.ruleLearned,
    ]
      .map(escape)
      .join(','),
  )
  const csv = [headers.join(','), ...rows].join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'cleardesk-audit-log.csv'
  link.click()
  URL.revokeObjectURL(url)
}

export default function AuditTrustView({
  auditLog,
  trustMetrics,
  threshold,
  onGoToQueue,
}) {
  return (
    <div className="flex-1 overflow-y-auto bg-slate-50/70">
      <div className="max-w-6xl mx-auto px-5 py-7 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-slate-900 tracking-tight">
              Audit Log &amp; Team Trust Calibration
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Every approval, override, and high-stakes guardrail decision is logged in real time so leads know when to trust the copilot.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToQueue}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
          >
            <Inbox className="h-3.5 w-3.5" />
            Back to Triage Queue
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                AI Agreement Rate
              </span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-semibold tabular-nums text-slate-900 mt-2">
              {trustMetrics.agreementRate === null
                ? '—'
                : `${trustMetrics.agreementRate}%`}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              {trustMetrics.totalDecisions === 0
                ? 'Awaiting first ticket decision'
                : `${trustMetrics.agreedCount} of ${trustMetrics.totalDecisions} decisions matched AI`}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Overrides Learned
              </span>
              <GitBranch className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="text-2xl font-semibold tabular-nums text-indigo-700 mt-2">
              {trustMetrics.overridesLearned}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Converted into policy precedence rules
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                High-Stakes Guardrails Triggered
              </span>
              <ShieldAlert className="h-4 w-4 text-rose-600" />
            </div>
            <p className="text-2xl font-semibold tabular-nums text-rose-700 mt-2">
              {trustMetrics.guardrailsTriggered}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Threshold locked at &gt;${threshold.toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">
                Total Decisions Logged
              </span>
              <CheckCircle2 className="h-4 w-4 text-slate-500" />
            </div>
            <p className="text-2xl font-semibold tabular-nums text-slate-900 mt-2">
              {trustMetrics.totalDecisions}
            </p>
            <p className="text-[11px] text-slate-400 mt-1">
              Timestamped, immutable session log
            </p>
          </div>
        </div>

        {/* Audit Table */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Live Decision Audit Log
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-400 tabular-nums">
                {auditLog.length} {auditLog.length === 1 ? 'entry' : 'entries'}
              </span>
              {auditLog.length > 0 && (
                <button
                  type="button"
                  onClick={() => downloadAuditCsv(auditLog)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              )}
            </div>
          </div>

          {auditLog.length === 0 ? (
            <div className="p-12 text-center space-y-3">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">
                  No decisions logged yet
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Approve, override, or verify a ticket in the Triage Queue to watch calibration metrics update live.
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3">Timestamp</th>
                    <th className="px-4 py-3">Ticket ID</th>
                    <th className="px-4 py-3">AI Suggestion</th>
                    <th className="px-4 py-3">Human Decision</th>
                    <th className="px-4 py-3">Override Reason</th>
                    <th className="px-5 py-3">Rule Learned</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {auditLog.map((entry) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-slate-50/70 transition-colors align-top"
                    >
                      <td className="px-5 py-3.5 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {entry.timestamp}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="font-mono font-semibold text-slate-900">
                          {entry.ticketId}
                        </span>
                        <span className="block text-[11px] text-slate-400">
                          {entry.customer}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 max-w-[200px]">
                        {entry.aiSuggestion}
                      </td>
                      <td className="px-4 py-3.5 max-w-[220px]">
                        <div className="flex items-start gap-1.5">
                          <span
                            className={`mt-1 h-1.5 w-1.5 rounded-full shrink-0 ${
                              entry.guardrailTriggered
                                ? 'bg-rose-500'
                                : entry.agreedWithAi
                                  ? 'bg-emerald-500'
                                  : 'bg-indigo-500'
                            }`}
                          />
                          <span className="font-medium text-slate-900">
                            {entry.humanDecision}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {entry.overrideReason === '—' ? (
                          <span className="text-slate-400">—</span>
                        ) : (
                          <span
                            className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium border ${
                              entry.guardrailTriggered
                                ? 'border-rose-200 bg-rose-50 text-rose-700'
                                : 'border-indigo-200 bg-indigo-50 text-indigo-700'
                            }`}
                          >
                            {entry.overrideReason}
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 max-w-[220px]">
                        {entry.ruleLearned}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
