import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, FileText, TrendingUp, Clock, Plus, Search } from "lucide-react";

export function TeacherDashboard() {
  //todo: remove mock functionality
  const stats = [
    { icon: Users, label: "Total Students", value: "156", color: "text-primary" },
    { icon: FileText, label: "Quizzes Created", value: "24", color: "text-chart-2" },
    { icon: TrendingUp, label: "Avg Completion", value: "78%", color: "text-chart-3" },
    { icon: Clock, label: "Active Quizzes", value: "8", color: "text-chart-4" },
  ];

  const recentQuizzes = [
    { id: 1, title: "Network Security Fundamentals", students: 45, avgScore: 82, created: "2 days ago" },
    { id: 2, title: "Cryptography Basics", students: 38, avgScore: 75, created: "5 days ago" },
    { id: 3, title: "Web Application Security", students: 52, avgScore: 88, created: "1 week ago" },
  ];

  const recentSubmissions = [
    { student: "Alice Johnson", quiz: "Network Security", score: 92, time: "2 hours ago" },
    { student: "Bob Smith", quiz: "Cryptography Basics", score: 78, time: "3 hours ago" },
    { student: "Carol White", quiz: "Web Security", score: 95, time: "5 hours ago" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Teacher Dashboard</h2>
          <p className="text-muted-foreground">Manage quizzes and track student progress</p>
        </div>
        <Button data-testid="button-create-quiz">
          <Plus className="h-4 w-4 mr-2" />
          Create Quiz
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
                <CardTitle>Quiz Management</CardTitle>
                <CardDescription>Your created quizzes</CardDescription>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search quizzes..." className="pl-9 w-64" data-testid="input-search-quizzes" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                <div className="space-y-1">
                  <h3 className="font-semibold" data-testid={`quiz-${quiz.id}`}>{quiz.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {quiz.students} students • Avg: {quiz.avgScore}% • {quiz.created}
                  </p>
                </div>
                <Button variant="outline" size="sm" data-testid={`button-view-quiz-${quiz.id}`}>
                  View
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
            <CardDescription>Latest student activity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentSubmissions.map((submission, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <h3 className="font-medium" data-testid={`submission-student-${index}`}>{submission.student}</h3>
                  <p className="text-sm text-muted-foreground">
                    {submission.quiz} • {submission.time}
                  </p>
                </div>
                <div className={`text-lg font-semibold ${
                  submission.score >= 90 ? "text-chart-3" : submission.score >= 70 ? "text-chart-4" : "text-destructive"
                }`} data-testid={`submission-score-${index}`}>
                  {submission.score}%
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
