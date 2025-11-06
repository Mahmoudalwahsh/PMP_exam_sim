import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

interface ScoreSummaryProps {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  timeSpent: number;
  timeLimit: number;
  domainBreakdown: {
    domain: string;
    total: number;
    correct: number;
    percentage: number;
  }[];
}

export default function ScoreSummary({
  totalQuestions,
  correctAnswers,
  score,
  timeSpent,
  timeLimit,
  domainBreakdown,
}: ScoreSummaryProps) {
  const isPassed = score >= 61;
  const incorrectAnswers = totalQuestions - correctAnswers;

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Overall Score</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-6xl font-bold text-primary" data-testid="text-score">
                {score}%
              </p>
              <p className="text-muted-foreground mt-2">
                {correctAnswers} out of {totalQuestions} correct
              </p>
            </div>
            <div
              className={`text-right ${
                isPassed ? "text-green-600 dark:text-green-500" : "text-destructive"
              }`}
            >
              <p className="text-2xl font-semibold" data-testid="text-status">
                {isPassed ? "PASSED" : "FAILED"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Passing score: 61%
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-500" />
              <div>
                <p className="text-2xl font-semibold">{correctAnswers}</p>
                <p className="text-sm text-muted-foreground">Correct</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <XCircle className="h-8 w-8 text-destructive" />
              <div>
                <p className="text-2xl font-semibold">{incorrectAnswers}</p>
                <p className="text-sm text-muted-foreground">Incorrect</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-semibold">{formatTime(timeSpent)}</p>
                <p className="text-sm text-muted-foreground">
                  of {formatTime(timeLimit)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Domain Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {domainBreakdown.map((domain) => (
            <div key={domain.domain} className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{domain.domain}</h4>
                <span className="text-sm text-muted-foreground">
                  {domain.correct}/{domain.total} ({domain.percentage}%)
                </span>
              </div>
              <Progress value={domain.percentage} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
