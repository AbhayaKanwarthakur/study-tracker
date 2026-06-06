import { useState } from 'react';
import { Card, Button, Input, Select } from '../components/Common';
import { useStore } from '../store/store';
import { Trash2 } from 'lucide-react';
import { calculateDailyStudyHours, calculateWeeklyStudyHours, calculateMonthlyStudyHours } from '../utils/calculations';

const StudyLogger = () => {
  const state = useStore();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    subjectId: '',
    topicId: '',
    hoursStudied: 0,
    problemsSolved: 0,
    notes: '',
  });

  const handleAddSession = () => {
    if (!formData.subjectId || !formData.topicId) {
      alert('Please select subject and topic');
      return;
    }

    state.addStudySession({
      date: formData.date,
      subjectId: formData.subjectId,
      topicId: formData.topicId,
      hoursStudied: parseFloat(formData.hoursStudied.toString()),
      problemsSolved: parseInt(formData.problemsSolved.toString()),
      notes: formData.notes,
    });

    setFormData({
      date: new Date().toISOString().split('T')[0],
      subjectId: '',
      topicId: '',
      hoursStudied: 0,
      problemsSolved: 0,
      notes: '',
    });
  };

  const selectedSubject = state.subjects.find(s => s.id === formData.subjectId);
  const allTopics = selectedSubject?.chapters.flatMap(ch => ch.topics) || [];

  const dailyHours = calculateDailyStudyHours(state.studySessions, new Date().toISOString().split('T')[0]);
  const weeklyHours = calculateWeeklyStudyHours(state.studySessions);
  const monthlyHours = calculateMonthlyStudyHours(state.studySessions);

  // Group sessions by date
  const sessionsByDate = state.studySessions.reduce((acc, session) => {
    if (!acc[session.date]) acc[session.date] = [];
    acc[session.date].push(session);
    return acc;
  }, {} as { [key: string]: typeof state.studySessions });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Study Logger
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Log your daily study sessions
        </p>
      </div>

      {/* Study Hours Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Today's Hours</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{dailyHours.toFixed(1)}</p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Weekly Hours</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">{weeklyHours.toFixed(1)}</p>
          </div>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Monthly Hours</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{monthlyHours.toFixed(1)}</p>
          </div>
        </Card>
      </div>

      {/* Add Session Form */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Add Study Session</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="date"
            label="Date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
          <Select
            label="Subject"
            options={state.subjects.map(s => ({ value: s.id, label: s.name }))}
            value={formData.subjectId}
            onChange={(e) => setFormData({ ...formData, subjectId: e.target.value, topicId: '' })}
          />
          {selectedSubject && (
            <Select
              label="Topic"
              options={allTopics.map(t => ({ value: t.id, label: t.name }))}
              value={formData.topicId}
              onChange={(e) => setFormData({ ...formData, topicId: e.target.value })}
            />
          )}
          <Input
            type="number"
            label="Hours Studied"
            min="0"
            step="0.5"
            value={formData.hoursStudied}
            onChange={(e) => setFormData({ ...formData, hoursStudied: parseFloat(e.target.value) || 0 })}
          />
          <Input
            type="number"
            label="Problems Solved"
            min="0"
            value={formData.problemsSolved}
            onChange={(e) => setFormData({ ...formData, problemsSolved: parseInt(e.target.value) || 0 })}
          />
          <Input
            label="Notes"
            placeholder="Optional notes..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>
        <Button onClick={handleAddSession} className="w-full mt-4">
          Add Session
        </Button>
      </Card>

      {/* Recent Sessions */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Sessions</h2>}>
        <div className="space-y-4">
          {Object.entries(sessionsByDate)
            .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
            .slice(0, 10)
            .map(([date, sessions]) => (
              <div key={date} className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                  {new Date(date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </h3>
                <div className="space-y-2">
                  {sessions.map((session) => {
                    const subject = state.subjects.find(s => s.id === session.subjectId);
                    const topic = subject?.chapters
                      .flatMap(ch => ch.topics)
                      .find(t => t.id === session.topicId);

                    return (
                      <div
                        key={session.id}
                        className="flex items-start justify-between p-3 bg-gray-50 dark:bg-slate-700/30 rounded-lg"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {subject?.name}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {topic?.name}
                          </p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                            <span>{session.hoursStudied}h</span>
                            <span>•</span>
                            <span>{session.problemsSolved} problems</span>
                            {session.notes && (
                              <>
                                <span>•</span>
                                <span>{session.notes}</span>
                              </>
                            )}
                          </div>
                        </div>
                        <button
                          onClick={() => state.deleteStudySession(session.id)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          {Object.keys(sessionsByDate).length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No study sessions logged yet. Start by adding a session!
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default StudyLogger;
