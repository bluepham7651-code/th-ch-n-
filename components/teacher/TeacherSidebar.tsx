import React from 'react';
import { TeacherDashboardPage } from '../../types';
import DashboardIcon from '../icons/DashboardIcon';
import BookOpenIcon from '../icons/BookOpenIcon';
import UsersIcon from '../icons/UsersIcon';
import ChartBarIcon from '../icons/ChartBarIcon';

interface TeacherSidebarProps {
  currentPage: TeacherDashboardPage;
  setCurrentPage: (page: TeacherDashboardPage) => void;
}

const TeacherSidebar: React.FC<TeacherSidebarProps> = ({ currentPage, setCurrentPage }) => {
  
  const NavItem = ({ page, icon, children }: { page: TeacherDashboardPage; icon: React.ReactNode; children: React.ReactNode }) => {
    const isActive = currentPage === page;
    return (
      <button
        onClick={() => setCurrentPage(page)}
        className={`w-full flex items-center space-x-3 px-4 py-3 text-left transition-colors duration-200 rounded-lg ${
          isActive
            ? 'bg-primary text-white font-semibold shadow-md'
            : 'text-gray-600 hover:bg-primary/10 hover:text-primary'
        }`}
      >
        {icon}
        <span className="flex-1">{children}</span>
      </button>
    );
  };
  
  return (
    <aside className="w-64 bg-white shadow-lg flex-shrink-0 p-4 flex flex-col">
      <div className="text-2xl font-bold text-primary mb-8 text-center py-4 border-b">
        Physics Pro
      </div>
      <nav className="flex-grow space-y-2">
        <NavItem page="overview" icon={<DashboardIcon className="h-6 w-6" />}>Tổng quan</NavItem>
        <NavItem page="exams" icon={<BookOpenIcon className="h-6 w-6" />}>Quản lý Đề thi</NavItem>
        <NavItem page="progress" icon={<UsersIcon className="h-6 w-6" />}>Tiến độ Học sinh</NavItem>
        <NavItem page="stats" icon={<ChartBarIcon className="h-6 w-6" />}>Thống kê & Xếp hạng</NavItem>
      </nav>
      <div className="text-center text-xs text-gray-400 mt-4">
        &copy; 2024 Physics Pro
      </div>
    </aside>
  );
};

export default TeacherSidebar;
