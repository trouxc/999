
// Fix: Changed 'import type' to 'import' to allow the use of the useState hook.
import React, { useState } from 'react';
import type { Course, Assignment } from '../../types';
import { Card, CardContent, CardHeader } from '../ui/Card';

const AssignmentItem: React.FC<{ assignment: Assignment }> = ({ assignment }) => {
  const isSubmitted = assignment.submitted;
  const gradeColor = isSubmitted && assignment.grade ? (assignment.grade >= 90 ? 'bg-green-100 text-green-800' : assignment.grade >= 80 ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800') : 'bg-gray-100 text-gray-800';
  
  return (
    <div className="flex items-center justify-between p-4 mb-2 bg-gray-50 rounded-lg">
        <div>
            <h4 className="font-bold text-brand-dark">{assignment.title}</h4>
            <p className="text-sm text-brand-text-light">تاريخ التسليم: {new Date(assignment.dueDate).toLocaleDateString('ar-EG')}</p>
        </div>
        <div className="text-left">
            {isSubmitted ? (
                assignment.grade ? (
                    <span className={`px-3 py-1 text-sm font-bold rounded-full ${gradeColor}`}>
                        {assignment.grade}/{assignment.maxGrade}
                    </span>
                ) : (
                    <span className="px-3 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                        تم التسليم
                    </span>
                )
            ) : (
                <span className="px-3 py-1 text-sm font-semibold rounded-full bg-red-100 text-red-800">
                    مستحق
                </span>
            )}
        </div>
    </div>
  );
};

export const CourseDetail: React.FC<{ course: Course; onBack: () => void }> = ({ course, onBack }) => {
  const [activeTab, setActiveTab] = useState('assignments');

  return (
    <div>
      <button onClick={onBack} className="mb-6 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
        &rarr; العودة إلى جميع المواد
      </button>

      <Card>
        <CardHeader>
          <p className="text-sm font-medium text-brand-secondary">{course.code}</p>
          <h2 className="text-3xl font-bold text-brand-dark">{course.title}</h2>
          <p className="text-md text-brand-text-light mt-1">مع {course.professor}</p>
        </CardHeader>
        <CardContent>
          <p className="text-brand-text-light mb-6">{course.description}</p>
          
          <div className="border-b border-gray-200 mb-4">
            <nav className="-mb-px flex space-x-6 space-x-reverse">
              <button onClick={() => setActiveTab('assignments')} className={`py-2 px-1 border-b-2 font-medium text-lg ${activeTab === 'assignments' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                الواجبات
              </button>
              <button onClick={() => setActiveTab('announcements')} className={`py-2 px-1 border-b-2 font-medium text-lg ${activeTab === 'announcements' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                الإعلانات
              </button>
               <button onClick={() => setActiveTab('materials')} className={`py-2 px-1 border-b-2 font-medium text-lg ${activeTab === 'materials' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                المواد التعليمية
              </button>
            </nav>
          </div>
          
          <div>
            {activeTab === 'assignments' && (
              <div>
                {course.assignments.length > 0 ? course.assignments.map(a => <AssignmentItem key={a.id} assignment={a} />) : <p>لا توجد واجبات حالياً.</p>}
              </div>
            )}
            {activeTab === 'announcements' && (
              <div>
                {course.announcements.length > 0 ? course.announcements.map(an => (
                  <div key={an.id} className="p-4 mb-2 bg-blue-50 border-r-4 border-brand-secondary rounded">
                    <h4 className="font-bold text-brand-dark">{an.title}</h4>
                    <p className="text-sm text-brand-text-light">{an.content}</p>
                    <p className="text-xs text-gray-500 mt-2">{new Date(an.date).toLocaleDateString('ar-EG')}</p>
                  </div>
                )) : <p>لا توجد إعلانات حالياً.</p>}
              </div>
            )}
            {activeTab === 'materials' && (
                <div>
                     {course.materials.length > 0 ? course.materials.map(m => (
                        <a href={m.url} target="_blank" rel="noopener noreferrer" key={m.id} className="flex items-center p-3 mb-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <span className="text-brand-secondary font-bold mr-3 uppercase">{m.type}</span>
                            <span className="text-brand-dark">{m.title}</span>
                        </a>
                    )) : <p>لا توجد مواد تعليمية حالياً.</p>}
                </div>
            )}
          </div>

        </CardContent>
      </Card>
    </div>
  );
};