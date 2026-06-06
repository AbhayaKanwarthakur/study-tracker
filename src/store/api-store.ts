import { create } from 'zustand';
import { AppState, Subject, StudySession, RevisionTask, ProblemRecord, LabRecord, SGPAEntry, DailyGoal, Topic } from '../types';
import { SUBJECTS, MOTIVATIONAL_QUOTES } from '../data/syllabusData';
import {
  subjectsAPI,
  sessionsAPI,
  revisionsAPI,
  problemsAPI,
  labsAPI,
  sgpaAPI,
  goalsAPI,
  stateAPI,
  healthCheck,
  migrationAPI,
} from '../api/client';

const getRandomQuote = () => MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];

interface StoreState extends AppState {
  isOnline: boolean;
  setOnline: (online: boolean) => void;
  // Subject operations
  updateSubject: (subjectId: string, updates: Partial<Subject>) => Promise<void>;
  updateTopic: (subjectId: string, chapterId: string, topicId: string, updates: Partial<Topic>) => Promise<void>;
  getSubject: (subjectId: string) => Subject | undefined;
  loadSubjects: () => Promise<void>;

  // Study sessions
  addStudySession: (session: Omit<StudySession, 'id' | 'timestamp'>) => Promise<void>;
  deleteStudySession: (sessionId: string) => Promise<void>;
  loadSessions: () => Promise<void>;

  // Revision tasks
  addRevisionTask: (task: Omit<RevisionTask, 'id'>) => Promise<void>;
  completeRevisionTask: (taskId: string) => Promise<void>;
  deleteRevisionTask: (taskId: string) => Promise<void>;
  loadRevisions: () => Promise<void>;

  // Problem records
  addProblemRecord: (record: Omit<ProblemRecord, 'id'>) => Promise<void>;
  deleteProblemRecord: (recordId: string) => Promise<void>;
  loadProblems: () => Promise<void>;

  // Lab records
  addLabRecord: (record: Omit<LabRecord, 'id'>) => Promise<void>;
  updateLabRecord: (recordId: string, updates: Partial<LabRecord>) => Promise<void>;
  deleteLabRecord: (recordId: string) => Promise<void>;
  loadLabs: () => Promise<void>;

  // SGPA entries
  updateSGPAEntry: (entry: SGPAEntry) => Promise<void>;
  loadSGPA: () => Promise<void>;

  // Daily goals
  addDailyGoal: (goal: Omit<DailyGoal, 'id'>) => Promise<void>;
  completeDailyGoal: (goalId: string) => Promise<void>;
  deleteDailyGoal: (goalId: string) => Promise<void>;
  loadGoals: () => Promise<void>;

  // Utilities
  loadAllData: () => Promise<void>;
  migrateFromLocalStorage: () => Promise<void>;
  exportData: () => Promise<string>;
  updateMotivationalQuote: () => Promise<void>;
}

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

