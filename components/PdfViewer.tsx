import React, { useEffect, useRef, useState } from 'react';

declare const pdfjsLib: any; // Using the global object from the script tag

interface PdfViewerProps {
  pdfUrl: string;
  lastPageToRender?: number;
}

const PdfViewer: React.FC<PdfViewerProps> = ({ pdfUrl, lastPageToRender }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderPdf = async () => {
      if (!pdfUrl || !containerRef.current) {
        setError('PDF URL hoặc vùng chứa không có sẵn.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      containerRef.current.innerHTML = ''; // Xóa các lần hiển thị trước

      try {
        // Chuyển đổi Data URL thành ArrayBuffer, vì getDocument của pdf.js hoạt động tốt nhất với nó
        const pdfData = atob(pdfUrl.substring(pdfUrl.indexOf(',') + 1));
        const loadingTask = pdfjsLib.getDocument({ data: pdfData });
        const pdf = await loadingTask.promise;

        const numPages = pdf.numPages;
        const renderUpToPage = lastPageToRender !== undefined && lastPageToRender >= 0
            ? Math.min(lastPageToRender, numPages)
            : numPages;

        if (renderUpToPage === 0) {
            console.warn("lastPageToRender is 0, no pages will be rendered.");
        }

        for (let pageNum = 1; pageNum <= renderUpToPage; pageNum++) {
          const page = await pdf.getPage(pageNum);
          
          // Đặt tỷ lệ mong muốn. 1.5 thường cho kết quả tốt trên màn hình.
          const scale = 1.5;
          const viewport = page.getViewport({ scale: scale });
          
          const canvas = document.createElement('canvas');
          canvas.className = 'mb-2 shadow-md';
          const context = canvas.getContext('2d');
          
          if (!context) {
              throw new Error('Không thể lấy context cho canvas');
          }

          canvas.height = viewport.height;
          canvas.width = viewport.width;

          containerRef.current?.appendChild(canvas);

          const renderContext = {
            canvasContext: context,
            viewport: viewport,
          };
          await page.render(renderContext).promise;
        }
      } catch (e: any) {
        console.error('Lỗi khi hiển thị PDF:', e);
        setError(`Không thể tải PDF. Lỗi: ${e.message}`);
      } finally {
        setLoading(false);
      }
    };

    renderPdf();
  }, [pdfUrl, lastPageToRender]);

  return (
    <div className="w-full h-full overflow-y-auto p-4 bg-gray-700 flex flex-col items-center">
      {loading && (
        <div className="flex flex-col items-center justify-center h-full text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          <p className="mt-4">Đang tải đề thi...</p>
        </div>
      )}
      {error && (
        <div className="text-center text-red-300 p-8 bg-red-900/20 rounded-lg">
            <p className="font-bold text-lg">Lỗi hiển thị PDF</p>
            <p className="text-sm mt-2">{error}</p>
        </div>
      )}
      <div ref={containerRef}></div>
    </div>
  );
};

export default PdfViewer;