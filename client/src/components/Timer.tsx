import { useEffect, useState } from "react";
import { Clock, AlertCircle } from "lucide-react";

interface TimerProps {
  initialTime: number;
  isPaused: boolean;
  onTimeUp: () => void;
}

export default function Timer({ initialTime, isPaused, onTimeUp }: TimerProps) {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);

  useEffect(() => {
    setTimeRemaining(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (isPaused || timeRemaining <= 0) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, onTimeUp, timeRemaining]);

  const hours = Math.floor(timeRemaining / 3600);
  const minutes = Math.floor((timeRemaining % 3600) / 60);
  const seconds = timeRemaining % 60;

  const isWarning = timeRemaining < 600;
  const isCritical = timeRemaining < 300;

  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-md border ${
        isCritical
          ? "bg-destructive/10 border-destructive text-destructive"
          : isWarning
          ? "bg-orange-50 dark:bg-orange-950/20 border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-400"
          : "bg-card border-card-border"
      }`}
      data-testid="timer-display"
    >
      {isCritical ? (
        <AlertCircle className="h-5 w-5" />
      ) : (
        <Clock className="h-5 w-5" />
      )}
      <span className="font-mono text-lg font-semibold">
        {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </span>
    </div>
  );
}
