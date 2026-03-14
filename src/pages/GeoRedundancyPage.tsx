import { useState } from "react";
import { geoRegions, formatBytes } from "@/lib/mock-data";
import { Globe, RefreshCw, AlertTriangle, CheckCircle, Activity, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function GeoRedundancyPage() {
  // Note: To see the names on the cards change immediately, 
  // you should also edit the 'geoRegions' array in @/lib/mock-data.ts
  const [regions, setRegions] = useState(geoRegions);
  const [failoverActive, setFailoverActive] = useState(false);
  const [failoverLog, setFailoverLog] = useState<string[]>([]);

  const simulateFailover = () => {
    setFailoverActive(true);
    setFailoverLog(["Initiating failover sequence..."]);

    const steps = [
      { t: 600, msg: "⚠ Primary region GMU-DVG-NORTH marked as DEGRADED" },
      { t: 1200, msg: "🔄 Promoting GMU-DVG-SOUTH to PRIMARY role..." },
      { t: 1800, msg: "✓ Local DNS records updated" },
      { t: 2200, msg: "✓ Traffic rerouted to MCC B Block Data Center" },
      { t: 2600, msg: "✓ Health checks passed on new primary" },
      { t: 3000, msg: "✅ Failover complete — RTO: 0.8 seconds" },
    ];

    steps.forEach(({ t, msg }) => {
      setTimeout(() => setFailoverLog((prev) => [...prev, msg]), t);
    });

    setTimeout(() => {
      setRegions((prev) =>
        prev.map((r) => {
          // Match these IDs with what you have in your mock-data.ts
          if (r.id === "us-east-1" || r.id === "gmu-dvg-north") 
            return { ...r, status: "degraded" as const, role: "secondary" as const };
          if (r.id === "eu-west-1" || r.id === "gmu-dvg-south") 
            return { ...r, role: "primary" as const };
          return r;
        })
      );
    }, 2000);

    setTimeout(() => setFailoverActive(false), 3200);
  };

  const resetRegions = () => {
    setRegions(geoRegions);
    setFailoverLog([]);
  };

  const statusBadge = (s: string) => {
    if (s === "online") return <span className="status-online px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">Online</span>;
    if (s === "degraded") return <span className="status-warning px-2 py-0.5 rounded-full text-[10px] bg-amber-500/20 text-amber-400 border border-amber-500/30">Degraded</span>;
    return <span className="status-offline px-2 py-0.5 rounded-full text-[10px] bg-rose-500/20 text-rose-400 border border-rose-500/30">Offline</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">GMU Geo-Redundant Architecture</h1>
          <p className="text-sm text-muted-foreground">Davanagere Localized Disaster Recovery</p>
        </div>
        <div className="flex gap-2">
          <button onClick={resetRegions} className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground hover:bg-muted transition-colors">
            <RefreshCw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            onClick={simulateFailover}
            disabled={failoverActive}
            className="flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90 disabled:opacity-50 transition-all"
          >
            <Zap className="h-3.5 w-3.5" /> Simulate Failover
          </button>
        </div>
      </div>

      {/* Region Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {regions.map((region, i) => (
          <motion.div
            key={region.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-xl border p-5 transition-all ${
              region.role === "primary" ? "border-cyan-500/40 bg-cyan-500/5" : "border-border bg-card"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-cyan-500" />
                {/* Dynamically handle the display ID */}
                <span className="text-xs font-bold text-card-foreground">
                  {region.id.includes('dvg') ? region.id.toUpperCase() : `GMU-DVG-${i === 0 ? 'NORTH' : i === 1 ? 'SOUTH' : 'CENTRAL'}`}
                </span>
              </div>
              {statusBadge(region.status)}
            </div>
            <h3 className="text-sm font-semibold text-card-foreground">
                {i === 0 ? "GMU North (Vidyanagar)" : i === 1 ? "GMU South (MCC B Block)" : "GMU Central (P B Road)"}
            </h3>
            <p className="text-xs text-muted-foreground">Davanagere, Karnataka</p>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Role</span>
                <span className={`font-semibold uppercase ${region.role === "primary" ? "text-cyan-400" : "text-muted-foreground"}`}>{region.role}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Latency</span>
                <span className="text-card-foreground">{i * 2 + 2}ms</span>
              </div>
            </div>

            {region.role === "primary" && (
              <div className="mt-3 rounded bg-cyan-500/10 px-2 py-1 text-center text-[10px] font-bold text-cyan-500 uppercase tracking-wider border border-cyan-500/20">
                Active Primary
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Replication Status */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-cyan-500" />
          <h3 className="text-sm font-semibold text-card-foreground">GMU Davanagere Replication Pipeline</h3>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-muted/30 p-4">
          <div className="text-center">
            <div className="text-xs font-bold text-card-foreground">GMU-DVG-NORTH</div>
            <div className="text-[10px] text-muted-foreground">Primary</div>
          </div>
          <div className="flex-1 mx-4">
            <div className="relative h-1 rounded-full bg-muted">
              <motion.div animate={{ width: ["0%", "100%"] }} transition={{ duration: 2, repeat: Infinity }} className="absolute h-1 rounded-full bg-cyan-500" />
            </div>
            <p className="mt-1 text-center text-[10px] text-muted-foreground">Local Sync · &lt;1s lag</p>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold text-card-foreground">GMU-DVG-SOUTH</div>
            <div className="text-[10px] text-muted-foreground">Secondary</div>
          </div>
          <div className="flex-1 mx-4">
            <div className="relative h-1 rounded-full bg-muted">
              <motion.div animate={{ width: ["0%", "100%"] }} transition={{ duration: 3, repeat: Infinity }} className="absolute h-1 rounded-full bg-slate-500" />
            </div>
            <p className="mt-1 text-center text-[10px] text-muted-foreground">Local Sync · &lt;2s lag</p>
          </div>
          <div className="text-center">
            <div className="text-xs font-bold text-card-foreground">GMU-DVG-CENTRAL</div>
            <div className="text-[10px] text-muted-foreground">Secondary</div>
          </div>
        </div>
      </motion.div>

      {/* ... Rest of your Disaster Recovery Workflow code ... */}
    </div>
  );
}