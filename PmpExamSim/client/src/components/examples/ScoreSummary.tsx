import ScoreSummary from "../ScoreSummary";

export default function ScoreSummaryExample() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <ScoreSummary
        totalQuestions={180}
        correctAnswers={145}
        score={81}
        timeSpent={10800}
        timeLimit={13800}
        domainBreakdown={[
          { domain: "People", total: 60, correct: 52, percentage: 87 },
          { domain: "Process", total: 80, correct: 63, percentage: 79 },
          { domain: "Business Environment", total: 40, correct: 30, percentage: 75 },
        ]}
      />
    </div>
  );
}
