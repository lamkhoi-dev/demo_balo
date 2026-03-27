import { DashboardLayout } from "@/components/DashboardLayout";
import Dashboard from "@/pages/Dashboard";
import SaleDashboard from "@/pages/SaleDashboard";
import { useRole } from "@/contexts/RoleContext";
import { Navigate } from "react-router-dom";

export default function DashboardIndex() {
  const { role } = useRole();

  // Customer goes to /shop
  if (role === "user") {
    return <Navigate to="/shop" replace />;
  }

  const RoleDashboard = role === "admin" ? Dashboard : SaleDashboard;

  return (
    <DashboardLayout>
      <RoleDashboard />
    </DashboardLayout>
  );
}
