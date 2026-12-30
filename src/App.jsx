import { useEffect, useMemo, useRef, useState } from 'react'
import { INITIAL_TICKETS } from './data/mockData'
import OnboardingModal from './components/OnboardingModal'
import TopBar from './components/TopBar'
import TicketQueue from './components/TicketQueue'
import TicketDetail from './components/TicketDetail'
import EvidenceViewer from './components/EvidenceViewer'
import AuditTrustView from './components/AuditTrustView'
import Toast from './components/Toast'

function formatTimestamp() {
  const now = new Date()
  return now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
}

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [threshold, setThreshold] = useState(1000)
  const [activeView, setActiveView] = useState('triage') // triage | audit
  const [selectedTicketId, setSelectedTicketId] = useState(INITIAL_TICKETS[0].id)
  const [resolvedMap, setResolvedMap] = useState({})
  const [auditLog, setAuditLog] = useState([])
  const [activeDocId, setActiveDocId] = useState(INITIAL_TICKETS[0].defaultEvidenceDocId)
  const [highlightTargetId, setHighlightTargetId] = useState(null)
  const [toast, setToast] = useState(null)

  const toastTimerRef = useRef(null)
  const highlightTimerRef = useRef(null)

  const selectedTicket = useMemo(
    () => INITIAL_TICKETS.find((t) => t.id === selectedTicketId) || INITIAL_TICKETS[0],
    [selectedTicketId],
  )

  const trustMetrics = useMemo(() => {
    const totalDecisions = auditLog.length
    const agreedCount = auditLog.filter((e) => e.agreedWithAi).length
    const overridesLearned = auditLog.filter((e) => !e.agreedWithAi).length
    const guardrailsTriggered = auditLog.filter((e) => e.guardrailTriggered).length
    const agreementRate =
      totalDecisions === 0 ? null : Math.round((agreedCount / totalDecisions) * 100)

    return {
      totalDecisions,
      agreedCount,
      overridesLearned,
      guardrailsTriggered,
      agreementRate,
    }
  }, [auditLog])

  const pendingCount = useMemo(
    () => INITIAL_TICKETS.filter((t) => !resolvedMap[t.id]).length,
    [resolvedMap],
  )

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    }
  }, [])

  const showToast = ({ title, subtitle, type = 'success' }) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ title, subtitle, type })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 3800)
  }

  const handleSelectTicket = (ticketId) => {
    setSelectedTicketId(ticketId)
    const ticket = INITIAL_TICKETS.find((t) => t.id === ticketId)
    if (ticket) {
      setActiveDocId(ticket.defaultEvidenceDocId)
      setHighlightTargetId(null)
    }
  }

  const handleCitationClick = (docId, targetId) => {
    setActiveDocId(docId)
    setHighlightTargetId(null)

    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    if (targetId) {
      // Brief reset so clicking the same citation re-triggers highlight pulse
      requestAnimationFrame(() => {
        setHighlightTargetId(targetId)
      })
      highlightTimerRef.current = setTimeout(() => {
        setHighlightTargetId(null)
      }, 3600)
    }
  }

  const handleResolveTicket = (ticket, outcome) => {
    const timestamp = formatTimestamp()
    const entry = {
      id: `${ticket.id}-${Date.now()}`,
      timestamp,
      ticketId: ticket.id,
      customer: `${ticket.customerName} (${ticket.company})`,
      aiSuggestion: ticket.aiRecommendation,
      humanDecision: outcome.decision,
      agreedWithAi: outcome.agreedWithAi,
      overrideReason: outcome.overrideReason,
      ruleLearned: outcome.ruleLearned,
      guardrailTriggered: outcome.guardrailTriggered,
    }

    setResolvedMap((prev) => ({
      ...prev,
      [ticket.id]: {
        timestamp,
        decision: outcome.decision,
        agreedWithAi: outcome.agreedWithAi,
        overrideReason: outcome.overrideReason,
        ruleLearned: outcome.ruleLearned,
      },
    }))
    setAuditLog((prev) => [entry, ...prev])

    showToast({
      title: outcome.toastTitle,
      subtitle: outcome.toastSubtitle,
      type: outcome.toastType,
    })
  }

  const handleResetDemo = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current)
    setThreshold(1000)
    setActiveView('triage')
    setSelectedTicketId(INITIAL_TICKETS[0].id)
    setActiveDocId(INITIAL_TICKETS[0].defaultEvidenceDocId)
    setHighlightTargetId(null)
    setResolvedMap({})
    setAuditLog([])
    setToast(null)
    setShowOnboarding(true)
  }

  return (
    <div className="h-screen w-screen overflow-hidden flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeView={activeView}
        setActiveView={setActiveView}
        pendingCount={pendingCount}
        auditCount={auditLog.length}
        threshold={threshold}
        trustMetrics={trustMetrics}
        onReset={handleResetDemo}
      />

      {activeView === 'triage' ? (
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          <TicketQueue
            tickets={INITIAL_TICKETS}
            selectedTicketId={selectedTicket.id}
            onSelectTicket={handleSelectTicket}
            resolvedMap={resolvedMap}
            threshold={threshold}
            trustMetrics={trustMetrics}
            onOpenAudit={() => setActiveView('audit')}
          />

          <TicketDetail
            ticket={selectedTicket}
            resolution={resolvedMap[selectedTicket.id]}
            threshold={threshold}
            onCitationClick={handleCitationClick}
            onResolveTicket={handleResolveTicket}
          />

          <EvidenceViewer
            activeDocId={activeDocId}
            setActiveDocId={setActiveDocId}
            highlightTargetId={highlightTargetId}
            showReceiptTab={selectedTicket.type === 'low-confidence'}
          />
        </div>
      ) : (
        <AuditTrustView
          auditLog={auditLog}
          trustMetrics={trustMetrics}
          threshold={threshold}
          onGoToQueue={() => setActiveView('triage')}
        />
      )}

      {showOnboarding && (
        <OnboardingModal
          threshold={threshold}
          setThreshold={setThreshold}
          onComplete={() => {
            setShowOnboarding(false)
            showToast({
              title: 'Sample workspace synced',
              subtitle: `4 tickets ready · Guardrail locked above $${threshold.toLocaleString()}`,
              type: 'success',
            })
          }}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  )
}
