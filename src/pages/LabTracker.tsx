import React, { useState } from 'react';
import { Card, Button, Input, Select } from '../components/Common';
import { useStore } from '../store/store';
import { Trash2 } from 'lucide-react';

const LabTracker = () => {
  const state = useStore();
  const labSubjects = state.subjects.filter(s => s.type === 'lab');
  const [formData, setFormData] = useState({
    subjectId: labSubjects.length > 0 ? labSubjects[0].id : '',
    experimentNumber: 1,
    status: 'not-started' as 'not-started' | 'in-progress' | 'completed',
    recordCompletion: 0,
    vivaPreparation: 0,
    notes: '',
  });

  const handleAddRecord = () => {
    if (!formData.subjectId) {
      alert('Please select a lab subject');
      return;
    }

    state.addLabRecord({
      subjectId: formData.subjectId,
      experimentNumber: formData.experimentNumber,
      status: formData.status,
      recordCompletion: formData.recordCompletion,
      vivaPreparation: formData.vivaPreparation,
      notes: formData.notes,
    });

    setFormData({
      subjectId: labSubjects.length > 0 ? labSubjects[0].id : '',
      experimentNumber: 1,
      status: 'not-started',
      recordCompletion: 0,
      vivaPreparation: 0,
      notes: '',
    });
  };

  const recordsBySubject = labSubjects.map(subject => {
    const records = state.labRecords.filter(r => r.subjectId === subject.id);
    return { subject, records };
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'in-progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Lab Tracker
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your lab experiments, viva preparation, and record completion
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 dark:bg-blue-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Experiments</p>
            <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">
              {state.labRecords.length}
            </p>
          </div>
        </Card>
        <Card className="bg-green-50 dark:bg-green-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">Completed</p>
            <p className="text-4xl font-bold text-green-600 dark:text-green-400">
              {state.labRecords.filter(r => r.status === 'completed').length}
            </p>
          </div>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-900/20">
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">In Progress</p>
            <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">
              {state.labRecords.filter(r => r.status === 'in-progress').length}
            </p>
          </div>
        </Card>
      </div>

      {/* Add Lab Record */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Add Experiment</h2>}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Lab Subject"
            options={labSubjects.map(s => ({ value: s.id, label: s.name }))}
            value={formData.subjectId}
            onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
          />
          <Input
            type="number"
            label="Experiment Number"
            min="1"
            value={formData.experimentNumber}
            onChange={(e) => setFormData({ ...formData, experimentNumber: parseInt(e.target.value) })}
          />
          <Select
            label="Status"
            options={[
              { value: 'not-started', label: 'Not Started' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'completed', label: 'Completed' },
            ]}
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
          />
          <Input
            type="number"
            label="Record Completion (%)"
            min="0"
            max="100"
            value={formData.recordCompletion}
            onChange={(e) => setFormData({ ...formData, recordCompletion: parseInt(e.target.value) })}
          />
          <Input
            type="number"
            label="Viva Preparation (%)"
            min="0"
            max="100"
            value={formData.vivaPreparation}
            onChange={(e) => setFormData({ ...formData, vivaPreparation: parseInt(e.target.value) })}
          />
          <Input
            label="Notes"
            placeholder="Additional notes..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          />
        </div>
        <Button onClick={handleAddRecord} className="w-full mt-4">
          Add Experiment
        </Button>
      </Card>

      {/* Lab Records by Subject */}
      <div className="space-y-6">
        {recordsBySubject.map(({ subject, records }) => (
          <Card key={subject.id} header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">{subject.name}</h2>}>
            {records.length > 0 ? (
              <div className="space-y-3">
                {records
                  .sort((a, b) => a.experimentNumber - b.experimentNumber)
                  .map(record => (
                    <div key={record.id} className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">
                            Experiment {record.experimentNumber}
                          </p>
                          <span className={`inline-block mt-1 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(record.status)}`}>
                            {record.status === 'not-started' ? 'Not Started' : record.status === 'in-progress' ? 'In Progress' : 'Completed'}
                          </span>
                        </div>
                        <button
                          onClick={() => state.deleteLabRecord(record.id)}
                          className="p-2 text-red-500 hover:text-red-700 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Record Completion</p>
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{record.recordCompletion}%</p>
                          <div className="w-full bg-gray-300 dark:bg-slate-600 h-2 rounded-full mt-2 overflow-hidden">
                            <div
                              className="bg-blue-500 h-full transition-all"
                              style={{ width: `${record.recordCompletion}%` }}
                            />
                          </div>
                        </div>
                        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Viva Preparation</p>
                          <p className="text-2xl font-bold text-green-600 dark:text-green-400">{record.vivaPreparation}%</p>
                          <div className="w-full bg-gray-300 dark:bg-slate-600 h-2 rounded-full mt-2 overflow-hidden">
                            <div
                              className="bg-green-500 h-full transition-all"
                              style={{ width: `${record.vivaPreparation}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {record.notes && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                          Note: {record.notes}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No experiments logged yet
              </p>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LabTracker;
