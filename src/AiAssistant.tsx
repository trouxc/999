import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from "@google/genai";
import { Card, CardContent, CardHeader } from './Card';
import { Spinner } from './Spinner';

// This is a simplified markdown to HTML converter
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    // Replace **text** with <strong>text</strong>
    const bolded = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Replace *text* with <em>text</em>
    const italiced = bolded.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Replace newlines with <br>
    const withLineBreaks = italiced.replace(/\n/g, '<br />');

    return <div dangerouslySetInnerHTML={{ __html: withLineBreaks }} />;
};

interface Message {
    role: 'user' | 'model';
    text: string;
}

export const AiAssistant: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [userInput, setUserInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initializeChat = async () => {
            try {
                const apiKey = process.env.API_KEY;
                if (!apiKey) {
                    setError("API key is missing. The AI assistant cannot be initialized.");
                    return;
                }
                const ai = new GoogleGenAI({ apiKey });
                const chatSession = ai.chats.create({
                    model: 'gemini-2.5-flash',
                    config: {
                        systemInstruction: 'You are a friendly and helpful university assistant named "المساعد الذكي". Your goal is to help students with their academic questions, provide explanations on various topics in Arabic, and help them study effectively. Keep your responses concise and clear.',
                    },
                });
                setChat(chatSession);
                 setMessages([{ role: 'model', text: 'أهلاً بك! أنا مساعدك الذكي. كيف يمكنني مساعدتك في دراستك اليوم؟' }]);
            } catch (e) {
                console.error("Failed to initialize AI Assistant:", e);
                setError("حدث خطأ أثناء تهيئة المساعد الذكي.");
            }
        };
        initializeChat();
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || !chat || loading) return;

        const userMessage: Message = { role: 'user', text: userInput };
        setMessages(prev => [...prev, userMessage]);
        setUserInput('');
        setLoading(true);
        setError(null);

        try {
            const responseStream = await chat.sendMessageStream({ message: userInput });
            let modelResponse = '';
            setMessages(prev => [...prev, { role: 'model', text: '' }]); // Add placeholder for model response

            for await (const chunk of responseStream) {
                modelResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { role: 'model', text: modelResponse };
                    return newMessages;
                });
            }

        } catch (err) {
            console.error("Error sending message to Gemini:", err);
            setError("عذراً، حدث خطأ أثناء التواصل مع المساعد. يرجى المحاولة مرة أخرى.");
            // remove the empty model message placeholder on error
            setMessages(prev => prev.slice(0, prev.length -1));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="flex flex-col h-[calc(100vh-150px)]">
            <CardHeader>
                <h2 className="text-2xl font-bold text-brand-dark">المساعد الذكي</h2>
                <p className="text-brand-text-light">اطرح أسئلة حول المواد الدراسية، اطلب شروحات، أو استفسر عن أي شيء!</p>
            </CardHeader>
            <CardContent className="flex-grow overflow-y-auto p-4 space-y-4">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xl px-4 py-2 rounded-xl ${msg.role === 'user' ? 'bg-brand-primary text-white' : 'bg-gray-200 text-brand-text'}`}>
                             <MarkdownRenderer content={msg.text} />
                        </div>
                    </div>
                ))}
                 {loading && messages[messages.length-1]?.role === 'user' && (
                     <div className="flex justify-start">
                        <div className="max-w-xl px-4 py-2 rounded-xl bg-gray-200 text-brand-text">
                           <Spinner size="sm" />
                        </div>
                    </div>
                 )}
                <div ref={messagesEndRef} />
            </CardContent>
             <div className="p-4 border-t border-gray-200">
                {error && <p className="text-red-500 text-center mb-2">{error}</p>}
                <form onSubmit={handleSendMessage} className="flex items-center space-x-2 space-x-reverse">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder={!chat || error ? "المساعد غير متاح حالياً" : "اكتب سؤالك هنا..."}
                        className="flex-grow px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                        disabled={!chat || loading || !!error}
                    />
                    <button
                        type="submit"
                        disabled={!chat || loading || !userInput.trim() || !!error}
                        className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors disabled:bg-gray-400"
                    >
                        {loading ? <Spinner size="sm" /> : 'إرسال'}
                    </button>
                </form>
            </div>
        </Card>
    );
};
