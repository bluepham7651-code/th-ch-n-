
import React, { useState, useEffect, useRef } from 'react';
import XIcon from '../icons/XIcon';
import { processPdfForExam, ExtractedExamData } from '../../services/pdfProcessingService';

interface PdfUploadModalProps {
  onClose: () => void;
  onUpload: (title: string, file: File, extractedData: ExtractedExamData) => void;
}

const PdfUploadModal: React.FC<PdfUploadModalProps> = ({ onClose, onUpload }) => {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        if (selectedFile.type !== 'application/pdf') {
            setError('Vui lòng chỉ chọn tệp có định dạng PDF.');
            setFile(null);
        } else {
            setError('');
            setFile(selectedFile);
        }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) {
        setError('Vui lòng nhập tên đề thi và chọn một tệp PDF.');
        return;
    }
    
    setError('');
    setIsProcessing(true);

    try {
        // Simulate calling the AI backend to process the PDF
        const extractedData = await processPdfForExam(file);
        
        // Call the parent component's upload handler
        onUpload(title, file, extractedData);
        onClose();

    } catch (err) {
        console.error("PDF Processing failed:", err);
        setError("Đã xảy ra lỗi khi xử lý tệp PDF. Vui lòng thử lại.");
    } finally {
        setIsProcessing(false);
    }
  };
  
  return (
    <div
      className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-upload-title"
    >
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg mx-auto relative">
        <button ref={closeButtonRef} onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 disabled:opacity-50" disabled={isProcessing}>
            <XIcon className="h-6 w-6"/>
        </button>
        <h2 id="pdf-upload-title" className="text-2xl font-bold mb-6 text-center text-primary">Tải lên Đề thi PDF</h2>
        
        {isProcessing ? (
            <div className="text-center p-8">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto"></div>
                <p className="mt-4 text-lg font-semibold text-gray-700">AI đang xử lý đề thi...</p>
                <p className="text-sm text-gray-500">Quá trình này có thể mất một vài giây.</p>
            </div>
        ) : (
            <form onSubmit={handleSubmit}>
            <div className="mb-4">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Tên đề thi</label>
                <input
                type="text"
                id="title"
                value={title}
                placeholder="VD: Đề thi thử THPT lần 2 - 2025"
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                required
                />
            </div>
            <div className="mb-6">
                <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-1">Tệp PDF</label>
                <input
                type="file"
                id="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-primary
                    hover:file:bg-blue-100"
                required
                />
                {file && <p className="text-xs text-gray-600 mt-1">Đã chọn: {file.name}</p>}
            </div>
            
            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            <button
                type="submit"
                className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition-transform transform hover:scale-105 disabled:bg-gray-400"
                disabled={!title || !file || isProcessing}
            >
                Xử lý & Tải lên
            </button>
            </form>
        )}
      </div>
    </div>
  );
};

export default PdfUploadModal;
