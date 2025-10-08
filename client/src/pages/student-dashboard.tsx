import { StudentDashboard } from "@/components/StudentDashboard";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function StudentDashboardPage() {
  return (
    <DashboardLayout role="student" userName="John Smith">
      <StudentDashboard />
    </DashboardLayout>
  );
}
