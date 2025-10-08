import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useLocation } from "wouter";
import { AccessCodeLogin } from "./AccessCodeLogin";
import { useToast } from "@/hooks/use-toast";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log("Student login submitted:", { email, password });
    
    setTimeout(() => {
      toast({
        title: "Login successful!",
        description: "Welcome back to CDS Platform.",
      });
      setLocation("/student");
      setIsLoading(false);
    }, 500);
  };

  return (
    <Tabs defaultValue="student" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-4">
        <TabsTrigger value="student" data-testid="tab-student">Student</TabsTrigger>
        <TabsTrigger value="teacher" data-testid="tab-teacher">Teacher</TabsTrigger>
        <TabsTrigger value="admin" data-testid="tab-admin">Admin</TabsTrigger>
      </TabsList>

      <TabsContent value="student">
        <Card>
          <CardHeader className="space-y-1">
            <h2 className="text-2xl font-semibold">Student Sign In</h2>
            <p className="text-sm text-muted-foreground">
              Enter your email and password
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@cds.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-email"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  data-testid="input-password"
                  required
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-login">
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <div className="text-sm text-muted-foreground text-center">
              Don't have an account?{" "}
              <Link href="/signup" className="text-primary hover:underline" data-testid="link-signup">
                Sign up
              </Link>
            </div>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="teacher">
        <AccessCodeLogin role="teacher" />
      </TabsContent>

      <TabsContent value="admin">
        <AccessCodeLogin role="admin" />
      </TabsContent>
    </Tabs>
  );
}
