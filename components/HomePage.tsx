import React from 'react';
// FIX: Corrected import path for Chapter enum.
import { Exam, Submission, User } from '../types';
import { Chapter } from '../constants';
import CollectionIcon from './icons/CollectionIcon';
import ClipboardListIcon from './icons/ClipboardListIcon';
import SparklesIcon from './icons/SparklesIcon';
import BookOpenIcon from './icons/BookOpenIcon';
import VideoIcon from './icons/VideoIcon';
import ClockIcon from './icons/ClockIcon';

interface HomePageProps {
  user: User;
  exams: Exam[];
  submissions: Submission[];
  onNavigate: (page: 'tutor') => void;
  onSelectChapter: (chapter: Chapter) => void;
  onStartExam: (exam: Exam) => void;
  onViewResult: (submission: Submission) => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, exams, submissions, onNavigate, onSelectChapter, onStartExam, onViewResult }) => {
  const submittedExamIds = new Set(submissions.filter(s => s.studentId === user.id).map(s => s.examId));

  const getSubmissionForExam = (examId: string) => {
    return submissions.find(s => s.studentId === user.id && s.examId === examId);
  }

  const recentSubmissions = submissions
    .filter(s => s.studentId === user.id)
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 3);

  const chapterDetails = [
    {
      chapter: Chapter.THERMAL_PHYSICS,
      title: 'Chương I – Vật lí Nhiệt',
      duration: '14 tiết',
      color: 'teal',
      content: [
        { text: 'Tóm tắt lý thuyết, ví dụ & công thức', icon: BookOpenIcon },
        { text: '5 câu trắc nghiệm/bài (có giải thích)', icon: ClipboardListIcon },
        { text: '1 bài tập vận dụng nâng cao (có chatbot)', icon: SparklesIcon },
        { text: 'Kiểm tra chương: 10 trắc nghiệm + 1 tự luận (AI chấm)', icon: ClipboardListIcon },
      ],
    },
    {
      chapter: Chapter.IDEAL_GAS,
      title: 'Chương II – Khí lí tưởng',
      duration: '13 tiết',
      color: 'orange',
      content: [
        { text: '6 bài học + 1 bài tập tổng hợp', icon: CollectionIcon },
        { text: 'Thẻ học tương tác dạng slide', icon: CollectionIcon },
        { text: 'Ngân hàng 50 câu, rút ngẫu nhiên', icon: ClipboardListIcon },
        { text: 'Hộp hỗ trợ AI: “Hỏi lại định luật, ứng dụng”', icon: SparklesIcon },
      ],
    },
    {
        chapter: Chapter.MAGNETIC_FIELD,
        title: 'Chương III – Từ trường',
        duration: '18 tiết',
        color: 'indigo',
        content: [
          { text: 'Bài học có video/animation mô phỏng', icon: VideoIcon },
          { text: 'Lý thuyết hệ thống (vector, công thức)', icon: BookOpenIcon },
          { text: 'Quiz 10 câu / 15 phút', icon: ClipboardListIcon },
          { text: 'Chatbot AI giải thích hiện tượng', icon: SparklesIcon },
        ],
    },
    {
        chapter: Chapter.NUCLEAR_PHYSICS,
        title: 'Chương IV – Vật lí Hạt nhân',
        duration: '18 tiết',
        color: 'blue',
        content: [
          { text: 'Lý thuyết + infographic trực quan', icon: BookOpenIcon },
          { text: 'Video mô phỏng / Youtube tích hợp', icon: VideoIcon },
          { text: 'Bài tập vận dụng cao (chuẩn đề ĐGNL)', icon: ClipboardListIcon },
          { text: 'Câu hỏi thảo luận mở (AI gợi ý)', icon: SparklesIcon },
        ],
    },
  ];

  const colorClasses = {
    teal: { border: 'border-teal-500', text: 'text-teal-600', bg: 'bg-teal-500', hoverBg: 'hover:bg-teal-600' },
    orange: { border: 'border-orange-500', text: 'text-orange-600', bg: 'bg-orange-500', hoverBg: 'hover:bg-orange-600' },
    indigo: { border: 'border-indigo-500', text: 'text-indigo-600', bg: 'bg-indigo-500', hoverBg: 'hover:bg-indigo-600' },
    blue: { border: 'border-blue-500', text: 'text-blue-600', bg: 'bg-blue-500', hoverBg: 'hover:bg-blue-600' },
  };


  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg mb-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-dark mb-2">Xin chào, {user.name}!</h1>
        <p className="text-gray-600">Sẵn sàng chinh phục môn Vật lí cùng Physics Pro chưa?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Chapters and Exams */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chapter Selection */}
          <section>
            <div className="flex items-center mb-4">
              <CollectionIcon className="h-7 w-7 text-primary mr-3"/>
              <h2 className="text-2xl font-bold text-gray-800">Lộ trình học tập chi tiết</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {chapterDetails.map(detail => {
                const colors = colorClasses[detail.color as keyof typeof colorClasses];
                return (
                  <div key={detail.chapter} className={`p-6 bg-white rounded-xl shadow-lg border-l-4 ${colors.border} flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl`}>
                    <h3 className={`text-xl font-bold ${colors.text}`}>{detail.title}</h3>
                    <p className="text-sm text-gray-500 mb-4">{detail.duration}</p>
                    
                    <ul className="space-y-2.5 mb-6 text-gray-700 flex-grow text-sm">
                        {detail.content.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <item.icon className="h-5 w-5 text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
                                <span>{item.text}</span>
                            </li>
                        ))}
                    </ul>
            
                    <button
                      onClick={() => onSelectChapter(detail.chapter)}
                      className={`w-full mt-auto px-4 py-2.5 ${colors.bg} text-white rounded-lg font-semibold ${colors.hoverBg} transition-colors`}
                    >
                      Vào học
                    </button>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Recent Results */}
          <section>
            <div className="flex items-center mb-4">
              <ClockIcon className="h-7 w-7 text-indigo-500 mr-3"/>
              <h2 className="text-2xl font-bold text-gray-800">Kết quả gần đây</h2>
            </div>
            <div className="space-y-3">
              {recentSubmissions.length > 0 ? recentSubmissions.map(submission => {
                const exam = exams.find(e => e.id === submission.examId);
                if (!exam) return null;
                return (
                  <div key={submission.id} className="p-4 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-800">{exam.title}</h3>
                      <p className="text-sm text-gray-500">Nộp lúc: {new Date(submission.submittedAt).toLocaleString('vi-VN')}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                        <p className="font-bold text-lg text-primary">{submission.score.toFixed(2)}/10 điểm</p>
                        <button 
                            onClick={() => onViewResult(submission)}
                            className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-semibold hover:bg-indigo-200 transition-colors"
                        >
                            Xem lại
                        </button>
                    </div>
                  </div>
                );
              }) : (
                 <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                    <p>Bạn chưa hoàn thành bài thi nào gần đây.</p>
                 </div>
              )}
            </div>
          </section>

          {/* Exam List */}
          <section>
            <div className="flex items-center mb-4">
               <ClipboardListIcon className="h-7 w-7 text-success mr-3"/>
              <h2 className="text-2xl font-bold text-gray-800">Tất cả đề thi</h2>
            </div>
            <div className="space-y-3">
              {exams.length > 0 ? exams.map(exam => {
                const submission = getSubmissionForExam(exam.id);
                return (
                  <div key={exam.id} className="p-4 bg-white rounded-lg shadow-md border border-gray-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-800">{exam.title}</h3>
                      <p className="text-sm text-gray-500">{exam.questionCount} câu hỏi</p>
                    </div>
                    {submission ? (
                      <div className="text-right">
                         <p className="font-bold text-primary">{submission.score.toFixed(2)}/10 điểm</p>
                         <p className="text-xs text-gray-500">Đã nộp bài</p>
                      </div>
                    ) : (
                      <button 
                        onClick={() => onStartExam(exam)}
                        className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                      >
                        Làm bài
                      </button>
                    )}
                  </div>
                );
              }) : (
                 <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                    <p>Chưa có đề thi nào được giáo viên tải lên.</p>
                 </div>
              )}
            </div>
          </section>
        </div>

        {/* AI Tutor Card */}
        <aside className="lg:col-span-1">
           <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-6 rounded-xl shadow-lg text-white sticky top-24">
              <SparklesIcon className="h-8 w-8 text-yellow-300 mb-3"/>
              <h3 className="text-xl font-bold mb-2">Trợ lý AI Vật Lí</h3>
              <p className="text-blue-100 text-sm mb-4">
                Bạn đang gặp khó khăn với một khái niệm? Hãy hỏi trợ lý AI của chúng tôi để được giải đáp tức thì.
              </p>
              <button 
                onClick={() => onNavigate('tutor')}
                className="w-full bg-white text-primary font-semibold py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Hỏi ngay
              </button>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default HomePage;