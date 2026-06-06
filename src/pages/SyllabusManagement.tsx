import React, { useState } from 'react';
import { Card, Button, ProgressBar, Select } from '../components/Common';
import { useStore } from '../store/store';
import { ChevronDown, ChevronUp } from 'lucide-react';

const SyllabusManagement = () => {
  const state = useStore();
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  const handleTopicStatusChange = (
    subjectId: string,
    chapterId: string,
    topicId: string,
    newStatus: any
  ) => {
    state.updateTopic(subjectId, chapterId, topicId, { status: newStatus });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'in-progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      case 'revised-once':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300';
      case 'revised-twice':
        return 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'not-started':
        return 'Not Started';
      case 'in-progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'revised-once':
        return 'Revised Once';
      case 'revised-twice':
        return 'Revised Twice';
      default:
        return status;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Syllabus Management
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track and update your syllabus progress topic by topic
        </p>
      </div>

      <div className="space-y-4">
        {state.subjects.map((subject) => {
          const isExpanded = expandedSubject === subject.id;
          const progress = Math.round(
            (subject.chapters.reduce(
              (sum, ch) => sum + ch.topics.filter(t => t.status === 'completed').length,
              0
            ) /
              subject.chapters.reduce((sum, ch) => sum + ch.topics.length, 0)) *
              100
          );

          return (
            <Card key={subject.id} className="overflow-hidden">
              <button
                onClick={() =>
                  setExpandedSubject(isExpanded ? null : subject.id)
                }
                className="w-full flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
              >
                <div className="text-left flex-1">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {subject.name}
                  </h3>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="w-48">
                      <ProgressBar percentage={progress} />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {subject.chapters.length} chapters
                    </span>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="text-gray-600" />
                ) : (
                  <ChevronDown className="text-gray-600" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-gray-200 dark:border-slate-700 p-6 space-y-4">
                  {subject.chapters.map((chapter) => {
                    const isChapterExpanded = expandedChapter === chapter.id;
                    const chapterProgress = Math.round(
                      (chapter.topics.filter(t => t.status === 'completed').length /
                        chapter.topics.length) *
                        100
                    );

                    return (
                      <div key={chapter.id} className="border border-gray-200 dark:border-slate-700 rounded-lg">
                        <button
                          onClick={() =>
                            setExpandedChapter(isChapterExpanded ? null : chapter.id)
                          }
                          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <div className="text-left flex-1">
                            <h4 className="font-semibold text-gray-800 dark:text-gray-200">
                              {chapter.name}
                            </h4>
                            <div className="w-40 mt-2">
                              <ProgressBar percentage={chapterProgress} />
                            </div>
                          </div>
                          {isChapterExpanded ? (
                            <ChevronUp className="text-gray-600" size={20} />
                          ) : (
                            <ChevronDown className="text-gray-600" size={20} />
                          )}
                        </button>

                        {isChapterExpanded && (
                          <div className="border-t border-gray-200 dark:border-slate-700 p-4 space-y-2">
                            {chapter.topics.map((topic) => (
                              <div key={topic.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700/30 rounded-lg">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-800 dark:text-gray-200">
                                    {topic.name}
                                  </p>
                                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-600 dark:text-gray-400">
                                    <span>{topic.studyHours}h study</span>
                                    <span>•</span>
                                    <span>{topic.problemsSolved} problems</span>
                                  </div>
                                </div>
                                <select
                                  value={topic.status}
                                  onChange={(e) =>
                                    handleTopicStatusChange(
                                      subject.id,
                                      chapter.id,
                                      topic.id,
                                      e.target.value
                                    )
                                  }
                                  className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer ${getStatusColor(topic.status)}`}
                                >
                                  <option value="not-started">Not Started</option>
                                  <option value="in-progress">In Progress</option>
                                  <option value="completed">Completed</option>
                                  <option value="revised-once">Revised Once</option>
                                  <option value="revised-twice">Revised Twice</option>
                                </select>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default SyllabusManagement;
