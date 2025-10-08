import { StudentDashboard } from "../StudentDashboard";
import { DashboardLayout } from "../DashboardLayout";

export default function StudentDashboardExample() {
  return (
    <DashboardLayout role="student" userName="John Smith">
      <StudentDashboard />
    </DashboardLayout>
  );
}
