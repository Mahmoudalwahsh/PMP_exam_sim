import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle2, XCircle, ChevronDown, ChevronUp } from "lucide-react";
import { Question, UserAnswer } from "@shared/schema";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ResultsTableProps {
  questions: Question[];
  userAnswers: UserAnswer[];
}

export default function ResultsTable({ questions, userAnswers }: ResultsTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (id: number) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const getOptionLabel = (index: number) => String.fromCharCode(65 + index);

  return (
    <Card>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Q#</TableHead>
              <TableHead className="w-32">Your Answer</TableHead>
              <TableHead className="w-32">Correct Answer</TableHead>
              <TableHead className="w-24">Result</TableHead>
              <TableHead className="w-32">Domain</TableHead>
              <TableHead className="w-24"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {questions.map((question) => {
              const userAnswer = userAnswers.find((a) => a.questionId === question.id);
              const isCorrect = userAnswer?.selectedAnswer === question.correctAnswer;
              const isExpanded = expandedRows.has(question.id);

              return (
                <div key={`question-${question.id}`}>
                  <TableRow className="hover-elevate">
                    <TableCell className="font-medium">{question.id}</TableCell>
                    <TableCell>
                      {userAnswer?.selectedAnswer !== null && userAnswer?.selectedAnswer !== undefined
                        ? getOptionLabel(userAnswer.selectedAnswer)
                        : "—"}
                    </TableCell>
                    <TableCell className="font-medium">
                      {getOptionLabel(question.correctAnswer)}
                    </TableCell>
                    <TableCell>
                      {isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {question.domain}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleRow(question.id)}
                        data-testid={`button-expand-${question.id}`}
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </Button>
                    </TableCell>
                  </TableRow>
                  {isExpanded && (
                    <TableRow>
                      <TableCell colSpan={6} className="bg-muted/30">
                        <div className="py-4 space-y-4">
                          <div>
                            <h4 className="font-semibold mb-2">Question:</h4>
                            <p className="text-sm leading-relaxed">{question.question}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Options:</h4>
                            <ul className="space-y-1 text-sm">
                              {question.options.map((option, idx) => (
                                <li
                                  key={idx}
                                  className={`${
                                    idx === question.correctAnswer
                                      ? "text-green-600 dark:text-green-500 font-medium"
                                      : idx === userAnswer?.selectedAnswer && !isCorrect
                                      ? "text-destructive font-medium"
                                      : ""
                                  }`}
                                >
                                  {getOptionLabel(idx)}. {option}
                                  {idx === question.correctAnswer && " ✓"}
                                  {idx === userAnswer?.selectedAnswer && !isCorrect && " ✗"}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Explanation:</h4>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {question.explanation}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </div>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
