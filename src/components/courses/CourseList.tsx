
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { BookOpenIcon, MagnifyingGlassIcon, ShieldCheckIcon, TrashIcon, ChevronDownIcon } from '../../constants';
import type { Student } from '../../types';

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
const FileListTable: React.FC<{ files: FileItem[]; onDelete: (id: string) => void; showAdminActions: boolean; }> = ({ files, onDelete, showAdminActions }) => {
    if (files.length === 0) {
        return <p className="text-center text-brand-text-light py-8">لا توجد ملفات مضافة حالياً.</p>;
    }
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-right">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">اسم الملف</th>
                        <th className="p-3 font-semibold text-sm text-brand-dark tracking-wider">الإجراء</th>
                        {showAdminActions && <th className="p-3 w-12 font-semibold text-sm text-brand-dark tracking-wider text-center">حذف</th>}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {files.map(file => (
                        <tr key={file.id} className="hover:bg-gray-50 group">
                            <td className="p-3 text-sm text-gray-900 font-medium">{file.name}</td>
                            <td className="p-3 text-sm">
                                <a href={file.link} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:underline font-semibold">فتح الرابط</a>
                            </td>
                            {showAdminActions && (
                                <td className="p-3 text-sm w-12 text-center">
                                   <button onClick={() => onDelete(file.id)} className="text-gray-400 hover:text-red-500 transition-colors" aria-label={`حذف ${file.name}`}>
                                       <TrashIcon className="h-5 w-5"/>
                                   </button>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


export const CourseList: React.FC<{ currentUser: Student }> = ({ currentUser }) => {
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

    const [intensiveCareFiles, setIntensiveCareFiles] = usePersistentState<FileItem[]>('intensive_care_files', []);
    const [anesthesiaFiles, setAnesthesiaFiles] = usePersistentState<FileItem[]>('anesthesia_files', []);
    const [regularFiles, setRegularFiles] = usePersistentState<FileItem[]>('regular_files', []);

    const [addingTo, setAddingTo] = useState<'intensive' | 'anesthesia' | 'regular' | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedFolder, setExpandedFolder] = useState<string | null>('intensive');
    
    const isAdmin = currentUser.role === 'admin';

    const handleAddFile = (name: string, link: string) => {
        const newFile: FileItem = { id: `file_${Date.now()}`, name, link };
        if (addingTo === 'intensive') {
            setIntensiveCareFiles(prev => [newFile, ...prev]);
        } else if (addingTo === 'anesthesia') {
            setAnesthesiaFiles(prev => [newFile, ...prev]);
        } else if (addingTo === 'regular') {
            setRegularFiles(prev => [newFile, ...prev]);
        }
        setAddingTo(null);
    };
    
    const handleDeleteFile = (id: string, category: 'intensive' | 'anesthesia' | 'regular') => {
        if(category === 'intensive') {
            setIntensiveCareFiles(files => files.filter(f => f.id !== id));
        } else if (category === 'anesthesia') {
            setAnesthesiaFiles(files => files.filter(f => f.id !== id));
        } else {
            setRegularFiles(files => files.filter(f => f.id !== id));
        }
    }
    
    const handleToggleFolder = (folderKey: string) => {
        setExpandedFolder(prev => (prev === folderKey ? null : folderKey));
    };

    const filteredIntensiveCare = intensiveCareFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredAnesthesia = anesthesiaFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const filteredRegular = regularFiles.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="space-y-6">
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

            {/* Intensive Care Section */}
            <Card>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => handleToggleFolder('intensive')} aria-expanded={expandedFolder === 'intensive'} aria-controls="intensive-content">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <ShieldCheckIcon className="h-8 w-8 text-brand-primary" />
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark">العناية المركزة (وزاري)</h3>
                                <p className="text-sm text-brand-text-light">ملفات وملازم قسم العناية المركزة.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="bg-gray-200 text-brand-dark text-sm font-bold px-3 py-1 rounded-full">{filteredIntensiveCare.length} ملفات</span>
                            <ChevronDownIcon className={`h-6 w-6 text-gray-500 transition-transform duration-300 ${expandedFolder === 'intensive' ? 'rotate-180' : ''}`} />
                        </div>
                    </div>
                </CardHeader>
                {expandedFolder === 'intensive' && (
                    <CardContent id="intensive-content">
                        {isAdmin && addingTo !== 'intensive' && (
                            <div className="mb-4">
                                <button onClick={() => setAddingTo('intensive')} className="bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors">إضافة ملف</button>
                            </div>
                        )}
                        {isAdmin && addingTo === 'intensive' && <AddFileForm onAdd={handleAddFile} onCancel={() => setAddingTo(null)} />}
                        <FileListTable files={filteredIntensiveCare} onDelete={(id) => handleDeleteFile(id, 'intensive')} showAdminActions={isAdmin} />
                    </CardContent>
                )}
            </Card>

            {/* Anesthesia Basics Section */}
            <Card>
                 <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => handleToggleFolder('anesthesia')} aria-expanded={expandedFolder === 'anesthesia'} aria-controls="anesthesia-content">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <ShieldCheckIcon className="h-8 w-8 text-indigo-600" />
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark">اسس التخدير (وزاري)</h3>
                                <p className="text-sm text-brand-text-light">ملفات وملازم قسم اسس التخدير.</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <span className="bg-gray-200 text-brand-dark text-sm font-bold px-3 py-1 rounded-full">{filteredAnesthesia.length} ملفات</span>
                            <ChevronDownIcon className={`h-6 w-6 text-gray-500 transition-transform duration-300 ${expandedFolder === 'anesthesia' ? 'rotate-180' : ''}`} />
                        </div>
                    </div>
                </CardHeader>
                {expandedFolder === 'anesthesia' && (
                    <CardContent id="anesthesia-content">
                        {isAdmin && addingTo !== 'anesthesia' && (
                            <div className="mb-4">
                                <button onClick={() => setAddingTo('anesthesia')} className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">إضافة ملف</button>
                            </div>
                        )}
                        {isAdmin && addingTo === 'anesthesia' && <AddFileForm onAdd={handleAddFile} onCancel={() => setAddingTo(null)} />}
                        <FileListTable files={filteredAnesthesia} onDelete={(id) => handleDeleteFile(id, 'anesthesia')} showAdminActions={isAdmin} />
                    </CardContent>
                )}
            </Card>


            {/* Regular Files Section */}
            <Card>
                <CardHeader className="cursor-pointer hover:bg-gray-50 transition-colors" onClick={() => handleToggleFolder('regular')} aria-expanded={expandedFolder === 'regular'} aria-controls="regular-content">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <BookOpenIcon className="h-8 w-8 text-green-600" />
                            <div>
                                <h3 className="text-xl font-bold text-brand-dark">المواد الاعتيادية</h3>
                                <p className="text-sm text-brand-text-light">المحاضرات والملفات الدراسية اليومية.</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4">
                            <span className="bg-gray-200 text-brand-dark text-sm font-bold px-3 py-1 rounded-full">{filteredRegular.length} ملفات</span>
                            <ChevronDownIcon className={`h-6 w-6 text-gray-500 transition-transform duration-300 ${expandedFolder === 'regular' ? 'rotate-180' : ''}`} />
                        </div>
                    </div>
                </CardHeader>
                {expandedFolder === 'regular' && (
                    <CardContent id="regular-content">
                        {isAdmin && addingTo !== 'regular' && (
                             <div className="mb-4">
                                <button onClick={() => setAddingTo('regular')} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">إضافة ملف اعتيادي</button>
                            </div>
                        )}
                        {isAdmin && addingTo === 'regular' && <AddFileForm onAdd={handleAddFile} onCancel={() => setAddingTo(null)} />}
                        <FileListTable files={filteredRegular} onDelete={(id) => handleDeleteFile(id, 'regular')} showAdminActions={isAdmin} />
                    </CardContent>
                )}
            </Card>
        </div>
    );
};
