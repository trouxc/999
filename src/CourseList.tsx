import React, { useState } from 'react';
import { Card, CardContent } from './Card';

interface FileItem {
    id: string;
    name: string;
    link: string;
}

export const CourseList: React.FC = () => {
    const [files, setFiles] = useState<FileItem[]>([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [fileName, setFileName] = useState('');
    const [fileLink, setFileLink] = useState('');

    const handleAddFile = () => {
        if (!fileName.trim() || !fileLink.trim()) return;
        const newFile: FileItem = {
            id: `file_${Date.now()}`,
            name: fileName,
            link: fileLink,
        };
        setFiles([...files, newFile]);
        setFileName('');
        setFileLink('');
        setShowAddForm(false);
    };

    return (
        <div>
            {!showAddForm && (
                <div className="mb-4">
                    <button onClick={() => setShowAddForm(true)} className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors">
                        إضافة ملف
                    </button>
                </div>
            )}

            {showAddForm && (
                <Card className="mb-6">
                    <CardContent>
                        <h3 className="text-xl font-bold mb-4 text-brand-dark">إضافة ملف جديد</h3>
                        <div className="space-y-4">
                             <div>
                                <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="fileName">
                                    اسم الملف
                                </label>
                                <input
                                    type="text"
                                    id="fileName"
                                    placeholder="مثال: ملاحظات المحاضرة"
                                    value={fileName}
                                    onChange={(e) => setFileName(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="fileLink">
                                    رابط الملف
                                </label>
                                <input
                                    type="text"
                                    id="fileLink"
                                    placeholder="https://example.com/file.pdf"
                                    value={fileLink}
                                    onChange={(e) => setFileLink(e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                                />
                            </div>
                        </div>
                        <div className="mt-4 flex justify-end space-x-2 space-x-reverse">
                            <button onClick={() => setShowAddForm(false)} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">إلغاء</button>
                            <button onClick={handleAddFile} className="bg-brand-primary text-white px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors">حفظ الملف</button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardContent>
                    {files.length === 0 ? (
                        <p className="text-center text-brand-text-light py-8">لا توجد ملفات مضافة حالياً.</p>
                    ) : (
                        <div className="overflow-x-auto">
                           <table className="w-full text-right">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">اسم الملف</th>
                                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">الإجراء</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {files.map(file => (
                                        <tr key={file.id} className="hover:bg-gray-50">
                                            <td className="p-3 text-sm text-gray-900 font-medium">{file.name}</td>
                                            <td className="p-3 text-sm">
                                                <a href={file.link} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:underline font-semibold">
                                                    فتح الرابط
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};
