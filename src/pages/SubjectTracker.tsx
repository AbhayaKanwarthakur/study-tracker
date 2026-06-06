import React, { useMemo } from 'react';
import { Card, ProgressBar, Button } from '../components/Common';
import { useStore } from '../store/store';
import { getSubjectProgress } from '../utils/calculations';
import { BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SubjectTracker = () => {
  const state = useStore();
  const navigate = useNavigate();

  const subjectStats = useMemo(() => {
    return state.subjects.map((subject) => {
      const allTopics = subject.chapters.flatMap((ch) => ch.topics);
      const completedTopics = allTopics.filter((t) => t.status === 'completed').length;
      const remainingTopics = allTopics.length - completedTopics;
      const totalProblems = allTopics.reduce((sum, t) => sum + t.problemsSolved, 0);
      const totalStudyHours = allTopics.reduce((sum, t) => sum + t.studyHours, 0);

      return {
        id: subject.id,
        name: subject.name,
        type: subject.type,
        progress: getSubjectProgress(subject),
        completedTopics,
        remainingTopics,
        totalProblems,
        totalStudyHours,
        chapters: subject.chapters.length,
      };
    });
  }, [state.subjects]);

  const theorySubjects = subjectStats.filter((s) => s.type === 'theory');
  const labSubjects = subjectStats.filter((s) => s.type === 'lab');

  const renderSubjectGrid = (subjects: typeof subjectStats) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {subjects.map((subject) => (
        <Card
          key={subject.id}
          className="hover:shadow-xl transition-shadow cursor-pointer animate-fadeIn"
          onClick={() => navigate('/syllabus')}
        >
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                {subject.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {subject.chapters} chapters
              </p>
            </div>

            <ProgressBar
              percentage={subject.progress}
              color={subject.progress >= 70 ? 'green' : subject.progress >= 40 ? 'orange' : 'blue'}
            />

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  {subject.completedTopics}
                </p>
              </div>
              <div className="bg-gray-100 dark:bg-slate-700 p-2 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400">Remaining</p>
                <p className="text-lg font-bold text-gray-600 dark:text-gray-300">
                  {subject.remainingTopics}
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400">Problems</p>
                <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                  {subject.totalProblems}
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-2 rounded-lg">
                <p className="text-xs text-gray-600 dark:text-gray-400">Hours</p>
                <p className="text-lg font-bold text-green-600 dark:text-green-400">
                  {subject.totalStudyHours}h
                </p>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Subject Tracker
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your progress across all subjects
        </p>
      </div>

      {/* Theory Subjects */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={24} className="text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Theory Subjects</h2>
        </div>
        {renderSubjectGrid(theorySubjects)}
      </div>

      {/* Lab Subjects */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={24} className="text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Lab Subjects</h2>
        </div>
        {renderSubjectGrid(labSubjects)}
      </div>

      {/* Summary */}
      <Card header={<h2 className="text-xl font-bold text-gray-900 dark:text-white">Overall Summary</h2>}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Subjects</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
              {subjectStats.length}
            </p>
          </div>
          <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Avg Progress</p>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {Math.round(
                subjectStats.reduce((sum, s) => sum + s.progress, 0) / subjectStats.length
              )}%
            </p>
          </div>
          <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Problems</p>
            <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
              {subjectStats.reduce((sum, s) => sum + s.totalProblems, 0)}
            </p>
          </div>
          <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Hours</p>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {subjectStats.reduce((sum, s) => sum + s.totalStudyHours, 0)}h
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SubjectTracker;
