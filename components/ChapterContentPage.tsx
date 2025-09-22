import React from 'react';
import { Chapter } from '../constants';
import { CHAPTER_CONTENT } from '../constants';
import MarkdownRenderer from './MarkdownRenderer';
import SparklesIcon from './icons/SparklesIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';

interface ChapterContentPageProps {
  chapter: Chapter;
  onGoBack: () => void;
  onStartPractice: () => void;
  onDiscussWithAi: (prompt: string) => void;
}

const ChapterContentPage: React.FC<ChapterContentPageProps> = ({ chapter, onGoBack, onStartPractice, onDiscussWithAi }) => {
  const chapterData = CHAPTER_CONTENT[chapter];

  if (!chapterData) {
    return <div>Content not found.</div>;
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={onGoBack} className="text-primary hover:underline font-medium mb-4">
          &larr; Quay lại trang chủ
        </button>
        
        <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
          <h1 className="text-3xl font-bold text-dark mb-4 border-b pb-4">{chapterData.title}</h1>
          <MarkdownRenderer content={chapterData.content} />

          <div className="mt-8 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-lg">
              <h3 className="text-lg font-semibold text-indigo-800">Bài tập vận dụng</h3>
              <p className="text-gray-700 mt-2 italic">
                  "{chapterData.applicationExercise}"
              </p>
              <button 
                  onClick={() => onDiscussWithAi(chapterData.applicationExercise)}
                  className="mt-4 flex items-center space-x-2 px-4 py-2 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition-colors"
              >
                  <SparklesIcon className="h-5 w-5" />
                  <span>Thảo luận với AI Tutor</span>
              </button>
          </div>

           <div className="mt-12 pt-6 border-t-2 border-dashed">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Bạn đã sẵn sàng chưa?</h2>
                <div className="flex justify-center space-x-4">
                    <button 
                        onClick={onGoBack}
                        className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                    >
                       Xem chương khác
                    </button>
                    <button 
                        onClick={onStartPractice}
                        className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                    >
                       <ClipboardListIcon className="h-5 w-5" />
                       <span>Luyện tập ngay</span>
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChapterContentPage;