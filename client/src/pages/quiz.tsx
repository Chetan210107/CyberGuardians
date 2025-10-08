import { QuizInterface } from "@/components/QuizInterface";
import { DashboardLayout } from "@/components/DashboardLayout";

export default function QuizPage() {
  return (
    <DashboardLayout role="student" userName="John Smith">
      <QuizInterface />
    </DashboardLayout>
  );
}
