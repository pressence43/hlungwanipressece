import { FileText, User, Clock } from 'lucide-react'
import type { Incident, IncidentSeverity, IncidentState } from '../data/mockData'

interface IncidentSectionProps {
  incidents: Incident[]
}

const severityColors: Record<IncidentSeverity, { color: string; bg: string }> = {
  P1: { color: 'var(--red)', bg: 'rgba(239,68,68,0.12)' },
  P2: { color: 'var(--yellow)', bg: 'rgba(245,158,11,0.12)' },
  P3: { color: 'var(--accent-light)', bg: 'rgba(96,165,250,0.12)' },
}

const stateColors: Record<IncidentState, { color: string; bg: string; label: string }> = {
  open: { color: 'var(--red)', bg: 'rgba(239,68,68,0.08)', label: 'Open' },
  investigating: { color: 'var(--yellow)', bg: 'rgba(245,158,11,0.08)', label: 'Investigating' },
  resolved: { color: 'var(--green)', bg: 'rgba(16,185,129,0.08)', label: 'Resolved' },
}

export function IncidentSection({ incidents }: IncidentSectionProps) {
  const open = incidents.filter(i => i.state !== 'resolved').length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Incident Response Log</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {open} active incident{open !== 1 ? 's' : ''} · {incidents.length} total
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {incidents.map(incident => {
          const sev = severityColors[incident.severity]
          const state = stateColors[incident.state]
          return (
            <div
              key={incident.id}
              className="card p-5"
              style={{ borderLeft: `3px solid ${sev.color}` }}
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs font-black px-2 py-0.5 rounded font-mono"
                    style={{ color: sev.color, background: sev.bg, border: `1px solid ${sev.color}33` }}
                  >
                    {incident.severity}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded font-mono"
                    style={{ color: 'var(--text-muted)', background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}
                  >
                    {incident.id}
                  </span>
                  <span
                    className="text-xs px-2 py-0.5 rounded font-medium"
                    style={{ color: state.color, background: state.bg, border: `1px solid ${state.color}33` }}
                  >
                    {state.label}
                  </span>
                </div>
              </div>

              <h3 className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                {incident.title}
              </h3>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                {incident.summary}
              </p>

              <div
                className="flex items-center gap-4 flex-wrap pt-3"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <div className="flex items-center gap-1.5">
                  <User className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{incident.assignee}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Opened: {incident.opened}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileText className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Updated: {incident.updated}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
