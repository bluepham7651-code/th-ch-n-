

import React from 'react';
import { Question } from '../types';
import CheckIcon from './icons/CheckIcon';
import XIcon from './icons/XIcon';
import LightbulbIcon from './icons/LightbulbIcon';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: string | null;
  onAnswerSelect: (optionKey: string) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, questionNumber, totalQuestions, selectedAnswer, onAnswerSelect }) => {
  const isAnswered = selectedAnswer !== null;

  const handleAnswerSelect = (optionKey: string) => {
    if (isAnswered) return;
    onAnswerSelect(optionKey);
  };

  const getOptionClass = (optionKey: string) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-gray-100';
    }
    const isCorrect = optionKey === question.dap_an_dung;
    if (isCorrect) {
      return 'bg-green-100 border-green-500 text-green-800';
    }
    if (selectedAnswer === optionKey && !isCorrect) {
      return 'bg-red-100 border-red-500 text-red-800';
    }
    return 'bg-white opacity-60';
  };
  
  const getIcon = (optionKey: string) => {
    if(!isAnswered) return null;
    const isCorrect = optionKey === question.dap_an_dung;
    if(isCorrect) return <CheckIcon className="h-5 w-5 text-green-600" />;
    if(selectedAnswer === optionKey && !isCorrect) return <XIcon className="h-5 w-5 text-red-600" />;
    return null;
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg w-full max-w-3xl mx-auto border border-gray-200">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-primary font-semibold">Câu {questionNumber}/{totalQuestions}</p>
          <div className="flex space-x-2">
             <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{question.chuong}</span>
             <span className="text-xs font-medium bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">{question.muc_do}</span>
          </div>
        </div>
        <p className="text-lg text-gray-800 leading-relaxed">{question.noi_dung}</p>
      </div>

      <div className="space-y-3">
        {Object.entries(question.dap_an).map(([key, value]) => (
          <button
            key={key}
            onClick={() => handleAnswerSelect(key)}
            disabled={isAnswered}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 flex items-center justify-between ${getOptionClass(key)} ${!isAnswered ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <div className="flex items-start">
                <span className="font-bold mr-3">{key}.</span>
                <span>{value}</span>
            </div>
            {getIcon(key)}
          </button>
        ))}
      </div>

      {isAnswered && (
        <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg animate-fade-in">
            <div className="flex items-center mb-2">
                <LightbulbIcon className="h-6 w-6 text-blue-600 mr-2"/>
                <h3 className="text-lg font-semibold text-blue-800">Lời giải chi tiết</h3>
            </div>
          <p className="text-gray-700 leading-loose">{question.loi_giai}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;