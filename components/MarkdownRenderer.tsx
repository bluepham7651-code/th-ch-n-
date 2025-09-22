// FIX: Implemented the MarkdownRenderer component to correctly render markdown content.
import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import FillInTheBlank from './FillInTheBlank';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <article className="prose prose-lg max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // Ghi đè thành phần đoạn văn mặc định để xử lý cú pháp tùy chỉnh của chúng ta
          p: ({ node, ...props }) => {
            const children = React.Children.toArray(props.children);
            const newChildren: React.ReactNode[] = [];
            const regex = /\[FILL_IN_THE_BLANK:"([^"]+)"\]/;

            children.forEach((child, childIndex) => {
              if (typeof child !== 'string') {
                newChildren.push(child);
                return;
              }

              let lastIndex = 0;
              let match;
              // Sử dụng vòng lặp while để tìm tất cả các kết quả khớp trong một nút văn bản
              while ((match = regex.exec(child)) !== null) {
                // Đẩy văn bản trước kết quả khớp
                if (match.index > lastIndex) {
                  newChildren.push(child.substring(lastIndex, match.index));
                }
                
                // Đẩy thành phần FillInTheBlank
                const correctAnswer = match[1];
                newChildren.push(<FillInTheBlank key={`${childIndex}-${match.index}`} correctAnswer={correctAnswer} />);
                lastIndex = match.index + match[0].length;
              }

              // Đẩy bất kỳ văn bản còn lại nào sau kết quả khớp cuối cùng
              if (lastIndex < child.length) {
                newChildren.push(child.substring(lastIndex));
              }
            });
            
            // Xử lý trường hợp đoạn văn trống
            if (newChildren.length === 0 && props.children) {
                 return <p {...props}></p>
            }

            return <p {...props}>{newChildren}</p>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
};

export default MarkdownRenderer;