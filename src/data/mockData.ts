export type InstanceStatus = 'running' | 'stopped' | 'pending'
export type AlertSeverity = 'critical' | 'warning' | 'info'
export type BackupStatus = 'success' | 'failed' | 'in-progress' | 'scheduled'
export type IncidentSeverity = 'P1' | 'P2' | 'P3'
export type IncidentState = 'open' | 'investigating' | 'resolved'

export interface EC2Instance {
  id: string
  name: string
  type: string
  region: string
  status: InstanceStatus
  cpu: number
  memory: number
  uptime: string
  az: string
}

export interface S3Bucket {
  name: string
  used: number
  total: number
  objects: number
  region: string
}

export interface CostEntry {
  service: string
  cost: number
  change: number
}

export interface CloudWatchAlert {
  id: string
  metric: string
  resource: string
  severity: AlertSeverity
  message: string
  time: string
}

export interface Incident {
  id: string
  title: string
  severity: IncidentSeverity
  state: IncidentState
  opened: string
  updated: string
  assignee: string
  summary: string
}

export interface BackupJob {
  id: string
  resource: string
  type: string
  status: BackupStatus
  lastRun: string
  nextRun: string
  size: string
}

export const ec2Instances: EC2Instance[] = [
  { id: 'i-0a1b2c3d4e', name: 'web-prod-01', type: 't3.large', region: 'us-east-1', status: 'running', cpu: 72, memory: 58, uptime: '47d 3h', az: 'us-east-1a' },
  { id: 'i-1f2e3d4c5b', name: 'api-prod-02', type: 'c5.xlarge', region: 'us-east-1', status: 'running', cpu: 45, memory: 81, uptime: '12d 7h', az: 'us-east-1b' },
  { id: 'i-2a3b4c5d6e', name: 'db-replica-01', type: 'r5.2xlarge', region: 'us-east-1', status: 'running', cpu: 28, memory: 64, uptime: '89d 11h', az: 'us-east-1c' },
  { id: 'i-3f4e5d6c7b', name: 'worker-staging-01', type: 't3.medium', region: 'eu-west-1', status: 'stopped', cpu: 0, memory: 0, uptime: '—', az: 'eu-west-1a' },
  { id: 'i-4a5b6c7d8e', name: 'analytics-prod-01', type: 'm5.4xlarge', region: 'us-west-2', status: 'running', cpu: 91, memory: 76, uptime: '5d 14h', az: 'us-west-2b' },
  { id: 'i-5f6e7d8c9b', name: 'cache-prod-01', type: 'r6g.large', region: 'us-east-1', status: 'pending', cpu: 12, memory: 22, uptime: '0d 0h', az: 'us-east-1a' },
]

export const s3Buckets: S3Bucket[] = [
  { name: 'prod-media-assets', used: 1840, total: 2048, objects: 2_400_000, region: 'us-east-1' },
  { name: 'data-lake-raw', used: 7200, total: 10240, objects: 18_700_000, region: 'us-east-1' },
  { name: 'backup-snapshots', used: 3100, total: 5120, objects: 450_000, region: 'us-west-2' },
  { name: 'logs-archive', used: 512, total: 1024, objects: 9_200_000, region: 'eu-west-1' },
  { name: 'ml-model-artifacts', used: 890, total: 2048, objects: 12_000, region: 'us-west-2' },
]

export const costData: CostEntry[] = [
  { service: 'EC2', cost: 4820, change: 3.2 },
  { service: 'RDS', cost: 2310, change: -1.1 },
  { service: 'S3', cost: 890, change: 8.4 },
  { service: 'CloudFront', cost: 620, change: 14.2 },
  { service: 'Lambda', cost: 430, change: -2.8 },
  { service: 'EKS', cost: 1750, change: 22.1 },
  { service: 'ElastiCache', cost: 540, change: 0.5 },
  { service: 'Data Transfer', cost: 370, change: 5.9 },
]

