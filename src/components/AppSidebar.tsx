import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard, HardDrive, Globe, ScrollText, ShieldAlert,
  FileUp, Settings, LogOut, Shield, Database, Activity
} from "lucide-react";

const navItems = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/backups", icon: HardDrive, label: "Backup Manager" },
  { to: "/upload", icon: FileUp, label: "Upload Backup" },
  { to: "/geo-redundancy", icon: Globe, label: "Geo-Redundancy" },
  { to: "/audit-logs", icon: ScrollText, label: "Audit Logs" },
  { to: "/security-threats", icon: ShieldAlert, label: "Security & Threats" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export default function AppSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-sidebar-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-2.5 border-b border-sidebar-border px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <Shield className="h-4.5 w-4.5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-sidebar-accent-foreground tracking-tight">SecureVault</h1>
          <p className="text-[10px] text-sidebar-foreground">Enterprise Backup</p>
        </div>
      </div>

      {/* System Status */}
      <div className="mx-4 mt-4 rounded-md border border-sidebar-border bg-sidebar-accent p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-wider text-sidebar-foreground">System Status</span>
          <span className="status-online">Online</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[11px] text-sidebar-foreground">
          <Activity className="h-3 w-3 text-primary" />
          <span>99.99% Uptime</span>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-sidebar-foreground">
          <Database className="h-3 w-3 text-primary" />
          <span>2.84 TB Stored</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-4 flex-1 space-y-0.5 px-3 overflow-y-auto">
        <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/50">Navigation</p>
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary border-l-2 border-primary"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
            {user?.username?.[0]?.toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-medium text-sidebar-accent-foreground">{user?.username}</p>
            <p className="truncate text-[10px] text-sidebar-foreground capitalize">{user?.role}</p>
          </div>
          <button onClick={logout} className="rounded p-1.5 text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive transition-colors" title="Logout">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
