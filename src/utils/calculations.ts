import { StudySession, Subject, SGPAEntry, ProblemRecord } from '../types';

export const calculateWeeklyStudyHours = (sessions: StudySession[]): number => {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  
  return sessions
    .filter(s => new Date(s.date) >= sevenDaysAgo)
    .reduce((total, s) => total + s.hoursStudied, 0);
};

export const calculateMonthlyStudyHours = (sessions: StudySession[]): number => {
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  
  return sessions
    .filter(s => new Date(s.date) >= thirtyDaysAgo)
    .reduce((total, s) => total + s.hoursStudied, 0);
};

export const calculateDailyStudyHours = (sessions: StudySession[], date: string): number => {
  return sessions
    .filter(s => s.date === date)
    .reduce((total, s) => total + s.hoursStudied, 0);
};

export const getSubjectProgress = (subject: Subject): number => {
  const allTopics = subject.chapters.flatMap(ch => ch.topics);
  if (allTopics.length === 0) return 0;
  
  const completedTopics = allTopics.filter(t => t.status === 'completed').length;
  return Math.round((completedTopics / allTopics.length) * 100);
};

export const calculateSGPA = (entries: SGPAEntry[]): number => {
  if (entries.length === 0) return 0;
  
  // Assuming 100 marks total for each subject
  // Mid-sem: 15%, Assignment: 10%, Lab/Internal: 25%, End-sem: 50%
  const gradePoints: { [key: string]: number } = {
    'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5
  };
  
  let totalGradePoints = 0;
  
  entries.forEach(entry => {
    const total = (entry.midSemMarks * 0.15) + 
                  (entry.assignmentMarks * 0.10) + 
                  (entry.labMarks * 0.25) + 
                  (entry.endSemMarks * 0.50);
    
    let grade = 'F';
    if (total >= 90) grade = 'O';
    else if (total >= 80) grade = 'A+';
    else if (total >= 70) grade = 'A';
    else if (total >= 60) grade = 'B+';
    else if (total >= 50) grade = 'B';
    else if (total >= 40) grade = 'C';
    
    totalGradePoints += gradePoints[grade] || 0;
  });
  
  return entries.length > 0 ? Number((totalGradePoints / entries.length).toFixed(2)) : 0;
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const getStudyHeatmap = (sessions: StudySession[]): { date: string; hours: number }[] => {
  const heatmapData: { [key: string]: number } = {};
  
  sessions.forEach(session => {
    heatmapData[session.date] = (heatmapData[session.date] || 0) + session.hoursStudied;
  });
  
  return Object.entries(heatmapData).map(([date, hours]) => ({
    date,
    hours
  })).sort((a, b) => a.date.localeCompare(b.date));
};

export const getSubjectTimeDistribution = (sessions: StudySession[], subjects: Subject[]) => {
  const distribution: { [key: string]: number } = {};
  
  sessions.forEach(session => {
    const subject = subjects.find(s => s.id === session.subjectId);
    if (subject) {
      distribution[subject.name] = (distribution[subject.name] || 0) + session.hoursStudied;
    }
  });
  
  return Object.entries(distribution)
    .map(([name, hours]) => ({ name, value: hours }))
    .sort((a, b) => b.value - a.value);
};

export const getOverdueRevisions = (revisionTasks: any[]) => {
  const today = new Date().toISOString().split('T')[0];
  return revisionTasks.filter(t => !t.completed && t.dueDate < today);
};

export const calculateProductivityScore = (sessions: StudySession[], dailyHourTarget = 4): number => {
  const today = new Date().toISOString().split('T')[0];
  const todayHours = calculateDailyStudyHours(sessions, today);
  
  const score = Math.min(100, (todayHours / dailyHourTarget) * 100);
  return Math.round(score);
};

export const getUpcomingTargets = (revisionTasks: any[], limit = 5) => {
  const today = new Date().toISOString().split('T')[0];
  return revisionTasks
    .filter(t => !t.completed && t.dueDate >= today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit);
};

export const convertToCSV = (data: any[]): string => {
  if (data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        if (typeof value === 'string' && value.includes(',')) {
          return `"${value}"`;
        }
        return value;
      }).join(',')
    )
  ];
  
  return csv.join('\n');
};

export const exportToCSV = (filename: string, data: any[]) => {
  const csv = convertToCSV(data);
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
};

export const calculateChapterProgress = (chapter: any): number => {
  if (chapter.topics.length === 0) return 0;
  const completed = chapter.topics.filter((t: any) => t.status === 'completed').length;
  return Math.round((completed / chapter.topics.length) * 100);
};
