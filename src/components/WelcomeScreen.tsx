
import { motion } from "motion/react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export default function WelcomeScreen({
  onStart,
}: WelcomeScreenProps) {
  return (
    <main className="flex min-h-dvh items-center
      justify-center bg-[#FAF8F2] px-4 py-10">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-xl space-y-8"
      >
        <header className="space-y-4 text-center">
          <div className="mx-auto flex h-24 w-24
            flex-col items-center justify-center gap-2
            rounded-full border-4 border-double
            border-amber-600/50">

            <div className="h-5 w-8 overflow-hidden
              rounded-sm">
              <div className="h-1/3 bg-black" />
              <div className="h-1/3 bg-red-600" />
              <div className="h-1/3 bg-yellow-400" />
            </div>

            <span className="font-serif text-xl
              text-amber-800">
              HT
            </span>
          </div>

          <p className="text-xs font-semibold uppercase
            tracking-widest text-amber-700">
            Harry Thomson Institute of German Excellence
          </p>

          <div className="mx-auto h-px w-16 bg-amber-600/40" />

          <p className="text-xs uppercase tracking-widest
            text-stone-500">
            Christmas Edition · 2026
          </p>

          <h1 className="font-serif text-4xl font-semibold
            text-stone-900 sm:text-5xl">
            Die Deutschprüfung
          </h1>

          <p className="text-sm text-stone-500">
            The Official German Proficiency Examination
          </p>
        </header>

        <section className="space-y-4 rounded-2xl
          border border-stone-200 bg-white p-6
          text-sm leading-relaxed text-stone-600
          shadow-sm sm:p-8">

          <p className="font-serif text-lg font-semibold
            text-stone-900">
            Sehr geehrte Frau Dickenson,
          </p>

          <p>
            Following your foray into German language studies
            and possible future trips to Frankfurt. A big time player like you
            needs to know how to navigate the vast land of Germany.
          </p>

          <p>
            Your ability to navigate Germany, lead an
            international team and conduct
            multi million euro business deals will now
            be tested here. I know you have the skills. Now prove it.
          </p>

          <p>
            As always I have exceptionally HIGH expectations.
          </p>

          <p className="font-serif italic text-amber-700">
            Duck, Duck, Goose, Chloe.
          </p>
        </section>

        <div className="grid grid-cols-3 divide-x
          divide-stone-200 text-center">

          {[
            { value: "5", label: "Questions" },
            { value: "2 min", label: "Duration" },
            { value: "C2", label: "Qualification" },
          ].map(({ value, label }) => (
            <div key={label} className="space-y-1">
              <p className="font-serif text-2xl
                font-semibold text-stone-800">
                {value}
              </p>
              <p className="text-xs text-stone-500">
                {label}
              </p>
            </div>
          ))}
        </div>

        <motion.button
          type="button"
          onClick={onStart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full cursor-pointer rounded-xl
            bg-stone-900 px-6 py-4 font-semibold
            text-white transition-colors
            hover:bg-stone-700"
        >
          Begin examination →
        </motion.button>
      </motion.div>
    </main>
  );
}
