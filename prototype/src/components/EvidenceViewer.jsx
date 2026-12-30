import { useEffect } from 'react'
import {
  AlertCircle,
  BookOpen,
  FileWarning,
  ReceiptText,
  Terminal,
} from 'lucide-react'
import { POLICY_DOCUMENTS } from '../data/mockData'

function WireReceiptPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-900 font-mono">
            wire_receipt_scan_blur.png
          </p>
          <p className="text-[11px] text-slate-500">
            Uploaded by Elena Gomez · OCR confidence: 41%
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2 py-0.5 text-[10px] font-medium text-amber-800">
          <FileWarning className="h-3 w-3" />
          Unreadable Region
        </span>
      </div>

      {/* Simulated scanned wire receipt */}
      <div className="relative rounded-xl border border-slate-200 bg-white p-5 shadow-xs overflow-hidden select-none">
        <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-3">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold">
              First Horizon Bank
            </p>
            <p className="text-xs font-medium text-slate-700 mt-0.5">
              Outgoing Wire Transfer Advice
            </p>
          </div>
          <span className="text-[10px] font-mono text-slate-400">COPY / MOBILE</span>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Sender</span>
            <span className="font-medium text-slate-700">Elena Gomez</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Beneficiary</span>
            <span className="font-medium text-slate-700">ClearDesk SaaS Inc.</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Amount</span>
            <span className="font-mono font-semibold text-slate-900">$310.00 USD</span>
          </div>

          {/* Highlighted unreadable/blurred region */}
          <div className="relative mt-2 rounded-lg border-2 border-dashed border-amber-500 bg-amber-50/70 p-3">
            <div className="flex items-center justify-between text-[11px] text-amber-800 font-medium mb-2">
              <span className="flex items-center gap-1">
                <AlertCircle className="h-3.5 w-3.5" />
                OCR Failure Zone
              </span>
              <span className="font-mono text-[10px] bg-amber-200/70 px-1.5 py-0.5 rounded">
                41% conf
              </span>
            </div>

            <div className="space-y-1.5 filter blur-[2.8px] opacity-60 pointer-events-none">
              <div className="flex justify-between font-mono text-xs text-slate-800">
                <span>Ref / Txn ID:</span>
                <span>WF-2026-88412-X9</span>
              </div>
              <div className="flex justify-between font-mono text-xs text-slate-800">
                <span>Value Date:</span>
                <span>Dec 21, 2026 14:22</span>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-amber-200/80 text-[11px] text-amber-900 leading-snug">
              <strong>Missing required field:</strong> Bank Transaction ID &amp; value date obscured by glare/crop.
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs text-slate-600 leading-relaxed">
        Per <span className="font-semibold text-slate-800">Refund Policy v2 §5.1</span>, Tier-3 Billing requires a verified transaction ID before initiating any wire reversal investigation.
      </div>
    </div>
  )
}

export default function EvidenceViewer({
  activeDocId,
  setActiveDocId,
  highlightTargetId,
  showReceiptTab,
}) {
  useEffect(() => {
    if (!highlightTargetId) return
    const timer = setTimeout(() => {
      const el = document.getElementById(highlightTargetId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 60)
    return () => clearTimeout(timer)
  }, [highlightTargetId, activeDocId])

  const activeDoc = POLICY_DOCUMENTS.find((d) => d.id === activeDocId)

  const tabs = [
    ...(showReceiptTab
      ? [
          {
            id: 'receipt-elena',
            label: 'Wire Receipt',
            icon: ReceiptText,
            badge: '41%',
          },
        ]
      : []),
    ...POLICY_DOCUMENTS.map((doc) => ({
      id: doc.id,
      label: doc.shortTitle,
      icon: doc.type === 'log' ? Terminal : BookOpen,
      badge: doc.status === 'legacy' ? 'Legacy' : null,
    })),
  ]

  return (
    <aside className="w-full lg:w-[332px] xl:w-[380px] border-t lg:border-t-0 lg:border-l border-slate-200/90 bg-[#f8fafc] flex flex-col shrink-0 min-h-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-slate-200 bg-white">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Source Policy &amp; Evidence
          </h2>
          <span className="text-[11px] text-slate-400">
            Click citations to jump
          </span>
        </div>

        {/* Document tabs */}
        <div className="flex items-center gap-1.5 mt-2.5 overflow-x-auto pb-0.5">
          {tabs.map((tab) => {
            const isActive = activeDocId === tab.id
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveDocId(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span>{tab.label}</span>
                {tab.badge && !isActive && (
                  <span
                    className={`rounded px-1 text-[9px] font-semibold ${
                      tab.badge === 'Legacy'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Viewer body */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeDocId === 'receipt-elena' ? (
          <WireReceiptPreview />
        ) : activeDoc?.type === 'policy' ? (
          <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-slate-900 font-mono">
                  {activeDoc.title}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {activeDoc.version} · Updated {activeDoc.updatedAt}
                </p>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium border ${
                  activeDoc.status === 'active'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                }`}
              >
                {activeDoc.status === 'active' ? 'Active' : 'Legacy'}
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {activeDoc.sections.map((section) => (
                <div key={section.id} className="p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-700">
                      {section.ref}
                    </span>
                    <h3 className="text-xs font-semibold text-slate-900">
                      {section.heading}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {section.paragraphs.map((p) => {
                      const isHighlighted = highlightTargetId === p.id
                      return (
                        <p
                          key={p.id}
                          id={p.id}
                          className={`text-xs leading-relaxed text-slate-600 transition-colors ${
                            isHighlighted
                              ? 'citation-highlight text-slate-900 font-medium'
                              : ''
                          } ${
                            p.conflict && !isHighlighted
                              ? 'border-l-2 border-amber-400 pl-2.5 bg-amber-50/40 py-1 rounded-r'
                              : ''
                          }`}
                        >
                          {p.text}
                          {isHighlighted && (
                            <span className="ml-1.5 inline-flex items-center rounded bg-amber-300/60 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-amber-950 align-middle">
                              Cited
                            </span>
                          )}
                        </p>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeDoc?.type === 'log' ? (
          <div className="rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-slate-900 font-mono">
                  {activeDoc.title}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {activeDoc.version} · {activeDoc.updatedAt}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Live
              </span>
            </div>

            <div className="p-3 space-y-2">
              {activeDoc.entries.map((entry) => {
                const isHighlighted = highlightTargetId === entry.id
                return (
                  <div
                    key={entry.id}
                    id={entry.id}
                    className={`rounded-lg border p-3 transition-all ${
                      isHighlighted
                        ? 'citation-highlight border-amber-300 bg-amber-50/80'
                        : 'border-slate-100 bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-semibold text-slate-900">
                        {entry.event}
                      </span>
                      <span className="text-xs font-mono font-semibold text-slate-900">
                        {entry.amount}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">
                      {entry.ref} · {entry.timestamp}
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {entry.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
