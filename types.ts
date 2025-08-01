
export enum GameState {
  Start,
  Loading,
  Playing,
  RoundOver,
  GameOver,
}

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

export type Topic = 'General Knowledge' | 'Science & Nature' | 'History' | 'Movies' | 'Video Games';
