import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Grid3x3, Flag, CheckCircle2, Circle } from "lucide-react";
import { UserAnswer } from "@shared/schema";

interface QuestionNavigationProps {
  totalQuestions: number;
  currentQuestion: number;
  userAnswers: UserAnswer[];
  onQuestionSelect: (index: number) => void;
}

export default function QuestionNavigation({
  totalQuestions,
  currentQuestion,
  userAnswers,
  onQuestionSelect,
}: QuestionNavigationProps) {
  const answeredCount = userAnswers.filter((a) => a.selectedAnswer !== null).length;
  const flaggedCount = userAnswers.filter((a) => a.flagged).length;

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="default" data-testid="button-question-grid">
          <Grid3x3 className="h-4 w-4 mr-2" />
          Question Navigator
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Question Navigator</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">
                Answered: <span className="font-semibold text-foreground">{answeredCount}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                Unanswered: <span className="font-semibold text-foreground">{totalQuestions - answeredCount}</span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Flag className="h-4 w-4 text-orange-500" />
              <span className="text-muted-foreground">
                Flagged: <span className="font-semibold text-foreground">{flaggedCount}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: totalQuestions }, (_, i) => {
              const answer = userAnswers[i];
              const isAnswered = answer?.selectedAnswer !== null;
              const isFlagged = answer?.flagged;
              const isCurrent = i === currentQuestion;

              return (
                <Button
                  key={i}
                  variant={isCurrent ? "default" : isAnswered ? "secondary" : "outline"}
                  size="sm"
                  className={`relative ${isCurrent ? "" : "hover-elevate active-elevate-2"}`}
                  onClick={() => onQuestionSelect(i)}
                  data-testid={`button-question-${i + 1}`}
                >
                  {i + 1}
                  {isFlagged && (
                    <Flag className="absolute -top-1 -right-1 h-3 w-3 fill-orange-500 text-orange-500" />
                  )}
                </Button>
              );
            })}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
