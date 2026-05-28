import { Server, Cpu, HardDrive, Clock } from 'lucide-react'
import type { EC2Instance, InstanceStatus } from '../data/mockData'

interface EC2SectionProps {
  instances: EC2Instance[]
}

function StatusBadge({ status }: { status: InstanceStatus }) {
  const cfg: Record<InstanceStatus, { label: string; color: string; bg: string; dot: string }> = {
    running: { label: 'Running', color: 'var(--green)', bg: 'rgba(16,185,129,0.1)', dot: 'var(--green)' },
    stopped: { label: 'Stopped', color: 'var(--red)', bg: 'rgba(239,68,68,0.1)', dot: 'var(--red)' },
    pending: { label: 'Pending', color: 'var(--yellow)', bg: 'rgba(245,158,11,0.1)', dot: 'var(--yellow)' },
  }
  const { label, color, bg, dot } = cfg[status]
  return (
    <span
      className="flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full"
      style={{ color, background: bg, border: `1px solid ${color}33` }}
    >
      <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: dot }} />
      {label}
    </span>
  )
}

function MetricBar({ value, color }: { value: number; color: string }) {
  const danger = value >= 90
  const warn = value >= 75
  const barColor = danger ? 'var(--red)' : warn ? 'var(--yellow)' : color
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 progress-bar-track h-1.5">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${value}%`, background: barColor }}
        />
      </div>
      <span className="text-xs font-mono w-8 text-right" style={{ color: barColor }}>{value}%</span>
    </div>
  )
}

export function EC2Section({ instances }: EC2SectionProps) {
  const running = instances.filter(i => i.status === 'running').length
  const stopped = instances.filter(i => i.status === 'stopped').length
  const pending = instances.filter(i => i.status === 'pending').length

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>EC2 Instances</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            Showing {instances.length} instances across all regions
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Pill label={`${running} Running`} color="var(--green)" />
          <Pill label={`${stopped} Stopped`} color="var(--red)" />
          <Pill label={`${pending} Pending`} color="var(--yellow)" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {instances.map(instance => (
          <div key={instance.id} className="card p-5 animate-slide-in">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: instance.status === 'running' ? 'rgba(59,130,246,0.12)' : 'rgba(100,116,139,0.1)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <Server className="w-4 h-4" style={{ color: instance.status === 'running' ? 'var(--accent-light)' : 'var(--text-muted)' }} />
                </div>
                <div>
                  <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{instance.name}</div>
                  <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{instance.id}</div>
                </div>
              </div>
              <StatusBadge status={instance.status} />
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ background: 'rgba(59,130,246,0.1)', color: 'var(--accent-light)', border: '1px solid rgba(59,130,246,0.2)' }}
              >
                {instance.type}
              </span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{instance.region} · {instance.az}</span>
            </div>

            {instance.status !== 'stopped' && (
              <div className="space-y-3 mb-4">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Cpu className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>CPU</span>
                  </div>
                  <MetricBar value={instance.cpu} color="var(--accent)" />
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <HardDrive className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Memory</span>
                  </div>
                  <MetricBar value={instance.memory} color="var(--purple)" />
                </div>
              </div>
            )}

            {instance.status === 'stopped' && (
              <div
                className="rounded-lg px-3 py-2 mb-4 text-sm text-center"
                style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', color: 'var(--red)' }}
              >
                Instance offline
              </div>
            )}

            <div className="flex items-center gap-1.5 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
              <Clock className="w-3 h-3" style={{ color: 'var(--text-muted)' }} />
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {instance.status === 'stopped' ? 'Uptime: —' : `Uptime: ${instance.uptime}`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Pill({ label, color }: { label: string; color: string }) {
  return (
    <span
      className="text-xs px-2.5 py-1 rounded-full font-medium"
      style={{ color, background: `${color}18`, border: `1px solid ${color}33` }}
    >
      {label}
    </span>
  )
}
