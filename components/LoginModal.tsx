import React, { useState } from 'react';
import { User, Role, StudentAccount, AuthPage } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
  onRegister: (newUser: User) => { username: string, password?: string };
  studentAccounts: StudentAccount[];
}

const AuthPageFlow: React.FC<AuthPageProps> = ({ onLogin, onRegister, studentAccounts }) => {
  const [page, setPage] = useState<AuthPage>('role_selection');
  
  // Student Register
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [school, setSchool] = useState('');
  const [newAccountInfo, setNewAccountInfo] = useState<{username: string, password?: string} | null>(null);

  // Student Login
  const [username, setUsername] = useState('');
  const [studentPassword, setStudentPassword] = useState('');
  
  // Teacher Login
  const [teacherId, setTeacherId] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  
  const [error, setError] = useState('');

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && grade && school) {
      const newUser: User = { 
        id: `student-${Date.now()}`,
        name, 
        grade, 
        school, 
        role: Role.STUDENT 
      };
      const accountInfo = onRegister(newUser);
      setNewAccountInfo(accountInfo);
    }
  };

  const handleStudentLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const account = studentAccounts.find(acc => acc.username === username && acc.password === studentPassword);
    if (account) {
        onLogin(account);
    } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng.');
    }
  };

  const handleTeacherSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (teacherId === 'admin' && teacherPassword === 'admin') {
        onLogin({ id: 'admin-user', name: 'Admin', role: Role.TEACHER });
    } else {
        setError('ID hoặc mật khẩu không chính xác.');
    }
  };

  const renderRoleSelection = () => (
    <div className="text-center">
        <h2 className="text-2xl font-bold mb-2 text-primary">Chào mừng đến với Physics Pro</h2>
        <p className="text-gray-600 mb-8">Vui lòng chọn vai trò của bạn để tiếp tục.</p>
        <div className="space-y-4">
            <button onClick={() => setPage('student_login')} className="w-full text-lg bg-blue-500 text-white py-4 rounded-lg font-semibold hover:bg-blue-600 transition-transform transform hover:scale-105">
                👨‍🎓 Tôi là Học sinh
            </button>
            <button onClick={() => setPage('teacher_login')} className="w-full text-lg bg-green-500 text-white py-4 rounded-lg font-semibold hover:bg-green-600 transition-transform transform hover:scale-105">
                👩‍🏫 Tôi là Giáo viên
            </button>
        </div>
    </div>
  );
  
  if (newAccountInfo) {
      return (
        <div className="fixed inset-0 bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md text-center">
                <h2 className="text-2xl font-bold mb-4 text-green-600">Đăng ký thành công!</h2>
                <p className="text-gray-700 mb-6">Tài khoản của bạn đã được tạo. Vui lòng lưu lại thông tin dưới đây để đăng nhập cho các lần sau.</p>
                <div className="bg-gray-100 p-4 rounded-lg text-left space-y-2 mb-6">
                    <p><strong>Tên đăng nhập:</strong> <span className="font-mono text-primary">{newAccountInfo.username}</span></p>
                    <p><strong>Mật khẩu:</strong> <span className="font-mono text-primary">{newAccountInfo.password}</span></p>
                </div>
                <p className="text-sm text-gray-500">Bạn đã được tự động đăng nhập. Trang web sẽ sớm được tải.</p>
            </div>
        </div>
      );
  }

  return (
    <div className="fixed inset-0 bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        {page === 'role_selection' && renderRoleSelection()}
        
        {page === 'student_register' && (
             <>
                <h2 className="text-xl font-bold mb-2 text-center text-primary">Đăng ký tài khoản Học sinh</h2>
                <p className="text-center text-gray-600 mb-6">Nhập thông tin để tạo tài khoản mới.</p>
                <form onSubmit={handleRegisterSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Họ và Tên</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Lớp</label>
                        <input type="text" value={grade} onChange={(e) => setGrade(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Trường</label>
                        <input type="text" value={school} onChange={(e) => setSchool(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition-transform transform hover:scale-105">Đăng ký</button>
                    <button onClick={() => setPage('student_login')} className="w-full mt-2 text-sm text-center text-gray-600 hover:text-primary">Đã có tài khoản? Đăng nhập</button>
                </form>
             </>
        )}

        {page === 'student_login' && (
             <>
                <h2 className="text-xl font-bold mb-2 text-center text-primary">Đăng nhập Học sinh</h2>
                <form onSubmit={handleStudentLoginSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tên đăng nhập</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                        <input type="password" value={studentPassword} onChange={(e) => setStudentPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
                    </div>
                    {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 transition-transform transform hover:scale-105">Đăng nhập</button>
                     <div className="mt-4 text-center">
                        <button onClick={() => setPage('student_register')} className="text-sm text-gray-600 hover:text-primary">Chưa có tài khoản? Đăng ký</button>
                        <span className="mx-2 text-gray-400">|</span>
                        <button onClick={() => setPage('role_selection')} className="text-sm text-gray-600 hover:text-primary">Quay lại</button>
                    </div>
                </form>
             </>
        )}

        {page === 'teacher_login' && (
            <>
            <h2 className="text-xl font-bold mb-2 text-center text-success">Đăng nhập Giáo viên</h2>
            <form onSubmit={handleTeacherSubmit}>
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">ID Giáo viên</label>
                <input type="text" value={teacherId} onChange={(e) => setTeacherId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
            </div>
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
                <input type="password" value={teacherPassword} onChange={(e) => setTeacherPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" required />
            </div>
            {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
            <button type="submit" className="w-full bg-success text-white py-3 rounded-md font-semibold hover:bg-green-600 transition-transform transform hover:scale-105">Đăng nhập</button>
            <button onClick={() => setPage('role_selection')} className="w-full mt-2 text-sm text-center text-gray-600 hover:text-primary">Quay lại</button>
            </form>
            </>
        )}
      </div>
    </div>
  );
};

export default AuthPageFlow;