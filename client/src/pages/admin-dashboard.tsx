import { AdminDashboard } from "@/components/AdminDashboard";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function AdminDashboardPage() {
  return (
    <DashboardLayout role="admin" userName="Admin User">
      <AdminDashboard />
    </DashboardLayout>
  );
}
