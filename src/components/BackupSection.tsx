import { CheckCircle, XCircle, Loader, Calendar, HardDrive } from 'lucide-react'
import type { BackupJob, BackupStatus } from '../data/mockData'

interface BackupSectionProps {
  jobs: BackupJob[]
}

const statusConfig: Record<BackupStatus, {
  label: string
  color: string
  bg: string
  icon: React.ElementType
  pulse?: boolean
}> = {
  success: { label: 'Success', color: 'var(--green)', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle },
  failed: { label: 'Failed', color: 'var(--red)', bg: 'rgba(239,68,68,0.1)', icon: XCircle },
  'in-progress': { label: 'In Progress', color: 'var(--accent-light)', bg: 'rgba(59,130,246,0.1)', icon: Loader, pulse: true },
  scheduled: { label: 'Scheduled', color: 'var(--text-secondary)', bg: 'rgba(148,163,184,0.08)', icon: Calendar },
}

export function BackupSection({ jobs }: BackupSectionProps) {
  const success = jobs.filter(j => j.status === 'success').length
  const failed = jobs.filter(j => j.status === 'failed').length
  const inProgress = jobs.filter(j => j.status === 'in-progress').length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Backup Status</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {jobs.length} backup jobs tracked
          </p>
        </div>
        <div className="flex items-center gap-3">
          <StatBadge count={success} label="OK" color="var(--green)" />
          {failed > 0 && <StatBadge count={failed} label="Failed" color="var(--red)" />}
          {inProgress > 0 && <StatBadge count={inProgress} label="Running" color="var(--accent-light)" />}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {jobs.map(job => {
          const cfg = statusConfig[job.status]
          const Icon = cfg.icon
          return (
            <div
              key={job.id}
              className="card p-5"
              style={{ borderLeft: `3px solid ${cfg.color}` }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: cfg.bg }}
                >
                  <Icon
                    className={`w-4 h-4 ${cfg.pulse ? 'animate-pulse-dot' : ''}`}
                    style={{ color: cfg.color }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                    {job.resource}
                  </div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{job.type}</div>
                </div>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0"
                  style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.color}33` }}
                >
                  {cfg.label}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-3 pt-3"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <InfoCell label="Last Run" value={job.lastRun.replace(' UTC', '')} />
                <InfoCell label="Next Run" value={job.nextRun.replace(' UTC', '')} />
                <InfoCell
                  label="Size"
                  value={job.size}
                  icon={<HardDrive className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function InfoCell({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div className="flex items-center gap-1 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
        {icon}
        {value}
      </div>
    </div>
  )
}

function StatBadge({ count, label, color }: { count: number; label: string; color: string }) {
  return (
    <span
      className="text-xs px-2.5 py-1 rounded-full font-bold"
      style={{ color, background: `${color}18`, border: `1px solid ${color}33` }}
    >
      {count} {label}
    </span>
  )
}
