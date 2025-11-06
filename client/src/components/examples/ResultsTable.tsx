import ResultsTable from "../ResultsTable";
import { Question, UserAnswer } from "@shared/schema";

export default function ResultsTableExample() {
  const mockQuestions: Question[] = [
    {
      id: 1,
      question: "Which process group contains the processes performed to complete the work?",
      options: ["Planning", "Executing", "Monitoring", "Closing"],
      correctAnswer: 1,
      explanation: "The Executing process group contains the processes performed to complete the work defined in the project management plan.",
      domain: "Process",
    },
    {
      id: 2,
      question: "What is a key responsibility of a project manager?",
      options: ["Writing code", "Stakeholder management", "Database design", "Network administration"],
      correctAnswer: 1,
      explanation: "Stakeholder management is a critical responsibility of project managers to ensure project success.",
      domain: "People",
    },
    {
      id: 3,
      question: "What does RACI stand for?",
      options: ["Responsible, Accountable, Consulted, Informed", "Resource, Action, Cost, Impact", "Review, Assess, Complete, Implement", "Risk, Assumption, Constraint, Issue"],
      correctAnswer: 0,
      explanation: "RACI is a responsibility assignment matrix that stands for Responsible, Accountable, Consulted, and Informed.",
      domain: "People",
    },
  ];

  const mockAnswers: UserAnswer[] = [
    { questionId: 1, selectedAnswer: 1, flagged: false },
    { questionId: 2, selectedAnswer: 0, flagged: true },
    { questionId: 3, selectedAnswer: 0, flagged: false },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <ResultsTable questions={mockQuestions} userAnswers={mockAnswers} />
    </div>
  );
}
