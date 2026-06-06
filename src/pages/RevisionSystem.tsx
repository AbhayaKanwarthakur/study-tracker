import React, { useState } from 'react';
import { Card, Button, Select, Input } from '../components/Common';
import { useStore } from '../store/store';
import { Trash2, Check } from 'lucide-react';
import { getOverdueRevisions } from '../utils/calculations';

const RevisionSystem = () => {
  const state = useStore();
  const [formData, setFormData] = useState({
    subjectId: '',
    topicId: '',
    revisionNumber: 1 as 1 | 2 | 3,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  });

  const handleAddTask = () => {
    if (!formData.subjectId || !formData.topicId) {
      alert('Please select subject and topic');
      return;
    }

    state.addRevisionTask({
      subjectId: formData.subjectId,
      topicId: formData.topicId,
      revisionNumber: formData.revisionNumber,
      dueDate: formData.dueDate,
      completed: false,
    });

    setFormData({
      subjectId: '',
      topicId: '',
      revisionNumber: 1,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });
  };

  const selectedSubject = state.subjects.find(s => s.id === formData.subjectId);
  const allTopics = selectedSubject?.chapters.flatMap(ch => ch.topics) || [];

  const overdueRevisions = getOverdueRevisions(state.revisionTasks);
  const completedRevisions = state.revisionTasks.filter(t => t.completed);
  const pendingRevisions = state.revisionTasks.filter(t => !t.completed);

  const groupByRevision = (revisions: typeof state.revisionTasks) => {
    const grouped: { [key: number]: typeof state.revisionTasks } = {
      1: [],
      2: [],
      3: [],
    };
    revisions.forEach(r => {
      grouped[r.revisionNumber].push(r);
    });
    return grouped;
  };

  const pendingByRevision = groupByRevision(pendingRevisions);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Revision System
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage spaced repetition for better retention
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Pending</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
              {pendingRevisions.length}
            </p>
          </div>
        </Card>
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {completedRevisions.length}
            </p>
          </div>
        </Card>
        <Card className="bg-red-50 dark:bg-red-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Overdue</p>
            <p className="text-4xl font-bold text-red-600 dark:text-red-400">
              {overdueRevisions.length}
            </p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              {state.revisionTasks.length}
            </p>
          </div>
        </Card>
      </div>

      {/* Add Revision Task */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Schedule Revision</h2>}>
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
          <Select
            label="Revision Number"
            options={[
              { value: '1', label: 'Revision 1' },
              { value: '2', label: 'Revision 2' },
              { value: '3', label: 'Revision 3' },
            ]}
            value={formData.revisionNumber.toString()}
            onChange={(e) => setFormData({ ...formData, revisionNumber: parseInt(e.target.value) as 1 | 2 | 3 })}
          />
          <Input
            type="date"
            label="Due Date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
          />
        </div>
        <Button onClick={handleAddTask} className="w-full mt-4">
          Schedule Revision
        </Button>
      </Card>

      {/* Overdue Revisions */}
      {overdueRevisions.length > 0 && (
        <Card
          header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">⚠️ Overdue Revisions</h2>}
          className="border-2 border-red-300 dark:border-red-700"
        >
          <div className="space-y-2">
            {overdueRevisions.map(task => {
              const subject = state.subjects.find(s => s.id === task.subjectId);
              const topic = subject?.chapters
                .flatMap(ch => ch.topics)
                .find(t => t.id === task.topicId);

              return (
                <div key={task.id} className="flex items-start justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-700">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {topic?.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {subject?.name}
                    </p>
                    <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                      Revision {task.revisionNumber} • Due {task.dueDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => state.completeRevisionTask(task.id)}
                      className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                      title="Mark complete"
                    >
                      <Check size={18} />
                    </button>
                    <button
                      onClick={() => state.deleteRevisionTask(task.id)}
                      className="p-2 text-red-500 hover:text-red-700 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Pending Revisions by Type */}
      <div className="space-y-6">
        {[1, 2, 3].map(revNum => (
          pendingByRevision[revNum as 1 | 2 | 3].length > 0 && (
            <Card key={revNum} header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Revision {revNum}</h2>}>
              <div className="space-y-2">
                {pendingByRevision[revNum as 1 | 2 | 3].map(task => {
                  const subject = state.subjects.find(s => s.id === task.subjectId);
                  const topic = subject?.chapters
                    .flatMap(ch => ch.topics)
                    .find(t => t.id === task.topicId);
                  const isOverdue = new Date(task.dueDate) < new Date();

                  return (
                    <div
                      key={task.id}
                      className={`flex items-start justify-between p-3 rounded-lg ${
                        isOverdue
                          ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700'
                          : 'bg-gray-50 dark:bg-slate-700/30'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {topic?.name}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {subject?.name}
                        </p>
                        <p className={`text-xs mt-1 ${
                          isOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          Due {task.dueDate}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => state.completeRevisionTask(task.id)}
                          className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                          title="Mark complete"
                        >
                          <Check size={18} />
                        </button>
                        <button
                          onClick={() => state.deleteRevisionTask(task.id)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          )
        ))}
      </div>

      {/* Completed Revisions */}
      {completedRevisions.length > 0 && (
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">✓ Completed Revisions</h2>}>
          <div className="space-y-2">
            {completedRevisions.map(task => {
              const subject = state.subjects.find(s => s.id === task.subjectId);
              const topic = subject?.chapters
                .flatMap(ch => ch.topics)
                .find(t => t.id === task.topicId);

              return (
                <div key={task.id} className="flex items-start justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg line-through opacity-75">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">
                      {topic?.name}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {subject?.name}
                    </p>
                    <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                      Revision {task.revisionNumber} • Completed {task.completedDate}
                    </p>
                  </div>
                  <button
                    onClick={() => state.deleteRevisionTask(task.id)}
                    className="p-2 text-red-500 hover:text-red-700 transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
};

export default RevisionSystem;
