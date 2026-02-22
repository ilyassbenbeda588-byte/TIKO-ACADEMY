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

export interface UserProgress {
  completedLessons: string[];
  streak: number;
  lastActivityDate: string | null;
  settings: UserSettings;
}
