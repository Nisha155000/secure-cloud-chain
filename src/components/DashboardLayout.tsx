import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import AppSidebar from "./AppSidebar";

export default function DashboardLayout() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="ml-60 flex-1 overflow-auto">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
