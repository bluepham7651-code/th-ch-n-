

import React, { useState, useEffect } from 'react';
// FIX: Corrected import path for Chapter enum. It is defined in constants.ts and should be imported from there.
import { User, StudentPage, Exam, Submission, Question } from '../types';
import { Chapter } from '../constants';
import Header from './Header';
import HomePage from './HomePage';
import AiTutor from './AiTutor';
import ChapterContentPage from './ChapterContentPage';
import PracticePage from './PracticePage';
import ExamPage from './ExamPage';
import ExamResultPage from './ExamResultPage';

interface StudentAppProps {
  user: User;
  onLogout: () => void;
  exams: Exam[];
  submissions: Submission[];
  questions: Question[];
  onAddSubmission: (submission: Submission) => void;
}

const StudentApp: React.FC<StudentAppProps> = ({ user, onLogout, exams, submissions, questions, onAddSubmission }) => {
  const [currentPage, setCurrentPage] = useState<StudentPage>('home');
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [lastSubmission, setLastSubmission] = useState<Submission | null>(null);
  const [aiTutorInitialPrompt, setAiTutorInitialPrompt] = useState<string>('');

  const goHome = () => {
    setCurrentPage('home');
    setSelectedChapter(null);
    setSelectedExam(null);
    setLastSubmission(null);
    setAiTutorInitialPrompt('');
  };

  // FIX: Moved state validation and navigation logic into a useEffect to prevent infinite render loops.
  useEffect(() => {
    const isInvalidState =
      (currentPage === 'chapter' && !selectedChapter) ||
      (currentPage === 'practice' && !selectedChapter) ||
      (currentPage === 'exam' && !selectedExam) ||
      (currentPage === 'exam_result' && !lastSubmission);

    if (isInvalidState) {
      goHome();
    }
  }, [currentPage, selectedChapter, selectedExam, lastSubmission]);

  const handleNavigate = (page: 'home' | 'tutor') => {
    setCurrentPage(page);
  };

  const handleSelectChapter = (chapter: Chapter) => {
    setSelectedChapter(chapter);
    setCurrentPage('chapter');
  };

  const handleStartPractice = () => {
    setCurrentPage('practice');
  }

  const handleStartExam = (exam: Exam) => {
    setSelectedExam(exam);
    setCurrentPage('exam');
  };
  
  const handleFinishExam = (submission: Submission) => {
    onAddSubmission(submission);
    setLastSubmission(submission);
    setSelectedExam(null);
    setCurrentPage('exam_result');
  };

  const handleViewResult = (submission: Submission) => {
    setLastSubmission(submission);
    setCurrentPage('exam_result');
  };

  const handleDiscussWithAi = (prompt: string) => {
    setAiTutorInitialPrompt(`Hãy giải thích câu hỏi này giúp tôi: "${prompt}"`);
    setCurrentPage('tutor');
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage user={user} exams={exams} submissions={submissions} onNavigate={handleNavigate} onSelectChapter={handleSelectChapter} onStartExam={handleStartExam} onViewResult={handleViewResult} />;
      case 'tutor':
        return <AiTutor onGoBack={goHome} initialPrompt={aiTutorInitialPrompt} />;
      case 'chapter':
        if (selectedChapter) {
          return <ChapterContentPage chapter={selectedChapter} onGoBack={goHome} onStartPractice={handleStartPractice} onDiscussWithAi={handleDiscussWithAi} />;
        }
        return null; // The useEffect will handle redirecting home
      case 'practice':
        if (selectedChapter) {
            return <PracticePage user={user} chapter={selectedChapter} questions={questions} onGoBack={() => setCurrentPage('chapter')} />;
        }
        return null; // The useEffect will handle redirecting home
      case 'exam':
        if(selectedExam) {
            return <ExamPage user={user} exam={selectedExam} onFinishExam={handleFinishExam} />;
        }
        return null; // The useEffect will handle redirecting home
      case 'exam_result':
        const lastExam = exams.find(e => e.id === lastSubmission?.examId);
        if(lastSubmission && lastExam) {
            return <ExamResultPage submission={lastSubmission} exam={lastExam} onGoBackHome={goHome} />
        }
        return null; // The useEffect will handle redirecting home
      default:
        // This case should ideally not be hit if navigation is controlled,
        // but as a fallback, we can render the HomePage.
        // The useEffect will correct the state on the next render.
        return <HomePage user={user} exams={exams} submissions={submissions} onNavigate={handleNavigate} onSelectChapter={handleSelectChapter} onStartExam={handleStartExam} onViewResult={handleViewResult} />;
    }
  }

  return (
    <div className="bg-light min-h-screen">
      <Header user={user} onNavigate={handleNavigate} onLogout={onLogout} currentPage={currentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
};

export default StudentApp;