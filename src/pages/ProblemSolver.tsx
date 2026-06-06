import { useState, useMemo } from 'react';
import { Card, Button, Select, Input } from '../components/Common';
import { useStore } from '../store/store';
import { Trash2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ProblemSolver = () => {
  const state = useStore();
  const [formData, setFormData] = useState({
    subjectId: '',
    topicId: '',
    questionsSolved: 0,
    accuracy: 0,
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
  });

  const handleAddRecord = () => {
    if (!formData.subjectId || !formData.topicId) {
      alert('Please select subject and topic');
      return;
    }

    if (formData.accuracy < 0 || formData.accuracy > 100) {
      alert('Accuracy must be between 0 and 100');
      return;
    }

    state.addProblemRecord({
      date: new Date().toISOString().split('T')[0],
      subjectId: formData.subjectId,
      topicId: formData.topicId,
      questionsSolved: parseInt(formData.questionsSolved.toString()),
      accuracy: parseInt(formData.accuracy.toString()),
      difficulty: formData.difficulty,
    });

    setFormData({
      subjectId: '',
      topicId: '',
      questionsSolved: 0,
      accuracy: 0,
      difficulty: 'medium',
    });
  };

  const selectedSubject = state.subjects.find(s => s.id === formData.subjectId);
  const allTopics = selectedSubject?.chapters.flatMap(ch => ch.topics) || [];

  // Charts data
  const difficultyData = useMemo(() => {
    const data: { name: string; value: number }[] = [
      { name: 'Easy', value: 0 },
      { name: 'Medium', value: 0 },
      { name: 'Hard', value: 0 },
    ];
    
    state.problemRecords.forEach(record => {
      const index = record.difficulty === 'easy' ? 0 : record.difficulty === 'medium' ? 1 : 2;
      data[index].value += record.questionsSolved;
    });
    
    return data;
  }, [state.problemRecords]);

  const subjectPerformance = useMemo(() => {
    const data: { [key: string]: { solved: number; accuracy: number; count: number } } = {};
    
    state.problemRecords.forEach(record => {
      const subject = state.subjects.find(s => s.id === record.subjectId);
      if (!subject) return;
      
      if (!data[subject.name]) {
        data[subject.name] = { solved: 0, accuracy: 0, count: 0 };
      }
      
      data[subject.name].solved += record.questionsSolved;
      data[subject.name].accuracy += record.accuracy;
      data[subject.name].count++;
    });
    
    return Object.entries(data).map(([name, stats]) => ({
      name,
      solved: stats.solved,
      avgAccuracy: Math.round(stats.accuracy / stats.count),
    }));
  }, [state.problemRecords, state.subjects]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B'];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Problem Solving Tracker
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your practice problems and accuracy
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Solved</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {state.problemRecords.reduce((sum, r) => sum + r.questionsSolved, 0)}
            </p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Accuracy</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              {state.problemRecords.length > 0
                ? Math.round(
                    state.problemRecords.reduce((sum, r) => sum + r.accuracy, 0) /
                      state.problemRecords.length
                  )
                : 0}%
            </p>
          </div>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Sessions</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
              {state.problemRecords.length}
            </p>
          </div>
        </Card>
        <Card className="bg-orange-50 dark:bg-orange-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Best Subject</p>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
              {subjectPerformance.length > 0
                ? subjectPerformance.sort((a, b) => b.avgAccuracy - a.avgAccuracy)[0].name.split(' ')[0]
                : '-'}
            </p>
          </div>
        </Card>
      </div>

      {/* Add Record */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Log Practice Session</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            label="Questions Solved"
            min="0"
            value={formData.questionsSolved}
            onChange={(e) => setFormData({ ...formData, questionsSolved: parseInt(e.target.value) || 0 })}
          />
          <Input
            type="number"
            label="Accuracy (%)"
            min="0"
            max="100"
            value={formData.accuracy}
            onChange={(e) => setFormData({ ...formData, accuracy: parseInt(e.target.value) || 0 })}
          />
          <Select
            label="Difficulty"
            options={[
              { value: 'easy', label: 'Easy' },
              { value: 'medium', label: 'Medium' },
              { value: 'hard', label: 'Hard' },
            ]}
            value={formData.difficulty}
            onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
          />
        </div>
        <Button onClick={handleAddRecord} className="w-full mt-4">
          Add Record
        </Button>
      </Card>

      {/* Charts */}
      {state.problemRecords.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Difficulty Distribution */}
          <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Questions by Difficulty</h2>}>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {difficultyData.map((_entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Subject Performance */}
          {subjectPerformance.length > 0 && (
            <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Subject Performance</h2>}>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} angle={-45} textAnchor="end" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="solved" fill="#3B82F6" name="Questions Solved" />
                    <Bar dataKey="avgAccuracy" fill="#10B981" name="Avg Accuracy %" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Recent Records */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Recent Practice Sessions</h2>}>
        <div className="space-y-2">
          {state.problemRecords.length > 0 ? (
            state.problemRecords
              .sort((a, b) => b.date.localeCompare(a.date))
              .slice(0, 10)
              .map(record => {
                const subject = state.subjects.find(s => s.id === record.subjectId);
                const topic = subject?.chapters
                  .flatMap(ch => ch.topics)
                  .find(t => t.id === record.topicId);

                const accuracyColor = record.accuracy >= 80 ? 'text-green-600 dark:text-green-400' : 
                                     record.accuracy >= 60 ? 'text-orange-600 dark:text-orange-400' : 
                                     'text-red-600 dark:text-red-400';

                return (
                  <div key={record.id} className="flex items-start justify-between p-3 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">
                        {topic?.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {subject?.name}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-600 dark:text-gray-400">
                        <span>{record.date}</span>
                        <span>•</span>
                        <span>{record.questionsSolved} questions</span>
                        <span>•</span>
                        <span className={`font-semibold ${accuracyColor}`}>{record.accuracy}%</span>
                        <span>•</span>
                        <span className="capitalize">{record.difficulty}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => state.deleteProblemRecord(record.id)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                );
              })
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No practice sessions logged yet.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
};

export default ProblemSolver;
