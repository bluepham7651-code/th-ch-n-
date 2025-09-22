import React, { useState } from 'react';
import { Exam, Submission, User } from '../../types';
import UsersIcon from '../icons/UsersIcon';
import BookOpenIcon from '../icons/BookOpenIcon';
import ChartBarIcon from '../icons/ChartBarIcon';
import DashboardIcon from '../icons/DashboardIcon';
import LightbulbIcon from '../icons/LightbulbIcon';
import { getTeacherDashboardAnalysis } from '../../services/geminiService';


const StatCard = ({ title, value, icon, color }: { title: string, value: string | number, icon: React.ReactNode, color: string }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg border-l-4" style={{borderColor: color}}>
        <div className="flex items-center">
            <div className={`p-3 rounded-full mr-4`} style={{backgroundColor: `${color}20`}}>
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    </div>
);


const Overview: React.FC<{exams: Exam[], submissions: Submission[], students: User[]}> = ({exams, submissions, students}) => {
    const classCount = new Set(students.map(s => s.grade)).size;
    const [analysis, setAnalysis] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleGenerateAnalysis = async () => {
        setIsAnalyzing(true);
        const result = await getTeacherDashboardAnalysis(submissions, students, exams);
        setAnalysis(result);
        setIsAnalyzing(false);
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Tổng quan</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Tổng số học sinh" value={students.length} icon={<UsersIcon className="h-6 w-6 text-blue-500"/>} color="#3B82F6" />
                <StatCard title="Tổng số lớp học" value={classCount} icon={<DashboardIcon className="h-6 w-6 text-green-500"/>} color="#22C55E" />
                <StatCard title="Đề thi đã tạo" value={exams.length} icon={<BookOpenIcon className="h-6 w-6 text-yellow-500"/>} color="#FBBF24" />
                <StatCard title="Lượt làm bài" value={submissions.length} icon={<ChartBarIcon className="h-6 w-6 text-red-500"/>} color="#EF4444" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-gray-700 mb-4">Hoạt động gần đây</h2>
                    {submissions.length > 0 ? (
                        <ul className="space-y-4">
                            {[...submissions].reverse().slice(0, 5).map(sub => {
                                const student = students.find(s => s.id === sub.studentId);
                                const exam = exams.find(e => e.id === sub.examId);
                                if (!student || !exam) return null;

                                return (
                                    <li key={sub.id} className="flex items-center space-x-3">
                                        <div className="bg-green-100 p-2 rounded-full"><UsersIcon className="h-5 w-5 text-green-600"/></div>
                                        <p className="text-gray-600 text-sm">
                                            <span className="font-semibold text-gray-800">{student.name}</span> đã hoàn thành đề <span className="font-semibold text-primary">{exam.title}</span> với điểm số {sub.score.toFixed(2)}/10.
                                        </p>
                                        <span className="text-xs text-gray-400 ml-auto">{new Date(sub.submittedAt).toLocaleTimeString('vi-VN')}</span>
                                    </li>
                                )
                            })}
                        </ul>
                    ) : (
                        <p className="text-center text-gray-500 py-4">Chưa có hoạt động nào.</p>
                    )}
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <div className="flex items-center mb-4">
                        <LightbulbIcon className="h-6 w-6 text-yellow-500 mr-2" />
                        <h2 className="text-xl font-bold text-gray-700">Phân tích & Hỗ trợ từ AI</h2>
                    </div>
                    {isAnalyzing ? (
                         <div className="text-center p-4">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                            <p className="mt-2 text-sm font-semibold text-gray-600">AI đang phân tích dữ liệu...</p>
                        </div>
                    ) : analysis ? (
                        <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{analysis}</div>
                    ) : (
                        <div className="text-center">
                            <p className="text-gray-600 text-sm mb-4">Nhận một bản tóm tắt nhanh về hiệu suất của lớp, điểm mạnh, điểm yếu và các gợi ý hành động từ trợ lý AI.</p>
                            <button
                                onClick={handleGenerateAnalysis}
                                disabled={submissions.length === 0}
                                className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {submissions.length > 0 ? 'Tạo phân tích tổng quan' : 'Cần có dữ liệu'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Overview;