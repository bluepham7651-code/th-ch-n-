
import React from 'react';
import { User, StudentPage } from '../types';

interface HeaderProps {
  user: User | null;
  onNavigate: (page: 'home' | 'tutor') => void;
  onLogout: () => void;
  currentPage: StudentPage;
}

const Header: React.FC<HeaderProps> = ({ user, onNavigate, onLogout, currentPage }) => {
  const NavLink = ({ page, children }: { page: 'home' | 'tutor', children: React.ReactNode }) => (
    <button
      onClick={() => onNavigate(page)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        currentPage === page
          ? 'bg-primary text-white'
          : 'text-gray-600 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );

  return (
    <header className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
             <div className="text-xl font-bold text-primary">Physics Pro</div>
             <nav className="hidden md:flex items-center space-x-2">
                <NavLink page="home">Trang Chủ</NavLink>
                <NavLink page="tutor">Trợ Lý AI</NavLink>
             </nav>
          </div>
          {user && (
            <div className="flex items-center space-x-4">
              <div className="text-right text-sm">
                <div className="font-semibold text-gray-800">{user.name}</div>
                <div className="text-gray-500">{user.grade} - {user.school}</div>
              </div>
              <button onClick={onLogout} className="px-3 py-1.5 text-sm font-medium text-red-600 bg-red-100 rounded-md hover:bg-red-200 transition-colors">
                Đăng xuất
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;