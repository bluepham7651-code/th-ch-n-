// FIX: Implemented the main App component with localStorage persistence.
import React, { useEffect } from 'react';
import { User, Role, StudentAccount, Exam, Submission, Question } from './types';
import LoginModal from './components/LoginModal';
import StudentApp from './components/StudentApp';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import { STUDENT_ACCOUNTS, EXAMS, SUBMISSIONS, QUESTIONS_DB } from './data';
import { useLocalStorage } from './hooks/useLocalStorage';
import { LOCAL_STORAGE_KEYS } from './constants';
import './index.css';

const App: React.FC = () => {
  // Add global CSS animation styles once
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .animate-fade-in {
        animation: fade-in 0.5s ease-out forwards;
      }
      @keyframes pulse-fast {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.5; transform: scale(0.9); }
      }
      .animate-pulse-fast {
        animation: pulse-fast 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);


  const [user, setUser] = useLocalStorage<User | null>('physicsPro_user', null);
  const [studentAccounts, setStudentAccounts] = useLocalStorage<StudentAccount[]>(LOCAL_STORAGE_KEYS.STUDENT_ACCOUNTS, STUDENT_ACCOUNTS);
  const [exams, setExams] = useLocalStorage<Exam[]>(LOCAL_STORAGE_KEYS.EXAMS, EXAMS);
  const [submissions, setSubmissions] = useLocalStorage<Submission[]>(LOCAL_STORAGE_KEYS.SUBMISSIONS, SUBMISSIONS);
  const [questions, setQuestions] = useLocalStorage<Question[]>(LOCAL_STORAGE_KEYS.QUESTIONS, QUESTIONS_DB);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleRegister = (newUser: User) => {
    const nameParts = newUser.name.trim().split(' ');
    const lastName = nameParts[nameParts.length - 1].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const username = `${lastName}_${Math.floor(Math.random() * 1000)}`;
    const password = Math.random().toString(36).substring(2, 8);
    
    const newAccount: StudentAccount = {
      ...newUser,
      username,
      password,
    };
    setStudentAccounts(prev => [...prev, newAccount]);
    
    setTimeout(() => {
        setUser(newAccount);
    }, 2000); 
    return { username, password };
  };

  const handleAddExam = (exam: Exam) => {
    setExams(prev => [...prev, exam]);
  };
  
  const handleDeleteExam = (examId: string) => {
    setExams(prev => prev.filter(e => e.id !== examId));
    setSubmissions(prev => prev.filter(s => s.examId !== examId));
  };

  const handleAddSubmission = (submission: Submission) => {
    setSubmissions(prev => [...prev, submission]);
  };

  const handleAddQuestions = (newQuestions: Question[]) => {
    // Filter out potential duplicates based on ID
    const existingIds = new Set(questions.map(q => q.id));
    const uniqueNewQuestions = newQuestions.filter(q => !existingIds.has(q.id));
    setQuestions(prev => [...prev, ...uniqueNewQuestions]);
  };

  if (!user) {
    return <LoginModal onLogin={handleLogin} onRegister={handleRegister} studentAccounts={studentAccounts} />;
  }

  if (user.role === Role.STUDENT) {
    return <StudentApp 
      user={user} 
      onLogout={handleLogout} 
      exams={exams}
      submissions={submissions.filter(s => s.studentId === user.id)}
      questions={questions}
      onAddSubmission={handleAddSubmission}
    />;
  }

  if (user.role === Role.TEACHER) {
    return <TeacherDashboard 
      user={user} 
      onLogout={handleLogout}
      exams={exams}
      submissions={submissions}
      students={studentAccounts}
      questions={questions}
      onAddExam={handleAddExam}
      // FIX: Correctly pass the handleDeleteExam function to the onDeleteExam prop.
      onDeleteExam={handleDeleteExam}
      onAddQuestions={handleAddQuestions}
    />;
  }

  return <div>Error: Unknown user role.</div>;
};

export default App;