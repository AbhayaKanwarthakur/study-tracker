import { useState, useMemo } from 'react';
import { Card, Input, Button } from '../components/Common';
import { useStore } from '../store/store';
import { calculateSGPA } from '../utils/calculations';

const SGPAPlanner = () => {
  const state = useStore();
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    midSem: 0,
    assignment: 0,
    lab: 0,
    endSem: 0,
  });

  const selectedSubject = selectedSubjectId
    ? state.subjects.find(s => s.id === selectedSubjectId)
    : null;

  const currentEntries = useMemo(() => {
    return state.sgpaEntries.reduce((acc, entry) => {
      const subject = state.subjects.find(s => s.id === entry.subjectId);
      return {
        ...acc,
        [entry.subjectId]: {
          ...entry,
          subjectName: subject?.name,
        },
      };
    }, {} as Record<string, any>);
  }, [state.sgpaEntries, state.subjects]);

  const handleSaveEntry = () => {
    if (!selectedSubjectId) {
      alert('Please select a subject');
      return;
    }

    state.updateSGPAEntry({
      subjectId: selectedSubjectId,
      midSemMarks: parseFloat(formData.midSem.toString()),
      assignmentMarks: parseFloat(formData.assignment.toString()),
      labMarks: parseFloat(formData.lab.toString()),
      endSemMarks: parseFloat(formData.endSem.toString()),
    });

    setSelectedSubjectId(null);
    setFormData({ midSem: 0, assignment: 0, lab: 0, endSem: 0 });
  };

  const calculateSubjectTotal = (entry: any) => {
    return (
      entry.midSemMarks * 0.15 +
      entry.assignmentMarks * 0.1 +
      entry.labMarks * 0.25 +
      entry.endSemMarks * 0.5
    );
  };

  const getGrade = (total: number) => {
    if (total >= 90) return 'O';
    if (total >= 80) return 'A+';
    if (total >= 70) return 'A';
    if (total >= 60) return 'B+';
    if (total >= 50) return 'B';
    if (total >= 40) return 'C';
    return 'F';
  };

  const getGradePoint = (grade: string) => {
    const points: { [key: string]: number } = {
      'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'F': 0
    };
    return points[grade] || 0;
  };

  const currentSGPA = calculateSGPA(state.sgpaEntries);
  const entriesCount = state.sgpaEntries.length;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          SGPA Planner
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Calculate and track your SGPA for all subjects
        </p>
      </div>

      {/* Current SGPA */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-500">
        <div className="text-center text-white">
          <p className="text-lg font-semibold opacity-90">Current SGPA</p>
          <p className="text-6xl font-bold mt-2">{currentSGPA.toFixed(2)}</p>
          <p className="text-sm opacity-75 mt-2">
            Based on {entriesCount} subject{entriesCount !== 1 ? 's' : ''}
          </p>
          <p className="text-2xl font-bold mt-4 text-yellow-300">Target: 10.00</p>
        </div>
      </Card>

      {/* Add/Edit Entry */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Add/Edit Subject Marks</h2>}>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Select Subject
          </label>
          <select
            value={selectedSubjectId || ''}
            onChange={(e) => {
              setSelectedSubjectId(e.target.value);
              const existing = currentEntries[e.target.value];
              if (existing) {
                setFormData({
                  midSem: existing.midSemMarks,
                  assignment: existing.assignmentMarks,
                  lab: existing.labMarks,
                  endSem: existing.endSemMarks,
                });
              } else {
                setFormData({ midSem: 0, assignment: 0, lab: 0, endSem: 0 });
              }
            }}
            className="input-field"
          >
            <option value="">Choose a subject...</option>
            {state.subjects.map(s => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {selectedSubject && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <Input
                type="number"
                label="Mid-Semester (15%)"
                min="0"
                max="100"
                value={formData.midSem}
                onChange={(e) => setFormData({ ...formData, midSem: parseFloat(e.target.value) || 0 })}
              />
              <Input
                type="number"
                label="Assignment (10%)"
                min="0"
                max="100"
                value={formData.assignment}
                onChange={(e) => setFormData({ ...formData, assignment: parseFloat(e.target.value) || 0 })}
              />
              <Input
                type="number"
                label="Lab/Internal (25%)"
                min="0"
                max="100"
                value={formData.lab}
                onChange={(e) => setFormData({ ...formData, lab: parseFloat(e.target.value) || 0 })}
              />
              <Input
                type="number"
                label="End-Semester (50%)"
                min="0"
                max="100"
                value={formData.endSem}
                onChange={(e) => setFormData({ ...formData, endSem: parseFloat(e.target.value) || 0 })}
              />
            </div>

            {/* Preview */}
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total Marks</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {(parseFloat(formData.midSem.toString()) * 0.15 +
                      parseFloat(formData.assignment.toString()) * 0.1 +
                      parseFloat(formData.lab.toString()) * 0.25 +
                      parseFloat(formData.endSem.toString()) * 0.5).toFixed(1)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Grade</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {getGrade(
                      parseFloat(formData.midSem.toString()) * 0.15 +
                      parseFloat(formData.assignment.toString()) * 0.1 +
                      parseFloat(formData.lab.toString()) * 0.25 +
                      parseFloat(formData.endSem.toString()) * 0.5
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Grade Points</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {getGradePoint(
                      getGrade(
                        parseFloat(formData.midSem.toString()) * 0.15 +
                        parseFloat(formData.assignment.toString()) * 0.1 +
                        parseFloat(formData.lab.toString()) * 0.25 +
                        parseFloat(formData.endSem.toString()) * 0.5
                      )
                    )}
                  </p>
                </div>
              </div>
            </div>

            <Button onClick={handleSaveEntry} className="w-full">
              {selectedSubjectId && currentEntries[selectedSubjectId] ? 'Update Entry' : 'Add Entry'}
            </Button>
          </>
        )}
      </Card>

      {/* All Entries */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">All Subject Marks</h2>}>
        <div className="space-y-3">
          {entriesCount > 0 ? (
            state.subjects
              .filter(s => currentEntries[s.id])
              .sort((a, b) => (currentEntries[a.id]?.subjectName || '').localeCompare(currentEntries[b.id]?.subjectName || ''))
              .map(subject => {
                const entry = currentEntries[subject.id];
                const total = calculateSubjectTotal(entry);
                const grade = getGrade(total);
                const gradePoint = getGradePoint(grade);

                return (
                  <div key={subject.id} className="border border-gray-200 dark:border-slate-700 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-gray-900 dark:text-white">{subject.name}</h3>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{total.toFixed(1)}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">out of 100</p>
                        </div>
                        <div className="text-center">
                          <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{grade}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Grade</p>
                        </div>
                        <div className="text-center">
                          <p className="text-3xl font-bold text-green-600 dark:text-green-400">{gradePoint}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">Points</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-sm">
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Mid (15%)</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{entry.midSemMarks}</p>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Assign (10%)</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{entry.assignmentMarks}</p>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Lab (25%)</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{entry.labMarks}</p>
                      </div>
                      <div className="bg-orange-50 dark:bg-orange-900/20 p-2 rounded text-center">
                        <p className="text-xs text-gray-600 dark:text-gray-400">End-Sem (50%)</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{entry.endSemMarks}</p>
                      </div>
                    </div>
                  </div>
                );
              })
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No entries yet. Add your first subject marks above!
            </p>
          )}
        </div>
      </Card>

      {/* Target Analysis */}
      {entriesCount > 0 && currentSGPA < 10 && (
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">What's Needed for 10 SGPA?</h2>} className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-700">
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
            You're currently at {currentSGPA.toFixed(2)} SGPA. Here are some suggestions:
          </p>
          <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">•</span>
              <span>Focus on end-semester exams (50% weightage) - aim for 95+ to boost your SGPA</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">•</span>
              <span>Maximize lab/internal marks (25% weightage) - 100% is achievable</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">•</span>
              <span>Keep assignments at 100% (10% weightage)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-600 dark:text-yellow-400 font-bold">•</span>
              <span>Mid-semester performance matters too (15% weightage)</span>
            </li>
          </ul>
        </Card>
      )}

      {currentSGPA >= 10 && entriesCount > 0 && (
        <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">🎉 Excellent Performance!</h2>} className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-700">
          <p className="text-lg font-bold text-green-700 dark:text-green-300">
            Congratulations! You've achieved your 10 SGPA target!
          </p>
        </Card>
      )}
    </div>
  );
};

export default SGPAPlanner;
