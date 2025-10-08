import { LoginForm } from "../LoginForm";
import { AuthLayout } from "../AuthLayout";
import { ThemeProvider } from "@/lib/theme-provider";

export default function LoginFormExample() {
  return (
    <ThemeProvider>
      <AuthLayout 
        title="CDS Learning Platform" 
        description="Sign in to access your courses and quizzes"
      >
        <LoginForm />
      </AuthLayout>
    </ThemeProvider>
  );
}
