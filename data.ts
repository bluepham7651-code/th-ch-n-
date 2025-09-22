

import { StudentAccount, Role, Exam, Submission, Question, AnswerKey } from './types';
import { Chapter } from './constants';

// This is a placeholder for a real base64 encoded PDF.
// In a real app, this would be generated upon upload.
const DUMMY_PDF_DATA_URL = "data:application/pdf;base64,JVBERi0xLjQKJ...";

export const STUDENT_ACCOUNTS: StudentAccount[] = [
  { id: 'student-1', name: 'Nguyễn Văn An', grade: 'Lớp 12A1', school: 'THPT Chuyên KHTN', role: Role.STUDENT, username: 'an_nv', password: '123' },
  { id: 'student-2', name: 'Trần Thị Bình', grade: 'Lớp 12A2', school: 'THPT Amsterdam', role: Role.STUDENT, username: 'binh_tt', password: '123' },
  { id: 'student-3', name: 'Lê Văn Cường', grade: 'Lớp 11B1', school: 'THPT Chu Văn An', role: Role.STUDENT, username: 'cuong_lv', password: '123' },
];

const MOCK_ANSWER_KEY_1: AnswerKey = {
    part1: { "1": "A", "2": "B", "3": "C", "4": "D", "5": "A", "6": "B", "7": "C", "8": "D", "9": "A", "10": "B", "11": "C", "12": "D", "13": "A", "14": "B", "15": "C", "16": "D", "17": "A", "18": "B" },
    part2: {
      "19": { a: true, b: false, c: true, d: false },
      "20": { a: false, b: true, c: false, d: true },
      "21": { a: true, b: true, c: false, d: false },
      "22": { a: false, b: false, c: true, d: true },
    },
    part3: { "23": "100", "24": "2.5", "25": "9.8", "26": "3.14", "27": "0.5", "28": "20" },
};

export const EXAMS: Exam[] = [
  {
    id: 'exam-1',
    title: 'Đề thi thử THPT Quốc Gia 2025 - Lần 1',
    questionCount: 28,
    pdfFileUrl: DUMMY_PDF_DATA_URL,
    answerKey: MOCK_ANSWER_KEY_1,
    answerStartPage: 5,
  },
  {
    id: 'exam-2',
    title: 'Đề kiểm tra học kỳ 2 - Vật Lý 12',
    questionCount: 28,
    pdfFileUrl: DUMMY_PDF_DATA_URL,
    answerKey: MOCK_ANSWER_KEY_1, // Using same key for simplicity
    answerStartPage: 6,
  }
];

export const SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    studentId: 'student-1',
    examId: 'exam-1',
    score: 8.5,
    totalQuestions: 28,
    correctCount: 24,
    incorrectCount: 4,
    answers: { part1: {}, part2: { "19": { a: true, b: false, c: true, d: true }, "20": { a: false, b: true, c: false, d: true } }, part3: {} }, // Keep answers simple for mock
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    durationInSeconds: 2700, // 45 minutes
  },
  {
    id: 'sub-2',
    studentId: 'student-2',
    examId: 'exam-1',
    score: 9.25,
    totalQuestions: 28,
    correctCount: 26,
    incorrectCount: 2,
    answers: { part1: {}, part2: { "19": { a: true, b: false, c: true, d: false }, "20": { a: false, b: true, c: false, d: true } }, part3: {} },
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    durationInSeconds: 2450,
  }
];


export const QUESTIONS_DB: Question[] = [
  {
    id: 'q1',
    chuong: Chapter.MAGNETIC_FIELD,
    noi_dung: 'Một протон bay vào từ trường đều theo phương hợp với đường sức từ một góc 30 độ. Vận tốc của протон là 3.10^5 m/s và từ trường có cảm ứng từ 0,2 T. Điện tích của протон là 1,6.10^-19 C. Lực Lorentz tác dụng lên протон là:',
    dap_an: {
      A: '2,4.10^-15 N',
      B: '4,8.10^-15 N',
      C: '2,4.10^-14 N',
      D: '4,8.10^-14 N',
    },
    dap_an_dung: 'A',
    loi_giai: 'Áp dụng công thức lực Lorentz: f = |q|vBsin(α) = 1,6.10^-19 * 3.10^5 * 0,2 * sin(30°) = 2,4.10^-15 N.',
    muc_do: 'Thông hiểu',
  },
  {
    id: 'q2',
    chuong: Chapter.MAGNETIC_FIELD,
    noi_dung: 'Phát biểu nào sau đây là không đúng khi nói về cảm ứng từ?',
    dap_an: {
      A: 'Cảm ứng từ là đại lượng véc tơ.',
      B: 'Cảm ứng từ đặc trưng cho từ trường về phương diện tác dụng lực.',
      C: 'Đơn vị của cảm ứng từ là Tesla (T).',
      D: 'Véc tơ cảm ứng từ tại một điểm luôn cùng phương với véc tơ lực từ tác dụng lên điện tích tại điểm đó.',
    },
    dap_an_dung: 'D',
    loi_giai: 'Véc tơ cảm ứng từ (B) và véc tơ lực từ (F) vuông góc với nhau và cùng vuông góc với véc tơ vận tốc (v) theo quy tắc bàn tay trái.',
    muc_do: 'Nhận biết',
  },
   {
    id: 'q3',
    chuong: Chapter.NUCLEAR_PHYSICS,
    noi_dung: 'Đồng vị là các nguyên tử mà hạt nhân của chúng có:',
    dap_an: {
      A: 'Cùng số proton nhưng khác số neutron.',
      B: 'Cùng số neutron nhưng khác số proton.',
      C: 'Cùng số nucleon nhưng khác số proton.',
      D: 'Cùng số nucleon nhưng khác số neutron.',
    },
    dap_an_dung: 'A',
    loi_giai: 'Đồng vị là những nguyên tử có cùng số proton (Z) nhưng khác nhau về số neutron (N), do đó có số khối (A) khác nhau.',
    muc_do: 'Nhận biết',
  },
  {
    id: 'q4',
    chuong: Chapter.THERMAL_PHYSICS,
    noi_dung: 'Quá trình nào sau đây là quá trình đẳng áp?',
    dap_an: {
        A: 'Đun nóng khí trong một bình kín.',
        B: 'Không khí trong quả bóng bị phơi nắng, nóng lên, nở ra.',
        C: 'Đun nóng khí trong một xi lanh, khí nở ra đẩy pit-tông di chuyển.',
        D: 'Cả A và C.',
    },
    dap_an_dung: 'C',
    loi_giai: 'Quá trình đẳng áp là quá trình biến đổi trạng thái khi áp suất không đổi. Đun nóng khí trong xi lanh có pit-tông tự do di chuyển là một ví dụ điển hình.',
    muc_do: 'Thông hiểu',
  },
  {
    id: 'q5',
    chuong: Chapter.IDEAL_GAS,
    noi_dung: 'Theo thuyết động học phân tử, các phân tử khí lý tưởng có đặc điểm nào?',
    dap_an: {
        A: 'Có kích thước đáng kể, tương tác với nhau.',
        B: 'Có kích thước không đáng kể, không tương tác với nhau trừ lúc va chạm.',
        C: 'Luôn đứng yên.',
        D: 'Chuyển động theo các quỹ đạo tròn.',
    },
    dap_an_dung: 'B',
    loi_giai: 'Mô hình khí lý tưởng coi các phân tử là các chất điểm, có kích thước rất nhỏ so với khoảng cách giữa chúng và chỉ tương tác khi va chạm đàn hồi.',
    muc_do: 'Nhận biết',
  },
];