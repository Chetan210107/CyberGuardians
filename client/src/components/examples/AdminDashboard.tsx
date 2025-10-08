import { AdminDashboard } from "../AdminDashboard";
import { DashboardLayout } from "../DashboardLayout";

export default function AdminDashboardExample() {
  return (
    <DashboardLayout role="admin" userName="Admin User">
      <AdminDashboard />
    </DashboardLayout>
  );
}
