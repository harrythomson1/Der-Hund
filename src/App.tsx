
import { useState } from "react";
import { useQuiz } from "./hooks/useQuiz";
import WelcomeScreen from "./components/WelcomeScreen";
import QuizScreen from "./components/QuizScreen";
import ResultsScreen from "./components/ResultsScreen";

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
      <ResultsScreen
        score={quiz.score}
        totalQuestions={quiz.totalQuestions}
        onRestart={handleRestart}
      />
    );
  }

  return <QuizScreen quiz={quiz} />;
}
