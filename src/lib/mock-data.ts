// Simulated enterprise backup system data

export interface BackupFile {
  id: string;
  name: string;
  size: number;
  tier: "hot" | "warm" | "cold";
  encrypted: boolean;
  sha256: string;
  uploadedAt: string;
  uploadedBy: string;
  region: string;
  replicated: boolean;
  retentionDays: number;
  integrityStatus: "verified" | "pending" | "failed";
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  ipAddress: string;
  action: "LOGIN" | "UPLOAD" | "DOWNLOAD" | "DELETE" | "FAILOVER" | "RESTORE" | "CONFIG_CHANGE" | "LOGIN_FAILED";
  resource?: string;
  status: "success" | "failure";
  details: string;
}

export interface GeoRegion {
  id: string;
  name: string;
  location: string;
  status: "online" | "degraded" | "offline";
  role: "primary" | "secondary";
  latency: number;
  lastSync: string;
  fileCount: number;
  storageUsed: number;
}

export const geoRegions: GeoRegion[] = [
  { id: "us-east-1", name: "US East (Virginia)", location: "Ashburn, VA", status: "online", role: "primary", latency: 12, lastSync: "2026-03-05T14:30:00Z", fileCount: 1247, storageUsed: 847.3 },
  { id: "eu-west-1", name: "EU West (Ireland)", location: "Dublin, IE", status: "online", role: "secondary", latency: 89, lastSync: "2026-03-05T14:29:45Z", fileCount: 1245, storageUsed: 845.1 },
  { id: "ap-south-1", name: "Asia Pacific (Mumbai)", location: "Mumbai, IN", status: "online", role: "secondary", latency: 156, lastSync: "2026-03-05T14:28:30Z", fileCount: 1240, storageUsed: 840.6 },
];

export const backupFiles: BackupFile[] = [
  { id: "f1", name: "financial-report-Q4-2025.xlsx", size: 4520000, tier: "hot", encrypted: true, sha256: "a3f2b8c1d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1", uploadedAt: "2026-03-05T10:30:00Z", uploadedBy: "admin", region: "us-east-1", replicated: true, retentionDays: 365, integrityStatus: "verified" },
  { id: "f2", name: "database-backup-20260304.sql.gz", size: 125000000, tier: "hot", encrypted: true, sha256: "b4c3d9e2f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2", uploadedAt: "2026-03-04T23:00:00Z", uploadedBy: "system", region: "us-east-1", replicated: true, retentionDays: 90, integrityStatus: "verified" },
  { id: "f3", name: "user-data-export-march.csv", size: 8900000, tier: "warm", encrypted: true, sha256: "c5d4e0f3a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3", uploadedAt: "2026-02-28T15:45:00Z", uploadedBy: "jdoe", region: "us-east-1", replicated: true, retentionDays: 180, integrityStatus: "verified" },
  { id: "f4", name: "application-logs-2026-02.tar.gz", size: 340000000, tier: "cold", encrypted: true, sha256: "d6e5f1a4b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4", uploadedAt: "2026-02-01T00:00:00Z", uploadedBy: "system", region: "us-east-1", replicated: true, retentionDays: 730, integrityStatus: "verified" },
  { id: "f5", name: "compliance-docs-2025.pdf", size: 15600000, tier: "cold", encrypted: true, sha256: "e7f6a2b5c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5", uploadedAt: "2026-01-15T09:00:00Z", uploadedBy: "admin", region: "us-east-1", replicated: true, retentionDays: 2555, integrityStatus: "verified" },
  { id: "f6", name: "media-assets-backup.zip", size: 2100000000, tier: "cold", encrypted: true, sha256: "f8a7b3c6d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6", uploadedAt: "2025-12-20T18:30:00Z", uploadedBy: "media-svc", region: "us-east-1", replicated: true, retentionDays: 365, integrityStatus: "verified" },
  { id: "f7", name: "config-snapshot-20260305.json", size: 45000, tier: "hot", encrypted: true, sha256: "a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2", uploadedAt: "2026-03-05T06:00:00Z", uploadedBy: "system", region: "us-east-1", replicated: true, retentionDays: 30, integrityStatus: "verified" },
  { id: "f8", name: "employee-records-encrypted.db", size: 67800000, tier: "warm", encrypted: true, sha256: "b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3", uploadedAt: "2026-02-15T12:00:00Z", uploadedBy: "hr-system", region: "us-east-1", replicated: true, retentionDays: 365, integrityStatus: "pending" },
];

