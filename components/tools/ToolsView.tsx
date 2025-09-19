import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import {
    ImageIcon,
    DocumentTextIcon,
    TableIcon,
    PresentationChartBarIcon,
    SparklesIcon
} from '../../constants';

const tools = [
    {
        name: 'تحويل الصورة الى PDF',
        url: 'https://www.ilovepdf.com/ar/jpg_to_pdf',
        icon: <ImageIcon className="h-8 w-8 text-red-500" />
    },
    {
        name: 'تحويل ملف وورد الى PDF',
        url: 'https://www.ilovepdf.com/ar/word_to_pdf',
        icon: <DocumentTextIcon className="h-8 w-8 text-blue-500" />
    },
    {
        name: 'تحويل ملف اكسل الى PDF',
        url: 'https://www.ilovepdf.com/ar/excel_to_pdf',
        icon: <TableIcon className="h-8 w-8 text-green-500" />
    },
    {
        name: 'تحويل ملف بوربوينت الى PDF',
        url: 'https://www.ilovepdf.com/ar/powerpoint_to_pdf',
        icon: <PresentationChartBarIcon className="h-8 w-8 text-orange-500" />
    },
    {
        name: 'أداة الذكاء الاصطناعي (ChatGPT)',
        url: 'https://chatgpt.com/',
        icon: <SparklesIcon className="h-8 w-8 text-purple-500" />
    }
];

const ToolItem: React.FC<{ tool: typeof tools[0] }> = ({ tool }) => (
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
        </div>
        <div className="flex-shrink-0 ml-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
        </div>
    </a>
);


export const ToolsView: React.FC = () => {
    return (
        <Card>
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">أدوات الطالب</h2>
                <p className="text-brand-text-light mt-1">مجموعة من الأدوات المفيدة لتسهيل مهامك الدراسية اليومية.</p>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {tools.map((tool, index) => (
                        <ToolItem key={index} tool={tool} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};