export const useAPIStore = create<StoreState>((set, get) => {
  return {
    ...initialState,
    isOnline: true,
    
    setOnline: (online) => {
      set({ isOnline: online });
    },

    loadSubjects: async () => {
      try {
        const data = await subjectsAPI.getAll();
        if (Array.isArray(data) && data.length > 0) {
          // Reconstruct the subject hierarchy from flat data
          set((state) => ({
            ...state,
            subjects: data as Subject[],
          }));
        }
      } catch (error) {
        console.error('Failed to load subjects:', error);
      }
    },

    updateSubject: async (subjectId, updates) => {
      try {
        await subjectsAPI.update(subjectId, updates);
        set((state) => ({
          ...state,
          subjects: state.subjects.map(s =>
            s.id === subjectId ? { ...s, ...updates } : s
          ),
        }));
      } catch (error) {
        console.error('Failed to update subject:', error);
      }
    },

    updateTopic: async (subjectId, chapterId, topicId, updates) => {
      try {
        await updateTopicInAPI(topicId, updates);
        set((state) => ({
          ...state,
          subjects: state.subjects.map(subject =>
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
          ),
        }));
      } catch (error) {
        console.error('Failed to update topic:', error);
      }
    },

    getSubject: (subjectId) => {
      return get().subjects.find(s => s.id === subjectId);
    },

    loadSessions: async () => {
      try {
        const data = await sessionsAPI.getAll();
        set((state) => ({
          ...state,
          studySessions: data as StudySession[],
        }));
      } catch (error) {
        console.error('Failed to load sessions:', error);
      }
    },

    addStudySession: async (session) => {
      try {
        const id = `session-${Date.now()}`;
        await sessionsAPI.create({
          id,
          ...session,
          timestamp: Date.now(),
        });
        
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          let currentStreak = state.currentStreak;
          const lastStudyDate = state.lastStudyDate;
          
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
          
          return {
            ...state,
            studySessions: [...state.studySessions, { id, ...session, timestamp: Date.now() }],
            lastStudyDate: today,
            currentStreak,
          };
        });
      } catch (error) {
        console.error('Failed to add study session:', error);
      }
    },

    deleteStudySession: async (sessionId) => {
      try {
        await sessionsAPI.delete(sessionId);
        set((state) => ({
          ...state,
          studySessions: state.studySessions.filter(s => s.id !== sessionId),
        }));
      } catch (error) {
        console.error('Failed to delete study session:', error);
      }
    },

    loadRevisions: async () => {
      try {
        const data = await revisionsAPI.getAll();
        set((state) => ({
          ...state,
          revisionTasks: data as RevisionTask[],
        }));
      } catch (error) {
        console.error('Failed to load revisions:', error);
      }
    },

    addRevisionTask: async (task) => {
      try {
        const id = `revision-${Date.now()}`;
        await revisionsAPI.create({ id, ...task });
        set((state) => ({
          ...state,
          revisionTasks: [...state.revisionTasks, { id, ...task }],
        }));
      } catch (error) {
        console.error('Failed to add revision task:', error);
      }
    },

    completeRevisionTask: async (taskId) => {
      try {
        const today = new Date().toISOString().split('T')[0];
        await revisionsAPI.update(taskId, { completed: true, completedDate: today });
        set((state) => ({
          ...state,
          revisionTasks: state.revisionTasks.map(t =>
            t.id === taskId ? { ...t, completed: true, completedDate: today } : t
          ),
        }));
      } catch (error) {
        console.error('Failed to complete revision task:', error);
      }
    },

    deleteRevisionTask: async (taskId) => {
      try {
        await revisionsAPI.delete(taskId);
        set((state) => ({
          ...state,
          revisionTasks: state.revisionTasks.filter(t => t.id !== taskId),
        }));
      } catch (error) {
        console.error('Failed to delete revision task:', error);
      }
    },

    loadProblems: async () => {
      try {
        const data = await problemsAPI.getAll();
        set((state) => ({
          ...state,
          problemRecords: data as ProblemRecord[],
        }));
      } catch (error) {
        console.error('Failed to load problems:', error);
      }
    },

    addProblemRecord: async (record) => {
      try {
        const id = `problem-${Date.now()}`;
        await problemsAPI.create({ id, ...record });
        set((state) => ({
          ...state,
          problemRecords: [...state.problemRecords, { id, ...record }],
        }));
      } catch (error) {
        console.error('Failed to add problem record:', error);
      }
    },

    deleteProblemRecord: async (recordId) => {
      try {
        await problemsAPI.delete(recordId);
        set((state) => ({
          ...state,
          problemRecords: state.problemRecords.filter(r => r.id !== recordId),
        }));
      } catch (error) {
        console.error('Failed to delete problem record:', error);
      }
    },

    loadLabs: async () => {
      try {
        const data = await labsAPI.getAll();
        set((state) => ({
          ...state,
          labRecords: data as LabRecord[],
        }));
      } catch (error) {
        console.error('Failed to load labs:', error);
      }
    },

    addLabRecord: async (record) => {
      try {
        const id = `lab-${Date.now()}`;
        await labsAPI.create({ id, ...record });
        set((state) => ({
          ...state,
          labRecords: [...state.labRecords, { id, ...record }],
        }));
      } catch (error) {
        console.error('Failed to add lab record:', error);
      }
    },

    updateLabRecord: async (recordId, updates) => {
      try {
        await labsAPI.update(recordId, updates);
        set((state) => ({
          ...state,
          labRecords: state.labRecords.map(r =>
            r.id === recordId ? { ...r, ...updates } : r
          ),
        }));
      } catch (error) {
        console.error('Failed to update lab record:', error);
      }
    },

    deleteLabRecord: async (recordId) => {
      try {
        await labsAPI.delete(recordId);
        set((state) => ({
          ...state,
          labRecords: state.labRecords.filter(r => r.id !== recordId),
        }));
      } catch (error) {
        console.error('Failed to delete lab record:', error);
      }
    },

    loadSGPA: async () => {
      try {
        const data = await sgpaAPI.getAll();
        set((state) => ({
          ...state,
          sgpaEntries: data as SGPAEntry[],
        }));
      } catch (error) {
        console.error('Failed to load SGPA entries:', error);
      }
    },

    updateSGPAEntry: async (entry) => {
      try {
        await sgpaAPI.create(entry);
        set((state) => ({
          ...state,
          sgpaEntries: [
            ...state.sgpaEntries.filter(e => e.subjectId !== entry.subjectId),
            entry,
          ],
        }));
      } catch (error) {
        console.error('Failed to update SGPA entry:', error);
      }
    },

    loadGoals: async () => {
      try {
        const data = await goalsAPI.getAll();
        set((state) => ({
          ...state,
          dailyGoals: data as DailyGoal[],
        }));
      } catch (error) {
        console.error('Failed to load goals:', error);
      }
    },

    addDailyGoal: async (goal) => {
      try {
        const id = `goal-${Date.now()}`;
        await goalsAPI.create({ id, ...goal });
        set((state) => ({
          ...state,
          dailyGoals: [...state.dailyGoals, { id, ...goal }],
        }));
      } catch (error) {
        console.error('Failed to add daily goal:', error);
      }
    },

    completeDailyGoal: async (goalId) => {
      try {
        await goalsAPI.update(goalId, { completed: true });
        set((state) => ({
          ...state,
          dailyGoals: state.dailyGoals.map(g =>
            g.id === goalId ? { ...g, completed: true } : g
          ),
        }));
      } catch (error) {
        console.error('Failed to complete daily goal:', error);
      }
    },

    deleteDailyGoal: async (goalId) => {
      try {
        await goalsAPI.delete(goalId);
        set((state) => ({
          ...state,
          dailyGoals: state.dailyGoals.filter(g => g.id !== goalId),
        }));
      } catch (error) {
        console.error('Failed to delete daily goal:', error);
      }
    },

    loadAllData: async () => {
      try {
        const online = await healthCheck();
        set({ isOnline: online });
        
        if (online) {
          await Promise.all([
            get().loadSubjects(),
            get().loadSessions(),
            get().loadRevisions(),
            get().loadProblems(),
            get().loadLabs(),
            get().loadSGPA(),
            get().loadGoals(),
          ]);
        }
      } catch (error) {
        console.error('Failed to load all data:', error);
      }
    },

    migrateFromLocalStorage: async () => {
      try {
        // Export data from the original store
        const exported = localStorage.getItem('sem3-command-center-data');
        if (exported) {
          const data = JSON.parse(exported);
          await migrationAPI.migrateData(data);
          console.log('Data migrated successfully');
        }
      } catch (error) {
        console.error('Failed to migrate data:', error);
      }
    },

    exportData: async () => {
      try {
        const data = await migrationAPI.exportData();
        return JSON.stringify(data, null, 2);
      } catch (error) {
        console.error('Failed to export data:', error);
        return '';
      }
    },

    updateMotivationalQuote: async () => {
      set((state) => ({
        ...state,
        motivationalQuote: getRandomQuote(),
      }));
    },
  };
});

// Helper function to update topic in API
async function updateTopicInAPI(topicId: string, updates: Partial<Topic>) {
  // This would need to be implemented in the API
  // For now, we'll just update client-side
  return Promise.resolve();
}
