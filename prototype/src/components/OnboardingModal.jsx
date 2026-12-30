import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Inbox,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { SAMPLE_SOURCES, WORKFLOW_OPTIONS } from '../data/mockData'

export default function OnboardingModal({
  threshold,
  setThreshold,
  onComplete,
}) {
  const [step, setStep] = useState(1)
  const [selectedWorkflow, setSelectedWorkflow] = useState('refunds-escalations')
  const [parseState, setParseState] = useState('idle') // idle | parsing | done
  const [parsedIndex, setParsedIndex] = useState(-1)

  const handleLoadSample = () => {
    setParseState('parsing')
    setParsedIndex(0)

    setTimeout(() => setParsedIndex(1), 320)
    setTimeout(() => setParsedIndex(2), 680)
    setTimeout(() => {
      setParsedIndex(3)
      setParseState('done')
    }, 1050)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/45 backdrop-blur-xs p-4 animate-fade-in overflow-y-auto">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.28)] overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 bg-gradient-to-r from-slate-50 via-white to-indigo-50/40">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-indigo-900 text-white shadow-sm">
              <ShieldCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-900 tracking-tight">
                ClearDesk · Quick Setup
              </h1>
              <p className="text-xs text-slate-500">
                Ready in under 2 minutes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <span
              className={`h-1.5 w-6 rounded-full transition-colors ${
                step === 1 ? 'bg-slate-900' : 'bg-emerald-500'
              }`}
            />
            <span
              className={`h-1.5 w-6 rounded-full transition-colors ${
                step === 2 ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            />
            <span className="ml-1.5 tabular-nums">Step {step}/2</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 1 ? (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
                  Configure workflow & guardrails
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Start with one high-volume workflow and define when the copilot must pause for human sign-off.
                </p>
              </div>

              {/* Workflow selection */}
              <div className="space-y-2.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  1. Support Workflow
                </label>
                <div className="space-y-2">
                  {WORKFLOW_OPTIONS.map((wf) => {
                    const isSelected = selectedWorkflow === wf.id
                    return (
                      <button
                        key={wf.id}
                        type="button"
                        disabled={!wf.enabled}
                        onClick={() => wf.enabled && setSelectedWorkflow(wf.id)}
                        className={`w-full text-left rounded-xl border px-4 py-3 transition-all ${
                          isSelected
                            ? 'border-slate-900 bg-slate-50/80 ring-1 ring-slate-900/10 cursor-pointer'
                            : wf.enabled
                              ? 'border-slate-200 hover:border-slate-300 cursor-pointer'
                              : 'border-slate-100 bg-slate-50/40 opacity-55 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900">
                              {wf.name}
                            </span>
                            {wf.recommended && (
                              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                                Ready for demo
                              </span>
                            )}
                            {!wf.enabled && (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                                Coming soon
                              </span>
                            )}
                          </div>
                          {isSelected && (
                            <CheckCircle2 className="h-4.5 w-4.5 text-slate-900 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{wf.description}</p>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Threshold control */}
              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <label
                      htmlFor="threshold-input"
                      className="text-xs font-semibold uppercase tracking-wider text-slate-600 flex items-center gap-1.5"
                    >
                      <Lock className="h-3.5 w-3.5 text-rose-500" />
                      2. High-Stakes Approval Threshold
                    </label>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Refunds above this amount lock one-click approval behind dual checkboxes.
                    </p>
                  </div>
                  <div className="relative shrink-0">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                      $
                    </span>
                    <input
                      id="threshold-input"
                      type="number"
                      min={100}
                      max={5000}
                      step={50}
                      value={threshold}
                      onChange={(e) => {
                        const val = Number(e.target.value)
                        if (!Number.isNaN(val)) {
                          setThreshold(Math.max(100, Math.min(5000, val)))
                        }
                      }}
                      className="w-24 rounded-lg border border-slate-300 bg-white pl-6 pr-2.5 py-1.5 text-sm font-semibold text-slate-900 font-mono focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="range"
                    min={100}
                    max={2500}
                    step={50}
                    value={Math.min(2500, threshold)}
                    onChange={(e) => setThreshold(Number(e.target.value))}
                    className="w-full accent-slate-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono mt-0.5">
                    <span>$100</span>
                    <span>Default: $1,000</span>
                    <span>$2,500</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Continue to Policies &amp; Queue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 tracking-tight">
                  Connect policies & live ticket queue
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Load the sample workspace to test inline citations, policy conflict checks, unclear inputs, and your{' '}
                  <span className="font-semibold text-slate-700">
                    ${threshold.toLocaleString()}
                  </span>{' '}
                  guardrail.
                </p>
              </div>

              {parseState === 'idle' ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 p-6 text-center space-y-4">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-xs">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">
                      One-click sandbox dataset
                    </p>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Indexes <span className="font-mono text-slate-700">Refund_Policy_2025.pdf</span>,{' '}
                      <span className="font-mono text-slate-700">Refund_Policy_2026_v2.pdf</span>, and 4 realistic live tickets.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-all shadow-xs cursor-pointer"
                  >
                    Load Sample Refund Policies &amp; Live Ticket Queue
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {SAMPLE_SOURCES.map((source, idx) => {
                    const isDone = parsedIndex > idx || parseState === 'done'
                    const isCurrent = parsedIndex === idx && parseState === 'parsing'
                    const Icon = source.id === 'live-queue' ? Inbox : FileText
                    return (
                      <div
                        key={source.id}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-all ${
                          isDone
                            ? 'border-emerald-200 bg-emerald-50/40'
                            : isCurrent
                              ? 'border-indigo-200 bg-indigo-50/40'
                              : 'border-slate-200 bg-white opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-lg border shrink-0 ${
                              isDone
                                ? 'border-emerald-200 bg-white text-emerald-600'
                                : 'border-slate-200 bg-white text-slate-500'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-900 font-mono truncate">
                              {source.filename}
                            </p>
                            <p className="text-xs text-slate-500">{source.meta}</p>
                          </div>
                        </div>

                        <div className="shrink-0 ml-3">
                          {isDone ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                              <CheckCircle2 className="h-4 w-4" />
                              Indexed
                            </span>
                          ) : isCurrent ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700">
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              Parsing…
                            </span>
                          ) : (
                            <span className="text-xs text-slate-400">Queued</span>
                          )}
                        </div>
                      </div>
                    )
                  })}

                  {parseState === 'done' && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-800 flex items-center justify-between gap-2 mt-2">
                      <span>
                        <strong>Heads up:</strong> 1 conflict detected between{' '}
                        <span className="font-mono">2025</span> and{' '}
                        <span className="font-mono">2026_v2</span> policies (Ticket #1042).
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1)
                    setParseState('idle')
                    setParsedIndex(-1)
                  }}
                  className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={parseState !== 'done'}
                  onClick={onComplete}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                    parseState === 'done'
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs cursor-pointer'
                      : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Open Queue
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
