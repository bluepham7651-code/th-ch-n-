import React, { useMemo } from 'react';
import { User, Submission } from '../../types';
import PieChart from './PieChart';

interface StatisticsProps {
  students: User[];
  submissions: Submission[];
}

const Statistics: React.FC<StatisticsProps> = ({ students, submissions }) => {
    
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
          };
        }
        const totalScore = studentSubmissions.reduce((acc, sub) => acc + sub.score, 0);
        return {
          ...student,
          averageScore: totalScore / submissionCount,
          submissionCount,
        };
      })
      .filter(s => s.submissionCount > 0);
  }, [students, submissions]);

  const topStudents = useMemo(() => {
    return [...studentData].sort((a, b) => b.averageScore - a.averageScore).slice(0, 5);
  }, [studentData]);

  const performanceDistribution = useMemo(() => {
    const distribution = {
      'Giỏi (8-10)': studentData.filter(s => s.averageScore >= 8).length,
      'Khá (6.5-8)': studentData.filter(s => s.averageScore >= 6.5 && s.averageScore < 8).length,
      'Trung bình (5-6.5)': studentData.filter(s => s.averageScore >= 5 && s.averageScore < 6.5).length,
      'Yếu (<5)': studentData.filter(s => s.averageScore < 5).length,
    };
    return [
      { label: 'Giỏi (8-10)', value: distribution['Giỏi (8-10)'], color: '#22C55E' },
      { label: 'Khá (6.5-8)', value: distribution['Khá (6.5-8)'], color: '#3B82F6' },
      { label: 'Trung bình (5-6.5)', value: distribution['Trung bình (5-6.5)'], color: '#FBBF24' },
      { label: 'Yếu (<5)', value: distribution['Yếu (<5)'], color: '#EF4444' },
    ].filter(item => item.value > 0);
  }, [studentData]);
  
  const getRankColor = (index: number) => {
    if (index === 0) return 'bg-yellow-400 text-white';
    if (index === 1) return 'bg-gray-400 text-white';
    if (index === 2) return 'bg-yellow-600 text-white';
    return 'bg-gray-200 text-gray-700';
  }

  return (
    <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Thống kê & Xếp hạng</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Performance Distribution */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-xl font-bold text-gray-700 mb-4">Phân bổ kết quả học tập</h2>
                {studentData.length > 0 ? (
                    <PieChart data={performanceDistribution} />
                ) : (
                    <p className="text-center text-gray-500 py-8">Chưa có đủ dữ liệu để tạo biểu đồ.</p>
                )}
            </div>
            
            {/* Leaderboard */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                 <h2 className="text-xl font-bold text-gray-700 mb-4">Bảng xếp hạng (Điểm trung bình)</h2>
                 {topStudents.length > 0 ? (
                    <ul className="space-y-3">
                        {topStudents.map((student, index) => (
                            <li key={student.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                                <span className={`w-8 h-8 flex items-center justify-center rounded-full font-bold text-sm mr-4 ${getRankColor(index)}`}>
                                    {index + 1}
                                </span>
                                <div className="flex-grow">
                                    <p className="font-semibold text-gray-800">{student.name}</p>
                                    <p className="text-xs text-gray-500">{student.grade}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary text-lg">{student.averageScore.toFixed(2)}</p>
                                    <p className="text-xs text-gray-500">{student.submissionCount} bài nộp</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                 ) : (
                    <p className="text-center text-gray-500 py-8">Chưa có học sinh nào nộp bài.</p>
                 )}
            </div>
        </div>
    </div>
  );
};

export default Statistics;
