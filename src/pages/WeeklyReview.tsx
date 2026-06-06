import { useMemo, useState } from 'react';
import { Card, Button } from '../components/Common';
import { useStore } from '../store/store';
import { calculateWeeklyStudyHours, exportToCSV } from '../utils/calculations';
import { Download, Plus } from 'lucide-react';

const WeeklyReview = () => {
  const state = useStore();
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [goalData, setGoalData] = useState({
    targetHours: 20,
    targetProblems: 50,
  });

  const today = new Date().toISOString().split('T')[0];
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  // Get this week's data
  const weekSessions = state.studySessions.filter(
    s => s.date >= weekAgo && s.date <= today
  );

  const weekStats = useMemo(() => {
    const stats: {
      [key: string]: {
        date: string;
        hours: number;
        problems: number;
        subjects: Set<string>;
      };
    } = {};

    const startDate = new Date(weekAgo);
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      stats[dateStr] = {
        date: dateStr,
        hours: 0,
        problems: 0,
        subjects: new Set(),
      };
    }

    weekSessions.forEach(session => {
      if (stats[session.date]) {
        stats[session.date].hours += session.hoursStudied;
        stats[session.date].problems += session.problemsSolved;
        const subject = state.subjects.find(s => s.id === session.subjectId);
        if (subject) stats[session.date].subjects.add(subject.name);
      }
    });

    return Object.values(stats);
  }, [weekSessions, weekAgo, today, state.subjects]);

  const weeklyHours = calculateWeeklyStudyHours(state.studySessions);
  const weekProblems = weekSessions.reduce((sum, s) => sum + s.problemsSolved, 0);
  const daysStudied = weekStats.filter(s => s.hours > 0).length;
  const subjectsStudied = new Set(weekSessions.map(s => s.subjectId)).size;

  // Get this week's revision tasks
  const weekRevisions = state.revisionTasks.filter(
    t => t.dueDate >= weekAgo && t.dueDate <= today
  );
  const completedRevisions = weekRevisions.filter(t => t.completed).length;

  // Get this week's completed topics
  const weekTopicsCompleted = weekSessions
    .map(s => {
      const subject = state.subjects.find(sub => sub.id === s.subjectId);
      return subject?.chapters
        .flatMap(ch => ch.topics)
        .find(t => t.id === s.topicId);
    })
    .filter(t => t && t.status === 'completed').length;

  const handleAddGoal = () => {
    state.addDailyGoal({
      date: today,
      targetHours: parseFloat(goalData.targetHours.toString()),
      targetProblems: parseInt(goalData.targetProblems.toString()),
      completed: false,
    });
    setShowAddGoal(false);
    setGoalData({ targetHours: 20, targetProblems: 50 });
  };

  const handleExportWeek = () => {
    const exportData = weekSessions.map(s => {
      const subject = state.subjects.find(sub => sub.id === s.subjectId);
      const topic = subject?.chapters.flatMap(ch => ch.topics).find(t => t.id === s.topicId);
      return {
        date: s.date,
        subject: subject?.name,
        topic: topic?.name,
        hours: s.hoursStudied,
        problemsSolved: s.problemsSolved,
        notes: s.notes,
      };
    });
    exportToCSV('weekly-review.csv', exportData);
  };

  const getDayName = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Weekly Review
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review your progress from the past week
        </p>
      </div>

      {/* Weekly Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Hours</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {weeklyHours.toFixed(1)}h
            </p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Problems Solved</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              {weekProblems}
            </p>
          </div>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Days Studied</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
              {daysStudied}/7
            </p>
          </div>
        </Card>
        <Card className="bg-orange-50 dark:bg-orange-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Subjects Covered</p>
            <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">
              {subjectsStudied}
            </p>
          </div>
        </Card>
      </div>

      {/* Day by Day Breakdown */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Day by Day Breakdown</h2>}>
        <div className="space-y-3">
          {weekStats.map(day => (
            <div key={day.date} className="flex items-start justify-between p-4 bg-gray-50 dark:bg-slate-700/30 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700/50 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">
                      {getDayName(day.date)} - {new Date(day.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {day.subjects.size > 0 ? Array.from(day.subjects).join(', ') : 'No study'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {day.hours.toFixed(1)}h
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Hours</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {day.problems}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Problems</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Achievements & Highlights */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">This Week's Highlights</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Revision Tasks Completed</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {completedRevisions}/{weekRevisions.length}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Due this week
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Topics Completed</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {weekTopicsCompleted}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              New completions
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Study Streak</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {state.currentStreak}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Days active
            </p>
          </div>
        </div>
      </Card>

      {/* Subject Performance */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Subject Performance This Week</h2>}>
        <div className="space-y-3">
          {Array.from(new Set(weekSessions.map(s => s.subjectId))).map(subjectId => {
            const subject = state.subjects.find(s => s.id === subjectId);
            if (!subject) return null;

            const sessions = weekSessions.filter(s => s.subjectId === subjectId);
            const totalHours = sessions.reduce((sum, s) => sum + s.hoursStudied, 0);
            const totalProblems = sessions.reduce((sum, s) => sum + s.problemsSolved, 0);

            return (
              <div key={subjectId} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
                <div className="flex-1">
                  <p className="font-bold text-gray-900 dark:text-white">{subject.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {sessions.length} session{sessions.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {totalHours.toFixed(1)}h
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600 dark:text-green-400">
                      {totalProblems}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Goals */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center justify-between">
        <span>Goals</span>
        {!showAddGoal && (
          <button
            onClick={() => setShowAddGoal(true)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <Plus size={20} />
          </button>
        )}
      </h2>}>
        {showAddGoal && (
          <div className="mb-4 p-4 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Hours
                </label>
                <input
                  type="number"
                  value={goalData.targetHours}
                  onChange={(e) => setGoalData({ ...goalData, targetHours: Number(e.target.value) })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Problems
                </label>
                <input
                  type="number"
                  value={goalData.targetProblems}
                  onChange={(e) => setGoalData({ ...goalData, targetProblems: Number(e.target.value) })}
                  className="input-field"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddGoal} size="sm">
                Save Goal
              </Button>
              <Button onClick={() => setShowAddGoal(false)} variant="secondary" size="sm">
                Cancel
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {state.dailyGoals.filter(g => g.date >= weekAgo && g.date <= today).map(goal => (
            <div key={goal.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {new Date(goal.date).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {goal.targetHours}h / {goal.targetProblems} problems
                </p>
              </div>
              <input
                type="checkbox"
                checked={goal.completed}
                readOnly
                className="w-6 h-6 cursor-pointer"
              />
            </div>
          ))}
          {state.dailyGoals.filter(g => g.date >= weekAgo && g.date <= today).length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 py-4">
              No goals set for this week
            </p>
          )}
        </div>
      </Card>

      {/* Export Button */}
      <Button onClick={handleExportWeek} className="w-full flex items-center justify-center gap-2">
        <Download size={20} />
        Export Weekly Report
      </Button>

      {/* Reflection Section */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Weekly Reflection</h2>}>
        <div className="space-y-3 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Strong Points:</strong> You studied for{' '}
            <span className="font-bold text-green-600 dark:text-green-400">{daysStudied}</span> days
            this week and covered <span className="font-bold text-green-600 dark:text-green-400">{subjectsStudied}</span>{' '}
            subjects.
          </p>
          {daysStudied < 7 && (
            <p>
              <strong>Areas to Improve:</strong> Try to study consistently all 7 days. Even 1-2 hours
              daily helps maintain momentum.
            </p>
          )}
          {weeklyHours < 20 && (
            <p>
              <strong>Study Hours:</strong> You studied{' '}
              <span className="font-bold text-blue-600 dark:text-blue-400">{weeklyHours.toFixed(1)}</span>{' '}
              hours this week. Aim for at least 20 hours to stay on track.
            </p>
          )}
          {completedRevisions > 0 && (
            <p>
              <strong>Great Job:</strong> You completed{' '}
              <span className="font-bold text-green-600 dark:text-green-400">{completedRevisions}</span> revision
              tasks this week!
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default WeeklyReview;
