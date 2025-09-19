import React from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { DeepseekIcon } from '../../constants';

const AssistantTool = {
    name: 'Deepseek Chat',
    description: 'مساعد ذكاء اصطناعي متقدم للمساعدة في دراستك وأبحاثك.',
    url: 'https://chat.deepseek.com/',
    icon: <DeepseekIcon className="h-8 w-8 text-brand-secondary" />
};

const ToolItem: React.FC<{ tool: typeof AssistantTool }> = ({ tool }) => (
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


export const AiHelperView: React.FC = () => {
    return (
        <Card>
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">المساعد الذكي</h2>
                <p className="text-brand-text-light mt-1">
                    نحن نوجهك إلى مساعد ذكاء اصطناعي خارجي قوي لمساعدتك في مهامك الأكاديمية.
                </p>
            </CardHeader>
            <CardContent>
                <p className="mb-4 text-brand-text">
                    اضغط على الرابط أدناه للانتقال إلى Deepseek Chat، وهو نموذج لغوي متطور يمكنه الإجابة على أسئلتك.
                </p>
                <div className="space-y-4">
                   <ToolItem tool={AssistantTool} />
                </div>
            </CardContent>
        </Card>
    );
};