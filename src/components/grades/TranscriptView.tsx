// Fix: Changed 'import type' to 'import' to allow the use of the useState hook.
import React, { useState } from 'react';
import type { TranscriptEntry } from '../../types';
import { Card, CardContent } from '../ui/Card';
import { ChevronDownIcon } from '../../constants';

const SemesterCard: React.FC<{ entry: TranscriptEntry }> = ({ entry }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Card className="mb-4">
            <div className="p-4 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                <div className="flex justify-between items-center">
                    <h3 className="text-xl font-bold text-brand-dark">{entry.semester}</h3>
                    <div className="flex items-center">
                        <span className="text-brand-text-light mr-4">المعدل الفصلي: <span className="font-bold text-brand-primary">{entry.semesterGpa.toFixed(2)}</span></span>
                         <ChevronDownIcon className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </div>
                </div>
            </div>
            {isOpen && (
                <div className="border-t border-gray-200 p-4">
                    <table className="w-full text-right">
                        <thead>
                            <tr className="border-b">
                                <th className="p-2 font-medium text-brand-text-light">رمز المادة</th>
                                <th className="p-2 font-medium text-brand-text-light">اسم المادة</th>
                                <th className="p-2 font-medium text-brand-text-light">الساعات</th>
                                <th className="p-2 font-medium text-brand-text-light">الدرجة</th>
                            </tr>
                        </thead>
                        <tbody>
                            {entry.courses.map(course => (
                                <tr key={course.code}>
                                    <td className="p-2">{course.code}</td>
                                    <td className="p-2">{course.title}</td>
                                    <td className="p-2">{course.credits}</td>
                                    <td className="p-2 font-semibold">{course.grade}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </Card>
    );
}

export const TranscriptView: React.FC<{ transcript: TranscriptEntry[], gpa: number }> = ({ transcript, gpa }) => {
    return (
        <div>
            <Card className="mb-6">
                <CardContent className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-brand-dark">السجل الأكاديمي الرسمي</h2>
                    <div className="text-center">
                        <p className="text-sm text-brand-text-light">المعدل التراكمي الإجمالي</p>
                        <p className="text-3xl font-bold text-brand-primary">{gpa.toFixed(2)}</p>
                    </div>
                </CardContent>
            </Card>
            {transcript.map(entry => <SemesterCard key={entry.semester} entry={entry} />)}
        </div>
    );
};
