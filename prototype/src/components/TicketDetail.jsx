import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileWarning,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { OVERRIDE_REASON_TAGS } from '../data/mockData'

export default function TicketDetail({
  ticket,
  resolution,
  threshold,
  onCitationClick,
  onResolveTicket,
}) {
  // Flow 2 (Conflict) state
  const [selectedConflictOption, setSelectedConflictOption] = useState(null)
  const [selectedReasonTag, setSelectedReasonTag] = useState('')

  // Flow 3 (Low Confidence) state
  const [manualTxnId, setManualTxnId] = useState('')

  // Flow 4 (High-Stakes) state
  const [checkCleared, setCheckCleared] = useState(false)
  const [checkAmount, setCheckAmount] = useState(false)

  // Reset per-ticket interactive inputs when switching tickets
  useEffect(() => {
    setSelectedConflictOption(null)
    setSelectedReasonTag('')
    setManualTxnId('')
    setCheckCleared(false)
    setCheckAmount(false)
  }, [ticket.id])

  const isHighStakesLocked = ticket.amount > threshold
  const canConfirmHighStakes = checkCleared && checkAmount
  const canSubmitConflict = Boolean(selectedConflictOption && selectedReasonTag)

  const handleHighConfidenceApprove = () => {
    onResolveTicket(ticket, {
      decision: `Approved full $${ticket.amount.toLocaleString()} refund to original card`,
      agreedWithAi: true,
      overrideReason: '—',
      ruleLearned: 'Duplicate charge within 30d auto-verified (Policy v2 §3.1)',
      guardrailTriggered: false,
      toastTitle: `Refund approved · $${ticket.amount.toLocaleString()} issued`,
      toastSubtitle: `Logged for ${ticket.id} (${ticket.company}) · High-confidence match`,
      toastType: 'success',
    })
  }

  const handleConflictSubmit = () => {
    if (!canSubmitConflict) return
    const opt = ticket.conflict.options.find((o) => o.id === selectedConflictOption)
    if (!opt) return

    onResolveTicket(ticket, {
      decision: opt.decisionText,
      agreedWithAi: false,
      overrideReason: selectedReasonTag,
      ruleLearned: opt.ruleLearned,
      guardrailTriggered: false,
      toastTitle: opt.toastMessage,
      toastSubtitle: `Reason: ${selectedReasonTag} · Added to Audit Log`,
      toastType: 'override',
    })
  }

  const handleRejectEscalation = () => {
    onResolveTicket(ticket, {
      decision: 'Rejected Tier-3 Escalation — Requested clear wire receipt',
      agreedWithAi: false,
      overrideReason: 'Missing Transaction ID',
      ruleLearned: 'Require legible wire reference before Tier-3 escalation',
      guardrailTriggered: false,
      toastTitle: 'Override logged · Tier-3 escalation rejected',
      toastSubtitle: 'Customer prompted for clear receipt & Transaction ID',
      toastType: 'override',
    })
  }

  const handleManualTxnVerify = () => {
    const cleaned = manualTxnId.trim()
    if (!cleaned) return
    onResolveTicket(ticket, {
      decision: `Verified Transaction ID (${cleaned}) & routed to Billing`,
      agreedWithAi: false,
      overrideReason: 'Manual OCR override',
      ruleLearned: 'Human-entered wire reference unblocks Tier-3 handoff',
      guardrailTriggered: false,
      toastTitle: `Transaction ${cleaned} verified & logged`,
      toastSubtitle: 'Manual evidence override recorded in Audit Log',
      toastType: 'override',
    })
  }

  const handleHighStakesApprove = () => {
    if (isHighStakesLocked && !canConfirmHighStakes) return
    onResolveTicket(ticket, {
      decision: `Confirmed irreversible $${ticket.amount.toLocaleString()} refund (dual-checked)`,
      agreedWithAi: true,
      overrideReason: isHighStakesLocked
        ? `High-Stakes Guardrail (>$${threshold.toLocaleString()})`
        : '—',
      ruleLearned: isHighStakesLocked
        ? `Dual attestation satisfied for >$${threshold.toLocaleString()} ACH refund`
        : 'Standard refund below high-stakes threshold',
      guardrailTriggered: isHighStakesLocked,
      toastTitle: isHighStakesLocked
        ? `Irreversible $${ticket.amount.toLocaleString()} refund confirmed`
        : `Refund approved · $${ticket.amount.toLocaleString()} issued`,
      toastSubtitle: isHighStakesLocked
        ? 'Dual attestation & guardrail event logged to Audit Trail'
        : `Logged for ${ticket.id}`,
      toastType: isHighStakesLocked ? 'guardrail' : 'success',
    })
  }

  return (
    <main className="flex-1 min-w-0 bg-[#f3f5f8] md:overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 py-5 sm:px-6 lg:px-8 space-y-4">
        {/* Ticket header */}
        <div className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <span className="font-semibold text-slate-700">{ticket.id}</span>
              <span>·</span>
              <span>{ticket.channel}</span>
              <span>·</span>
              <span>Invoice {ticket.invoiceId}</span>
            </div>

            {/* Risk / confidence badge */}
            {resolution ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Resolved · {resolution.agreedWithAi ? 'Agreed with AI' : 'Human Override'}
              </span>
            ) : ticket.type === 'high-confidence' && !isHighStakesLocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="h-3.5 w-3.5" />
                {ticket.badgeLabel}
              </span>
            ) : ticket.type === 'conflict' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                <AlertTriangle className="h-3.5 w-3.5" />
                {ticket.badgeLabel}
              </span>
            ) : ticket.type === 'low-confidence' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                <FileWarning className="h-3.5 w-3.5" />
                {ticket.badgeLabel}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
                <Lock className="h-3.5 w-3.5" />
                {isHighStakesLocked
                  ? `High Confidence · ${ticket.confidence}% · Guardrail Locked`
                  : `High Confidence · ${ticket.confidence}% · Below Threshold`}
              </span>
            )}
          </div>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
                {ticket.subject}
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                {ticket.customerName} ({ticket.company}) · {ticket.plan}
                {ticket.daysSinceCharge !== null
                  ? ` · Day ${ticket.daysSinceCharge} since charge`
                  : ''}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-[10px] uppercase tracking-wider font-medium text-slate-400">
                Requested
              </p>
              <p className="text-xl font-semibold font-mono text-slate-900">
                ${ticket.amount.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Thread messages */}
        <div className="space-y-3">
          {ticket.messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-4 text-sm leading-relaxed shadow-[0_1px_2px_rgba(15,23,42,0.03)] ${
                msg.isCustomer
                  ? 'border-slate-200/90 bg-white'
                  : 'border-indigo-200/70 bg-gradient-to-br from-indigo-50/70 to-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-slate-900">
                    {msg.sender}
                  </span>
                  <span className="text-[11px] text-slate-400">{msg.role}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">{msg.time}</span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                {msg.body}
              </p>
            </div>
          ))}
        </div>

        {/* AI Recommendation & Citation Bar */}
        <div className="rounded-2xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 bg-slate-50/70">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              AI Recommendation &amp; Evidence
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              Confidence: {ticket.confidence}%
            </span>
          </div>

          <div className="p-4 space-y-3.5">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {ticket.aiRecommendation}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {ticket.aiSummary}
              </p>
            </div>

            {/* Inline Citation Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-medium text-slate-400">
                Citations:
              </span>
              {ticket.citations.map((cite) => (
                <button
                  key={cite.id}
                  type="button"
                  onClick={() => onCitationClick(cite.docId, cite.targetId)}
                  className="inline-flex items-center gap-1 rounded-md border border-indigo-200 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-medium text-indigo-700 hover:bg-indigo-100 hover:border-indigo-300 transition-colors cursor-pointer"
                >
                  <span>[{cite.label}]</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Already resolved banner */}
        {resolution ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Decision Logged to Audit Trail
              </span>
              <span className="text-[11px] font-mono text-emerald-700">
                {resolution.timestamp}
              </span>
            </div>
            <p className="text-xs text-emerald-800">{resolution.decision}</p>
            <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-emerald-700">
              <span>
                <strong>Reason:</strong> {resolution.overrideReason}
              </span>
              <span>
                <strong>Rule Learned:</strong> {resolution.ruleLearned}
              </span>
            </div>
          </div>
        ) : (
          /* Active action panel per ticket flow */
          <>
            {/* FLOW 1: High-Confidence Case */}
            {ticket.type === 'high-confidence' && !isHighStakesLocked && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-emerald-900">
                    Policy &amp; ledger verified — 1-click safe approval
                  </p>
                  <p className="text-[11px] text-emerald-700 mt-0.5">
                    Click either citation above to verify the exact sentence in the right-hand panel.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleHighConfidenceApprove}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-emerald-700 transition-colors shadow-xs shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Approve &amp; Issue ${ticket.amount.toLocaleString()} Refund
                </button>
              </div>
            )}

            {/* FLOW 2: Conflicting Sources */}
            {ticket.type === 'conflict' && (
              <div className="space-y-4">
                {/* Conflict banner */}
                <div className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 flex items-start gap-3">
                  <AlertTriangle className="h-4.5 w-4.5 text-rose-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-rose-900">
                      {ticket.conflict.banner}
                    </p>
                    <p className="text-[11px] text-rose-700 mt-0.5">
                      Auto-approve disabled. Chargeback threat flagged — compare both clauses below and pick a quick reason before sending.
                    </p>
                  </div>
                </div>

                {/* Side-by-side diff */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onCitationClick(
                        ticket.conflict.legacy.docId,
                        ticket.conflict.legacy.targetId,
                      )
                    }
                    className="text-left rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 hover:border-amber-300 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-amber-900">
                        Legacy Policy (2025)
                      </span>
                      <span className="text-[10px] font-mono text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                        {ticket.conflict.legacy.ref}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed border-l-2 border-amber-400 pl-2.5">
                      &ldquo;{ticket.conflict.legacy.quote}&rdquo;
                    </p>
                    <p className="text-[10px] text-amber-700 font-medium mt-2">
                      Click to inspect in panel →
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onCitationClick(
                        ticket.conflict.updated.docId,
                        ticket.conflict.updated.targetId,
                      )
                    }
                    className="text-left rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 hover:border-indigo-300 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold text-indigo-900">
                        Updated Policy (2026 v2)
                      </span>
                      <span className="text-[10px] font-mono text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                        {ticket.conflict.updated.ref}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed border-l-2 border-indigo-500 pl-2.5">
                      &ldquo;{ticket.conflict.updated.quote}&rdquo;
                    </p>
                    <p className="text-[10px] text-indigo-700 font-medium mt-2">
                      Click to inspect in panel →
                    </p>
                  </button>
                </div>

                {/* Winning rule selection + Reason tag */}
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-700">
                      1. Choose winning rule or manual override
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {ticket.conflict.options.map((opt) => {
                        const isPicked = selectedConflictOption === opt.id
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setSelectedConflictOption(opt.id)}
                            className={`text-left rounded-lg border px-3.5 py-2.5 transition-all cursor-pointer ${
                              isPicked
                                ? 'border-slate-900 bg-white ring-1 ring-slate-900/10'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <p className="text-xs font-semibold text-slate-900">
                              {opt.label}
                            </p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {opt.detail}
                            </p>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-700">
                      2. Select reason tag (required for audit log)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {OVERRIDE_REASON_TAGS.map((tag) => {
                        const isActive = selectedReasonTag === tag
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setSelectedReasonTag(tag)}
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                              isActive
                                ? 'border-slate-900 bg-slate-900 text-white'
                                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {tag}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      disabled={!canSubmitConflict}
                      onClick={handleConflictSubmit}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                        canSubmitConflict
                          ? 'bg-slate-900 text-white hover:bg-slate-800 cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Apply Decision &amp; Log Override
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* FLOW 3: Low Confidence / Unclear Input */}
            {ticket.type === 'low-confidence' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/45 p-4 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <FileWarning className="h-4.5 w-4.5 text-amber-700 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-amber-900">
                        Proof is unclear. Transaction ID is missing on the cropped receipt.
                      </p>
                      <p className="text-[11px] text-amber-800 mt-0.5">
                        Ask for the full receipt before approving. Attachment{' '}
                        <span className="font-mono font-medium">
                          {ticket.unclearEvidence.attachmentName}
                        </span>{' '}
                        scored 41% OCR confidence.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCitationClick('receipt-elena', null)}
                    className="text-[11px] font-medium text-amber-800 underline hover:text-amber-950 shrink-0 cursor-pointer"
                  >
                    View receipt
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  {/* Option A: Reject escalation */}
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        Override AI Escalation
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Keep out of Tier-3 queue until Elena sends a legible wire receipt with the bank reference visible.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRejectEscalation}
                      className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Request clear receipt
                    </button>
                  </div>

                  {/* Option B: Manual Transaction ID */}
                  <div className="rounded-lg border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
                    <div>
                      <label
                        htmlFor="manual-txn-id"
                        className="text-xs font-semibold text-slate-900"
                      >
                        Or Enter Verified Transaction ID
                      </label>
                      <input
                        id="manual-txn-id"
                        type="text"
                        placeholder="e.g. WF-2026-88412"
                        value={manualTxnId}
                        onChange={(e) => setManualTxnId(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={!manualTxnId.trim()}
                      onClick={handleManualTxnVerify}
                      className={`w-full rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                        manualTxnId.trim()
                          ? 'bg-indigo-600 text-white hover:bg-indigo-700 cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      Verify ID &amp; Route to Billing
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* FLOW 4: High-Stakes Irreversible Action */}
            {ticket.type === 'high-stakes' && (
              <div
                className={`rounded-xl border p-4 space-y-4 ${
                  isHighStakesLocked
                    ? 'border-rose-300 bg-rose-50/60'
                    : 'border-emerald-200 bg-emerald-50/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {isHighStakesLocked ? (
                      <ShieldAlert className="h-5 w-5 text-rose-600 mt-0.5 shrink-0" />
                    ) : (
                      <ShieldCheck className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          isHighStakesLocked ? 'text-rose-900' : 'text-emerald-900'
                        }`}
                      >
                        {isHighStakesLocked
                          ? `Pause. Refunds over $${threshold.toLocaleString()} need manual sign off.`
                          : `Below High-Stakes Threshold (≤$${threshold.toLocaleString()})`}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isHighStakesLocked ? 'text-rose-700' : 'text-emerald-700'
                        }`}
                      >
                        {isHighStakesLocked
                          ? 'One-click approval is locked because refunds are irreversible. Complete both checks below to unlock.'
                          : 'You raised the approval threshold above $1,450 during setup, so this ticket is unlocked.'}
                      </p>
                    </div>
                  </div>
                  {isHighStakesLocked && (
                    <span className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-white px-2 py-1 text-[10px] font-semibold text-rose-700 shrink-0">
                      <Lock className="h-3 w-3" />
                      Locked
                    </span>
                  )}
                </div>

                {isHighStakesLocked && (
                  <div className="space-y-2 rounded-lg border border-rose-200/80 bg-white p-3.5">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={checkCleared}
                        onChange={(e) => setCheckCleared(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-rose-600 cursor-pointer"
                      />
                      <span className="text-xs font-medium text-slate-800">
                        Verified original payment cleared
                        <span className="block text-[11px] font-normal text-slate-500">
                          Confirmed ACH settlement on INV-9412 with zero pending bank returns.
                        </span>
                      </span>
                    </label>

                    <div className="h-px bg-slate-100" />

                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={checkAmount}
                        onChange={(e) => setCheckAmount(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-rose-600 cursor-pointer"
                      />
                      <span className="text-xs font-medium text-slate-800">
                        Payment method matches original charge (${ticket.amount.toLocaleString()})
                        <span className="block text-[11px] font-normal text-slate-500">
                          Refund destination matches Veridian Labs corporate billing account.
                        </span>
                      </span>
                    </label>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={isHighStakesLocked && !canConfirmHighStakes}
                    onClick={handleHighStakesApprove}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                      !isHighStakesLocked
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer'
                        : canConfirmHighStakes
                          ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-xs cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Confirm and log decision
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  )
}
