

import React, { useState, useMemo, useEffect } from 'react';
import { Question, User } from '../types';
import { Chapter } from '../constants';
import QuestionCard from './QuestionCard';

interface PracticePageProps {
  user: User;
  chapter: Chapter;
  questions: Question[];
  onGoBack: () => void;
}

const PRACTICE_SESSION_SIZE = 5;

const PracticePage: React.FC<PracticePageProps> = ({ user, chapter, questions, onGoBack }) => {
  const storageKey = `physicsPro_practice_session_${user.id}_${chapter}`;

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: string]: string }>({});
  const [isLoading, setIsLoading] = useState(true);

  const allChapterQuestions = useMemo(() => questions.filter(q => q.chuong === chapter), [questions, chapter]);

  const startNewSession = () => {
    const shuffled = [...allChapterQuestions].sort(() => 0.5 - Math.random());
    const newSessionQuestions = shuffled.slice(0, Math.min(PRACTICE_SESSION_SIZE, shuffled.length));
    
    setSessionQuestions(newSessionQuestions);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsLoading(false);
    // Clear old session from storage
    localStorage.removeItem(storageKey);
  };

  useEffect(() => {
    if (allChapterQuestions.length === 0) {
      setIsLoading(false);
      return;
    }
    try {
      const savedProgressRaw = localStorage.getItem(storageKey);
      if (savedProgressRaw) {
        const savedProgress = JSON.parse(savedProgressRaw);
        if (savedProgress.questionIds && Array.isArray(savedProgress.questionIds) && savedProgress.questionIds.length > 0) {
          const restoredQuestions = savedProgress.questionIds
            .map((id: string) => allChapterQuestions.find(q => q.id === id))
            .filter((q: Question | undefined): q is Question => q !== undefined);
          
          if (restoredQuestions.length > 0) {
            setSessionQuestions(restoredQuestions);
            setCurrentQuestionIndex(savedProgress.currentQuestionIndex || 0);
            setAnswers(savedProgress.answers || {});
            setIsLoading(false);
            return;
          }
        }
      }
      startNewSession();
    } catch (error) {
      console.error("Failed to load or parse practice session:", error);
      startNewSession();
    }
  }, [allChapterQuestions, storageKey]);

  useEffect(() => {
    if (isLoading || sessionQuestions.length === 0) return;
    try {
      const progress = {
        questionIds: sessionQuestions.map(q => q.id),
        currentQuestionIndex,
        answers,
      };
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch (error) {
      console.error("Failed to save practice session:", error);
    }
  }, [currentQuestionIndex, answers, sessionQuestions, storageKey, isLoading]);

  const handleAnswerSelect = (questionId: string, optionKey: string) => {
    if (answers[questionId]) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionKey }));
  };

  const goToNext = () => setCurrentQuestionIndex(prev => Math.min(prev + 1, sessionQuestions.length - 1));
  const goToPrev = () => setCurrentQuestionIndex(prev => Math.max(prev - 1, 0));

  if (isLoading) {
    return (
      <div className="container mx-auto p-8 text-center">
        <p className="text-gray-600">Đang chuẩn bị câu hỏi...</p>
      </div>
    );
  }

  if (allChapterQuestions.length === 0) {
    return (
      <div className="container mx-auto p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Luyện tập: {chapter}</h1>
        <p className="text-gray-600">Chưa có câu hỏi nào cho chương này.</p>
        <button onClick={onGoBack} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg">
          Quay lại
        </button>
      </div>
    );
  }
  
  const currentQuestion = sessionQuestions[currentQuestionIndex];
  
  if (!currentQuestion) {
      return (
         <div className="container mx-auto p-8 text-center">
            <p className="text-gray-600">Không có câu hỏi nào trong phiên này. Bắt đầu một phiên mới.</p>
             <button onClick={startNewSession} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg">
                Bắt đầu phiên mới
            </button>
        </div>
      )
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <button onClick={onGoBack} className="text-primary hover:underline font-medium mb-4">
          &larr; Quay lại
        </button>

        <h1 className="text-3xl font-bold text-center text-dark mb-6">Luyện tập: {chapter}</h1>
        
        <QuestionCard 
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={sessionQuestions.length}
          selectedAnswer={answers[currentQuestion.id] || null}
          onAnswerSelect={(optionKey) => handleAnswerSelect(currentQuestion.id, optionKey)}
        />

        <div className="flex justify-between mt-8">
          <button 
            onClick={goToPrev} 
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Câu trước
          </button>
          <button 
            onClick={goToNext}
            disabled={currentQuestionIndex === sessionQuestions.length - 1}
            className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Câu tiếp theo
          </button>
        </div>

        <div className="text-center mt-8 pt-6 border-t">
            <button
                onClick={startNewSession}
                className="px-5 py-2.5 text-sm font-medium text-primary bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
            >
                Làm bộ câu hỏi khác
            </button>
        </div>
      </div>
    </div>
  );
};

export default PracticePage;