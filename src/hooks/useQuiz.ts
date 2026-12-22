
import { useState } from "react";
import { questions } from "../data/questions";

export function useQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswerId, setSelectedAnswerId] =
    useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const question = questions[currentIndex];

  const selectedAnswer = question.answers.find(
    (answer) => answer.id === selectedAnswerId
  );

  const isCorrect =
    selectedAnswerId === question.correctAnswerId;

  const feedback = selectedAnswer
    ? selectedAnswer.feedback ??
      (isCorrect
        ? question.correctFeedback
        : question.incorrectFeedback)
    : null;

  function selectAnswer(answerId: string) {
    if (selectedAnswerId !== null || isComplete) return;

    setSelectedAnswerId(answerId);

    if (
      answerId === question.correctAnswerId &&
      attempts === 0
    ) {
      setScore((previous) => previous + 1);
    }

    setAttempts((previous) => previous + 1);
  }

  function retry() {
    if (isCorrect || selectedAnswerId === null) return;
    setSelectedAnswerId(null);
  }

  function nextQuestion() {
    if (!isCorrect || isComplete) return;

    if (currentIndex === questions.length - 1) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setSelectedAnswerId(null);
    setAttempts(0);
  }

  function restart() {
    setCurrentIndex(0);
    setSelectedAnswerId(null);
    setScore(0);
    setAttempts(0);
    setIsComplete(false);
  }

  return {
    question,
    currentIndex,
    totalQuestions: questions.length,
    selectedAnswerId,
    isCorrect,
    isComplete,
    feedback,
    score,
    attempts,
    selectAnswer,
    nextQuestion,
    retry,
    restart,
  };
}
