import { create } from 'zustand';
import { AppState, Subject, StudySession, RevisionTask, ProblemRecord, LabRecord, SGPAEntry, DailyGoal, Topic, TopicStatus } from '../types';
import { SUBJECTS, MOTIVATIONAL_QUOTES } from '../data/syllabusData';

const getRandomQuote = () => MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

const STORAGE_KEY = 'sem3-command-center-data';

const loadInitialState = (): AppState => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      console.error('Failed to load saved state');
    }
  }
  return {
    subjects: SUBJECTS,
    studySessions: [],
    revisionTasks: [],
    problemRecords: [],
    labRecords: [],
    sgpaEntries: [],
    dailyGoals: [],
    currentStreak: 0,
    motivationalQuote: getRandomQuote(),
  };
};

interface Store extends AppState {
  // Subject operations
  updateSubject: (subjectId: string, updates: Partial<Subject>) => void;
  updateTopic: (subjectId: string, chapterId: string, topicId: string, updates: Partial<Topic>) => void;
  getSubject: (subjectId: string) => Subject | undefined;
  
  // Study sessions
  addStudySession: (session: Omit<StudySession, 'id' | 'timestamp'>) => void;
  deleteStudySession: (sessionId: string) => void;
  
  // Revision tasks
  addRevisionTask: (task: Omit<RevisionTask, 'id'>) => void;
  completeRevisionTask: (taskId: string) => void;
  deleteRevisionTask: (taskId: string) => void;
  
  // Problem records
  addProblemRecord: (record: Omit<ProblemRecord, 'id'>) => void;
  deleteProblemRecord: (recordId: string) => void;
  
  // Lab records
  addLabRecord: (record: Omit<LabRecord, 'id'>) => void;
  updateLabRecord: (recordId: string, updates: Partial<LabRecord>) => void;
  deleteLabRecord: (recordId: string) => void;
  
  // SGPA entries
  updateSGPAEntry: (entry: SGPAEntry) => void;
  
  // Daily goals
  addDailyGoal: (goal: Omit<DailyGoal, 'id'>) => void;
  completeDailyGoal: (goalId: string) => void;
  deleteDailyGoal: (goalId: string) => void;
  
  // Utilities
  resetData: () => void;
  exportData: () => string;
  updateMotivationalQuote: () => void;
}

