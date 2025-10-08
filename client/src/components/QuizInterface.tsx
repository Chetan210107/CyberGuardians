import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Clock, ChevronLeft, ChevronRight } from "lucide-react";

export function QuizInterface() {
  //todo: remove mock functionality
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(1800);

  const questions = [
    {
      id: 1,
      question: "What is the primary purpose of a firewall in network security?",
      options: [
        "To encrypt all network traffic",
        "To filter incoming and outgoing network traffic based on security rules",
        "To store user passwords securely",
        "To scan for viruses in files"
      ],
    },
    {
      id: 2,
      question: "Which encryption algorithm is considered symmetric?",
      options: [
        "RSA",
        "AES",
        "ECC",
        "Diffie-Hellman"
      ],
    },
    {
      id: 3,
      question: "What does SQL injection primarily target?",
      options: [
        "Network protocols",
        "Database queries",
        "File systems",
        "Email servers"
      ],
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const timeColor = timeRemaining < 300 ? "text-destructive" : timeRemaining < 600 ? "text-chart-4" : "text-chart-3";

  const handleNext = () => {
    console.log("Answer selected:", selectedAnswer);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer("");
    }
  };

  const handleSubmit = () => {
    console.log("Quiz submitted");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold">Network Security Fundamentals</h2>
          <p className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
        <div className={`flex items-center gap-2 ${timeColor}`}>
          <Clock className="h-5 w-5" />
          <span className="text-lg font-mono font-semibold" data-testid="quiz-timer">
            {formatTime(timeRemaining)}
          </span>
        </div>
      </div>

      <Progress value={progress} className="h-2" />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg" data-testid="quiz-question">
            {questions[currentQuestion].question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg hover-elevate">
                  <RadioGroupItem value={option} id={`option-${index}`} data-testid={`radio-option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          data-testid="button-previous"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        <div className="flex gap-2">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 rounded-full ${
                index === currentQuestion
                  ? "bg-primary"
                  : index < currentQuestion
                  ? "bg-chart-3"
                  : "bg-muted"
              }`}
            />
          ))}
        </div>

        {currentQuestion === questions.length - 1 ? (
          <Button onClick={handleSubmit} data-testid="button-submit-quiz">
            Submit Quiz
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={!selectedAnswer} data-testid="button-next">
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
}
