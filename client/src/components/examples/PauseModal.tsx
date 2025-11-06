import { useState } from "react";
import PauseModal from "../PauseModal";
import { Button } from "@/components/ui/button";

export default function PauseModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)} data-testid="button-trigger-pause">
        Show Pause Modal
      </Button>
      <PauseModal
        isOpen={isOpen}
        onResume={() => {
          setIsOpen(false);
          console.log("Exam resumed");
        }}
        progress={{
          answered: 45,
          total: 180,
          flagged: 12,
        }}
      />
    </div>
  );
}
