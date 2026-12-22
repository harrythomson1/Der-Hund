
import { useState } from "react";
import { useQuiz } from "./hooks/useQuiz";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizScreen from "./components/QuizScreen";

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const quiz = useQuiz();

  function handleRestart() {
    quiz.restart();
    setHasStarted(false);
  }

  if (!hasStarted) {
    return (
      <WelcomeScreen
        onStart={() => setHasStarted(true)}
      />
    );
  }

  if (quiz.isComplete) {
    return (
      <main className="flex min-h-dvh flex-col
        items-center justify-center gap-4 bg-[#FAF8F2]">

        <h1 className="font-serif text-3xl font-bold">
          Congratulations, Chloe!
        </h1>

        <p>
          Score: {quiz.score}/{quiz.totalQuestions}
        </p>

        <button
          onClick={handleRestart}
          className="cursor-pointer rounded-lg
            bg-stone-900 px-6 py-3 text-white"
        >
          Restart
        </button>
      </main>
    );
  }

  return <QuizScreen quiz={quiz} />;
}
