import Timer from "../Timer";

export default function TimerExample() {
  return (
    <div className="p-8 space-y-4">
      <Timer
        initialTime={13800}
        isPaused={false}
        onTimeUp={() => console.log("Time is up!")}
      />
      <Timer
        initialTime={540}
        isPaused={false}
        onTimeUp={() => console.log("Time is up!")}
      />
      <Timer
        initialTime={180}
        isPaused={false}
        onTimeUp={() => console.log("Time is up!")}
      />
    </div>
  );
}
