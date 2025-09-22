

import { GoogleGenAI, Type } from "@google/genai";
import { fileToGenerativePart } from '../utils/fileUtils';
import { AnswerKey, Exam, Question, Submission, User } from '../types';
import { Chapter } from '../constants';

// The API key is sourced exclusively from the environment variable `process.env.API_KEY`.
// The application assumes this variable is pre-configured and valid.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AnswerKeyWithMetadata extends AnswerKey {
  answerStartPage?: number;
}

export const askPhysicsQuestion = async (question: string): Promise<string> => {
  try {
    // FIX: Use ai.models.generateContent instead of deprecated methods.
    const response = await ai.models.generateContent({
      // FIX: Use 'gemini-2.5-flash' model for general text tasks.
      model: "gemini-2.5-flash",
      contents: `You are a helpful physics tutor for high school students in Vietnam. Please answer the following question clearly and concisely in Vietnamese: "${question}"`,
      // FIX: Omit thinkingConfig to use default for higher quality.
    });
    // FIX: Access the 'text' property directly from the response.
    return response.text;
  } catch (error) {
    console.error('Error asking physics question:', error);
    return 'Xin lỗi, đã có lỗi xảy ra khi xử lý câu hỏi của bạn. Vui lòng thử lại sau.';
  }
};


// FIX: Create a highly specific schema to ensure reliable JSON output from the AI.
const part1Props = Object.fromEntries(
  Array.from({ length: 18 }, (_, i) => [
    String(i + 1),
    { type: Type.STRING, enum: ["A", "B", "C", "D"] },
  ])
);

const part2SubItemProps = {
    type: Type.OBJECT,
    properties: {
        a: { type: Type.BOOLEAN },
        b: { type: Type.BOOLEAN },
        c: { type: Type.BOOLEAN },
        d: { type: Type.BOOLEAN },
    },
    required: ['a', 'b', 'c', 'd']
};

const part2Props = Object.fromEntries(
  Array.from({ length: 4 }, (_, i) => [String(i + 19), part2SubItemProps])
);

const part3Props = Object.fromEntries(
  Array.from({ length: 6 }, (_, i) => [
    String(i + 23),
    { type: Type.STRING },
  ])
);

const answerKeySchema = {
  type: Type.OBJECT,
  properties: {
    part1: {
      type: Type.OBJECT,
      description: "Multiple choice answers for questions 1-18.",
      properties: part1Props,
      required: Object.keys(part1Props),
    },
    part2: {
      type: Type.OBJECT,
      description: "True/False answers for questions 19-22.",
      properties: part2Props,
      required: Object.keys(part2Props),
    },
    part3: {
      type: Type.OBJECT,
      description: "Short answers for questions 23-28.",
      properties: part3Props,
      required: Object.keys(part3Props),
    },
    answerStartPage: {
      type: Type.INTEGER,
      description: "Optional: The page number where the answer key begins.",
    },
  },
  required: ["part1", "part2", "part3"],
};


export const extractAnswerKeyFromPdf = async (file: File): Promise<AnswerKeyWithMetadata> => {
    try {
        const pdfPart = await fileToGenerativePart(file);
        
        // FIX: Use ai.models.generateContent for multimodal input.
        const response = await ai.models.generateContent({
            // FIX: Use 'gemini-2.5-flash' model for this task.
            model: "gemini-2.5-flash",
            contents: {
                parts: [
                    { text: `Extract the answer key from this Vietnamese physics exam PDF. The exam follows the 2025 high school graduation format: Part 1 has 18 multiple-choice questions (1-18). Part 2 has 4 True/False questions (19-22), each with 4 sub-items (a,b,c,d). Part 3 has 6 short-answer questions (23-28). Also, identify the page number where the answer key starts. Return ONLY the JSON object matching the provided schema.` },
                    pdfPart,
                ]
            },
            // FIX: Configure responseMimeType and responseSchema for JSON output.
            config: {
                responseMimeType: "application/json",
                responseSchema: answerKeySchema,
            }
        });

        // FIX: Access the 'text' property and parse it as JSON.
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        
        if (!parsedJson.part1 || !parsedJson.part2 || !parsedJson.part3) {
            throw new Error("Extracted JSON is missing required answer key parts.");
        }

        return parsedJson as AnswerKeyWithMetadata;

    } catch (error) {
        console.error('Error extracting answer key from PDF:', error);
        throw new Error('Không thể trích xuất đáp án từ tệp PDF. Vui lòng kiểm tra lại định dạng tệp.');
    }
};

