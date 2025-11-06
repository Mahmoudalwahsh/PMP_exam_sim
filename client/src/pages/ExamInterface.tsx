import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Pause, Send } from "lucide-react";
import Timer from "@/components/Timer";
import QuestionCard from "@/components/QuestionCard";
import QuestionNavigation from "@/components/QuestionNavigation";
import PauseModal from "@/components/PauseModal";
import { Exam, UserAnswer, ExamResult } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ExamInterfaceProps {
  exam: Exam;
  onSubmit: (result: ExamResult) => void;
}

export default function ExamInterface({ exam, onSubmit }: ExamInterfaceProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    exam.questions.map((q) => ({
      questionId: q.id,
      selectedAnswer: null,
      flagged: false,
    }))
  );
  const [isPaused, setIsPaused] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [startTime] = useState(Date.now());
  const [timeRemaining, setTimeRemaining] = useState(exam.timeLimit * 60);

  const currentQuestion = exam.questions[currentQuestionIndex];
  const currentAnswer = userAnswers[currentQuestionIndex];

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      selectedAnswer: answerIndex,
    };
    setUserAnswers(newAnswers);
  };

  const handleFlagToggle = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex] = {
      ...newAnswers[currentQuestionIndex],
      flagged: !newAnswers[currentQuestionIndex].flagged,
    };
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const calculateResults = (): ExamResult => {
    let correctCount = 0;
    const domainStats: Record<string, { total: number; correct: number }> = {};

    exam.questions.forEach((question, idx) => {
      const userAnswer = userAnswers[idx];
      const isCorrect = userAnswer.selectedAnswer === question.correctAnswer;

      if (isCorrect) correctCount++;

      if (!domainStats[question.domain]) {
        domainStats[question.domain] = { total: 0, correct: 0 };
      }
      domainStats[question.domain].total++;
      if (isCorrect) domainStats[question.domain].correct++;
    });

    const domainBreakdown = Object.entries(domainStats).map(([domain, stats]) => ({
      domain,
      total: stats.total,
      correct: stats.correct,
      percentage: Math.round((stats.correct / stats.total) * 100),
    }));

    const timeSpent = Math.floor((exam.timeLimit * 60 - timeRemaining));

    return {
      examId: exam.id,
      examName: exam.name,
      totalQuestions: exam.questions.length,
      correctAnswers: correctCount,
      score: Math.round((correctCount / exam.questions.length) * 100),
      domainBreakdown,
      userAnswers,
      timeSpent,
    };
  };

  const handleSubmit = () => {
    const result = calculateResults();
    onSubmit(result);
  };

  const handleTimeUp = () => {
    const result = calculateResults();
    onSubmit(result);
  };

  const answeredCount = userAnswers.filter((a) => a.selectedAnswer !== null).length;
  const progressPercentage = (answeredCount / exam.questions.length) * 100;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-background border-b border-border px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <h1 className="font-semibold text-lg">{exam.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <Timer
              initialTime={timeRemaining}
              isPaused={isPaused}
              onTimeUp={handleTimeUp}
            />
            <Button
              variant="outline"
              onClick={() => setIsPaused(true)}
              data-testid="button-pause"
            >
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
          </div>
        </div>
        <div className="mt-3">
          <Progress value={progressPercentage} className="h-2" />
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <QuestionCard
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={exam.questions.length}
            question={currentQuestion.question}
            options={currentQuestion.options}
            selectedAnswer={currentAnswer.selectedAnswer}
            onAnswerSelect={handleAnswerSelect}
            isFlagged={currentAnswer.flagged}
            onFlagToggle={handleFlagToggle}
          />
        </div>
      </main>

      <footer className="sticky bottom-0 bg-background border-t border-border px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            data-testid="button-previous"
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            Previous
          </Button>

          <div className="flex items-center gap-3">
            <QuestionNavigation
              totalQuestions={exam.questions.length}
              currentQuestion={currentQuestionIndex}
              userAnswers={userAnswers}
              onQuestionSelect={setCurrentQuestionIndex}
            />
            <Button
              variant="destructive"
              onClick={() => setShowSubmitDialog(true)}
              data-testid="button-submit-exam"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Exam
            </Button>
          </div>

          <Button
            variant="outline"
            onClick={handleNext}
            disabled={currentQuestionIndex === exam.questions.length - 1}
            data-testid="button-next"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </footer>

      <PauseModal
        isOpen={isPaused}
        onResume={() => setIsPaused(false)}
        progress={{
          answered: answeredCount,
          total: exam.questions.length,
          flagged: userAnswers.filter((a) => a.flagged).length,
        }}
      />

      <AlertDialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Submit Exam?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to submit your exam? You have answered {answeredCount} out
              of {exam.questions.length} questions. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-submit">
              Continue Exam
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleSubmit} data-testid="button-confirm-submit">
              Submit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
