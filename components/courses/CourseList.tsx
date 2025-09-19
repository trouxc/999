import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { BookOpenIcon, MagnifyingGlassIcon, ShieldCheckIcon, TrashIcon } from '../../constants';

interface FileItem {
    id: string;
    name: string;
    link: string;
}

// Reusable component for the file input form
const AddFileForm: React.FC<{ onAdd: (name: string, link: string) => void; onCancel: () => void; }> = ({ onAdd, onCancel }) => {
    const [fileName, setFileName] = useState('');
    const [fileLink, setFileLink] = useState('');

    const handleSave = () => {
        if (fileName.trim() && fileLink.trim()) {
            onAdd(fileName, fileLink);
        }
    };

    return (
        <Card className="mb-6 bg-gray-50 border border-gray-200">
            <CardContent>
                <h3 className="text-lg font-bold mb-4 text-brand-dark">إضافة ملف جديد</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="fileName">اسم الملف</label>
                        <input type="text" id="fileName" placeholder="مثال: ملاحظات المحاضرة" value={fileName} onChange={(e) => setFileName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-text-light mb-1" htmlFor="fileLink">رابط الملف</label>
                        <input type="text" id="fileLink" placeholder="https://example.com/file.pdf" value={fileLink} onChange={(e) => setFileLink(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary" />
                    </div>
                </div>
                <div className="mt-4 flex justify-end space-x-2 space-x-reverse">
                    <button onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">إلغاء</button>
                    <button onClick={handleSave} className="bg-brand-primary text-white px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors">حفظ الملف</button>
                </div>
            </CardContent>
        </Card>
    );
};

// Reusable component to display the list of files
const FileListTable: React.FC<{ files: FileItem[]; onDelete: (id: string) => void; }> = ({ files, onDelete }) => {
    if (files.length === 0) {
        return <p className="text-center text-brand-text-light py-8">لا توجد ملفات مضافة حالياً.</p>;
    }
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-right">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">اسم الملف</th>
                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider" colSpan={2}>الإجراء</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {files.map(file => (
                        <tr key={file.id} className="hover:bg-gray-50 group">
                            <td className="p-3 text-sm text-gray-900 font-medium">{file.name}</td>
                            <td className="p-3 text-sm">
                                <a href={file.link} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:underline font-semibold">فتح الرابط</a>
                            </td>
                            <td className="p-3 text-sm w-10 text-center">
                               <button onClick={() => onDelete(file.id)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" aria-label={`حذف ${file.name}`}>
                                   <TrashIcon className="h-5 w-5"/>
                               </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


export const CourseList: React.FC = () => {
    const usePersistentState = <T,>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
        const [state, setState] = useState<T>(() => {
            try {
                const saved = localStorage.getItem(key);
                return saved ? JSON.parse(saved) : defaultValue;
            } catch (error) {
                console.error(`Error reading localStorage key “${key}”:`, error);
                return defaultValue;
            }
        });

        useEffect(() => {
            try {
                localStorage.setItem(key, JSON.stringify(state));
            } catch (error) {
                console.error(`Error setting localStorage key “${key}”:`, error);
            }
        }, [key, state]);

        return [state, setState];
    };

    const [ministerialFiles, setMinisterialFiles] = usePersistentState<FileItem[]>('ministerial_files', []);
    const [regularFiles, setRegularFiles] = usePersistentState<FileItem[]>('regular_files', []);

    const [addingTo, setAddingTo] = useState<'ministerial' | 'regular' | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleAddFile = (name: string, link: string) => {
        const newFile: FileItem = { id: `file_${Date.now()}`, name, link };
        if (addingTo === 'ministerial') {
            setMinisterialFiles(prev => [newFile, ...prev]);
        } else if (addingTo === 'regular') {
            setRegularFiles(prev => [newFile, ...prev]);
        }
        setAddingTo(null);
    };
    
    const handleDeleteFile = (id: string, category: 'ministerial' | 'regular') => {
        if(category === 'ministerial') {
            setMinisterialFiles(files => files.filter(f => f.id !== id));
        } else {
            setRegularFiles(files => files.filter(f => f.id !== id));
        }
    }

    const filteredMinisterial = ministerialFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredRegular = regularFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-8">
            <Card>
                <CardContent>
                    <div className="relative">
                         <span className="absolute inset-y-0 right-0 flex items-center pr-3">
                            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
                        </span>
                        <input
                            type="text"
                            placeholder="ابحث عن ملف..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Ministerial Files Section */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <ShieldCheckIcon className="h-8 w-8 text-brand-primary" />
                        <div>
                            <h3 className="text-xl font-bold text-brand-dark">المواد الوزارية</h3>
                            <p className="text-sm text-brand-text-light">الملازم والمواد المتعلقة بالامتحانات الوزارية.</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {addingTo === 'ministerial' ? (
                        <AddFileForm onAdd={handleAddFile} onCancel={() => setAddingTo(null)} />
                    ) : (
                         <div className="mb-4">
                            <button onClick={() => setAddingTo('ministerial')} className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors">
                                إضافة ملف وزاري
                            </button>
                        </div>
                    )}
                    <FileListTable files={filteredMinisterial} onDelete={(id) => handleDeleteFile(id, 'ministerial')} />
                </CardContent>
            </Card>

            {/* Regular Files Section */}
            <Card>
                <CardHeader>
                     <div className="flex items-center gap-3">
                        <BookOpenIcon className="h-8 w-8 text-green-600" />
                        <div>
                            <h3 className="text-xl font-bold text-brand-dark">المواد الاعتيادية</h3>
                            <p className="text-sm text-brand-text-light">المحاضرات والملفات الدراسية اليومية.</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {addingTo === 'regular' ? (
                        <AddFileForm onAdd={handleAddFile} onCancel={() => setAddingTo(null)} />
                    ) : (
                        <div className="mb-4">
                            <button onClick={() => setAddingTo('regular')} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                                إضافة ملف اعتيادي
                            </button>
                        </div>
                    )}
                    <FileListTable files={filteredRegular} onDelete={(id) => handleDeleteFile(id, 'regular')} />
                </CardContent>
            </Card>
        </div>
    );
};