export const auditLogs: AuditLog[] = [
  { id: "l1", timestamp: "2026-03-05T14:32:15Z", userId: "u1", userName: "admin", ipAddress: "192.168.1.100", action: "LOGIN", status: "success", details: "Admin login from corporate network" },
  { id: "l2", timestamp: "2026-03-05T14:30:00Z", userId: "u2", userName: "jdoe", ipAddress: "10.0.0.45", action: "UPLOAD", resource: "config-snapshot-20260305.json", status: "success", details: "File uploaded to Hot tier, AES-256 encrypted" },
  { id: "l3", timestamp: "2026-03-05T14:25:00Z", userId: "u3", userName: "unknown", ipAddress: "203.45.67.89", action: "LOGIN_FAILED", status: "failure", details: "⚠ Suspicious: 3 failed attempts from external IP" },
  { id: "l4", timestamp: "2026-03-05T13:15:00Z", userId: "u1", userName: "admin", ipAddress: "192.168.1.100", action: "CONFIG_CHANGE", status: "success", details: "Retention policy updated for Cold tier: 730 → 1095 days" },
  { id: "l5", timestamp: "2026-03-05T12:00:00Z", userId: "system", userName: "system", ipAddress: "internal", action: "FAILOVER", status: "success", details: "Scheduled failover test to EU West region completed in 2.3s" },
  { id: "l6", timestamp: "2026-03-05T11:45:00Z", userId: "u2", userName: "jdoe", ipAddress: "10.0.0.45", action: "DOWNLOAD", resource: "financial-report-Q4-2025.xlsx", status: "success", details: "File integrity verified (SHA-256 match), decrypted for download" },
  { id: "l7", timestamp: "2026-03-05T10:30:00Z", userId: "u1", userName: "admin", ipAddress: "192.168.1.100", action: "DELETE", resource: "temp-export-old.csv", status: "success", details: "File permanently deleted from all regions" },
  { id: "l8", timestamp: "2026-03-05T09:00:00Z", userId: "system", userName: "system", ipAddress: "internal", action: "RESTORE", status: "success", details: "Automated integrity check: 1247/1247 files verified" },
  { id: "l9", timestamp: "2026-03-04T23:00:00Z", userId: "system", userName: "system", ipAddress: "internal", action: "UPLOAD", resource: "database-backup-20260304.sql.gz", status: "success", details: "Automated nightly backup completed" },
  { id: "l10", timestamp: "2026-03-04T22:45:00Z", userId: "u4", userName: "attacker_sim", ipAddress: "185.220.101.34", action: "LOGIN_FAILED", status: "failure", details: "⚠ BLOCKED: Known malicious IP, rate-limited" },
];

export const dashboardStats = {
  totalUsers: 156,
  totalFiles: 1247,
  totalStorage: 2.84, // TB
  encryptionCoverage: 100,
  replicationHealth: 99.7,
  uptime: 99.99,
  monthlyCost: 4250,
  avgRecoveryTime: 2.3,
  tierDistribution: { hot: 312, warm: 428, cold: 507 },
  backupTrend: [
    { month: "Oct", backups: 145, restores: 12 },
    { month: "Nov", backups: 178, restores: 8 },
    { month: "Dec", backups: 156, restores: 15 },
    { month: "Jan", backups: 198, restores: 10 },
    { month: "Feb", backups: 210, restores: 14 },
    { month: "Mar", backups: 89, restores: 6 },
  ],
  costByTier: [
    { tier: "Hot", cost: 2100, percentage: 49 },
    { tier: "Warm", cost: 1275, percentage: 30 },
    { tier: "Cold", cost: 875, percentage: 21 },
  ],
};

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
}
