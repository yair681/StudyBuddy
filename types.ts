
export enum StudyTool {
  Summarize = 'summarize',
  QA = 'qa',
  Explain = 'explain',
  Quiz = 'quiz',
  Flashcards = 'flashcards',
  EssayPlanner = 'essay',
  StudyBuddy = 'buddy',
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Flashcard {
  term: string;
  definition: string;
}

export interface EssayOutline {
    title: string;
    introduction: string;
    body: {
        point: string;
        elaboration: string;
    }[];
    conclusion: string;
}
