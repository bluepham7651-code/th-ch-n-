// FIX: Implemented the ExamManagement component.
import React, { useState } from 'react';
import { Exam, Submission, User, Question } from '../../types';
import PdfUploadModal from './PdfUploadModal';
import UploadPracticeQuestionsModal from './UploadPracticeQuestionsModal';
import ViewSubmissionsModal from './ViewSubmissionsModal';
import { ExtractedExamData } from '../../services/pdfProcessingService';
import BookOpenIcon from '../icons/BookOpenIcon';
import UploadIcon from '../icons/UploadIcon';
import ClipboardListIcon from '../icons/ClipboardListIcon';

interface ExamManagementProps {
  exams: Exam[];
  submissions: Submission[];
  students: User[];
  questions: Question[];
  onAddExam: (exam: Exam) => void;
  onDeleteExam: (examId: string) => void;
  onViewSubmissionDetail: (submission: Submission) => void;
  onAddQuestions: (questions: Question[]) => void;
}

const ExamManagement: React.FC<ExamManagementProps> = ({ 
    exams, 
    submissions, 
    students,
    questions,
    onAddExam, 
    onDeleteExam,
    onViewSubmissionDetail,
    onAddQuestions
}) => {
  const [isUploadModalOpen, setUploadModalOpen] = useState(false);
  const [isQuestionModalOpen, setQuestionModalOpen] = useState(false);
  const [viewingSubmissionsFor, setViewingSubmissionsFor] = useState<Exam | null>(null);

  const handleUpload = async (title: string, file: File, extractedData: ExtractedExamData) => {
    // Convert file to base64 data URL for storage
    const reader = new FileReader();
    reader.onloadend = () => {
        const newExam: Exam = {
            id: `exam-${Date.now()}`,
            title,
            questionCount: extractedData.questionCount,
            pdfFileUrl: reader.result as string,
            answerKey: extractedData.answerKey,
            answerStartPage: extractedData.answerStartPage,
        };
        onAddExam(newExam);
    };
    reader.readAsDataURL(file);
  };
  
  const getSubmissionsForExam = (examId: string) => {
    return submissions.filter(s => s.examId === examId);
  }

  return (
    <div>
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-800">Quản lý Đề thi & Luyện tập</h1>
            <div className="flex gap-2">
                <button
                    onClick={() => setQuestionModalOpen(true)}
                    className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                >
                    <ClipboardListIcon className="h-5 w-5"/>
                    <span>Tạo câu hỏi AI</span>
                </button>
                <button
                    onClick={() => setUploadModalOpen(true)}
                    className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                    <UploadIcon className="h-5 w-5"/>
                    <span>Tải lên Đề thi</span>
                </button>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-700 mb-4">Danh sách đề thi đã tải lên</h2>
             <div className="space-y-4">
              {exams.length > 0 ? exams.map(exam => {
                const examSubmissions = getSubmissionsForExam(exam.id);
                return (
                  <div key={exam.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center">
                        <BookOpenIcon className="h-6 w-6 text-primary mr-3"/>
                        <div>
                            <h3 className="font-semibold text-gray-800">{exam.title}</h3>
                            <p className="text-sm text-gray-500">{exam.questionCount} câu hỏi</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                         <span className="text-sm font-semibold text-gray-700 bg-gray-200 px-3 py-1 rounded-full">
                            {examSubmissions.length} lượt nộp
                         </span>
                         <button 
                            onClick={() => setViewingSubmissionsFor(exam)}
                            disabled={examSubmissions.length === 0}
                            className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                         >
                            Xem kết quả
                         </button>
                         <button 
                            onClick={() => { if(window.confirm(`Bạn có chắc chắn muốn xóa "${exam.title}" không? Mọi dữ liệu nộp bài liên quan cũng sẽ bị xóa.`)) onDeleteExam(exam.id) }}
                            className="text-sm bg-red-100 text-red-700 px-3 py-1 rounded-full hover:bg-red-200"
                        >
                            Xóa
                        </button>
                    </div>
                  </div>
                );
              }) : (
                 <div className="text-center py-8 text-gray-500">
                    <p>Chưa có đề thi nào được tải lên.</p>
                 </div>
              )}
            </div>
        </div>
        
        {isUploadModalOpen && <PdfUploadModal onClose={() => setUploadModalOpen(false)} onUpload={handleUpload} />}
        {isQuestionModalOpen && <UploadPracticeQuestionsModal onClose={() => setQuestionModalOpen(false)} onAddQuestions={onAddQuestions} />}
        {viewingSubmissionsFor && (
            <ViewSubmissionsModal 
                exam={viewingSubmissionsFor} 
                submissions={getSubmissionsForExam(viewingSubmissionsFor.id)}
                students={students}
                onClose={() => setViewingSubmissionsFor(null)} 
                onViewSubmissionDetail={onViewSubmissionDetail}
            />
        )}
    </div>
  );
};

export default ExamManagement;
