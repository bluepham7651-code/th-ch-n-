
import React, { useState, useMemo } from 'react';
import { User, Submission, Exam } from '../../types';
import StudentDetailModal from './StudentDetailModal';

const StudentProgress: React.FC<{ students: User[], submissions: Submission[], exams: Exam[], onViewSubmission: (submission: Submission) => void; }> = ({ students, submissions, exams, onViewSubmission }) => {
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [viewingStudent, setViewingStudent] = useState<User | null>(null);

  const classes = useMemo(() => {
    const classSet = new Set(students.map(s => s.grade));
    return Array.from(classSet).filter(Boolean) as string[];
  }, [students]);

  const formatDuration = (totalSeconds: number) => {
    if (isNaN(totalSeconds) || totalSeconds === 0) return 'N/A';
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.round(totalSeconds % 60);
    return `${minutes}p ${seconds}s`;
  };

  const studentData = useMemo(() => {
    return students
      .filter(student => student.role === 'student')
      .map(student => {
        const studentSubmissions = submissions.filter(s => s.studentId === student.id);
        const submissionCount = studentSubmissions.length;

        if (submissionCount === 0) {
          return {
            ...student,
            averageScore: 0,
            submissionCount: 0,
            avgCorrect: 0,
            avgIncorrect: 0,
            avgDuration: 0,
          };
        }

        const totalScore = studentSubmissions.reduce((acc, sub) => acc + sub.score, 0);
        const totalCorrect = studentSubmissions.reduce((acc, sub) => acc + (sub.correctCount || 0), 0);
        const totalIncorrect = studentSubmissions.reduce((acc, sub) => acc + (sub.incorrectCount || 0), 0);
        const totalDuration = studentSubmissions.reduce((acc, sub) => acc + sub.durationInSeconds, 0);

        return {
          ...student,
          averageScore: totalScore / submissionCount,
          submissionCount,
          avgCorrect: totalCorrect / submissionCount,
          avgIncorrect: totalIncorrect / submissionCount,
          avgDuration: totalDuration / submissionCount,
        };
      });
  }, [students, submissions]);

  const filteredStudents = useMemo(() => {
    if (selectedClass === 'all') {
      return studentData;
    }
    return studentData.filter(s => s.grade === selectedClass);
  }, [selectedClass, studentData]);

  return (
    <div>
        <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-800">Tiến độ Học sinh</h1>
            <div className="flex items-center space-x-2">
                <label htmlFor="class-filter" className="text-sm font-medium text-gray-700">Lọc theo lớp:</label>
                <select 
                    id="class-filter"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary text-sm"
                >
                    <option value="all">Tất cả các lớp</option>
                    {classes.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="border-b-2 border-gray-200">
                <tr>
                    <th className="py-3 px-4 font-semibold text-gray-600">Tên học sinh</th>
                    <th className="py-3 px-4 font-semibold text-gray-600">Lớp</th>
                    <th className="py-3 px-4 font-semibold text-gray-600 text-center">Số bài nộp</th>
                    <th className="py-3 px-4 font-semibold text-gray-600 text-center">Đúng/Sai (TB)</th>
                    <th className="py-3 px-4 font-semibold text-gray-600 text-center">Thời gian (TB)</th>
                    <th className="py-3 px-4 font-semibold text-gray-600 text-center">Điểm (TB)</th>
                    <th className="py-3 px-4 font-semibold text-gray-600 text-center">Hành động</th>
                </tr>
                </thead>
                <tbody>
                {filteredStudents.length > 0 ? filteredStudents.map((student) => (
                    <tr 
                        key={student.id} 
                        className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                    >
                        <td className="py-3 px-4 font-medium text-gray-800">{student.name}</td>
                        <td className="py-3 px-4 text-gray-600">{student.grade}</td>
                        <td className="py-3 px-4 font-medium text-gray-800 text-center">{student.submissionCount}</td>
                        <td className="py-3 px-4 text-gray-800 text-center">
                           <span className="font-semibold text-green-600">{student.avgCorrect.toFixed(1)}</span> / <span className="font-semibold text-red-600">{student.avgIncorrect.toFixed(1)}</span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-center">{formatDuration(student.avgDuration)}</td>
                        <td className="py-3 px-4 font-bold text-primary text-center">{student.averageScore.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center">
                           <button
                                onClick={() => setViewingStudent(student)}
                                disabled={student.submissionCount === 0}
                                className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Xem chi tiết
                            </button>
                        </td>
                    </tr>
                )) : (
                    <tr>
                        <td colSpan={7} className="text-center py-8 text-gray-500">Chưa có dữ liệu học sinh cho lớp này.</td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
        </div>
        {viewingStudent && (
            <StudentDetailModal
                student={viewingStudent}
                submissions={submissions}
                exams={exams}
                onClose={() => setViewingStudent(null)}
                onViewSubmissionDetail={onViewSubmission}
            />
        )}
    </div>
  );
};

export default StudentProgress;
