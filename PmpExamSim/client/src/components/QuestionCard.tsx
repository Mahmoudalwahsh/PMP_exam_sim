import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Flag } from "lucide-react";
import { Card } from "@/components/ui/card";

interface QuestionCardProps {
  questionNumber: number;
  totalQuestions: number;
  question: string;
  options: string[];
  selectedAnswer: number | null;
  onAnswerSelect: (answerIndex: number) => void;
  isFlagged: boolean;
  onFlagToggle: () => void;
}

export default function QuestionCard({
  questionNumber,
  totalQuestions,
  question,
  options,
  selectedAnswer,
  onAnswerSelect,
  isFlagged,
  onFlagToggle,
}: QuestionCardProps) {
  return (
    <Card className="p-8">
      <div className="flex items-start justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Question {questionNumber} of {totalQuestions}
        </h2>
        <div className="flex items-center gap-2">
          <Checkbox
            id="flag"
            checked={isFlagged}
            onCheckedChange={onFlagToggle}
            data-testid="checkbox-flag"
          />
          <Label
            htmlFor="flag"
            className="flex items-center gap-1 cursor-pointer text-sm"
          >
            <Flag className={`h-4 w-4 ${isFlagged ? "fill-primary text-primary" : ""}`} />
            Flag for Review
          </Label>
        </div>
      </div>

      <p className="text-lg leading-relaxed mb-6 text-foreground">{question}</p>

      <RadioGroup
        value={selectedAnswer?.toString()}
        onValueChange={(value) => onAnswerSelect(parseInt(value))}
      >
        <div className="space-y-3">
          {options.map((option, index) => (
            <div
              key={index}
              className={`flex items-start space-x-3 p-4 rounded-md border hover-elevate active-elevate-2 cursor-pointer ${
                selectedAnswer === index
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
              onClick={() => onAnswerSelect(index)}
              data-testid={`option-${index}`}
            >
              <RadioGroupItem value={index.toString()} id={`option-${index}`} />
              <Label
                htmlFor={`option-${index}`}
                className="flex-1 cursor-pointer text-base leading-relaxed"
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </Card>
  );
}
