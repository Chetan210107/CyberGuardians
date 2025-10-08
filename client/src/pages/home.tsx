import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Shield, BookOpen, Users, TrendingUp } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure Learning",
      description: "Advanced anti-cheating measures and secure quiz environment"
    },
    {
      icon: BookOpen,
      title: "Rich Content",
      description: "Comprehensive quizzes covering all aspects of cyber security"
    },
    {
      icon: Users,
      title: "Multi-Role System",
      description: "Dedicated dashboards for students, teachers, and administrators"
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Real-time analytics and performance tracking"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-chart-2/10">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold">CDS Learning Platform</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" data-testid="button-nav-login">Login</Button>
            </Link>
            <Link href="/signup">
              <Button data-testid="button-nav-signup">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Master Cyber & Digital Security
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Advanced learning platform for security professionals and students. 
            Take quizzes, track progress, and enhance your skills.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/signup">
              <Button size="lg" data-testid="button-hero-signup">
                Start Learning
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" data-testid="button-hero-login">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index}>
              <CardHeader>
                <feature.icon className="h-10 w-10 mb-4 text-primary" />
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Quick Access (Demo)</CardTitle>
            <CardDescription>Explore different dashboards</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4">
            <Link href="/student">
              <Button variant="outline" className="w-full" data-testid="button-demo-student">
                Student Dashboard
              </Button>
            </Link>
            <Link href="/teacher">
              <Button variant="outline" className="w-full" data-testid="button-demo-teacher">
                Teacher Dashboard
              </Button>
            </Link>
            <Link href="/admin">
              <Button variant="outline" className="w-full" data-testid="button-demo-admin">
                Admin Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
