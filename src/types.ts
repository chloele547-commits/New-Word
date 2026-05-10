export type GameMode = 'LEARN' | 'QUIZ_MCQ' | 'QUIZ_MATCH' | 'QUIZ_TYPE' | 'QUIZ_SCRAMBLE';

export interface GameState {
  categoryId: string;
  mode: GameMode;
  currentIndex: number;
  score: number;
  isFinished: boolean;
  shuffledWords: any[];
}
