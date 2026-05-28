import { useEffect, useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { TrendingUp, TrendingDown } from 'lucide-react'
import type { CostEntry } from '../data/mockData'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface CostSectionProps {
  costs: CostEntry[]
  mounted: boolean
}

export function CostSection({ costs, mounted }: CostSectionProps) {
  const total = costs.reduce((a, b) => a + b.cost, 0)
  const sorted = [...costs].sort((a, b) => b.cost - a.cost)

  const chartData = {
    labels: sorted.map(c => c.service),
    datasets: [
      {
        label: 'Monthly Cost ($)',
        data: sorted.map(c => c.cost),
        backgroundColor: sorted.map((_, i) => {
          const colors = [
            'rgba(59,130,246,0.85)',
            'rgba(139,92,246,0.75)',
            'rgba(16,185,129,0.75)',
            'rgba(245,158,11,0.75)',
            'rgba(239,68,68,0.75)',
            'rgba(96,165,250,0.7)',
            'rgba(167,139,250,0.7)',
            'rgba(52,211,153,0.7)',
          ]
          return colors[i % colors.length]
        }),
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#131d35',
        borderColor: '#1e2d4a',
        borderWidth: 1,
        titleColor: '#e2e8f0',
        bodyColor: '#94a3b8',
        callbacks: {
          label: (ctx: any) => ` $${ctx.raw.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(30,45,74,0.5)' },
        ticks: { color: '#94a3b8', font: { size: 11 } },
      },
      y: {
        grid: { color: 'rgba(30,45,74,0.5)' },
        ticks: {
          color: '#94a3b8',
          font: { size: 11 },
          callback: (v: any) => `$${(v / 1000).toFixed(0)}k`,
        },
        beginAtZero: true,
      },
    },
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>AWS Cost Tracker</h2>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            Current billing cycle · Jan 1–15, 2024
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: 'var(--accent-light)' }}>
            ${total.toLocaleString()}
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>month-to-date</div>
        </div>
      </div>

      {/* Chart */}
      {mounted && (
        <div className="card p-5 mb-5" style={{ height: '280px' }}>
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}

      {/* Service rows */}
      <div className="space-y-2">
        {sorted.map(entry => (
          <div
            key={entry.service}
            className="card px-4 py-3 flex items-center gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{entry.service}</span>
                <span className="text-sm font-bold font-mono" style={{ color: 'var(--text-primary)' }}>
                  ${entry.cost.toLocaleString()}
                </span>
              </div>
              <div className="mt-1.5 progress-bar-track h-1.5">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${(entry.cost / sorted[0].cost) * 100}%`,
                    background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
                  }}
                />
              </div>
            </div>
            <ChangeChip value={entry.change} />
          </div>
        ))}
      </div>
    </div>
  )
}

function ChangeChip({ value }: { value: number }) {
  const up = value > 0
  const neutral = value === 0
  const color = neutral ? 'var(--text-muted)' : up ? 'var(--red)' : 'var(--green)'
  const bg = neutral ? 'transparent' : up ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)'
  return (
    <div
      className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full flex-shrink-0"
      style={{ color, background: bg, border: `1px solid ${color}33`, minWidth: '64px', justifyContent: 'center' }}
    >
      {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {up ? '+' : ''}{value}%
    </div>
  )
}
