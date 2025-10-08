import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, FileText, Shield, Activity, Search, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function AdminDashboard() {
  //todo: remove mock functionality
  const stats = [
    { icon: Users, label: "Total Users", value: "342", color: "text-primary" },
    { icon: FileText, label: "Total Quizzes", value: "127", color: "text-chart-2" },
    { icon: Shield, label: "Security Alerts", value: "3", color: "text-destructive" },
    { icon: Activity, label: "Active Sessions", value: "89", color: "text-chart-3" },
  ];

  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@cds.edu", role: "student", status: "active" },
    { id: 2, name: "Bob Smith", email: "bob@cds.edu", role: "teacher", status: "active" },
    { id: 3, name: "Carol White", email: "carol@cds.edu", role: "student", status: "inactive" },
    { id: 4, name: "David Brown", email: "david@cds.edu", role: "teacher", status: "active" },
  ];

  const securityLogs = [
    { event: "Multiple failed login attempts", user: "unknown@external.com", severity: "high", time: "5 min ago" },
    { event: "Unusual quiz completion time", user: "student123@cds.edu", severity: "medium", time: "1 hour ago" },
    { event: "Tab switch detected during quiz", user: "student456@cds.edu", severity: "low", time: "2 hours ago" },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-destructive text-destructive-foreground";
      case "medium": return "bg-chart-4 text-primary-foreground";
      case "low": return "bg-chart-3 text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Admin Dashboard</h2>
          <p className="text-muted-foreground">System overview and user management</p>
        </div>
        <Button data-testid="button-add-user">
          <UserPlus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`stat-${stat.label.toLowerCase().replace(/\s/g, '-')}`}>
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage system users and roles</CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users..." className="pl-9 w-64" data-testid="input-search-users" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {users.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium" data-testid={`user-${user.id}`}>{user.name}</h3>
                    <Badge variant={user.status === "active" ? "default" : "secondary"} className="text-xs">
                      {user.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {user.email} • {user.role}
                  </p>
                </div>
                <Button variant="outline" size="sm" data-testid={`button-edit-user-${user.id}`}>
                  Edit
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Logs</CardTitle>
            <CardDescription>Anti-cheating and security events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {securityLogs.map((log, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-medium flex-1" data-testid={`log-event-${index}`}>{log.event}</h3>
                  <Badge className={getSeverityColor(log.severity)}>
                    {log.severity}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {log.user} • {log.time}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
