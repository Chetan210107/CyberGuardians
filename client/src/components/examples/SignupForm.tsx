import { SignupForm } from "../SignupForm";
import { AuthLayout } from "../AuthLayout";

export default function SignupFormExample() {
  return (
    <AuthLayout 
      title="Join CDS Platform" 
      description="Create your account to start learning"
    >
      <SignupForm />
    </AuthLayout>
  );
}
