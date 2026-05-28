import {
  Server,
  Database,
  DollarSign,
  Bell,
  FileText,
  Archive,
  Activity,
  ChevronRight,
  Cloud,
} from 'lucide-react'

interface SidebarProps {
  activeSection: string
  onSectionChange: (section: string) => void
  alertCount: number
  incidentCount: number
}

const navItems = [
  { id: 'ec2', label: 'EC2 Instances', icon: Server },
  { id: 's3', label: 'S3 Storage', icon: Database },
  { id: 'costs', label: 'Cost Tracker', icon: DollarSign },
  { id: 'alerts', label: 'CloudWatch Alerts', icon: Bell },
  { id: 'incidents', label: 'Incident Log', icon: FileText },
  { id: 'backups', label: 'Backup Status', icon: Archive },
]

export function Sidebar({ activeSection, onSectionChange, alertCount, incidentCount }: SidebarProps) {
  return (
    <aside
      className="flex-shrink-0 w-64 flex flex-col"
      style={{ background: 'var(--bg-secondary)', borderRight: '1px solid var(--border)', minHeight: '100vh' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div
          className="flex items-center justify-center rounded-lg w-9 h-9"
          style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' }}
        >
          <Cloud className="w-5 h-5 text-white" />
        </div>
        <div>
          <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>AWS Monitor</div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Infrastructure Console</div>
        </div>
      </div>

      {/* Region pill */}
      <div className="px-4 py-3">
        <div
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--green)', boxShadow: '0 0 6px var(--green)' }}
            />
            <span>us-east-1</span>
          </div>
          <ChevronRight className="w-3 h-3" />
        </div>
      </div>

      {/* Overview stats */}
      <div className="px-4 pb-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg p-2 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div className="text-lg font-bold" style={{ color: 'var(--accent-light)' }}>6</div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Instances</div>
        </div>
        <div className="rounded-lg p-2 text-center" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
          <div className="text-lg font-bold" style={{ color: 'var(--yellow)' }}>{alertCount}</div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Alerts</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pb-4">
        <div className="text-xs font-semibold uppercase tracking-wider px-3 mb-2" style={{ color: 'var(--text-muted)' }}>
          Services
        </div>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onSectionChange(id)}
            className={`sidebar-item w-full text-left mb-1 ${activeSection === id ? 'active' : ''}`}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            <span className="flex-1">{label}</span>
            {id === 'alerts' && alertCount > 0 && (
              <span
                className="text-xs font-bold rounded-full px-1.5 py-0.5"
                style={{ background: 'rgba(239,68,68,0.15)', color: 'var(--red)', border: '1px solid rgba(239,68,68,0.3)' }}
              >
                {alertCount}
              </span>
            )}
            {id === 'incidents' && incidentCount > 0 && (
              <span
                className="text-xs font-bold rounded-full px-1.5 py-0.5"
                style={{ background: 'rgba(245,158,11,0.15)', color: 'var(--yellow)', border: '1px solid rgba(245,158,11,0.3)' }}
              >
                {incidentCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <Activity className="w-3 h-3" style={{ color: 'var(--green)' }} />
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>All systems operational</span>
        </div>
        <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Last sync: just now</div>
      </div>
    </aside>
  )
}
