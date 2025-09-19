
import React from 'react';
import type { Student } from '../../types';
import { Card, CardContent } from '../ui/Card';

export const DegreeProgress: React.FC<{ student: Student }> = ({ student }) => {
  const progressPercentage = (student.completedCredits / student.totalCredits) * 100;

  return (
    <Card>
      <CardContent>
        <h2 className="text-2xl font-bold text-brand-dark mb-4">متابعة الخطة الدراسية</h2>
        <p className="text-brand-text-light mb-6">
          أنت على بعد خطوات قليلة من التخرج! تابع تقدمك نحو إكمال متطلبات تخصصك في {student.major}.
        </p>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-brand-primary">نسبة الإنجاز</span>
            <span className="font-bold text-brand-secondary">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-brand-accent h-4 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-blue-800">الساعات المكتملة</p>
            <p className="text-3xl font-bold text-brand-primary">{student.completedCredits}</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-yellow-800">الساعات المتبقية</p>
            <p className="text-3xl font-bold text-brand-dark">{student.totalCredits - student.completedCredits}</p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <p className="text-sm text-gray-800">إجمالي الساعات</p>
            <p className="text-3xl font-bold text-brand-text-light">{student.totalCredits}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
