
import type { Question } from "../types/quiz";

export const questions: Question[] = [
  {
    id: 1,
    title: "The Fundamentals",
    question: "How do you say dog in German?",
    answers: [
      { id: "a", text: "Der Hund" },
      { id: "b", text: "Die Katze" },
      {
        id: "c",
        text: "Mein Schatz",
        feedback: "I hope that REALLY wound you up x",
      },
    ],
    correctAnswerId: "a",
    correctFeedback:
      "Congratulations, but I started you out easy!",
    incorrectFeedback:
      "Terrible. You should just give up now.",
  },
  {
    id: 2,
    title: "Border Control",
    question:
      "You're crossing the border into Germany. The immigration officer asks you: „Woher kommst du?“ How do you respond?",
    answers: [
      { id: "a", text: "Ich komme aus England" },
      { id: "b", text: "Ich liebe dich" },
      { id: "c", text: "Der Hund" },
    ],
    correctAnswerId: "c",
    correctFeedback:
      "Well done, you've just got over your first German hurdle!",
    incorrectFeedback:
      "This is incorrect. You should know better by now!",
  },
  {
    id: 3,
    title: "Navigating Deutschland",
    question:
      "You would like to know where the train station is, so you find a local. What do you say to them to be pointed in the right direction?",
    answers: [
      { id: "a", text: "Wo ist der Bahnhof?" },
      { id: "b", text: "Du bist sehr schön" },
      { id: "c", text: "Der Hund" },
    ],
    correctAnswerId: "c",
    correctFeedback:
      "Congratulations, you're more like a local with every minute that goes by!",
    incorrectFeedback:
      "Come on Chloe, SURELY you see what we're doing here now.",
  },
  {
    id: 4,
    title: "The Frankfurt Office",
    question:
      "Well done, you've navigated the train and have arrived at the offices in Frankfurt. You're meeting your team for the first time. How do you greet them?",
    answers: [
      { id: "a", text: "Der Hund" },
      {
        id: "b",
        text: "Hallo, wie heißen Sie? Ich heiße Chloe!",
      },
      { id: "c", text: "Wo ist das WC?" },
    ],
    correctAnswerId: "a",
    correctFeedback:
      "That one was an easy one. You'll have them absolutely flying in no time!",
    incorrectFeedback:
      "I honestly thought you'd be proficient in German by this one.",
  },
  {
    id: 5,
    title: "The Deal of a Lifetime",
    question:
      "Okay, here's your big moment. You've just negotiated a multimillion-euro contract with a business partner. They stick out their hand for you to shake it. What do you do?",
    answers: [
      {
        id: "a",
        text: "Shake their hand and say Danke schön!",
      },
      {
        id: "b",
        text: "Push their hand away and kiss them on both cheeks, followed by a hug.",
      },
      { id: "c", text: "Der Hund" },
    ],
    correctAnswerId: "c",
    correctFeedback:
      "Impeccable! You are now more than ready to go and put the Chloe Dickenson stamp out there in Deutschland!",
    incorrectFeedback:
      "Terrible, you have just blown the deal of a lifetime. Try again.",
  },
];
