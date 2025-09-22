

import React, { useState, useEffect, useRef } from 'react';
import XIcon from '../icons/XIcon';
import { generatePracticeQuestions } from '../../services/geminiService';
import { Question } from '../../types';

interface UploadPracticeQuestionsModalProps {
  onClose: () => void;
  onAddQuestions: (questions: Question[]) => void;
}

const UploadPracticeQuestionsModal: React.FC<UploadPracticeQuestionsModalProps> = ({ onClose, onAddQuestions }) => {
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic || count <= 0) {
      setError('Vui lòng nhập chủ đề và số lượng câu hỏi hợp lệ.');
      return;
    }
    
    setError('');
    setIsProcessing(true);

    try {
      const newQuestions = await generatePracticeQuestions(topic, count);
      onAddQuestions(newQuestions);
      onClose();
    } catch (err) {
      console.error("AI Question Generation failed:", err);
      setError("Đã xảy ra lỗi khi tạo câu hỏi. Vui lòng thử lại.");
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gen-q-title"
    >
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg mx-auto relative">
        <button ref={closeButtonRef} onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 disabled:opacity-50" disabled={isProcessing}>
            <XIcon className="h-6 w-6"/>
        </button>
        <h2 id="gen-q-title" className="text-2xl font-bold mb-6 text-center text-primary">Tạo câu hỏi luyện tập bằng AI</h2>
        
        {isProcessing ? (
            <div className="text-center p-8">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-lg font-semibold text-gray-700">AI đang tạo câu hỏi...</p>
                <p className="text-sm text-gray-500">Quá trình này có thể mất một vài giây.</p>
            </div>
        ) : (
            <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">Chủ đề</label>
                <input
                    type="text"
                    id="topic"
                    value={topic}
                    placeholder="VD: Dao động điều hòa, Sóng điện từ"
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                />
            </div>
            <div className="mb-6">
                 <label htmlFor="count" className="block text-sm font-medium text-gray-700 mb-1">Số lượng câu hỏi</label>
                 <input
                    type="number"
                    id="count"
                    value={count}
                    min="1"
                    max="10"
                    onChange={(e) => setCount(parseInt(e.target.value, 10))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    required
                />
            </div>
            
            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition-transform transform hover:scale-105 disabled:bg-gray-400"
                disabled={!topic || isProcessing}
            >
                Tạo câu hỏi
            </button>
            </form>
        )}
      </div>
    </div>
  );
};

export default UploadPracticeQuestionsModal;
