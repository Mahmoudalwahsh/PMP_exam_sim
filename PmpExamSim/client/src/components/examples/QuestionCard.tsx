import { useState } from "react";
import QuestionCard from "../QuestionCard";

export default function QuestionCardExample() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isFlagged, setIsFlagged] = useState(false);

  return (
    <div className="max-w-4xl mx-auto p-8">
      <QuestionCard
        questionNumber={1}
        totalQuestions={180}
        question="Which process group contains the processes performed to complete the work defined in the project management plan to satisfy the project requirements?"
        options={[
          "Planning Process Group",
          "Executing Process Group",
          "Monitoring and Controlling Process Group",
          "Closing Process Group",
        ]}
        selectedAnswer={selectedAnswer}
        onAnswerSelect={(index) => {
          setSelectedAnswer(index);
          console.log("Answer selected:", index);
        }}
        isFlagged={isFlagged}
        onFlagToggle={() => {
          setIsFlagged(!isFlagged);
          console.log("Flag toggled:", !isFlagged);
        }}
      />
    </div>
  );
}
