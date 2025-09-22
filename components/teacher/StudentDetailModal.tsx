
import React, { useMemo, useEffect, useRef } from 'react';
import { User, Submission, Exam } from '../../types';
import XIcon from '../icons/XIcon';

interface StudentDetailModalProps {
  student: User;
  submissions: Submission[];
  exams: Exam[];
  onClose: () => void;
  onViewSubmissionDetail: (submission: Submission) => void;
}

const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ student, submissions, exams, onClose, onViewSubmissionDetail }) => {
  const studentSubmissions = useMemo(() => {
    return submissions
      .filter(sub => sub.studentId === student.id)
      .map(sub => ({
        ...sub,
        examTitle: exams.find(ex => ex.id === sub.examId)?.title || 'Đề không xác định',
      }))
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }, [student, submissions, exams]);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const handleViewDetailsClick = (submission: Submission) => {
    onViewSubmissionDetail(submission);
    onClose(); // Close the current modal
  };

  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
    >
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-2xl w-full max-w-4xl mx-auto relative max-h-[90vh] flex flex-col">
        <button ref={closeButtonRef} onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10">
          <XIcon className="h-6 w-6" />
        </button>
        <div className="mb-4 text-center">
          <h2 id="student-detail-title" className="text-2xl font-bold text-primary">Lịch sử làm bài</h2>
          <p className="text-lg font-semibold text-gray-700 mt-1">{student.name}</p>
          <p className="text-sm text-gray-500">{student.grade} - {student.school}</p>
        </div>
        <div className="overflow-y-auto flex-grow">
          {studentSubmissions.length > 0 ? (
            <table className="w-full text-left">
              <thead className="border-b-2 border-gray-200 sticky top-0 bg-white">
                <tr>
                  <th className="py-3 px-4 font-semibold text-gray-600">Tên đề thi</th>
                  <th className="py-3 px-4 font-semibold text-gray-600 text-center">Điểm số</th>
                  <th className="py-3 px-4 font-semibold text-gray-600">Thời gian nộp</th>
                  <th className="py-3 px-4 font-semibold text-gray-600 text-center">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {studentSubmissions.map((sub) => (
                  <tr key={sub.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-800">{sub.examTitle}</td>
                    <td className="py-3 px-4 text-center font-bold text-primary">
                      {sub.score.toFixed(2)}/10
                    </td>
                    <td className="py-3 px-4 text-gray-600">{new Date(sub.submittedAt).toLocaleString('vi-VN')}</td>
                    <td className="py-3 px-4 text-center">
                       <button 
                        onClick={() => handleViewDetailsClick(sub)}
                        className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full hover:bg-green-200"
                      >
                        Xem chi tiết
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Học sinh này chưa nộp bài thi nào.</p>
            </div>
          )}
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={onClose}
            className="bg-gray-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailModal;
