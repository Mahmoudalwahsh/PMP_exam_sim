import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Clock, FileText, Play } from "lucide-react";
import { Exam } from "@shared/schema";

interface ExamSelectionProps {
  exams: Exam[];
  onStartExam: (exam: Exam) => void;
}

export default function ExamSelection({ exams, onStartExam }: ExamSelectionProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>("");

  const selectedExam = exams.find((e) => e.id === selectedExamId);

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-foreground">PMP Exam Simulator</h1>
          <p className="text-muted-foreground">
            Select a practice exam to begin your preparation
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Select Mock Exam</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Choose an exam:</label>
              <Select value={selectedExamId} onValueChange={setSelectedExamId}>
                <SelectTrigger data-testid="select-exam">
                  <SelectValue placeholder="Select a mock exam" />
                </SelectTrigger>
                <SelectContent>
                  {exams.map((exam) => (
                    <SelectItem key={exam.id} value={exam.id}>
                      {exam.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedExam && (
              <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold text-lg">Exam Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-2xl font-bold">{selectedExam.totalQuestions}</p>
                      <p className="text-sm text-muted-foreground">Questions</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-2xl font-bold">
                        {formatTime(selectedExam.timeLimit)}
                      </p>
                      <p className="text-sm text-muted-foreground">Time Limit</p>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => onStartExam(selectedExam)}
                  size="lg"
                  className="w-full mt-4"
                  data-testid="button-start-exam"
                >
                  <Play className="h-5 w-5 mr-2" />
                  Start Exam
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
