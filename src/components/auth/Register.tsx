import React, { useState } from 'react';
import * as authService from '../../services/authService';
import type { Student } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { Spinner } from '../ui/Spinner';

interface RegisterProps {
  onRegisterSuccess: (user: Student) => void;
  onSwitchToLogin: () => void;
}

export const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const newUser = await authService.register({ name, studentId, password });
      onRegisterSuccess(newUser);
    } catch (err: any) {
      setError(err.message || 'فشل إنشاء الحساب. حاول مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <h2 className="text-2xl font-bold text-center text-brand-dark mb-6">إنشاء حساب جديد</h2>
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg text-center mb-4">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="name">
              الاسم الثلاثي
            </label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="studentId">
              اسم المستخدم
            </label>
            <input type="text" id="studentId" value={studentId} onChange={(e) => setStudentId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="password">
              الرمز (كلمة المرور)
            </label>
            <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary" required />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-brand-primary text-white py-2 rounded-lg hover:bg-brand-secondary transition-colors disabled:bg-gray-400 flex justify-center items-center">
            {loading ? <Spinner size="sm" /> : 'إنشاء الحساب'}
          </button>
        </form>
        <p className="text-center text-sm text-brand-text-light mt-6">
          لديك حساب بالفعل؟{' '}
          <button onClick={onSwitchToLogin} className="font-medium text-brand-secondary hover:underline">
            سجل الدخول من هنا
          </button>
        </p>
      </CardContent>
    </Card>
  );
};
