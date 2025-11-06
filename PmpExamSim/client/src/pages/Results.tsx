import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import ScoreSummary from "@/components/ScoreSummary";
import ResultsTable from "@/components/ResultsTable";
import { ExamResult, Question } from "@shared/schema";

interface ResultsProps {
  result: ExamResult;
  questions: Question[];
  onReturnHome: () => void;
}

export default function Results({ result, questions, onReturnHome }: ResultsProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-background border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <Button
            variant="outline"
            onClick={onReturnHome}
            data-testid="button-return-home"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Return to Home
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Exam Results</h1>
          <p className="text-muted-foreground">{result.examName}</p>
        </div>

        <ScoreSummary
          totalQuestions={result.totalQuestions}
          correctAnswers={result.correctAnswers}
          score={result.score}
          timeSpent={result.timeSpent}
          timeLimit={13800}
          domainBreakdown={result.domainBreakdown}
        />

        <div>
          <h2 className="text-2xl font-bold mb-4">Detailed Review</h2>
          <ResultsTable questions={questions} userAnswers={result.userAnswers} />
        </div>
      </main>
    </div>
  );
}
