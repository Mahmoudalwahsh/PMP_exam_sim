import { useState, useEffect } from "react";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import ExamSelection from "@/pages/ExamSelection";
import ExamInterface from "@/pages/ExamInterface";
import Results from "@/pages/Results";
import { Exam, ExamResult } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

type AppState = "selection" | "exam" | "results";

function AppContent() {
  const [appState, setAppState] = useState<AppState>("selection");
  const [currentExam, setCurrentExam] = useState<Exam | null>(null);
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const { toast } = useToast();

  const { data: exams = [], isLoading, error, refetch } = useQuery<Exam[]>({
    queryKey: ["/api/exams"],
    retry: false,
  });

  useEffect(() => {
    if (error) {
      toast({
        variant: "destructive",
        title: "Failed to load exams",
        description: "There was an error loading exam files. Please check the exams folder and try again.",
      });
    }
  }, [error, toast]);

  const handleStartExam = (exam: Exam) => {
    setCurrentExam(exam);
    setAppState("exam");
  };

  const handleSubmitExam = (result: ExamResult) => {
    setExamResult(result);
    setAppState("results");
  };

  const handleReturnHome = () => {
    setCurrentExam(null);
    setExamResult(null);
    setAppState("selection");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading exams...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center space-y-4 max-w-md">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto" />
          <h2 className="text-2xl font-bold">Failed to Load Exams</h2>
          <p className="text-muted-foreground">
            There was an error loading exam files. Please check that:
          </p>
          <ul className="text-left text-sm text-muted-foreground space-y-1">
            <li>• The exams folder exists and contains valid JSON files</li>
            <li>• All exam files follow the correct format</li>
            <li>• There are no syntax errors in the JSON files</li>
          </ul>
          <Button onClick={() => refetch()} data-testid="button-retry">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  if (exams.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center space-y-4 max-w-md">
          <AlertCircle className="h-12 w-12 text-orange-500 mx-auto" />
          <h2 className="text-2xl font-bold">No Exams Found</h2>
          <p className="text-muted-foreground">
            No valid exam files were found in the exams folder. Please add exam JSON files to get started.
          </p>
          <Button onClick={() => refetch()} data-testid="button-refresh">
            Refresh
          </Button>
        </div>
      </div>
    );
  }

  return (
    <>
      {appState === "selection" && (
        <ExamSelection exams={exams} onStartExam={handleStartExam} />
      )}
      {appState === "exam" && currentExam && (
        <ExamInterface exam={currentExam} onSubmit={handleSubmitExam} />
      )}
      {appState === "results" && examResult && currentExam && (
        <Results
          result={examResult}
          questions={currentExam.questions}
          onReturnHome={handleReturnHome}
        />
      )}
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppContent />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
