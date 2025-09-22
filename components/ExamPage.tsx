
import React, { useState, useEffect, useRef } from 'react';
import { User, Exam, Submission, AnswerSheetData } from '../types';
import PdfViewer from './PdfViewer';

// --- Props ---
interface ExamPageProps {
  user: User;
  exam: Exam;
  onFinishExam: (submission: Submission) => void;
}

// --- Helper Components ---
const ConfirmationModal = ({ onConfirm, onCancel }: { onConfirm: () => void, onCancel: () => void }) => {
    const cancelRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        cancelRef.current?.focus();
    }, []);

    return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-[100]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md mx-4">
        <h2 id="confirm-modal-title" className="text-xl font-bold mb-4 text-center text-primary">Xác nhận nộp bài</h2>
        <p className="text-center text-gray-600 mb-6">Bạn có chắc chắn muốn nộp bài không? Bạn sẽ không thể thay đổi câu trả lời sau khi nộp.</p>
        <div className="flex justify-center space-x-4">
          <button ref={cancelRef} onClick={onCancel} className="px-8 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors">Hủy</button>
          <button onClick={onConfirm} className="px-8 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">Nộp bài</button>
        </div>
      </div>
    </div>
    );
};


// --- Main Component ---
const ExamPage: React.FC<ExamPageProps> = ({ user, exam, onFinishExam }) => {
  const initialAnswers: AnswerSheetData = {
    part1: {},
    part2: Array.from({ length: 4 }, (_, i) => String(i + 19)).reduce((acc, qNum) => {
        acc[qNum] = { a: undefined, b: undefined, c: undefined, d: undefined };
        return acc;
    }, {} as { [key: string]: { a: undefined, b: undefined, c: undefined, d: undefined } }),
    part3: {}
  };
  
  const [answers, setAnswers] = useState<AnswerSheetData>(initialAnswers);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  
  const startTimeRef = useRef<number>(Date.now());
  const [elapsedTime, setElapsedTime] = useState(0);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  // --- Answer Handlers ---
  const handlePart1Change = (qNum: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      part1: { ...prev.part1, [qNum]: value }
    }));
  };

  const handlePart2Change = (qNum: string, subItem: 'a'|'b'|'c'|'d', value: boolean) => {
    setAnswers(prev => ({
      ...prev,
      part2: {
        ...prev.part2,
        [qNum]: {
          ...prev.part2[qNum],
          [subItem]: value
        }
      }
    }));
  };

  const handlePart3Change = (qNum: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      part3: { ...prev.part3, [qNum]: value }
    }));
  };

  // --- Submission Logic ---
  const calculateScore = () => {
    const { answerKey } = exam;
    let score = 0;
    let correctCount = 0;

    // Part 1
    for (let i = 1; i <= 18; i++) {
      const qNum = String(i);
      if (answers.part1[qNum] && answers.part1[qNum] === answerKey.part1[qNum]) {
        score += 0.25;
        correctCount++;
      }
    }

    // Part 2
    for (let i = 19; i <= 22; i++) {
      const qNum = String(i);
      const userSubAnswers = answers.part2[qNum];
      const correctSubAnswers = answerKey.part2[qNum];
      let subCorrectCount = 0;
      let isFullyCorrect = true;
      for (const subItem of ['a', 'b', 'c', 'd']) {
        if (userSubAnswers[subItem as 'a'|'b'|'c'|'d'] === correctSubAnswers[subItem]) {
          subCorrectCount++;
        } else {
          isFullyCorrect = false;
        }
      }
      if (isFullyCorrect) correctCount++;
      
      switch (subCorrectCount) {
        case 1: score += 0.1; break;
        case 2: score += 0.25; break;
        case 3: score += 0.5; break;
        case 4: score += 1.0; break;
        default: break;
      }
    }
    
    // Part 3
    for (let i = 23; i <= 28; i++) {
      const qNum = String(i);
      if (answers.part3[qNum] && answers.part3[qNum].trim() === answerKey.part3[qNum]) {
        score += 0.25;
        correctCount++;
      }
    }
    
    const incorrectCount = 28 - correctCount;
    return { score, correctCount, incorrectCount };
  }

  const handleConfirmSubmit = () => {
    const { score, correctCount, incorrectCount } = calculateScore();
    const durationInSeconds = elapsedTime;

    const submission: Submission = {
      id: `sub-${Date.now()}`,
      studentId: user.id!,
      examId: exam.id,
      score: score,
      totalQuestions: 28,
      correctCount: correctCount,
      incorrectCount: incorrectCount,
      answers: answers,
      submittedAt: new Date().toISOString(),
      durationInSeconds: durationInSeconds,
    };
    
    onFinishExam(submission);
    setShowConfirmModal(false);
  };
  
  // --- Render ---
  return (
    <div className="fixed inset-0 bg-light flex flex-col">
      {showConfirmModal && <ConfirmationModal onConfirm={handleConfirmSubmit} onCancel={() => setShowConfirmModal(false)} />}
      
      <div className="grid grid-cols-1 lg:grid-cols-2 h-full overflow-hidden">
        {/* PDF Viewer Column */}
        <div className="h-full overflow-hidden">
            <PdfViewer 
                pdfUrl={exam.pdfFileUrl} 
                lastPageToRender={exam.answerStartPage ? exam.answerStartPage - 1 : undefined} 
            />
        </div>

        {/* Answer Sheet Column */}
        <div className="h-full flex flex-col bg-white overflow-hidden">
            <div className="p-4 border-b shadow-md z-10 bg-white">
                <h1 className="text-xl font-bold text-gray-800 truncate">{exam.title}</h1>
                <div className="flex justify-between items-center mt-2">
                    <div className="text-lg font-mono font-semibold bg-gray-100 text-gray-800 px-3 py-1 rounded-md">
                        {formatTime(elapsedTime)}
                    </div>
                    <button
                        onClick={() => setShowConfirmModal(true)}
                        className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                    >
                        Nộp bài
                    </button>
                </div>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-8">
                {/* Part 1: Multiple Choice */}
                <section>
                    <h2 className="text-lg font-bold text-primary mb-3">Phần I: Trắc nghiệm (18 câu)</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {Array.from({ length: 18 }, (_, i) => i + 1).map(qNum => (
                            <div key={qNum} className="p-3 border rounded-lg">
                                <p className="font-bold text-gray-700 mb-2">Câu {qNum}</p>
                                <div className="flex space-x-2">
                                    {['A', 'B', 'C', 'D'].map(option => (
                                        <label key={option} className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer transition-colors ${answers.part1[String(qNum)] === option ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                                            <input type="radio" name={`q${qNum}`} value={option} className="sr-only" onChange={(e) => handlePart1Change(String(qNum), e.target.value)} />
                                            {option}
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
                
                {/* Part 2: True/False */}
                <section>
                    <h2 className="text-lg font-bold text-primary mb-3">Phần II: Đúng/Sai (4 câu)</h2>
                    <div className="space-y-4">
                        {Array.from({ length: 4 }, (_, i) => i + 19).map(qNum => (
                            <div key={qNum} className="p-3 border rounded-lg">
                                <p className="font-bold text-gray-700 mb-2">Câu {qNum}</p>
                                <div className="space-y-2">
                                    {['a', 'b', 'c', 'd'].map(subItem => (
                                        <div key={subItem} className="flex items-center justify-between pl-2">
                                            <span className="font-semibold text-gray-600">Ý {subItem}</span>
                                            <div className="flex space-x-2">
                                                <label className={`px-3 py-1 text-sm rounded-full cursor-pointer transition-colors ${answers.part2[String(qNum)][subItem as 'a'] === true ? 'bg-green-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
                                                    <input type="radio" name={`q${qNum}-${subItem}`} className="sr-only" onChange={() => handlePart2Change(String(qNum), subItem as 'a' | 'b' | 'c' | 'd', true)} />
                                                    Đúng
                                                </label>
                                                <label className={`px-3 py-1 text-sm rounded-full cursor-pointer transition-colors ${answers.part2[String(qNum)][subItem as 'a'] === false ? 'bg-red-500 text-white' : 'bg-gray-200 hover:bg-gray-300'}`}>
                                                    <input type="radio" name={`q${qNum}-${subItem}`} className="sr-only" onChange={() => handlePart2Change(String(qNum), subItem as 'a' | 'b' | 'c' | 'd', false)} />
                                                    Sai
                                                </label>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Part 3: Short Answer */}
                <section>
                    <h2 className="text-lg font-bold text-primary mb-3">Phần III: Trả lời ngắn (6 câu)</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Array.from({ length: 6 }, (_, i) => i + 23).map(qNum => (
                            <div key={qNum} className="flex items-center space-x-2">
                                <label htmlFor={`q${qNum}`} className="font-bold text-gray-700 w-20">Câu {qNum}:</label>
                                <input 
                                    type="text"
                                    id={`q${qNum}`}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                    value={answers.part3[String(qNum)] || ''}
                                    onChange={(e) => handlePart3Change(String(qNum), e.target.value)}
                                />
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPage;
