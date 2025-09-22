// FIX: Implemented the TeacherDashboard component.
import React, { useState } from 'react';
import { User, TeacherDashboardPage, Exam, Submission, Question, StudentAccount } from '../../types';
import TeacherSidebar from './TeacherSidebar';
import TeacherHeader from './TeacherHeader';
import Overview from './Overview';
import ExamManagement from './ExamManagement';
import StudentProgress from './StudentProgress';
import Statistics from './Statistics';
import SubmissionDetailModal from './SubmissionDetailModal';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
  exams: Exam[];
  submissions: Submission[];
  students: StudentAccount[];
  questions: Question[];
  onAddExam: (exam: Exam) => void;
  onDeleteExam: (examId: string) => void;
  onAddQuestions: (questions: Question[]) => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ 
    user, 
    onLogout, 
    exams, 
    submissions, 
    students,
    questions,
    onAddExam,
    onDeleteExam,
    onAddQuestions
}) => {
  const [currentPage, setCurrentPage] = useState<TeacherDashboardPage>('overview');
  const [viewingSubmission, setViewingSubmission] = useState<Submission | null>(null);

  const studentUsers: User[] = students.filter(s => s.role === 'student');

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview exams={exams} submissions={submissions} students={studentUsers} />;
      case 'exams':
        return <ExamManagement 
            exams={exams} 
            submissions={submissions} 
            students={studentUsers} 
            questions={questions}
            onAddExam={onAddExam} 
            onDeleteExam={onDeleteExam}
            onViewSubmissionDetail={setViewingSubmission}
            onAddQuestions={onAddQuestions}
        />;
      case 'progress':
        return <StudentProgress students={studentUsers} submissions={submissions} exams={exams} onViewSubmission={setViewingSubmission} />;
      case 'stats':
        return <Statistics students={studentUsers} submissions={submissions} />;
      default:
        return <Overview exams={exams} submissions={submissions} students={studentUsers} />;
    }
  };
  
  const viewingStudent = viewingSubmission ? students.find(s => s.id === viewingSubmission.studentId) : null;
  const viewingExam = viewingSubmission ? exams.find(e => e.id === viewingSubmission.examId) : null;


  return (
    <div className="flex h-screen bg-light">
      <TeacherSidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TeacherHeader user={user} onLogout={onLogout} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light p-4 sm:p-6 lg:p-8">
          {renderPage()}
        </main>
      </div>
      {viewingSubmission && viewingStudent && viewingExam && (
        <SubmissionDetailModal 
            submission={viewingSubmission}
            student={viewingStudent}
            exam={viewingExam}
            onClose={() => setViewingSubmission(null)}
        />
      )}
    </div>
  );
};

export default TeacherDashboard;
