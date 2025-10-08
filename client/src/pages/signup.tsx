import { SignupForm } from "@/components/SignupForm";
import { AuthLayout } from "@/components/AuthLayout";

export default function Signup() {
  return (
    <AuthLayout 
      title="Join CDS Platform" 
      description="Create your account to start learning"
    >
      <SignupForm />
    </AuthLayout>
  );
}
