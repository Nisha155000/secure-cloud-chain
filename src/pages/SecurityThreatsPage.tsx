import { ShieldAlert, ShieldCheck, Lock, Eye, Server, FileCheck, Key, Globe, ScrollText, Users, RefreshCw, Archive } from "lucide-react";
import { motion } from "framer-motion";

const threats = [
  { icon: ShieldAlert, title: "Data Breaches", desc: "Unauthorized access to sensitive backup data through exploited vulnerabilities or compromised credentials.", severity: "Critical" },
  { icon: Users, title: "Insider Threats", desc: "Malicious or negligent employees with access to backup systems could leak, modify, or destroy data.", severity: "High" },
  { icon: Lock, title: "Ransomware", desc: "Encryption-based attacks that lock backup files and demand payment for decryption keys.", severity: "Critical" },
  { icon: Key, title: "Key Mismanagement", desc: "Loss, exposure, or improper rotation of encryption keys rendering backups inaccessible or vulnerable.", severity: "High" },
  { icon: Server, title: "Data Corruption", desc: "Silent data corruption due to hardware failure, software bugs, or transmission errors.", severity: "Medium" },
  { icon: FileCheck, title: "Compliance Violations", desc: "Failure to meet regulatory requirements (GDPR, HIPAA, SOX) for data retention and protection.", severity: "High" },
];

const mitigations = [
  { icon: Lock, title: "Encryption at Rest", desc: "All files encrypted with AES-256-CBC before storage. Keys managed via HSM with automatic rotation.", color: "text-primary" },
  { icon: Globe, title: "Encryption in Transit", desc: "TLS 1.3 enforced for all data transfers between regions and client connections.", color: "text-info" },
  { icon: Users, title: "RBAC", desc: "Role-Based Access Control with principle of least privilege. Admin and User roles with granular permissions.", color: "text-accent" },
  { icon: Eye, title: "MFA Simulation", desc: "Multi-factor authentication adds a second verification layer beyond passwords.", color: "text-warning" },
  { icon: Archive, title: "Immutable Backups", desc: "Write-once-read-many (WORM) storage prevents modification or deletion of archived backups.", color: "text-success" },
  { icon: RefreshCw, title: "Versioning", desc: "Multiple versions maintained for each backup. Point-in-time recovery available for any version.", color: "text-primary" },
  { icon: Globe, title: "Geo-Replication", desc: "3-region asynchronous replication ensures data survives regional disasters. Auto-failover enabled.", color: "text-info" },
  { icon: ScrollText, title: "Audit Logging", desc: "Tamper-proof logs track all system events with timestamps, user IDs, IPs, and action outcomes.", color: "text-accent" },
];

export default function SecurityThreatsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-foreground">Security & Threat Analysis</h1>
        <p className="text-sm text-muted-foreground">Enterprise threat landscape and mitigation strategies</p>
      </div>

      {/* Threats */}
      <div>
        <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-destructive">
          <ShieldAlert className="h-5 w-5" /> Threat Landscape
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {threats.map((t, i) => (
            <motion.div key={t.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-destructive/20 bg-destructive/5 p-5">
              <div className="flex items-center justify-between mb-3">
                <t.icon className="h-5 w-5 text-destructive" />
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                  t.severity === "Critical" ? "bg-destructive/20 text-destructive" :
                  t.severity === "High" ? "bg-warning/20 text-warning" : "bg-info/20 text-info"
                }`}>{t.severity}</span>
              </div>
              <h3 className="text-sm font-semibold text-card-foreground">{t.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mitigations */}
      <div>
        <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-success">
          <ShieldCheck className="h-5 w-5" /> Mitigation Strategies
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {mitigations.map((m, i) => (
            <motion.div key={m.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.05 }}
              className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="rounded-lg bg-muted p-2">
                  <m.icon className={`h-4 w-4 ${m.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-card-foreground">{m.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Security Architecture */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="mb-4 text-base font-semibold text-card-foreground">Security Architecture Overview</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-muted/30 p-4">
            <h4 className="text-xs font-bold text-primary mb-2">Data Layer</h4>
            <ul className="space-y-1 text-[11px] text-muted-foreground">
              <li>• AES-256-CBC encryption at rest</li>
              <li>• SHA-256 integrity hashing</li>
              <li>• Immutable backup storage</li>
              <li>• Automated key rotation</li>
            </ul>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <h4 className="text-xs font-bold text-primary mb-2">Access Layer</h4>
            <ul className="space-y-1 text-[11px] text-muted-foreground">
              <li>• JWT token authentication</li>
              <li>• RBAC (Admin/User roles)</li>
              <li>• CSRF protection</li>
              <li>• Rate limiting & IP blocking</li>
            </ul>
          </div>
          <div className="rounded-lg bg-muted/30 p-4">
            <h4 className="text-xs font-bold text-primary mb-2">Infrastructure Layer</h4>
            <ul className="space-y-1 text-[11px] text-muted-foreground">
              <li>• TLS 1.3 in transit</li>
              <li>• 3-region geo-redundancy</li>
              <li>• Automated failover</li>
              <li>• Secure headers (HSTS, CSP)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
