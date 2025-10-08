import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Student signup submitted:", formData);
    toast({
      title: "Account created!",
      description: "Your student account has been created successfully.",
    });
  };

  return (
    <Card>
      <CardHeader className="space-y-1">
        <h2 className="text-2xl font-semibold">Student Registration</h2>
        <p className="text-sm text-muted-foreground">
          Create your student account to start learning
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              data-testid="input-name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              id="signup-email"
              type="email"
              placeholder="student@cds.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              data-testid="input-signup-email"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              id="signup-password"
              type="password"
              placeholder="Min. 6 characters"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              data-testid="input-signup-password"
              minLength={6}
              required
            />
          </div>
          <Button type="submit" className="w-full" data-testid="button-signup">
            Create Student Account
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <div className="text-sm text-muted-foreground text-center w-full">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline" data-testid="link-login">
            Sign in
          </Link>
        </div>
        <div className="text-xs text-center w-full p-3 bg-muted/50 rounded-lg">
          <p className="font-medium mb-1">Teachers & Admins:</p>
          <p className="text-muted-foreground">
            Use the <Link href="/login" className="text-primary hover:underline">login page</Link> with your access code
          </p>
        </div>
      </CardFooter>
    </Card>
  );
}
