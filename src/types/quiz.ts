export interface Answer {
  id: string;
  text: string;
  feedback?: string;
}

export interface Question {
  id: number;
  title: string;
  question: string;
  answers: Answer[];
  correctAnswerId: string;
  correctFeedback: string;
  incorrectFeedback: string;
}
