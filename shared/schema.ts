import { z } from "zod";

export const questionSchema = z.object({
  id: z.number(),
  question: z.string(),
  options: z.array(z.string()),
  correctAnswer: z.number(),
  explanation: z.string(),
  domain: z.enum(["Process", "People", "Business Environment"]),
});

export const examSchema = z.object({
  id: z.string(),
  name: z.string(),
  totalQuestions: z.number(),
  timeLimit: z.number(),
  questions: z.array(questionSchema),
});

export type Question = z.infer<typeof questionSchema>;
export type Exam = z.infer<typeof examSchema>;

export interface UserAnswer {
  questionId: number;
  selectedAnswer: number | null;
  flagged: boolean;
}

export interface ExamResult {
  examId: string;
  examName: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  domainBreakdown: {
    domain: string;
    total: number;
    correct: number;
    percentage: number;
  }[];
  userAnswers: UserAnswer[];
  timeSpent: number;
}
