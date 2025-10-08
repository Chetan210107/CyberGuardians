import { TeacherDashboard } from "@/components/TeacherDashboard";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function TeacherDashboardPage() {
  return (
    <DashboardLayout role="teacher" userName="Dr. Sarah Wilson">
      <TeacherDashboard />
    </DashboardLayout>
  );
}
