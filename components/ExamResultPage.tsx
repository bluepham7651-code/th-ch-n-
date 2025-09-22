// FIX: Created file content for ExamResultPage.tsx
import React from 'react';
import { Submission, Exam } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';

interface ExamResultPageProps {
  submission: Submission;
  exam: Exam;
  onGoBackHome: () => void;
}

const ExamResultPage: React.FC<ExamResultPageProps> = ({ submission, exam, onGoBackHome }) => {
    const { answers, score, correctCount, incorrectCount, durationInSeconds } = submission;
    const { answerKey } = exam;
    
    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes} phút ${seconds} giây`;
    };

    const ResultPill: React.FC<{ label: string; value: string | number; colorClass: string }> = ({ label, value, colorClass }) => (
        <div className={`p-4 rounded-lg text-center ${colorClass}`}>
            <p className="text-sm font-medium opacity-80">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
        </div>
    );
    
    const checkPart2Correctness = (userAnswer: boolean | undefined, correctAnswer: boolean): 'correct' | 'incorrect' | 'unanswered' => {
        if (userAnswer === undefined) return 'unanswered';
        return userAnswer === correctAnswer ? 'correct' : 'incorrect';
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <button onClick={onGoBackHome} className="text-primary hover:underline font-medium mb-4">
                    &larr; Quay lại trang chủ
                </button>

                <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg mb-8">
                    <h1 className="text-3xl font-bold text-center text-dark mb-2">Kết quả bài thi</h1>
                    <p className="text-center text-gray-600 mb-6 font-semibold">{exam.title}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <ResultPill label="Điểm số" value={`${score.toFixed(2)}/10`} colorClass="bg-blue-100 text-blue-800" />
                        <ResultPill label="Số câu đúng" value={correctCount} colorClass="bg-green-100 text-green-800" />
                        <ResultPill label="Số câu sai" value={incorrectCount} colorClass="bg-red-100 text-red-800" />
                        <ResultPill label="Thời gian" value={formatTime(durationInSeconds)} colorClass="bg-yellow-100 text-yellow-800" />
                    </div>
                </div>

                <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">Xem lại bài làm</h2>
                    
                    {/* Part 1 Review */}
                    <section className="mb-8">
                        <h3 className="text-lg font-bold text-primary mb-3">Phần I: Trắc nghiệm</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {Array.from({ length: 18 }, (_, i) => String(i + 1)).map(qNum => {
                                const userAnswer = answers.part1[qNum];
                                const correctAnswer = answerKey.part1[qNum];
                                const isCorrect = userAnswer === correctAnswer;
                                return (
                                    <div key={qNum} className="p-3 border rounded-lg text-center">
                                        <p className="font-bold text-gray-700 mb-1">Câu {qNum}</p>
                                        <p className="text-sm">Đáp án: {userAnswer || '--'}</p>
                                        <p className={`text-sm font-bold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                            {isCorrect ? `Đúng (${correctAnswer})` : `Sai (Đúng: ${correctAnswer})`}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Part 2 Review */}
                    <section className="mb-8">
                        <h3 className="text-lg font-bold text-primary mb-3">Phần II: Đúng/Sai</h3>
                        <div className="space-y-4">
                            {Array.from({ length: 4 }, (_, i) => String(i + 19)).map(qNum => (
                                <div key={qNum} className="p-3 border rounded-lg">
                                    <p className="font-bold text-gray-700 mb-2">Câu {qNum}</p>
                                    <div className="space-y-2">
                                        {(['a', 'b', 'c', 'd'] as const).map(subItem => {
                                            const userAnswer = answers.part2[qNum]?.[subItem];
                                            const correctAnswer = answerKey.part2[qNum]?.[subItem];
                                            const correctness = checkPart2Correctness(userAnswer, correctAnswer);
                                            return (
                                                <div key={subItem} className="flex items-center justify-between pl-2">
                                                    <span className="font-semibold text-gray-600">Ý {subItem}</span>
                                                    <div className="flex items-center space-x-2">
                                                        <span className="text-sm">Bạn chọn: {userAnswer === undefined ? 'Chưa trả lời' : (userAnswer ? 'Đúng' : 'Sai')}</span>
                                                        {correctness === 'correct' && <CheckIcon className="h-5 w-5 text-green-500" />}
                                                        {correctness === 'incorrect' && <XIcon className="h-5 w-5 text-red-500" />}
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                    
                    {/* Part 3 Review */}
                    <section>
                         <h3 className="text-lg font-bold text-primary mb-3">Phần III: Trả lời ngắn</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Array.from({ length: 6 }, (_, i) => String(i + 23)).map(qNum => {
                                const userAnswer = answers.part3[qNum] || '';
                                const correctAnswer = answerKey.part3[qNum];
                                const isCorrect = userAnswer.trim() === correctAnswer.trim();
                                return (
                                    <div key={qNum} className="flex items-center space-x-2 p-2 border rounded-lg">
                                        <label className="font-bold text-gray-700 w-20">Câu {qNum}:</label>
                                        <div className="flex-grow">
                                            <p className="text-sm">Bạn trả lời: <span className="font-mono">{userAnswer || 'N/A'}</span></p>
                                            <p className={`text-sm font-semibold ${isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                                                Đáp án đúng: <span className="font-mono">{correctAnswer}</span>
                                            </p>
                                        </div>
                                         {isCorrect ? <CheckIcon className="h-5 w-5 text-green-500 flex-shrink-0" /> : <XIcon className="h-5 w-5 text-red-500 flex-shrink-0" />}
                                    </div>
                                )
                            })}
                         </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ExamResultPage;