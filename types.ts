export enum Role {
  STUDENT = 'student',
  TEACHER = 'teacher',
}

export interface User {
  id: string;
  name: string;
  role: Role;
  grade?: string;
  school?: string;
}

export interface StudentAccount extends User {
  username: string;
  password?: string;
}

// Import Chapter from the single source of truth
import { Chapter } from './constants';

export type AuthPage = 'role_selection' | 'student_login' | 'student_register' | 'teacher_login';
export type StudentPage = 'home' | 'tutor' | 'practice' | 'exam' | 'exam_result' | 'chapter';
export type TeacherDashboardPage = 'overview' | 'exams' | 'progress' | 'stats' | 'submission_detail';

export interface Question {
  id: string;
  chuong: Chapter;
  noi_dung: string;
  dap_an: { [key: string]: string }; // { A: "...", B: "..." }
  dap_an_dung: string; // "A"
  loi_giai: string;
  muc_do: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng' | 'Vận dụng cao';
}

export interface AnswerKey {
  part1: { [key: string]: string }; // Multiple Choice { "1": "A", "2": "C", ... }
  part2: { [key: string]: { a: boolean, b: boolean, c: boolean, d: boolean } }; // True/False
  part3: { [key: string]: string }; // Short Answer
}

export interface Exam {
  id: string;
  title: string;
  questionCount: number;
  pdfFileUrl: string; // base64 data URL
  answerKey: AnswerKey;
  answerStartPage?: number;
}

export interface AnswerSheetData {
  part1: { [key: string]: string | undefined };
  part2: { [key: string]: { a: boolean | undefined, b: boolean | undefined, c: boolean | undefined, d: boolean | undefined } };
  part3: { [key:string]: string | undefined };
}

export interface Submission {
  id: string;
  studentId: string;
  examId: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  answers: AnswerSheetData;
  submittedAt: string; // ISO date string
  durationInSeconds: number;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    timestamp: string; // ISO date string
}