export const useStore = create<Store>((set, get) => {
  const saveToStorage = (state: AppState) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  };

  return {
    ...loadInitialState(),
    
    updateSubject: (subjectId, updates) => {
      set((state) => {
        const newSubjects = state.subjects.map(s =>
          s.id === subjectId ? { ...s, ...updates } : s
        );
        const newState = { ...state, subjects: newSubjects };
        saveToStorage(newState);
        return newState;
      });
    },

    updateTopic: (subjectId, chapterId, topicId, updates) => {
      set((state) => {
        const newSubjects = state.subjects.map(subject =>
          subject.id === subjectId
            ? {
                ...subject,
                chapters: subject.chapters.map(chapter =>
                  chapter.id === chapterId
                    ? {
                        ...chapter,
                        topics: chapter.topics.map(topic =>
                          topic.id === topicId ? { ...topic, ...updates } : topic
                        ),
                      }
                    : chapter
                ),
              }
            : subject
        );
        const newState = { ...state, subjects: newSubjects };
        saveToStorage(newState);
        return newState;
      });
    },

    getSubject: (subjectId) => {
      return get().subjects.find(s => s.id === subjectId);
    },

    addStudySession: (session) => {
      set((state) => {
        const id = `session-${Date.now()}`;
        const timestamp = Date.now();
        const today = new Date().toISOString().split('T')[0];
        const lastStudyDate = state.lastStudyDate;
        
        // Calculate streak
        let currentStreak = state.currentStreak;
        if (lastStudyDate !== today) {
          const lastDate = lastStudyDate ? new Date(lastStudyDate) : null;
          const todayDate = new Date(today);
          
          if (lastDate) {
            const diffTime = todayDate.getTime() - lastDate.getTime();
            const diffDays = diffTime / (1000 * 60 * 60 * 24);
            if (diffDays === 1) {
              currentStreak++;
            } else if (diffDays > 1) {
              currentStreak = 1;
            }
          } else {
            currentStreak = 1;
          }
        }

        const newSessions = [...state.studySessions, { ...session, id, timestamp }];
        const newState = {
          ...state,
          studySessions: newSessions,
          lastStudyDate: today,
          currentStreak,
        };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteStudySession: (sessionId) => {
      set((state) => {
        const newState = {
          ...state,
          studySessions: state.studySessions.filter(s => s.id !== sessionId),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    addRevisionTask: (task) => {
      set((state) => {
        const id = `revision-${Date.now()}`;
        const newTasks = [...state.revisionTasks, { ...task, id }];
        const newState = { ...state, revisionTasks: newTasks };
        saveToStorage(newState);
        return newState;
      });
    },

    completeRevisionTask: (taskId) => {
      set((state) => {
        const today = new Date().toISOString().split('T')[0];
        const newTasks = state.revisionTasks.map(t =>
          t.id === taskId ? { ...t, completed: true, completedDate: today } : t
        );
        const newState = { ...state, revisionTasks: newTasks };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteRevisionTask: (taskId) => {
      set((state) => {
        const newState = {
          ...state,
          revisionTasks: state.revisionTasks.filter(t => t.id !== taskId),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    addProblemRecord: (record) => {
      set((state) => {
        const id = `problem-${Date.now()}`;
        const newRecords = [...state.problemRecords, { ...record, id }];
        const newState = { ...state, problemRecords: newRecords };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteProblemRecord: (recordId) => {
      set((state) => {
        const newState = {
          ...state,
          problemRecords: state.problemRecords.filter(r => r.id !== recordId),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    addLabRecord: (record) => {
      set((state) => {
        const id = `lab-${Date.now()}`;
        const newRecords = [...state.labRecords, { ...record, id }];
        const newState = { ...state, labRecords: newRecords };
        saveToStorage(newState);
        return newState;
      });
    },

    updateLabRecord: (recordId, updates) => {
      set((state) => {
        const newRecords = state.labRecords.map(r =>
          r.id === recordId ? { ...r, ...updates } : r
        );
        const newState = { ...state, labRecords: newRecords };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteLabRecord: (recordId) => {
      set((state) => {
        const newState = {
          ...state,
          labRecords: state.labRecords.filter(r => r.id !== recordId),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    updateSGPAEntry: (entry) => {
      set((state) => {
        const newEntries = state.sgpaEntries.filter(e => e.subjectId !== entry.subjectId);
        newEntries.push(entry);
        const newState = { ...state, sgpaEntries: newEntries };
        saveToStorage(newState);
        return newState;
      });
    },

    addDailyGoal: (goal) => {
      set((state) => {
        const id = `goal-${Date.now()}`;
        const newGoals = [...state.dailyGoals, { ...goal, id }];
        const newState = { ...state, dailyGoals: newGoals };
        saveToStorage(newState);
        return newState;
      });
    },

    completeDailyGoal: (goalId) => {
      set((state) => {
        const newGoals = state.dailyGoals.map(g =>
          g.id === goalId ? { ...g, completed: true } : g
        );
        const newState = { ...state, dailyGoals: newGoals };
        saveToStorage(newState);
        return newState;
      });
    },

    deleteDailyGoal: (goalId) => {
      set((state) => {
        const newState = {
          ...state,
          dailyGoals: state.dailyGoals.filter(g => g.id !== goalId),
        };
        saveToStorage(newState);
        return newState;
      });
    },

    resetData: () => {
      const initialState: AppState = {
        subjects: SUBJECTS,
        studySessions: [],
        revisionTasks: [],
        problemRecords: [],
        labRecords: [],
        sgpaEntries: [],
        dailyGoals: [],
        currentStreak: 0,
        motivationalQuote: getRandomQuote(),
      };
      set(initialState);
      saveToStorage(initialState);
    },

    exportData: () => {
      const state = get() as AppState;
      return JSON.stringify(state, null, 2);
    },

    updateMotivationalQuote: () => {
      set((state) => {
        const newState = { ...state, motivationalQuote: getRandomQuote() };
        saveToStorage(newState);
        return newState;
      });
    },
  };
});
