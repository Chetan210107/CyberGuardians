import { TeacherDashboard } from "../TeacherDashboard";
import { DashboardLayout } from "../DashboardLayout";

export default function TeacherDashboardExample() {
  return (
    <DashboardLayout role="teacher" userName="Dr. Sarah Wilson">
      <TeacherDashboard />
    </DashboardLayout>
  );
}
