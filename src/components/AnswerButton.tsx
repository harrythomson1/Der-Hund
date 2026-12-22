
import { motion } from "motion/react";

type AnswerState = "default" | "correct" | "incorrect" | "disabled";

interface AnswerButtonProps {
  text: string;
  index: number;
  state: AnswerState;
  onClick: () => void;
}

const stateStyles: Record<AnswerState, string> = {
  default:
    "border-stone-300 bg-white hover:border-amber-600 hover:bg-amber-50 cursor-pointer",
  correct:
    "border-green-600 bg-green-50 text-green-800",
  incorrect:
    "border-red-500 bg-red-50 text-red-800",
  disabled:
    "border-stone-200 bg-stone-100 opacity-50",
};

export default function AnswerButton({
  text,
  index,
  state,
  onClick,
}: AnswerButtonProps) {
  const isDisabled = state !== "default";

  return (
    <motion.button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      whileHover={isDisabled ? undefined : { scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      className={`
        flex w-full items-center gap-4 rounded-xl
        border p-4 text-left transition-colors
        duration-200 sm:p-5
        ${stateStyles[state]}
      `}
    >
      <span className="
        flex h-9 w-9 shrink-0 items-center
        justify-center rounded-lg bg-stone-200
        font-semibold text-stone-700
      ">
        {String.fromCharCode(65 + index)}
      </span>

      <span className="flex-1 font-medium">
        {text}
      </span>

      {state === "correct" && (
        <span className="text-xl font-bold">✓</span>
      )}

      {state === "incorrect" && (
        <span className="text-xl font-bold">✕</span>
      )}
    </motion.button>
  );
}
