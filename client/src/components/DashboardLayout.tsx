import { ReactNode } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { LogOut, Menu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  role: "student" | "teacher" | "admin";
  userName: string;
  sidebar?: ReactNode;
}

export function DashboardLayout({ children, role, userName, sidebar }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const roleColors = {
    student: "bg-primary text-primary-foreground",
    teacher: "bg-chart-2 text-primary-foreground",
    admin: "bg-destructive text-destructive-foreground",
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 gap-4">
          <div className="flex items-center gap-4">
            {sidebar && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                data-testid="button-menu"
                className="md:hidden"
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold">CDS Platform</h1>
              <Badge className={roleColors[role]} data-testid={`badge-role-${role}`}>
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </Badge>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-3 mr-2">
              <Avatar className="h-9 w-9">
                <AvatarFallback>{getInitials(userName)}</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium">{userName}</span>
            </div>
            <ThemeToggle />
            <Button variant="ghost" size="icon" data-testid="button-logout">
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {sidebar && (
          <aside className={`${sidebarOpen ? 'block' : 'hidden'} md:block w-64 border-r min-h-[calc(100vh-4rem)] p-4 bg-card`}>
            {sidebar}
          </aside>
        )}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
