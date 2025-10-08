import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Trophy, TrendingUp } from "lucide-react";

export function StudentDashboard() {
  //todo: remove mock functionality
  const stats = [
    { icon: BookOpen, label: "Quizzes Completed", value: "12", color: "text-primary" },
    { icon: Trophy, label: "Average Score", value: "85%", color: "text-chart-3" },
    { icon: Clock, label: "Study Time", value: "24h", color: "text-chart-4" },
    { icon: TrendingUp, label: "Progress", value: "+12%", color: "text-chart-2" },
  ];

  const availableQuizzes = [
    { id: 1, title: "Network Security Fundamentals", questions: 20, duration: "30 min", difficulty: "Beginner" },
    { id: 2, title: "Cryptography Basics", questions: 15, duration: "25 min", difficulty: "Intermediate" },
    { id: 3, title: "Web Application Security", questions: 25, duration: "40 min", difficulty: "Advanced" },
  ];

  const recentResults = [
    { quiz: "Firewall Configuration", score: 90, date: "2 days ago" },
    { quiz: "SQL Injection Prevention", score: 78, date: "5 days ago" },
    { quiz: "Password Security", score: 95, date: "1 week ago" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-2">Welcome back, Student!</h2>
        <p className="text-muted-foreground">Continue your learning journey</p>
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

      <Card>
        <CardHeader>
          <CardTitle>Available Quizzes</CardTitle>
          <CardDescription>Select a quiz to test your knowledge</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {availableQuizzes.map((quiz) => (
            <div key={quiz.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
              <div className="space-y-1">
                <h3 className="font-semibold" data-testid={`quiz-title-${quiz.id}`}>{quiz.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {quiz.questions} questions • {quiz.duration} • {quiz.difficulty}
                </p>
              </div>
              <Button data-testid={`button-start-quiz-${quiz.id}`}>Start Quiz</Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Results</CardTitle>
          <CardDescription>Your latest quiz performances</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {recentResults.map((result, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" data-testid={`result-quiz-${index}`}>{result.quiz}</span>
                <span className="text-sm text-muted-foreground">{result.date}</span>
              </div>
              <div className="flex items-center gap-4">
                <Progress value={result.score} className="flex-1" />
                <span className="text-sm font-semibold w-12 text-right" data-testid={`result-score-${index}`}>
                  {result.score}%
                </span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
