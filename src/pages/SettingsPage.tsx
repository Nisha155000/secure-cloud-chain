import { useState } from "react";
import { Settings, Shield, Clock, HardDrive, Bell, Save } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function SettingsPage() {
  const [retentionHot, setRetentionHot] = useState(30);
  const [retentionWarm, setRetentionWarm] = useState(90);
  const [retentionCold, setRetentionCold] = useState(730);
  const [autoMigration, setAutoMigration] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    toast.success("Configuration saved successfully");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">System Settings</h1>
        <p className="text-sm text-muted-foreground">Configure backup policies and system behavior</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Retention Policy */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-semibold text-card-foreground">Retention Policies</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: "Hot Tier", value: retentionHot, set: setRetentionHot, tier: "hot" },
              { label: "Warm Tier", value: retentionWarm, set: setRetentionWarm, tier: "warm" },
              { label: "Cold Tier", value: retentionCold, set: setRetentionCold, tier: "cold" },
            ].map((item) => (
              <div key={item.tier}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`tier-${item.tier}`}>{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.value} days</span>
                </div>
                <input type="range" min={7} max={2555} value={item.value} onChange={(e) => item.set(Number(e.target.value))}
                  className="w-full accent-primary h-1.5" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* System Config */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center gap-2 mb-5">
            <Settings className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-semibold text-card-foreground">System Configuration</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
              <div>
                <p className="text-xs font-medium text-card-foreground">Auto Tier Migration</p>
                <p className="text-[11px] text-muted-foreground">Automatically move files between tiers</p>
              </div>
              <button onClick={() => setAutoMigration(!autoMigration)}
                className={`h-6 w-11 rounded-full transition-colors ${autoMigration ? "bg-primary" : "bg-muted"}`}>
                <div className={`h-5 w-5 rounded-full bg-foreground transition-transform ${autoMigration ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
              <div>
                <p className="text-xs font-medium text-card-foreground">Security Alerts</p>
                <p className="text-[11px] text-muted-foreground">Notify on suspicious activity</p>
              </div>
              <button onClick={() => setNotifications(!notifications)}
                className={`h-6 w-11 rounded-full transition-colors ${notifications ? "bg-primary" : "bg-muted"}`}>
                <div className={`h-5 w-5 rounded-full bg-foreground transition-transform ${notifications ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>
            <div className="rounded-lg bg-muted/30 p-3">
              <p className="text-xs font-medium text-card-foreground">Encryption Standard</p>
              <p className="mt-1 font-mono text-xs text-primary">AES-256-CBC</p>
            </div>
            <div className="rounded-lg bg-muted/30 p-3">
              <p className="text-xs font-medium text-card-foreground">Hashing Algorithm</p>
              <p className="mt-1 font-mono text-xs text-primary">SHA-256</p>
            </div>
          </div>
        </motion.div>
      </div>

      <button onClick={handleSave} className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-all">
        <Save className="h-4 w-4" /> Save Configuration
      </button>
    </div>
  );
}
