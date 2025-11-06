import QuestionNavigation from "../QuestionNavigation";
import { UserAnswer } from "@shared/schema";

export default function QuestionNavigationExample() {
  const mockAnswers: UserAnswer[] = Array.from({ length: 180 }, (_, i) => ({
    questionId: i + 1,
    selectedAnswer: i < 45 ? i % 4 : null,
    flagged: i % 15 === 0,
  }));

  return (
    <div className="p-8">
      <QuestionNavigation
        totalQuestions={180}
        currentQuestion={0}
        userAnswers={mockAnswers}
        onQuestionSelect={(index) => console.log("Navigate to question:", index + 1)}
      />
    </div>
  );
}
