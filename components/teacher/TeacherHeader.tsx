import React from 'react';
import { User } from '../../types';

interface TeacherHeaderProps {
  user: User;
  onLogout: () => void;
}

const TeacherHeader: React.FC<TeacherHeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-white shadow-md w-full sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-end h-16">
          <div className="flex items-center space-x-4">
            <div className="text-right text-sm">
              <div className="font-semibold text-gray-800">{user.name}</div>
              <div className="text-gray-500">Giáo viên</div>
            </div>
            <button 
                onClick={onLogout} 
                className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 transition-colors"
            >
              Đăng xuất
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TeacherHeader;
