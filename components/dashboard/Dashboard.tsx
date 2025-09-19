
import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import type { Student, Course } from '../../types';
import { Card, CardContent, CardHeader } from '../ui/Card';

const ScheduleCard: React.FC<{ courses: Course[] }> = ({ courses }) => (
  <Card className="h-full">
    <CardHeader>
      <h3 className="text-xl font-bold text-brand-dark">جدول اليوم</h3>
    </CardHeader>
    <CardContent>
      {courses.slice(0, 3).map((course, index) => (
        <div key={course.id} className={`py-3 ${index < 2 ? 'border-b border-gray-100' : ''}`}>
          <p className="font-bold text-brand-primary">{course.title}</p>
          <p className="text-sm text-brand-text-light">{course.schedule}</p>
          <p className="text-sm text-brand-text-light">مع {course.professor}</p>
        </div>
      ))}
    </CardContent>
  </Card>
);

const UpcomingAssignments: React.FC<{ courses: Course[] }> = ({ courses }) => {
  const upcoming = courses
    .flatMap(c => c.assignments.map(a => ({ ...a, courseTitle: c.title })))
    .filter(a => !a.submitted)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 3);

  return (
    <Card className="h-full">
        <CardHeader>
            <h3 className="text-xl font-bold text-brand-dark">الواجبات القادمة</h3>
        </CardHeader>
      <CardContent>
        {upcoming.map((assign, index) => (
          <div key={assign.id} className={`py-3 ${index < upcoming.length - 1 ? 'border-b border-gray-100' : ''}`}>
            <p className="font-bold text-brand-primary">{assign.title}</p>
            <p className="text-sm text-brand-text-light">{assign.courseTitle}</p>
            <p className="text-sm text-red-600 font-medium">الموعد النهائي: {new Date(assign.dueDate).toLocaleDateString('ar-EG')}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

const GpaChart: React.FC<{ student: Student }> = ({ student }) => {
  const data = [
    { name: 'GPA', value: student.gpa },
    { name: 'Remaining', value: 4.0 - student.gpa },
  ];
  const COLORS = ['#0055A4', '#e0e0e0'];

  return (
    <Card className="h-full flex flex-col justify-center items-center">
        <CardHeader className="w-full">
            <h3 className="text-xl font-bold text-brand-dark text-center">المعدل التراكمي</h3>
        </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        <div className="w-48 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                startAngle={90}
                endAngle={450}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-brand-primary">{student.gpa.toFixed(2)}</span>
            <span className="text-sm text-brand-text-light">من 4.0</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const Dashboard: React.FC<{ student: Student; courses: Course[] }> = ({ student, courses }) => {
  return (
    <div>
        <div className="bg-brand-primary text-white p-6 rounded-xl mb-8 shadow-lg">
            <h2 className="text-4xl font-bold">أهلاً بك مجدداً، {student.name.split(' ')[0]}!</h2>
            <p className="mt-2 text-lg">نتمنى لك يوماً دراسياً موفقاً ومليئاً بالإنجازات.</p>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <ScheduleCard courses={courses} />
        </div>
        <div>
            <GpaChart student={student} />
        </div>
        <div className="lg:col-span-3">
            <UpcomingAssignments courses={courses} />
        </div>
      </div>
    </div>
  );
};
