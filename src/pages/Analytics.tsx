import React, { useMemo } from 'react';
import { Card } from '../components/Common';
import { useStore } from '../store/store';
import {
  getStudyHeatmap,
  getSubjectTimeDistribution,
  calculateWeeklyStudyHours,
  calculateMonthlyStudyHours,
} from '../utils/calculations';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const Analytics = () => {
  const state = useStore();

  const weeklyHours = useMemo(() => calculateWeeklyStudyHours(state.studySessions), [state.studySessions]);
  const monthlyHours = useMemo(() => calculateMonthlyStudyHours(state.studySessions), [state.studySessions]);
  const heatmapData = useMemo(() => getStudyHeatmap(state.studySessions), [state.studySessions]);
  const subjectDistribution = useMemo(() => getSubjectTimeDistribution(state.studySessions, state.subjects), [state.studySessions, state.subjects]);

  // Daily study data for line chart
  const dailyStudyData = useMemo(() => {
    const data: { [key: string]: number } = {};
    state.studySessions.forEach(session => {
      data[session.date] = (data[session.date] || 0) + session.hoursStudied;
    });

    return Object.entries(data)
      .sort(([dateA], [dateB]) => dateA.localeCompare(dateB))
      .slice(-30)
      .map(([date, hours]) => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        hours: parseFloat(hours.toFixed(1)),
      }));
  }, [state.studySessions]);

  // Subject progress for pie chart
  const subjectProgressData = useMemo(() => {
    return state.subjects.map(subject => {
      const completedTopics = subject.chapters.reduce(
        (sum, ch) => sum + ch.topics.filter(t => t.status === 'completed').length,
        0
      );
      const totalTopics = subject.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);
      return {
        name: subject.name.split(' ')[0],
        value: totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0,
        completed: completedTopics,
        total: totalTopics,
      };
    });
  }, [state.subjects]);

  // Study streak and stats
  const longestStudyDay = useMemo(() => {
    if (state.studySessions.length === 0) return 0;
    let maxHours = 0;
    state.studySessions.forEach(session => {
      const dayHours = state.studySessions
        .filter(s => s.date === session.date)
        .reduce((sum, s) => sum + s.hoursStudied, 0);
      maxHours = Math.max(maxHours, dayHours);
    });
    return maxHours.toFixed(1);
  }, [state.studySessions]);

  const averageDailyStudy = useMemo(() => {
    if (state.studySessions.length === 0) return 0;
    const uniqueDates = new Set(state.studySessions.map(s => s.date));
    const totalHours = state.studySessions.reduce((sum, s) => sum + s.hoursStudied, 0);
    return (totalHours / uniqueDates.size).toFixed(1);
  }, [state.studySessions]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Analytics & Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Visualize your learning patterns and progress
        </p>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">This Week</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{weeklyHours.toFixed(1)}h</p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">This Month</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">{monthlyHours.toFixed(1)}h</p>
          </div>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Daily</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{averageDailyStudy}h</p>
          </div>
        </Card>
        <Card className="bg-orange-50 dark:bg-orange-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Best Day</p>
            <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">{longestStudyDay}h</p>
          </div>
        </Card>
      </div>

      {/* Study Trend Chart */}
      {dailyStudyData.length > 0 && (
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Study Trend (Last 30 Days)</h2>}>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyStudyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="hours"
                  stroke="#3B82F6"
                  name="Study Hours"
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Subject Time Distribution & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Time Distribution */}
        {subjectDistribution.length > 0 && (
          <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Time by Subject</h2>}>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectDistribution}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3B82F6" name="Hours" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}

        {/* Subject Progress */}
        {subjectProgressData.length > 0 && (
          <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Subject Progress (%)</h2>}>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={subjectProgressData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {subjectProgressData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        )}
      </div>

      {/* Study Heatmap */}
      {heatmapData.length > 0 && (
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Study Heatmap</h2>}>
          <div className="grid grid-cols-7 gap-1">
            {heatmapData.map((day) => {
              const intensity = Math.min(day.hours / 5, 1); // normalize to 0-1
              const bgColor = `rgba(59, 130, 246, ${Math.min(intensity * 0.8, 1)})`;

              return (
                <div
                  key={day.date}
                  className="aspect-square flex items-center justify-center rounded text-xs font-semibold text-white hover:ring-2 hover:ring-blue-400 cursor-pointer transition-all"
                  style={{ backgroundColor: bgColor, minHeight: '40px' }}
                  title={`${day.date}: ${day.hours}h`}
                >
                  {day.hours > 0 ? day.hours.toFixed(1) : '-'}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Subject Detailed Stats */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Subject Details</h2>}>
        <div className="space-y-3">
          {subjectProgressData.map((subject) => (
            <div key={subject.name} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">{subject.name}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {subject.completed}/{subject.total} topics
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{subject.value}%</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">progress</p>
                </div>
                <div className="w-48 h-2 bg-gray-300 dark:bg-slate-600 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all"
                    style={{ width: `${subject.value}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Performance Summary */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Performance Summary</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Sessions</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {state.studySessions.length}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Unique days studied: {new Set(state.studySessions.map(s => s.date)).size}
            </p>
          </div>
          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Problems Solved</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {state.problemRecords.reduce((sum, r) => sum + r.questionsSolved, 0)}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Total attempts recorded
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Current Streak</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {state.currentStreak}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Days of consistent study
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Analytics;
