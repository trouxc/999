import React, { useState, useEffect } from 'react';
// Fix: Changed 'import type' to 'import' to resolve the module resolution error.
import { Student, GlobalAnnouncement } from '../../types';
import * as announcementService from '../../services/announcementService';
import { Card, CardContent } from '../ui/Card';
import { Spinner } from '../ui/Spinner';

interface AnnouncementsViewProps {
    currentUser: Student;
}

export const AnnouncementsView: React.FC<AnnouncementsViewProps> = ({ currentUser }) => {
    const [announcements, setAnnouncements] = useState<GlobalAnnouncement[]>([]);
    const [newAnnouncement, setNewAnnouncement] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setAnnouncements(announcementService.getAnnouncements());
    }, []);

    const handlePostAnnouncement = () => {
        if (!newAnnouncement.trim()) return;

        setLoading(true);
        // Simulate async operation
        setTimeout(() => {
            announcementService.addAnnouncement(newAnnouncement, currentUser.name);
            setNewAnnouncement('');
            setAnnouncements(announcementService.getAnnouncements());
            setLoading(false);
        }, 500);
    };

    const handleDeleteAnnouncement = (id: string) => {
        announcementService.deleteAnnouncement(id);
        setAnnouncements(announcementService.getAnnouncements());
    };

    const isAdmin = currentUser.role === 'admin';

    return (
        <div>
            {isAdmin && (
                <Card className="mb-8">
                    <CardContent>
                        <h2 className="text-xl font-bold text-brand-dark mb-4">نشر تبليغ جديد</h2>
                        <textarea
                            value={newAnnouncement}
                            onChange={(e) => setNewAnnouncement(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                            placeholder="اكتب التبليغ هنا..."
                        />
                        <button
                            onClick={handlePostAnnouncement}
                            disabled={loading || !newAnnouncement.trim()}
                            className="mt-4 bg-brand-primary text-white px-6 py-2 rounded-lg hover:bg-brand-secondary transition-colors disabled:bg-gray-400 flex items-center justify-center"
                        >
                            {loading ? <Spinner size="sm" /> : 'نشر التبليغ'}
                        </button>
                    </CardContent>
                </Card>
            )}

            <div className="space-y-6">
                {announcements.length === 0 ? (
                    <Card>
                        <CardContent>
                            <p className="text-center text-brand-text-light py-8">لا توجد تبليغات لعرضها حالياً.</p>
                        </CardContent>
                    </Card>
                ) : (
                    announcements.map(ann => (
                        <Card key={ann.id} className="relative group">
                            <CardContent>
                                <p className="text-brand-text text-lg whitespace-pre-wrap">{ann.content}</p>
                                <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-brand-text-light flex justify-between items-center">
                                    <span>
                                        <strong>الناشر:</strong> {ann.authorName}
                                    </span>
                                    <span className="text-xs">
                                        {new Date(ann.timestamp).toLocaleString('ar-EG', {
                                            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                        })}
                                    </span>
                                </div>
                                {isAdmin && (
                                    <button
                                        onClick={() => handleDeleteAnnouncement(ann.id)}
                                        className="absolute top-4 left-4 text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100"
                                        aria-label="حذف التبليغ"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};
