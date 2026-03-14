import { useState } from "react";
import { backupFiles, formatBytes, formatDate } from "@/lib/mock-data";
import { Search, Download, Trash2, CheckCircle, AlertCircle, Clock, Filter } from "lucide-react";
import { motion } from "framer-motion";

export default function BackupsPage() {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("all");

  const filtered = backupFiles.filter((f) => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    const matchTier = tierFilter === "all" || f.tier === tierFilter;
    return matchSearch && matchTier;
  });

  const integrityIcon = (s: string) => {
    if (s === "verified") return <CheckCircle className="h-3.5 w-3.5 text-success" />;
    if (s === "pending") return <Clock className="h-3.5 w-3.5 text-warning" />;
    return <AlertCircle className="h-3.5 w-3.5 text-destructive" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Backup Manager</h1>
        <p className="text-sm text-muted-foreground">Manage encrypted backups across storage tiers</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-input bg-secondary py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {["all", "hot", "warm", "cold"].map((t) => (
            <button
              key={t}
              onClick={() => setTierFilter(t)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                tierFilter === t ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">File Name</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Size</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Tier</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Encrypted</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Integrity</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Uploaded</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Retention</th>
              <th className="px-4 py-3 text-xs font-semibold text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((f, i) => (
              <motion.tr
                key={f.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-card hover:bg-muted/20 transition-colors"
              >
                <td className="px-4 py-3 font-mono text-xs text-card-foreground">{f.name}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{formatBytes(f.size)}</td>
                <td className="px-4 py-3"><span className={`tier-${f.tier}`}>{f.tier.toUpperCase()}</span></td>
                <td className="px-4 py-3"><span className="text-xs text-success">AES-256</span></td>
                <td className="px-4 py-3"><div className="flex items-center gap-1.5">{integrityIcon(f.integrityStatus)}<span className="text-xs capitalize">{f.integrityStatus}</span></div></td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{formatDate(f.uploadedAt)}</td>
                <td className="px-4 py-3 text-xs text-muted-foreground">{f.retentionDays}d</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button className="rounded p-1.5 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors" title="Download"><Download className="h-3.5 w-3.5" /></button>
                    <button className="rounded p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors" title="Delete"><Trash2 className="h-3.5 w-3.5" /></button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>

      {/* SHA-256 Info */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-2 text-xs font-semibold text-card-foreground">File Integrity Verification</h3>
        <p className="text-xs text-muted-foreground">
          Every file is hashed with <span className="font-mono text-primary">SHA-256</span> upon upload. On download, the hash is recomputed and compared to ensure data integrity. Any mismatch triggers an immediate alert.
        </p>
        <div className="mt-2 overflow-x-auto rounded bg-muted/50 px-3 py-2">
          <code className="text-[11px] text-primary break-all">{backupFiles[0]?.sha256}</code>
        </div>
      </div>
    </div>
  );
}
