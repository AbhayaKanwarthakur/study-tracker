export type TopicStatus = 'not-started' | 'in-progress' | 'completed' | 'revised-once' | 'revised-twice';

export interface Topic {
  id: string;
  name: string;
  status: TopicStatus;
  studyHours: number;
  problemsSolved: number;
  revisionCount: number;
  notes: string;
  completedDate?: string;
}

export interface Chapter {
  id: string;
  name: string;
  topics: Topic[];
  studyHours: number;
}

export interface Subject {
  id: string;
  name: string;
  chapters: Chapter[];
  type: 'theory' | 'lab';
}

export interface StudySession {
  id: string;
  date: string;
  subjectId: string;
  topicId: string;
  hoursStudied: number;
  problemsSolved: number;
  notes: string;
  timestamp: number;
}

export interface RevisionTask {
  id: string;
  subjectId: string;
  topicId: string;
  revisionNumber: 1 | 2 | 3;
  dueDate: string;
  completed: boolean;
  completedDate?: string;
}

export interface ProblemRecord {
  id: string;
  date: string;
  subjectId: string;
  topicId: string;
  questionsSolved: number;
  accuracy: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface LabRecord {
  id: string;
  subjectId: string;
  experimentNumber: number;
  status: 'not-started' | 'in-progress' | 'completed';
  recordCompletion: number;
  vivaPreparation: number;
  notes: string;
}

export interface SGPAEntry {
  subjectId: string;
  midSemMarks: number;
  assignmentMarks: number;
  labMarks: number;
  endSemMarks: number;
}

export interface DailyGoal {
  id: string;
  date: string;
  targetHours: number;
  targetProblems: number;
  completed: boolean;
}

export interface AppState {
  subjects: Subject[];
  studySessions: StudySession[];
  revisionTasks: RevisionTask[];
  problemRecords: ProblemRecord[];
  labRecords: LabRecord[];
  sgpaEntries: SGPAEntry[];
  dailyGoals: DailyGoal[];
  currentStreak: number;
  lastStudyDate?: string;
  motivationalQuote: string;
}
