import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { AcademicCapIcon } from '../../constants';

// Define the tool details as a constant object
const McqTool = {
    name: 'Smallpdf Question Generator',
    description: 'أداة خارجية لتوليد الأسئلة من ملفات PDF.',
    url: 'https://smallpdf.com/question-generator',
    icon: <AcademicCapIcon className="h-8 w-8 text-purple-500" />
};

// A reusable component to display the tool link, similar to ToolsView
const ToolItem: React.FC<{ tool: typeof McqTool }> = ({ tool }) => (
    <a
        href={tool.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-200 border border-gray-200"
    >
        <div className="flex-shrink-0 mr-4 p-2 bg-gray-100 rounded-lg">
            {tool.icon}
        </div>
        <div className="flex-grow">
            <h3 className="text-lg font-semibold text-brand-dark">{tool.name}</h3>
            <p className="text-sm text-brand-text-light">{tool.description}</p>
        </div>
        <div className="flex-shrink-0 ml-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </div>
    </a>
);


export const McqGenerator: React.FC = () => {
    return (
        <Card>
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">صانع أسئلة الاختيار من متعدد (MCQ)</h2>
                <p className="text-brand-text-light mt-1">
                    نظراً لوجود مشكلة في الميزة المدمجة، نوجهك لاستخدام أداة خارجية قوية لإنشاء أسئلة المراجعة الخاصة بك.
                </p>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-brand-text">
                    اضغط على الرابط أدناه للانتقال إلى موقع ويب متخصص في إنشاء الأسئلة باستخدام الذكاء الاصطناعي. يمكنك رفع ملفاتك هناك مباشرة.
                </p>
                <div className="space-y-4">
                   <ToolItem tool={McqTool} />
                </div>
            </CardContent>
        </Card>
    );
};