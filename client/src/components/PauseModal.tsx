import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Play, Clock } from "lucide-react";

interface PauseModalProps {
  isOpen: boolean;
  onResume: () => void;
  progress: {
    answered: number;
    total: number;
    flagged: number;
  };
}

export default function PauseModal({ isOpen, onResume, progress }: PauseModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onResume()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <Clock className="h-6 w-6" />
            Exam Paused
          </DialogTitle>
          <DialogDescription>
            Your exam is currently paused. The timer is stopped.
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 space-y-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">{progress.answered}</p>
              <p className="text-sm text-muted-foreground">Answered</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-muted-foreground">
                {progress.total - progress.answered}
              </p>
              <p className="text-sm text-muted-foreground">Remaining</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-orange-500">{progress.flagged}</p>
              <p className="text-sm text-muted-foreground">Flagged</p>
            </div>
          </div>
        </div>

        <Button
          onClick={onResume}
          size="lg"
          className="w-full"
          data-testid="button-resume-exam"
        >
          <Play className="h-5 w-5 mr-2" />
          Resume Exam
        </Button>
      </DialogContent>
    </Dialog>
  );
}
