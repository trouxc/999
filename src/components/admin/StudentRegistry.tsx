import React, { useState, useEffect } from 'react';
import { getRegisteredStudents } from '../../services/authService';
import type { Student } from '../../types';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { Spinner } from '../ui/Spinner';

export const StudentRegistry: React.FC = () => {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const registeredStudents = getRegisteredStudents();
            setStudents(registeredStudents);
        } catch (error) {
            console.error("Failed to load student registry:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    if (loading) {
        return <div className="flex justify-center mt-8"><Spinner /></div>;
    }

    return (
        <Card>
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">سجل الطلاب المسجلين</h2>
                <p className="text-brand-text-light">قائمة بجميع حسابات الطلاب التي تم إنشاؤها في النظام.</p>
            </CardHeader>
            <CardContent>
                {students.length === 0 ? (
                    <p className="text-center text-brand-text-light py-8">لا يوجد طلاب مسجلون حالياً.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-right">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">#</th>
                                    <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">الاسم الثلاثي</th>
                                    <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">اسم المستخدم</th>
                                    <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">تاريخ التسجيل</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {students.map((student, index) => (
                                    <tr key={student.id} className="hover:bg-gray-50">
                                        <td className="p-3 text-sm text-gray-700">{index + 1}</td>
                                        <td className="p-3 text-sm text-gray-900 font-medium">{student.name}</td>
                                        <td className="p-3 text-sm text-gray-700">{student.studentId}</td>
                                        <td className="p-3 text-sm text-gray-700">
                                            {new Date(parseInt(student.id.split('_')[1])).toLocaleDateString('ar-EG', {
                                                year: 'numeric', month: 'long', day: 'numeric'
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
