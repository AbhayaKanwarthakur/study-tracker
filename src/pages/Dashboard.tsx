import React, { useMemo } from 'react';
import { Flame, Clock, TrendingUp, Target, AlertCircle, Zap } from 'lucide-react';
import { Card, StatCard, ProgressBar } from '../components/Common';
import { useStore } from '../store/store';
import {
  calculateWeeklyStudyHours,
  getSubjectProgress,
  calculateProductivityScore,
  getUpcomingTargets,
} from '../utils/calculations';

const Dashboard = () => {
  const state = useStore();
  
  const weeklyHours = useMemo(() => calculateWeeklyStudyHours(state.studySessions), [state.studySessions]);
  const productivityScore = useMemo(() => calculateProductivityScore(state.studySessions), [state.studySessions]);
  const upcomingTargets = useMemo(() => getUpcomingTargets(state.revisionTasks, 5), [state.revisionTasks]);
  
  const subjectProgress = useMemo(() => {
    return state.subjects.map(subject => ({
      name: subject.name,
      progress: getSubjectProgress(subject),
    }));
  }, [state.subjects]);

  const averageSubjectProgress = Math.round(
    subjectProgress.reduce((sum, s) => sum + s.progress, 0) / subjectProgress.length
  );

  const totalTopics = state.subjects.reduce(
    (sum, s) => sum + s.chapters.reduce((cSum, c) => cSum + c.topics.length, 0),
    0
  );

  const completedTopics = state.subjects.reduce(
    (sum, s) =>
      sum +
      s.chapters.reduce(
        (cSum, c) => cSum + c.topics.filter(t => t.status === 'completed').length,
        0
      ),
    0
  );

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Semester 3 Command Center
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {state.motivationalQuote}
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Weekly Study Hours"
          value={weeklyHours.toFixed(1)}
          subtitle="This week"
          icon={<Clock size={24} />}
          color="blue"
        />
        <StatCard
          title="Current Streak"
          value={state.currentStreak}
          subtitle="Days of study"
          icon={<Flame size={24} />}
          color="orange"
        />
        <StatCard
          title="Productivity Score"
          value={`${productivityScore}%`}
          subtitle="Today's progress"
          icon={<Zap size={24} />}
          color="purple"
        />
        <StatCard
          title="Overall Progress"
          value={`${averageSubjectProgress}%`}
          subtitle="All subjects"
          icon={<TrendingUp size={24} />}
          color="green"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subjects Progress */}
        <div className="lg:col-span-2">
          <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Subject Progress Overview</h2>}>
            <div className="space-y-4">
              {subjectProgress.map((subject) => (
                <div key={subject.name}>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {subject.name}
                    </h3>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                      {subject.progress}%
                    </span>
                  </div>
                  <ProgressBar percentage={subject.progress} />
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Daily Goals */}
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Today's Goals</h2>}>
          <div className="space-y-3">
            {state.dailyGoals.filter(g => g.date === new Date().toISOString().split('T')[0]).length > 0 ? (
              state.dailyGoals
                .filter(g => g.date === new Date().toISOString().split('T')[0])
                .map((goal) => (
                  <div key={goal.id} className="flex items-start space-x-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      readOnly
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Study {goal.targetHours}h / Solve {goal.targetProblems} problems
                      </p>
                    </div>
                  </div>
                ))
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                No goals set for today
              </p>
            )}
          </div>
        </Card>
      </div>

      {/* Upcoming Targets & Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Revisions */}
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Target size={20} />
          Upcoming Revision Targets
        </h2>}>
          <div className="space-y-3">
            {upcomingTargets.length > 0 ? (
              upcomingTargets.map((target) => {
                const subject = state.subjects.find(s => s.id === target.subjectId);
                const chapter = subject?.chapters.find(c =>
                  c.topics.find(t => t.id === target.topicId)
                );
                const topic = chapter?.topics.find(t => t.id === target.topicId);

                return (
                  <div key={target.id} className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-700">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{topic?.name}</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">{subject?.name}</p>
                        <p className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
                          Revision {target.revisionNumber} due {target.dueDate}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-4">
                No upcoming revisions
              </p>
            )}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Quick Stats</h2>}>
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-xs text-gray-600 dark:text-gray-400">Total Topics</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{completedTopics}/{totalTopics}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">topics completed</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-xs text-gray-600 dark:text-gray-400">Total Study Sessions</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {state.studySessions.length}
              </p>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <p className="text-xs text-gray-600 dark:text-gray-400">Problems Solved</p>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {state.problemRecords.reduce((sum, r) => sum + r.questionsSolved, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
