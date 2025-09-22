import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { askPhysicsQuestion } from '../services/geminiService';

interface AiTutorProps {
    onGoBack: () => void;
    initialPrompt?: string;
}

const AiTutor = ({ onGoBack, initialPrompt = '' }: AiTutorProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState(initialPrompt);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    setInput(initialPrompt);
  }, [initialPrompt]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input, timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const responseText = await askPhysicsQuestion(userMessage.text);
        const modelMessage: ChatMessage = { role: 'model', text: responseText, timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
        console.error("AI question failed:", error);
        const errorMessage: ChatMessage = { 
            role: 'model', 
            text: 'Xin lỗi, đã có lỗi xảy ra khi giao tiếp với AI. Vui lòng thử lại.', 
            timestamp: new Date().toISOString() 
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const TypingIndicator = () => (
    <div className="flex justify-start">
      <div className="max-w-lg lg:max-w-xl px-4 py-3 rounded-2xl bg-gray-200 text-gray-800 rounded-bl-none">
        <div className="flex items-center justify-center space-x-1.5">
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse-fast"></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse-fast" style={{ animationDelay: '0.15s' }}></div>
          <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse-fast" style={{ animationDelay: '0.3s' }}></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto p-4 flex flex-col h-[calc(100vh-100px)] max-w-3xl">
       <button onClick={onGoBack} className="text-primary hover:underline font-medium mb-4 self-start">
          &larr; Quay lại trang chủ
        </button>
      <div className="flex-1 overflow-y-auto bg-white p-4 sm:p-6 rounded-t-xl shadow-inner border border-gray-200">
        {messages.length === 0 && !isLoading ? (
          <div className="text-center text-gray-500 h-full flex flex-col justify-center items-center">
             <div className="text-5xl mb-4">🤖</div>
             <h2 className="text-2xl font-bold text-gray-700">Trợ lý AI Vật Lí</h2>
             <p className="mt-2">Bạn có câu hỏi nào về Từ trường hay Vật lí hạt nhân không?</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div
                  className={`max-w-lg lg:max-w-xl px-4 py-3 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-gray-200 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1.5 px-2">
                    {new Date(msg.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>
      <div className="p-4 bg-white border-t border-gray-200 rounded-b-xl shadow-lg">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Nhập câu hỏi của bạn..."
            className="flex-1 w-full px-4 py-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || input.trim() === ''}
            className="bg-primary text-white rounded-full p-3 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiTutor;