
// FIX: Created file content for SubmissionDetailModal.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Submission, Exam, User } from '../../types';
import CheckIcon from '../icons/CheckIcon';
import XIcon from '../icons/XIcon';
import LightbulbIcon from '../icons/LightbulbIcon';
import { getSubmissionAnalysis } from '../../services/geminiService';


interface SubmissionDetailModalProps {
  student: User;
  submission: Submission;
  exam: Exam;
  onClose: () => void;
}

const SubmissionDetailModal: React.FC<SubmissionDetailModalProps> = ({ student, submission, exam, onClose }) => {
    const { answers, score, correctCount, incorrectCount, durationInSeconds } = submission;
    const { answerKey } = exam;
    
    const [analysis, setAnalysis] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const closeButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        closeButtonRef.current?.focus();
    }, []);

    const handleGenerateAnalysis = async () => {
        setIsAnalyzing(true);
        setAnalysis('');
        try {
            const result = await getSubmissionAnalysis(submission, student, exam);
            setAnalysis(result);
        } catch (error) {
            console.error("Failed to generate AI analysis:", error);
            setAnalysis("Đã xảy ra lỗi khi tạo phân tích. Vui lòng thử lại.");
        }
        setIsAnalyzing(false);
    };

    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes} phút ${seconds} giây`;
    };
    
    const checkPart2Correctness = (userAnswer: boolean | undefined, correctAnswer: boolean): 'correct' | 'incorrect' | 'unanswered' => {
        if (userAnswer === undefined) return 'unanswered';
        return userAnswer === correctAnswer ? 'correct' : 'incorrect';
    };

    return (
        <div
          className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submission-detail-title"
        >
            <div className="bg-white p-6 sm:p-8 rounded-lg shadow-2xl w-full max-w-4xl mx-auto relative max-h-[90vh] flex flex-col">
                <button ref={closeButtonRef} onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 z-10">
                    <XIcon className="h-6 w-6"/>
                </button>

                {/* Header */}
                <div className="mb-4 text-center border-b pb-4">
                    <h2 id="submission-detail-title" className="text-2xl font-bold text-primary">Bài làm chi tiết</h2>
                    <p className="text-lg font-semibold text-gray-700 mt-1">{student.name} ({student.grade})</p>
                    <p className="text-sm text-gray-500">{exam.title}</p>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center mb-4 text-sm">
                    <div><span className="font-semibold">Điểm:</span> <span className="font-bold text-blue-600">{score.toFixed(2)}/10</span></div>
                    <div><span className="font-semibold">Đúng:</span> <span className="font-bold text-green-600">{correctCount}</span></div>
                    <div><span className="font-semibold">Sai:</span> <span className="font-bold text-red-600">{incorrectCount}</span></div>
                    <div><span className="font-semibold">Thời gian:</span> <span className="font-bold">{formatTime(durationInSeconds)}</span></div>
                </div>

                {/* Detailed Answers */}
                <div className="flex-grow overflow-y-auto space-y-6 pr-4 -mr-4">
                    {/* Part 1 Review */}
                    <section>
                        <h3 className="text-lg font-bold text-primary mb-2">Phần I: Trắc nghiệm</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                            {Array.from({ length: 18 }, (_, i) => String(i + 1)).map(qNum => {
                                const userAnswer = answers.part1[qNum];
                                const correctAnswer = answerKey.part1[qNum];
                                const isCorrect = userAnswer === correctAnswer;
                                return (
                                    <div key={qNum} className={`p-2 border rounded-lg ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                                        <p className="font-bold text-gray-700">Câu {qNum}</p>
                                        <p className="text-sm">Chọn: {userAnswer || '--'}</p>
                                        {!isCorrect && <p className="text-sm font-semibold">Đúng: {correctAnswer}</p>}
                                    </div>
                                );
                            })}
                        </div>
                    </section>

                    {/* Part 2 Review */}
                    <section>
                        <h3 className="text-lg font-bold text-primary mb-2">Phần II: Đúng/Sai</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Array.from({ length: 4 }, (_, i) => String(i + 19)).map(qNum => (
                                <div key={qNum} className="p-3 border rounded-lg">
                                    <p className="font-bold text-gray-700 mb-2">Câu {qNum}</p>
                                    <div className="space-y-1.5 text-sm">
                                        {(['a', 'b', 'c', 'd'] as const).map(subItem => {
                                            const userAnswer = answers.part2[qNum]?.[subItem];
                                            const correctAnswer = answerKey.part2[qNum]?.[subItem];
                                            const isCorrect = checkPart2Correctness(userAnswer, correctAnswer) === 'correct';
                                            const userAnswerText = userAnswer === undefined ? 'N/A' : (userAnswer ? 'Đúng' : 'Sai');
                                            const correctAnswerText = correctAnswer ? 'Đúng' : 'Sai';
                                            return (
                                                <div key={subItem} className="flex items-center justify-between">
                                                    <span className="font-semibold text-gray-600">Ý {subItem}: {userAnswerText}</span>
                                                    {isCorrect ? <CheckIcon className="h-4 w-4 text-green-500" /> : <span className="text-red-600 font-semibold">({correctAnswerText})</span>}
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
                         <h3 className="text-lg font-bold text-primary mb-2">Phần III: Trả lời ngắn</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {Array.from({ length: 6 }, (_, i) => String(i + 23)).map(qNum => {
                                const userAnswer = answers.part3[qNum] || '';
                                const correctAnswer = answerKey.part3[qNum];
                                const isCorrect = userAnswer.trim() === correctAnswer.trim();
                                return (
                                    <div key={qNum} className={`flex items-center space-x-2 p-2 border rounded-lg ${isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
                                        <label className="font-bold text-gray-700">Câu {qNum}:</label>
                                        <div className="flex-grow text-sm">
                                            <span>Trả lời: <span className="font-mono">{userAnswer || 'N/A'}</span></span>
                                            {!isCorrect && <span className="block font-semibold">Đúng: <span className="font-mono">{correctAnswer}</span></span>}
                                        </div>
                                    </div>
                                )
                            })}
                         </div>
                    </section>

                    {/* AI Analysis Section */}
                    <section className="border-t pt-4 mt-4">
                        <div className="flex items-center mb-3">
                            <LightbulbIcon className="h-6 w-6 text-yellow-500 mr-2" />
                            <h3 className="text-lg font-bold text-gray-700">Phân Tích AI</h3>
                        </div>
                        {isAnalyzing ? (
                            <div className="text-center p-4">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                                <p className="mt-2 text-sm font-semibold text-gray-600">AI đang phân tích bài làm...</p>
                            </div>
                        ) : analysis ? (
                            <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap p-4 bg-gray-50 rounded-lg border">{analysis}</div>
                        ) : (
                            <div className="text-center">
                                <p className="text-gray-600 text-sm mb-4">Nhận phân tích chi tiết về điểm mạnh, điểm yếu, và gợi ý cải thiện cho học sinh này.</p>
                                <button
                                    onClick={handleGenerateAnalysis}
                                    className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                                >
                                    Tạo Phân Tích
                                </button>
                            </div>
                        )}
                    </section>

                </div>
                
                {/* Close Button */}
                <div className="mt-6 text-center border-t pt-4">
                    <button onClick={onClose} className="bg-gray-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SubmissionDetailModal;
