import { Database, Package } from 'lucide-react'
import type { S3Bucket } from '../data/mockData'

interface S3SectionProps {
  buckets: S3Bucket[]
}

function formatGB(gb: number): string {
  if (gb >= 1024) return `${(gb / 1024).toFixed(1)} TB`
  return `${gb} GB`
}

function UsageBar({ used, total }: { used: number; total: number }) {
  const pct = Math.round((used / total) * 100)
  const danger = pct >= 90
  const warn = pct >= 75
  const color = danger ? 'var(--red)' : warn ? 'var(--yellow)' : 'var(--accent)'
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
          {formatGB(used)} / {formatGB(total)}
        </span>
        <span
          className="text-xs font-bold"
          style={{ color }}
        >
          {pct}%
        </span>
      </div>
      <div className="progress-bar-track h-2">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: danger
              ? 'linear-gradient(90deg, var(--yellow), var(--red))'
              : warn
                ? 'linear-gradient(90deg, var(--accent), var(--yellow))'
                : 'linear-gradient(90deg, var(--accent), var(--accent-light))',
          }}
        />
      </div>
    </div>
  )
}

export function S3Section({ buckets }: S3SectionProps) {
  const totalUsed = buckets.reduce((a, b) => a + b.used, 0)
  const totalCap = buckets.reduce((a, b) => a + b.total, 0)
  const totalObjects = buckets.reduce((a, b) => a + b.objects, 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>S3 Storage</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {buckets.length} buckets · {(totalObjects / 1_000_000).toFixed(1)}M objects total
          </p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <SummaryCard label="Total Used" value={formatGB(totalUsed)} sub="across all buckets" color="var(--accent-light)" />
        <SummaryCard label="Total Capacity" value={formatGB(totalCap)} sub="provisioned storage" color="var(--text-secondary)" />
        <SummaryCard label="Overall Usage" value={`${Math.round((totalUsed / totalCap) * 100)}%`} sub="capacity utilization" color={Math.round((totalUsed / totalCap) * 100) >= 75 ? 'var(--yellow)' : 'var(--green)'} />
      </div>

      {/* Bucket list */}
      <div className="space-y-3">
        {buckets.map(bucket => (
          <div key={bucket.name} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid var(--border)' }}
                >
                  <Database className="w-4 h-4" style={{ color: 'var(--accent-light)' }} />
                </div>
                <div>
                  <div className="font-mono text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {bucket.name}
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{bucket.region}</span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: 'var(--text-muted)' }}>
                      <Package className="w-3 h-3" />
                      {bucket.objects.toLocaleString()} objects
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <UsageBar used={bucket.used} total={bucket.total} />
          </div>
        ))}
      </div>
    </div>
  )
}

function SummaryCard({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div className="card p-4">
      <div className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
      <div className="text-2xl font-bold mb-0.5" style={{ color }}>{value}</div>
      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{sub}</div>
    </div>
  )
}
