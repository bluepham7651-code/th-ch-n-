
// FIX: Corrected import path for types.
import { AnswerKey } from '../types';
// FIX: Corrected import path for geminiService.
import { extractAnswerKeyFromPdf, AnswerKeyWithMetadata } from './geminiService';

export interface ExtractedExamData {
  questionCount: number;
  answerKey: AnswerKey;
  answerStartPage?: number;
}

/**
 * Uses the Gemini AI service to process a PDF file and extract the answer key.
 * @param file The PDF file to be processed.
 * @returns A promise that resolves with the extracted exam data.
 */
export const processPdfForExam = async (file: File): Promise<ExtractedExamData> => {
  console.log(`Starting real AI processing for ${file.name} using Gemini...`);

  // Call the actual AI service to extract the answer key and metadata from the PDF
  const aiResult: AnswerKeyWithMetadata = await extractAnswerKeyFromPdf(file);

  const { answerStartPage, ...answerKeyData } = aiResult;
  
  // The question count is fixed at 28 for the 2025 exam structure.
  const questionCount = 28;

  console.log("Gemini processing complete. Extracted answer key:", answerKeyData);
  if (answerStartPage) {
    console.log(`AI detected answer key starting on page: ${answerStartPage}`);
  }
  
  return {
    questionCount,
    answerKey: answerKeyData as AnswerKey,
    answerStartPage: answerStartPage,
  };
};
