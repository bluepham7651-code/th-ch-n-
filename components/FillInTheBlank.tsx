// FIX: Implemented the FillInTheBlank component.
import React, { useState } from 'react';

interface FillInTheBlankProps {
  correctAnswer: string;
  children?: React.ReactNode; // Allow for hints or other content
}

const FillInTheBlank: React.FC<FillInTheBlankProps> = ({ correctAnswer, children }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const checkAnswer = () => {
    if (userAnswer.trim() === '') {
      setIsCorrect(null);
      return;
    }
    setIsCorrect(userAnswer.trim().toLowerCase() === correctAnswer.toLowerCase());
  };

  return (
    <span className="inline-flex items-center gap-2 mx-1 p-1 border-b-2">
      <input
        type="text"
        value={userAnswer}
        onChange={(e) => {
          setUserAnswer(e.target.value);
          setIsCorrect(null);
        }}
        onBlur={checkAnswer}
        onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
        className={`w-32 px-2 py-1 border rounded outline-none focus:ring-2 focus:ring-primary ${
          isCorrect === true ? 'border-green-500 bg-green-50' : ''
        } ${
          isCorrect === false ? 'border-red-500 bg-red-50' : 'border-gray-300'
        }`}
        placeholder="Điền vào đây"
      />
      {isCorrect === true && <span className="text-green-500 font-bold">✓</span>}
      {isCorrect === false && <span className="text-red-500 font-bold">✗</span>}
    </span>
  );
};

export default FillInTheBlank;
