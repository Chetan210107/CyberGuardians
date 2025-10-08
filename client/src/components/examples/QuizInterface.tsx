import { QuizInterface } from "../QuizInterface";
import { DashboardLayout } from "../DashboardLayout";

export default function QuizInterfaceExample() {
  return (
    <DashboardLayout role="student" userName="John Smith">
      <QuizInterface />
    </DashboardLayout>
  );
}
