import React from 'react';
import type { Student } from './types';
import {
  BellIcon,
  BookOpenIcon,
  SparklesIcon,
  LogoutIcon,
  UsersIcon,
  ToolsIcon,
  UserCircleIcon,
  ClipboardListIcon,
} from './constants';

interface SidebarProps {
  student: Student;
  activeView: string;
  setActiveView: (view: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <li
      onClick={onClick}
      className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-all duration-200 ${
        isActive
          ? 'bg-brand-secondary text-white shadow-lg'
          : 'text-white hover:bg-brand-secondary/50'
      }`}
    >
      {icon}
      <span className="mr-4 font-medium">{label}</span>
    </li>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ student, activeView, setActiveView, onLogout, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard', label: 'التبليغات', icon: <BellIcon /> },
    { id: 'courses', label: 'المواد الدراسية', icon: <BookOpenIcon /> },
    { id: 'ai-helper', label: 'المساعد', icon: <SparklesIcon /> },
    { id: 'tools', label: 'الأدوات', icon: <ToolsIcon /> },
    { id: 'todo', label: 'قائمة المهام', icon: <ClipboardListIcon /> },
    { id: 'profile', label: 'الملف الشخصي', icon: <UserCircleIcon /> },
  ];

  if (student.role === 'admin') {
    navItems.push({ id: 'student-registry', label: 'سجل الطلاب', icon: <UsersIcon /> });
  }

  const handleNavClick = (view: string) => {
    setActiveView(view);
    onClose();
  };

  const handleLogoutClick = () => {
    onLogout();
    onClose();
  }

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div className={`w-64 bg-brand-primary text-white h-screen p-4 flex flex-col fixed top-0 right-0 shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0`}>
        <div className="flex flex-col items-center p-4 border-b border-brand-secondary mb-4">
          <h1 className="text-2xl font-bold text-brand-accent mb-2">جامعتي</h1>
          <img
            src={student.avatarUrl}
            alt={student.name}
            className="w-24 h-24 rounded-full border-4 border-brand-accent object-cover mb-2"
          />
          <h2 className="text-xl font-semibold">{student.name}</h2>
          <p className="text-sm text-gray-300">{student.role === 'admin' ? 'مدير نظام' : student.major}</p>
        </div>
        <nav className="flex-grow">
          <ul>
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                label={item.label}
                icon={item.icon}
                isActive={activeView === item.id}
                onClick={() => handleNavClick(item.id)}
              />
            ))}
          </ul>
        </nav>
        <div className="mt-auto">
              <li
                onClick={handleLogoutClick}
                className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-all duration-200 text-white hover:bg-red-500/80`}
              >
                <LogoutIcon />
                <span className="mr-4 font-medium">تسجيل الخروج</span>
              </li>
          </div>
        <div className="p-2 text-center text-xs text-gray-400">
          <p>&copy; 2024 بوابة الجامعة الاحترافية</p>
        </div>
      </div>
    </>
  );
};