export const cloudWatchAlerts: CloudWatchAlert[] = [
  { id: 'alm-001', metric: 'CPUUtilization', resource: 'analytics-prod-01', severity: 'critical', message: 'CPU utilization exceeded 90% threshold for 10 minutes', time: '2 min ago' },
  { id: 'alm-002', metric: 'MemoryUtilization', resource: 'api-prod-02', severity: 'warning', message: 'Memory utilization at 81%, approaching 85% threshold', time: '14 min ago' },
  { id: 'alm-003', metric: 'DiskReadOps', resource: 'db-replica-01', severity: 'info', message: 'Disk read operations spiked, within acceptable range', time: '31 min ago' },
  { id: 'alm-004', metric: 'NetworkIn', resource: 'web-prod-01', severity: 'warning', message: 'Network ingress at 78% of peak capacity', time: '45 min ago' },
  { id: 'alm-005', metric: 'StatusCheckFailed', resource: 'worker-staging-01', severity: 'critical', message: 'Instance status check failed — instance unreachable', time: '1h 12m ago' },
  { id: 'alm-006', metric: 'BucketSizeBytes', resource: 'prod-media-assets', severity: 'warning', message: 'S3 bucket usage at 89.8% of provisioned capacity', time: '2h 5m ago' },
  { id: 'alm-007', metric: 'EstimatedCharges', resource: 'EKS', severity: 'info', message: 'Monthly EKS spend trending 22% above budget projection', time: '3h ago' },
]

export const incidents: Incident[] = [
  { id: 'INC-4821', title: 'analytics-prod-01 CPU saturation', severity: 'P1', state: 'investigating', opened: '2024-01-15 08:42 UTC', updated: '2 min ago', assignee: 'Sarah K.', summary: 'Sustained CPU above 90% causing response-time degradation on analytics endpoints. Horizontal scale-out in progress.' },
  { id: 'INC-4819', title: 'worker-staging-01 instance failure', severity: 'P2', state: 'open', opened: '2024-01-15 07:30 UTC', updated: '1h 12m ago', assignee: 'Mike T.', summary: 'EC2 status check failing. AMI snapshot initiated. Root cause under investigation — suspected EBS volume corruption.' },
  { id: 'INC-4810', title: 'Elevated RDS read latency', severity: 'P2', state: 'resolved', opened: '2024-01-14 22:15 UTC', updated: '4h ago', assignee: 'James L.', summary: 'Read latency spiked to 450ms on db-replica-01. Resolved by query plan cache invalidation and index rebuild.' },
  { id: 'INC-4805', title: 'S3 media bucket approaching capacity', severity: 'P3', state: 'open', opened: '2024-01-14 18:00 UTC', updated: '6h ago', assignee: 'Priya M.', summary: 'prod-media-assets at 89.8% capacity. Lifecycle policy update scheduled to archive objects older than 90 days.' },
]

export const backupJobs: BackupJob[] = [
  { id: 'bkp-001', resource: 'db-replica-01 (RDS)', type: 'Automated Snapshot', status: 'success', lastRun: '2024-01-15 03:00 UTC', nextRun: '2024-01-16 03:00 UTC', size: '184 GB' },
  { id: 'bkp-002', resource: 'data-lake-raw (S3)', type: 'Cross-Region Replication', status: 'in-progress', lastRun: '2024-01-15 08:00 UTC', nextRun: '2024-01-15 20:00 UTC', size: '7.2 TB' },
  { id: 'bkp-003', resource: 'analytics-prod-01 (EBS)', type: 'EBS Snapshot', status: 'failed', lastRun: '2024-01-14 23:30 UTC', nextRun: '2024-01-15 23:30 UTC', size: '—' },
  { id: 'bkp-004', resource: 'api-prod-02 (EBS)', type: 'EBS Snapshot', status: 'success', lastRun: '2024-01-15 01:00 UTC', nextRun: '2024-01-16 01:00 UTC', size: '42 GB' },
  { id: 'bkp-005', resource: 'prod-config (DynamoDB)', type: 'On-Demand Export', status: 'scheduled', lastRun: '2024-01-14 12:00 UTC', nextRun: '2024-01-15 12:00 UTC', size: '2.1 GB' },
  { id: 'bkp-006', resource: 'web-prod-01 (EBS)', type: 'EBS Snapshot', status: 'success', lastRun: '2024-01-15 02:15 UTC', nextRun: '2024-01-16 02:15 UTC', size: '28 GB' },
]
