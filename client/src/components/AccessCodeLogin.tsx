import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Shield, UserCog } from "lucide-react";
import { useLocation } from "wouter";

interface AccessCodeLoginProps {
  role: "teacher" | "admin";
}

export function AccessCodeLogin({ role }: AccessCodeLoginProps) {
  const [accessCode, setAccessCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/access-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessCode, role })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast({
          title: "Access granted!",
          description: `Welcome, ${role === "teacher" ? "Teacher" : "Administrator"}!`,
        });
        setLocation(role === "teacher" ? "/teacher" : "/admin");
      } else {
        toast({
          title: "Access denied",
          description: "Invalid access code. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Access code verification error:", error);
      toast({
        title: "Error",
        description: "Failed to verify access code. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const Icon = role === "teacher" ? UserCog : Shield;
  const title = role === "teacher" ? "Teacher Access" : "Admin Access";
  const description = role === "teacher" 
    ? "Enter your teacher access code to continue"
    : "Enter your administrator access code to continue";

  return (
    <Card>
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-3 mb-2">
          <div className={`p-2 rounded-lg ${role === "teacher" ? "bg-chart-2/20" : "bg-destructive/20"}`}>
            <Icon className={`h-6 w-6 ${role === "teacher" ? "text-chart-2" : "text-destructive"}`} />
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{title}</h2>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="access-code">Access Code</Label>
            <Input
              id="access-code"
              type="password"
              placeholder={`Enter ${role} access code`}
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              data-testid={`input-${role}-code`}
              required
            />
          </div>
          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading}
            data-testid={`button-${role}-login`}
          >
            {isLoading ? "Verifying..." : "Access System"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
