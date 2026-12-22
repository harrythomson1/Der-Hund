
import { motion } from "motion/react";

interface ProgressBarProps {
  currentIndex: number;
  totalQuestions: number;
}

const levels = ["A1", "A2", "B1", "B2", "C1"];

export default function ProgressBar({
  currentIndex,
  totalQuestions,
}: ProgressBarProps) {
  const progress =
    ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="w-full space-y-3">
      <div className="
        flex items-center justify-between
        text-sm font-medium text-stone-600
      ">
        <span>
          Question {currentIndex + 1} of {totalQuestions}
        </span>

        <span className="
          rounded-full bg-amber-100 px-3 py-1
          text-xs font-semibold text-amber-800
        ">
          Level {levels[currentIndex]}
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuenow={currentIndex + 1}
        aria-valuemin={0}
        aria-valuemax={totalQuestions}
        className="
          h-2 overflow-hidden rounded-full
          bg-stone-200
        "
      >
        <motion.div
          className="h-full rounded-full bg-amber-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
