import { SignupForm } from "../SignupForm";
import { AuthLayout } from "../AuthLayout";
import { ThemeProvider } from "@/lib/theme-provider";

export default function SignupFormExample() {
  return (
    <ThemeProvider>
      <AuthLayout 
        title="Join CDS Platform" 
        description="Create your account to start learning"
      >
        <SignupForm />
      </AuthLayout>
    </ThemeProvider>
  );
}
