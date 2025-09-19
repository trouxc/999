
import React, { useState, useEffect, useMemo } from 'react';
import type { Student, Course } from './types';
import * as authService from './services/authService';
import { getCourses } from './services/mockApiService';

import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { CourseList } from './components/courses/CourseList';
import { ToolsView } from './components/tools/ToolsView';
import { Spinner } from './components/ui/Spinner';
import { AuthPage } from './components/auth/AuthPage';
import { WelcomePage } from './components/auth/WelcomePage';
import { StudentRegistry } from './components/admin/StudentRegistry';
import { ProfileView } from './components/profile/ProfileView';
import { TodoView } from './components/todo/TodoView';
import { McqGenerator } from './components/mcq/McqGenerator';

type AppState = 'loading' | 'welcome' | 'auth' | 'main';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('loading');
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState('courses');

  useEffect(() => {
    const user = authService.getCurrentUserSession();
    if (user) {
      setCurrentUser(user);
      setCourses(getCourses());
      setAppState('main');
    } else {
      setAppState('welcome');
    }
  }, []);

  const handleLoginSuccess = (user: Student) => {
    setCurrentUser(user);
    authService.setCurrentUserSession(user);
    setCourses(getCourses());
    setActiveView('courses');
    setAppState('main');
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setAppState('auth');
  };
  
  const handleStartFromWelcome = () => {
    setAppState('auth');
  };

  const handleUpdateUser = (updatedUser: Student) => {
    setCurrentUser(updatedUser);
    authService.setCurrentUserSession(updatedUser);
  };
  
  const pageTitle = useMemo(() => {
    switch (activeView) {
      case 'courses': return 'المواد الدراسية';
      case 'mcq-generator': return 'صانع أسئلة MCQ';
      case 'tools': return 'الأدوات';
      case 'todo': return 'قائمة المهام';
      case 'profile': return 'الملف الشخصي';
      case 'student-registry': return 'سجل الطلاب المسجلين';
      default: return 'بوابة الجامعة';
    }
  }, [activeView]);

  const renderContent = () => {
    switch (activeView) {
      case 'courses':
        return <CourseList currentUser={currentUser!} />;
      case 'mcq-generator':
        return <McqGenerator />;
      case 'tools':
        return <ToolsView />;
      case 'todo':
        return <TodoView />;
      case 'profile':
        return <ProfileView student={currentUser!} onSave={handleUpdateUser} />;
      case 'student-registry':
        return currentUser!.role === 'admin' ? <StudentRegistry /> : <div>Access Denied</div>;
      default:
        return <div>Page not found</div>;
    }
  };

  switch (appState) {
    case 'loading':
      return (
        <div className="flex justify-center items-center h-screen bg-brand-light">
          <Spinner size="lg" />
        </div>
      );
    case 'welcome':
      return <WelcomePage onStart={handleStartFromWelcome} />;
    case 'auth':
      return <AuthPage onLoginSuccess={handleLoginSuccess} />;
    case 'main':
      if (!currentUser) {
        // This is a safeguard
        setAppState('auth');
        return null;
      }
      return (
        <div className="min-h-screen bg-brand-light font-sans">
          <Sidebar 
            student={currentUser} 
            activeView={activeView} 
            setActiveView={setActiveView} 
            onLogout={handleLogout}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />
          <main className="flex-1 p-8 md:pr-[288px]">
            <Header title={pageTitle} onMenuClick={() => setIsSidebarOpen(true)} />
            {renderContent()}
          </main>
        </div>
      );
    default:
      return <div>An unexpected error occurred.</div>
  }
};

export default App;
