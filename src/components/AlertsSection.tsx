import { Bell, AlertTriangle, Info } from 'lucide-react'
import type { CloudWatchAlert, AlertSeverity } from '../data/mockData'

interface AlertsSectionProps {
  alerts: CloudWatchAlert[]
}

const severityConfig: Record<AlertSeverity, {
  label: string
  color: string
  bg: string
  icon: React.ElementType
}> = {
  critical: { label: 'Critical', color: 'var(--red)', bg: 'rgba(239,68,68,0.08)', icon: AlertTriangle },
  warning: { label: 'Warning', color: 'var(--yellow)', bg: 'rgba(245,158,11,0.08)', icon: Bell },
  info: { label: 'Info', color: 'var(--accent-light)', bg: 'rgba(96,165,250,0.08)', icon: Info },
}

export function AlertsSection({ alerts }: AlertsSectionProps) {
  const critical = alerts.filter(a => a.severity === 'critical').length
  const warning = alerts.filter(a => a.severity === 'warning').length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>CloudWatch Alerts</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            Active alarms across all monitored resources
          </p>
        </div>
        <div className="flex items-center gap-3">
          <SeverityPill count={critical} label="Critical" color="var(--red)" />
          <SeverityPill count={warning} label="Warning" color="var(--yellow)" />
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map(alert => {
          const cfg = severityConfig[alert.severity]
          const Icon = cfg.icon
          return (
            <div
              key={alert.id}
              className="card px-4 py-4"
              style={{ borderLeft: `3px solid ${cfg.color}` }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: cfg.bg }}
                >
                  <Icon className="w-4 h-4" style={{ color: cfg.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span
                      className="text-xs font-bold uppercase tracking-wide px-2 py-0.5 rounded"
                      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}33` }}
                    >
                      {cfg.label}
                    </span>
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded"
                      style={{ color: 'var(--accent-light)', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
                    >
                      {alert.metric}
                    </span>
                  </div>
                  <p className="text-sm mb-2" style={{ color: 'var(--text-primary)' }}>{alert.message}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Resource: <span style={{ color: 'var(--text-secondary)' }}>{alert.resource}</span>
                    </span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{alert.time}</span>
                    <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{alert.id}</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function SeverityPill({ count, label, color }: { count: number; label: string; color: string }) {
  return (
    <span
      className="text-xs px-2.5 py-1 rounded-full font-bold"
      style={{ color, background: `${color}18`, border: `1px solid ${color}33` }}
    >
      {count} {label}
    </span>
  )
}
