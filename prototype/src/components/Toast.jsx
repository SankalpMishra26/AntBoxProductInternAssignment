import { CheckCircle2, Info, ShieldAlert, X } from 'lucide-react'

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null

  const variants = {
    success: {
      icon: CheckCircle2,
      iconClass: 'text-emerald-600',
      borderClass: 'border-emerald-200',
      bgClass: 'bg-white',
    },
    override: {
      icon: Info,
      iconClass: 'text-indigo-600',
      borderClass: 'border-indigo-200',
      bgClass: 'bg-white',
    },
    guardrail: {
      icon: ShieldAlert,
      iconClass: 'text-rose-600',
      borderClass: 'border-rose-200',
      bgClass: 'bg-white',
    },
  }

  const config = variants[toast.type] || variants.success
  const Icon = config.icon

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-toast">
      <div
        className={`flex items-start gap-3 rounded-xl border ${config.borderClass} ${config.bgClass} px-4 py-3 shadow-lg shadow-slate-900/8 max-w-sm`}
      >
        <Icon className={`h-4.5 w-4.5 mt-0.5 shrink-0 ${config.iconClass}`} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-900 leading-snug">{toast.title}</p>
          {toast.subtitle && (
            <p className="text-xs text-slate-500 mt-0.5 leading-snug">{toast.subtitle}</p>
          )}
        </div>
        <button
          onClick={onDismiss}
          className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
