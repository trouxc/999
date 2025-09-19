import React, { useState } from 'react';
import * as authService from '../../services/authService';
import type { Student } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Spinner } from '../ui/Spinner';

interface LoginProps {
  onLoginSuccess: (user: Student) => void;
  onSwitchToRegister: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onSwitchToRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await authService.login(username, password);
      onLoginSuccess(user);
    } catch (err: any) {
      setError(err.message || 'فشل تسجيل الدخول. يرجى التحقق من بياناتك.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <h2 className="text-2xl font-bold text-center text-brand-dark mb-6">تسجيل الدخول</h2>
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="username">
              اسم المستخدم
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="password">
              كلمة المرور
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-primary text-white py-2 rounded-lg hover:bg-brand-secondary transition-colors disabled:bg-gray-400 flex justify-center items-center"
          >
            {loading ? <Spinner size="sm" /> : 'دخول'}
          </button>
        </form>
        <p className="text-center text-sm text-brand-text-light mt-6">
          ليس لديك حساب؟{' '}
          <button onClick={onSwitchToRegister} className="font-medium text-brand-secondary hover:underline">
            أنشئ حساباً جديداً
          </button>
        </p>
      </CardContent>
    </Card>
  );
};
