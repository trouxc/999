// Fix: Changed 'import type' to 'import' to resolve the module resolution error.
import { GlobalAnnouncement } from '../types';

const ANNOUNCEMENTS_KEY = 'global_announcements';

export const getAnnouncements = (): GlobalAnnouncement[] => {
    const data = localStorage.getItem(ANNOUNCEMENTS_KEY);
    if (!data) return [];
    try {
        const announcements: GlobalAnnouncement[] = JSON.parse(data);
        // Sort by newest first
        return announcements.sort((a, b) => b.timestamp - a.timestamp);
    } catch (e) {
        return [];
    }
};

const saveAnnouncements = (announcements: GlobalAnnouncement[]) => {
    localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements));
};

export const addAnnouncement = (content: string, authorName: string): GlobalAnnouncement => {
    const announcements = getAnnouncements();
    const newAnnouncement: GlobalAnnouncement = {
        id: `ann_${Date.now()}`,
        content,
        authorName,
        timestamp: Date.now(),
    };
    const updatedAnnouncements = [newAnnouncement, ...announcements];
    saveAnnouncements(updatedAnnouncements);
    return newAnnouncement;
};

export const deleteAnnouncement = (id: string): void => {
    let announcements = getAnnouncements();
    announcements = announcements.filter(ann => ann.id !== id);
    saveAnnouncements(announcements);
};
