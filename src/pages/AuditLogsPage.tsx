import { useState } from "react";
import { auditLogs, formatDate } from "@/lib/mock-data";
import { Search, Filter, Shield, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const actionColors: Record<string, string> = {
  LOGIN: "bg-success/15 text-success",
  UPLOAD: "bg-primary/15 text-primary",
  DOWNLOAD: "bg-info/15 text-info",
  DELETE: "bg-destructive/15 text-destructive",
  FAILOVER: "bg-warning/15 text-warning",
  RESTORE: "bg-accent/15 text-accent",
  CONFIG_CHANGE: "bg-muted text-muted-foreground",
  LOGIN_FAILED: "bg-destructive/15 text-destructive",
};

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");

  const filtered = auditLogs.filter((l) => {
    const matchSearch = l.details.toLowerCase().includes(search.toLowerCase()) || l.userName.includes(search.toLowerCase());
    const matchAction = actionFilter === "all" || l.action === actionFilter;
    return matchSearch && matchAction;
  });

  const actions = ["all", ...Array.from(new Set(auditLogs.map((l) => l.action)))];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="h-5 w-5 text-primary" />
        <div>
          <h1 className="text-xl font-bold text-foreground">Audit Logs</h1>
          <p className="text-sm text-muted-foreground">Complete activity trail with tamper-proof logging</p>
        </div>
      </div>

      {/* Alert for suspicious activity */}
      {auditLogs.some((l) => l.action === "LOGIN_FAILED") && (
        <div className="flex items-center gap-3 rounded-lg border border-warning/30 bg-warning/5 p-4">
          <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-card-foreground">Suspicious Activity Detected</p>
            <p className="text-xs text-muted-foreground">{auditLogs.filter((l) => l.action === "LOGIN_FAILED").length} failed login attempts from external IPs</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input type="text" placeholder="Search logs..." value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-input bg-secondary py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {actions.map((a) => (
            <button key={a} onClick={() => setActionFilter(a)}
              className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors ${actionFilter === a ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"}`}>
              {a === "all" ? "All" : a.replace("_", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Logs */}
      <div className="space-y-2">
        {filtered.map((log, i) => (
          <motion.div key={log.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
            className={`rounded-lg border p-4 transition-colors ${log.status === "failure" ? "border-destructive/20 bg-destructive/5" : "border-border bg-card"}`}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 min-w-0">
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${actionColors[log.action]}`}>{log.action}</span>
                <div className="min-w-0">
                  <p className="text-xs text-card-foreground">{log.details}</p>
                  <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-muted-foreground">
                    <span>User: <span className="font-medium text-card-foreground">{log.userName}</span></span>
                    <span>IP: <span className="font-mono">{log.ipAddress}</span></span>
                    {log.resource && <span>Resource: <span className="font-mono text-primary">{log.resource}</span></span>}
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`text-[10px] font-bold ${log.status === "success" ? "text-success" : "text-destructive"}`}>
                  {log.status.toUpperCase()}
                </span>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{formatDate(log.timestamp)}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Log Schema Info */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-xs font-semibold text-card-foreground">Audit Log Schema</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 font-mono text-[11px] text-muted-foreground">
          {["timestamp", "user_id", "user_name", "ip_address", "action_type", "resource", "status", "details"].map((f) => (
            <span key={f} className="rounded bg-muted/50 px-2 py-1">{f}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
