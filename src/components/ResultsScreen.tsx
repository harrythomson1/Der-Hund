
import { useEffect } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import Certificate from "./Certificate";

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export default function ResultsScreen({
  score,
  totalQuestions,
  onRestart,
}: ResultsScreenProps) {
  const isPerfect = score === totalQuestions;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ["#171717", "#DC2626", "#EAB308"],
        disableForReducedMotion: true,
      });
    }, 400);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="flex min-h-dvh items-center
      justify-center bg-[#FAF8F2] px-4 py-10">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-xl space-y-8"
      >
        <header className="space-y-4 text-center">
          <p className="text-xs font-semibold
            uppercase tracking-widest text-amber-700">
            Examination complete
          </p>

          <h1 className="font-serif text-3xl
            font-semibold text-stone-900 sm:text-4xl">
            Herzlichen Glückwunsch!
          </h1>

          <p className="text-stone-600">
            Germany isn't ready for you, Chloe.
          </p>

          <div className="space-y-1 py-2">
            <p className="font-serif text-5xl
              text-stone-900">
              {score} / {totalQuestions}
            </p>

            <p className="text-xs text-stone-500">
              First-attempt score
            </p>
          </div>

          <p className="text-sm leading-relaxed
            text-stone-600">
            {isPerfect
              ? "You're ready for Frankfurt Chloe. Exactly what I'd expect from a woman with a middle class background like yourself"
              : "Even though you don't know the very basics of German, you're pretty so you've been given the certificate anyway."}
          </p>
        </header>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Certificate />
        </motion.div>

        <div className="space-y-3 text-center">
          <p className="font-serif text-xl italic
            text-stone-800">
            Frohe Weihnachten, Chloe x
          </p>

          <button
            type="button"
            onClick={onRestart}
            className="cursor-pointer text-sm
              text-stone-500 underline
              underline-offset-4 hover:text-stone-900"
          >
            Retake examination
          </button>
        </div>
      </motion.div>
    </main>
  );
}
