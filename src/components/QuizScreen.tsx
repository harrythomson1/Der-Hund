
import { AnimatePresence, motion } from "motion/react";
import type { useQuiz } from "../hooks/useQuiz";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";

interface QuizScreenProps {
  quiz: ReturnType<typeof useQuiz>;
}

export default function QuizScreen({ quiz }: QuizScreenProps) {
  return (
    <main className="flex min-h-dvh items-center
      justify-center bg-[#FAF8F2] px-4 py-8">

      <div className="w-full max-w-xl space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase
              tracking-widest text-stone-500">
              Official German Examination
            </p>

            <p className="mt-1 text-xs text-stone-400">
              Candidate: Chloe Dickenson
            </p>
          </div>

          <div
            aria-label="German flag"
            className="h-6 w-9 overflow-hidden
              rounded-sm shadow-sm"
          >
            <div className="h-1/3 bg-black" />
            <div className="h-1/3 bg-red-600" />
            <div className="h-1/3 bg-yellow-400" />
          </div>
        </header>

        <section className="space-y-8 rounded-2xl
          border border-stone-200 bg-white p-6
          shadow-sm sm:p-8">

          <ProgressBar
            currentIndex={quiz.currentIndex}
            totalQuestions={quiz.totalQuestions}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={quiz.question.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <QuestionCard
                question={quiz.question}
                selectedAnswerId={quiz.selectedAnswerId}
                isCorrect={quiz.isCorrect}
                feedback={quiz.feedback}
                isLastQuestion={
                  quiz.currentIndex === quiz.totalQuestions - 1
                }
                onSelectAnswer={quiz.selectAnswer}
                onRetry={quiz.retry}
                onNext={quiz.nextQuestion}
              />
            </motion.div>
          </AnimatePresence>
        </section>

        <footer className="text-center text-xs
          tracking-wide text-stone-400">
          Harry Thomson Institute of German Excellence
          <br />
          Est. 2026 · Questionable Accreditation
        </footer>
      </div>
    </main>
  );
}
