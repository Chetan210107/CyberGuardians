import { LoginForm } from "@/components/LoginForm";
import { AuthLayout } from "@/components/AuthLayout";

export default function Login() {
  return (
    <AuthLayout 
      title="CDS Learning Platform" 
      description="Sign in to access your courses and quizzes"
    >
      <LoginForm />
    </AuthLayout>
  );
}
