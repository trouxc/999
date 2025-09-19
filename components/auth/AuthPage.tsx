import React, { useState } from 'react';
import { Login } from './Login';
import { Register } from './Register';
import type { Student } from '../../types';

interface AuthPageProps {
  onLoginSuccess: (user: Student) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-primary to-brand-dark p-4 font-sans relative">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white">
                بوابة <span className="text-brand-accent">جامعتي</span>
            </h1>
            <p className="text-gray-300 mt-2">بوابتك الذكية نحو مستقبل أكاديمي مشرق.</p>
        </div>
        
        {isLoginView ? (
          <Login onLoginSuccess={onLoginSuccess} onSwitchToRegister={() => setIsLoginView(false)} />
        ) : (
          <Register onRegisterSuccess={onLoginSuccess} onSwitchToLogin={() => setIsLoginView(true)} />
        )}
      </div>
      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center text-gray-400 text-sm">
        <p>حقوق الطبع والنشر &copy; {new Date().getFullYear()} علي ميثم. جميع الحقوق محفوظة.</p>
      </footer>
    </div>
  );
};
