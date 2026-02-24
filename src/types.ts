export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Lesson {
  id: string;
  title: string;
  content: string;
  codeSnippet?: string;
}

export interface Course {
  id: string;
  title: string;
  level: Level;
  lessons: Lesson[];
}

export interface UserSettings {
  theme: 'light' | 'dark';
  language: 'en' | 'ar';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: Level;
  points: number;
  testCase: string;
  solution: string;
}

export interface UserProgress {
  completedLessons: string[];
  completedChallenges: string[];
  points: number;
  streak: number;
  lastActivityDate: string | null;
  settings: UserSettings;
}