export const getTeacherDashboardAnalysis = async (submissions: Submission[], students: User[], exams: Exam[]): Promise<string> => {
    if (submissions.length === 0) return "Chưa có dữ liệu để phân tích.";
    try {
        const prompt = `
        As an AI teaching assistant for a Vietnamese high school physics teacher, analyze the following data and provide a concise overview (in Vietnamese) of the class's performance.
        Data includes student submissions, student info, and exam info.
        
        Data:
        Submissions: ${JSON.stringify(submissions)}
        Students: ${JSON.stringify(students.filter(s => s.role === 'student'))}
        Exams: ${JSON.stringify(exams)}

        Please provide:
        1.  A brief summary of overall performance (average score, participation rate).
        2.  Identify any common strengths or weaknesses based on score distribution.
        3.  Suggest 1-2 actionable insights for the teacher (e.g., "Consider reviewing concepts from Exam X," or "Praise top-performing students like Y and Z").
        Keep the analysis professional, insightful, and brief (around 100-150 words).
        `;
        
        // FIX: Use correct API call for text generation.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        // FIX: Directly access text property.
        return response.text;
    } catch (error) {
        console.error('Error generating teacher dashboard analysis:', error);
        return 'Đã xảy ra lỗi khi tạo phân tích. Vui lòng thử lại.';
    }
};

export const getSubmissionAnalysis = async (submission: Submission, student: User, exam: Exam): Promise<string> => {
    try {
        const performanceSummary = {
            studentName: student.name,
            examTitle: exam.title,
            score: submission.score,
            totalQuestions: submission.totalQuestions,
            correctCount: submission.correctCount,
            incorrectCount: submission.incorrectCount,
            duration: `${Math.floor(submission.durationInSeconds / 60)}m ${submission.durationInSeconds % 60}s`,
        };

        const prompt = `
        As an AI teaching assistant for a Vietnamese high school physics teacher, analyze the performance of a student named ${performanceSummary.studentName} on the exam "${performanceSummary.examTitle}".
        
        Here is a summary of their submission:
        ${JSON.stringify(performanceSummary)}

        Based on this data, provide a concise analysis (in Vietnamese) including:
        1.  A positive opening remark about their effort or score.
        2.  A brief evaluation of their performance (e.g., excellent, good, needs improvement).
        3.  One key suggestion for improvement. For example, if the score is high, suggest challenging themselves further. If it's average, suggest reviewing the incorrect answers. If it's low, suggest focusing on fundamental concepts.
        
        Keep the analysis encouraging and constructive, around 50-70 words.
        `;
        // FIX: Use correct API call for text generation.
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        // FIX: Directly access text property.
        return response.text;
    } catch (error) {
        console.error('Error generating submission analysis:', error);
        return 'Đã xảy ra lỗi khi tạo phân tích cho bài làm này.';
    }
};

export const generatePracticeQuestions = async (topic: string, count: number): Promise<Question[]> => {
    const questionSchema = {
        type: Type.OBJECT,
        properties: {
            id: { type: Type.STRING },
            chuong: { type: Type.STRING, enum: Object.values(Chapter) },
            noi_dung: { type: Type.STRING },
            dap_an: { 
                type: Type.OBJECT,
                properties: {
                    A: { type: Type.STRING },
                    B: { type: Type.STRING },
                    C: { type: Type.STRING },
                    D: { type: Type.STRING },
                },
                required: ["A", "B", "C", "D"],
            },
            dap_an_dung: { type: Type.STRING, enum: ["A", "B", "C", "D"]},
            loi_giai: { type: Type.STRING },
            muc_do: { type: Type.STRING, enum: ['Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao']},
        },
        required: ["id", "chuong", "noi_dung", "dap_an", "dap_an_dung", "loi_giai", "muc_do"]
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate ${count} unique multiple-choice questions in Vietnamese for a high school physics practice test on the topic of "${topic}". For each question, provide the content, four options (A, B, C, D), the correct answer key, a detailed explanation, and a difficulty level ('Nhận biết', 'Thông hiểu', 'Vận dụng', 'Vận dụng cao'). Ensure the 'chuong' field correctly identifies the topic from the provided enum. Generate a unique 'id' for each question (e.g., 'gen-q1'). Format the output as a JSON array of objects matching the schema.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: questionSchema
                },
            }
        });
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);
        return parsedJson as Question[];
    } catch (error) {
        console.error('Error generating practice questions:', error);
        throw new Error('Failed to generate practice questions from AI.');
    }
};
