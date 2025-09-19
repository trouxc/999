import React, { useState, useRef, useEffect } from 'react';
import type { Student } from '../../types';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { CameraIcon } from '../../constants';

interface ProfileViewProps {
  student: Student;
  onSave: (updatedStudent: Student) => void;
}

const ProfileField: React.FC<{ label: string; value: string; name: string; isEditing: boolean; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; }> = ({ label, value, name, isEditing, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-brand-text-light">{label}</label>
        {isEditing ? (
            <input
                type={name === 'email' ? 'email' : 'text'}
                name={name}
                value={value}
                onChange={onChange}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary bg-gray-50 transition-colors"
                disabled={name === 'studentId'}
            />
        ) : (
            <p className="mt-1 text-lg text-brand-dark bg-gray-50 rounded-md px-3 py-2 min-h-[42px]">{value || 'غير محدد'}</p>
        )}
    </div>
);


export const ProfileView: React.FC<ProfileViewProps> = ({ student, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedStudent, setEditedStudent] = useState<Student>(student);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEditedStudent(student);
  }, [student]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedStudent(prev => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setAvatarPreview(result);
        setEditedStudent(prev => ({ ...prev, avatarUrl: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = () => {
    onSave(editedStudent);
    setIsEditing(false);
    setAvatarPreview(null);
  };

  const handleCancelEdit = () => {
    setEditedStudent(student);
    setIsEditing(false);
    setAvatarPreview(null);
  };

  const handleAvatarClick = () => {
    if (isEditing) {
        fileInputRef.current?.click();
    }
  }

  return (
    <Card>
      <CardHeader className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-brand-dark">الملف الشخصي</h2>
        {!isEditing && (
            <button onClick={() => setIsEditing(true)} className="bg-brand-primary text-white px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors">تعديل</button>
        )}
      </CardHeader>
      <CardContent>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/4 flex flex-col items-center text-center space-y-4">
                <div className="relative">
                    <img
                        src={avatarPreview || editedStudent.avatarUrl}
                        alt="صورة الطالب"
                        className="w-32 h-32 rounded-full object-cover border-4 border-brand-accent shadow-lg"
                    />
                    {isEditing && (
                        <>
                            <button
                                onClick={handleAvatarClick}
                                className="absolute bottom-0 left-0 bg-brand-secondary text-white p-2 rounded-full hover:bg-brand-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-secondary transition-transform transform hover:scale-110"
                                aria-label="تغيير الصورة"
                            >
                                <CameraIcon className="h-5 w-5" />
                            </button>
                            <input type="file" ref={fileInputRef} hidden accept="image/*" onChange={handleAvatarChange} />
                        </>
                    )}
                </div>
            </div>

            <div className="w-full md:w-3/4 space-y-6">
                <ProfileField label="الاسم الكامل" name="name" value={editedStudent.name} isEditing={isEditing} onChange={handleInputChange} />
                <ProfileField label="التخصص" name="major" value={editedStudent.major} isEditing={isEditing} onChange={handleInputChange} />
                <ProfileField label="الرقم الجامعي" name="studentId" value={editedStudent.studentId} isEditing={false} onChange={() => {}} />
                <ProfileField label="البريد الإلكتروني" name="email" value={editedStudent.email || ''} isEditing={isEditing} onChange={handleInputChange} />
            </div>
          </div>
          {isEditing && (
                <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-2 space-x-reverse">
                    <button onClick={handleCancelEdit} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors">إلغاء</button>
                    <button onClick={handleSaveChanges} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">حفظ التغييرات</button>
                </div>
            )}
      </CardContent>
    </Card>
  );
};
