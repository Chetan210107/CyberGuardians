import { LoginForm } from "../LoginForm";
import { AuthLayout } from "../AuthLayout";

export default function LoginFormExample() {
  return (
    <AuthLayout 
      title="CDS Learning Platform" 
      description="Sign in to access your courses and quizzes"
    >
      <LoginForm />
    </AuthLayout>
  );
}
