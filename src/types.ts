
export interface Student {
  id: string;
  name: string;
  major: string;
  studentId: string;
  avatarUrl: string;
  gpa: number;
  completedCredits: number;
  totalCredits: number;
  // Fields for authentication
  email?: string;
  password?: string; // This should ideally not be passed around the app
  role?: 'student' | 'admin';
}

export interface Course {
  id:string;
  code: string;
  title: string;
  description: string;
  professor: string;
  credits: number;
  schedule: string;
  finalGrade?: number;
  assignments: Assignment[];
  announcements: Announcement[];
  materials: CourseMaterial[];
}

export interface Assignment {
  id: string;
  title: string;
  dueDate: string;
  submitted: boolean;
  grade?: number;
  maxGrade: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'link';
  url: string;
}

export interface TranscriptEntry {
  semester: string;
  courses: {
    code: string;
    title: string;
    credits: number;
    grade: number;
  }[];
  semesterGpa: number;
}

// Fix: Added the missing MCQ interface.
export interface MCQ {
  questionText: string;
  options: string[];
  correctAnswer: string;
}

// Fix: Added GlobalAnnouncement interface to resolve import error.
export interface GlobalAnnouncement {
  id: string;
  content: string;
  authorName: string;
  timestamp: number;
}
