
import { AnimatePresence, motion } from "motion/react";
import type { Question } from "../types/quiz";
import AnswerButton from "./AnswerButton";

interface QuestionCardProps {
  question: Question;
  selectedAnswerId: string | null;
  isCorrect: boolean;
  feedback: string | null;
  isLastQuestion: boolean;
  onSelectAnswer: (answerId: string) => void;
  onRetry: () => void;
  onNext: () => void;
}

export default function QuestionCard({
  question,
  selectedAnswerId,
  isCorrect,
  feedback,
  isLastQuestion,
  onSelectAnswer,
  onRetry,
  onNext,
}: QuestionCardProps) {
  function getAnswerState(answerId: string) {
    if (selectedAnswerId === null) return "default";

    if (selectedAnswerId === answerId) {
      return isCorrect ? "correct" : "incorrect";
    }

    return "disabled";
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase
          tracking-widest text-amber-700">
          Chapter {question.id} — {question.title}
        </p>

        <h2 className="font-serif text-2xl font-semibold
          leading-relaxed text-stone-900 sm:text-3xl">
          {question.question}
        </h2>

        <p className="text-sm text-stone-500">
          Select the most appropriate answer.
        </p>
      </div>

      <div className="space-y-3">
        {question.answers.map((answer, index) => (
          <AnswerButton
            key={answer.id}
            text={answer.text}
            index={index}
            state={getAnswerState(answer.id)}
            onClick={() => onSelectAnswer(answer.id)}
          />
        ))}
      </div>

      <div aria-live="polite">
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={selectedAnswerId}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-4"
            >
              <div
                className={`rounded-xl border p-4 ${
                  isCorrect
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                <p className="font-semibold">
                  {isCorrect ? "Ausgezeichnet!" : "Leider falsch!"}
                </p>

                <p className="mt-1 text-sm leading-relaxed">
                  {feedback}
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={isCorrect ? onNext : onRetry}
                className="w-full cursor-pointer rounded-xl
                  bg-stone-900 px-6 py-4 font-semibold
                  text-white transition-colors hover:bg-stone-700"
              >
                {isCorrect
                  ? isLastQuestion
                    ? "Receive your qualification"
                    : "Continue →"
                  : "Try again"}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
