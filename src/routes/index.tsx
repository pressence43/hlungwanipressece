import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { RefreshCw, Bell, ChevronRight, Menu, X } from 'lucide-react'
import { Sidebar } from '../components/Sidebar'
import { EC2Section } from '../components/EC2Section'
import { S3Section } from '../components/S3Section'
import { CostSection } from '../components/CostSection'
import { AlertsSection } from '../components/AlertsSection'
import { IncidentSection } from '../components/IncidentSection'
import { BackupSection } from '../components/BackupSection'
import {
  ec2Instances,
  s3Buckets,
  costData,
  cloudWatchAlerts,
  incidents,
  backupJobs,
} from '../data/mockData'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

const sectionLabels: Record<string, string> = {
  ec2: 'EC2 Instances',
  s3: 'S3 Storage',
  costs: 'Cost Tracker',
  alerts: 'CloudWatch Alerts',
  incidents: 'Incident Log',
  backups: 'Backup Status',
}

function Dashboard() {
  const [activeSection, setActiveSection] = useState('ec2')
  const [mounted, setMounted] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())

  useEffect(() => {
    setMounted(true)
  }, [])

  const criticalAlerts = cloudWatchAlerts.filter(a => a.severity === 'critical').length
  const openIncidents = incidents.filter(i => i.state !== 'resolved').length

  function handleRefresh() {
    setLastRefresh(new Date())
  }

  const timeStr = lastRefresh.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.6)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — hidden on mobile, shown as drawer when open */}
      <div
        className={`fixed lg:static z-30 lg:z-auto transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <Sidebar
          activeSection={activeSection}
          onSectionChange={(s) => { setActiveSection(s); setSidebarOpen(false) }}
          alertCount={cloudWatchAlerts.length}
          incidentCount={openIncidents}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-4 flex-shrink-0"
          style={{
            background: 'var(--bg-secondary)',
            borderBottom: '1px solid var(--border)',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-lg"
              style={{ color: 'var(--text-secondary)', background: 'var(--bg-card)', border: '1px solid var(--border)' }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--text-muted)' }}>
              <span>AWS Console</span>
              <ChevronRight className="w-3 h-3" />
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{sectionLabels[activeSection]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Alert badge */}
            {criticalAlerts > 0 && (
              <button
                onClick={() => setActiveSection('alerts')}
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg"
                style={{
                  color: 'var(--red)',
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.25)',
                }}
              >
                <Bell className="w-3.5 h-3.5" />
                {criticalAlerts} Critical
              </button>
            )}

            {/* Last refresh */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--green)' }} />
              <span>Updated {timeStr}</span>
            </div>

            {/* Refresh button */}
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors"
              style={{
                color: 'var(--accent-light)',
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.2)',
              }}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {activeSection === 'ec2' && <EC2Section instances={ec2Instances} />}
            {activeSection === 's3' && <S3Section buckets={s3Buckets} />}
            {activeSection === 'costs' && <CostSection costs={costData} mounted={mounted} />}
            {activeSection === 'alerts' && <AlertsSection alerts={cloudWatchAlerts} />}
            {activeSection === 'incidents' && <IncidentSection incidents={incidents} />}
            {activeSection === 'backups' && <BackupSection jobs={backupJobs} />}
          </div>
        </main>

        {/* Footer */}
        <footer
          className="px-6 py-3 flex items-center justify-between text-xs flex-shrink-0"
          style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}
        >
          <span>AWS Infrastructure Monitor · Acme Corp</span>
          <span>Account: 123456789012 · IAM Role: ReadOnlyAccess</span>
        </footer>
      </div>
    </div>
  )
}
