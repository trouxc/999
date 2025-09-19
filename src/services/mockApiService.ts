
import type { Student, Course, TranscriptEntry } from '../types';

export const getStudentData = (): Student => ({
  id: 'st_12345',
  name: 'عبدالله محمد',
  major: 'هندسة الحاسوب',
  studentId: '202400123',
  avatarUrl: 'https://picsum.photos/seed/student1/200',
  gpa: 3.85,
  completedCredits: 90,
  totalCredits: 128,
});

export const getCourses = (): Course[] => ([
  {
    id: 'cs101',
    code: 'CS 101',
    title: 'مقدمة في علوم الحاسوب',
    description: 'دورة تأسيسية تغطي المبادئ الأساسية لعلوم الحاسوب والبرمجة.',
    professor: 'د. أحمد خالد',
    credits: 3,
    schedule: 'الأحد، الثلاثاء، الخميس | 10:00 - 11:00',
    finalGrade: 92,
    assignments: [
      { id: 'a1', title: 'واجب البرمجة الأول', dueDate: '2024-09-20', submitted: true, grade: 95, maxGrade: 100 },
      { id: 'a2', title: 'اختبار منتصف الفصل', dueDate: '2024-10-15', submitted: true, grade: 88, maxGrade: 100 },
      { id: 'a3', title: 'مشروع نهائي', dueDate: '2024-12-05', submitted: true, grade: 90, maxGrade: 100 },
    ],
    announcements: [
      { id: 'an1', title: 'تذكير بموعد الاختبار', content: 'سيعقد اختبار منتصف الفصل الأسبوع القادم. يرجى المراجعة جيداً.', date: '2024-10-08' },
    ],
    materials: [
      { id: 'm1', title: 'خطة المادة الدراسية', type: 'pdf', url: '#' },
      { id: 'm2', title: 'محاضرة 1: مقدمة', type: 'video', url: '#' },
    ]
  },
  {
    id: 'math203',
    code: 'MATH 203',
    title: 'حساب التفاضل والتكامل المتقدم',
    description: 'استكشاف مفاهيم متقدمة في حساب التفاضل والتكامل، بما في ذلك المتسلسلات والمعادلات التفاضلية.',
    professor: 'د. فاطمة علي',
    credits: 4,
    schedule: 'الاثنين، الأربعاء | 13:00 - 15:00',
    finalGrade: 88,
    assignments: [
      { id: 'a1', title: 'حل مسائل الأسبوع الأول', dueDate: '2024-09-18', submitted: true, grade: 90, maxGrade: 100 },
      { id: 'a2', title: 'بحث عن تطبيقات التكامل', dueDate: '2024-11-01', submitted: true, grade: 85, maxGrade: 100 },
    ],
    announcements: [
      { id: 'an1', title: 'ساعات مكتبية إضافية', content: 'سأكون متاحة لساعات مكتبية إضافية يوم الثلاثاء من 2 إلى 4 مساءً.', date: '2024-10-20' },
    ],
    materials: [
      { id: 'm1', title: 'الكتاب الدراسي', type: 'pdf', url: '#' },
    ]
  },
  {
    id: 'phys110',
    code: 'PHYS 110',
    title: 'الفيزياء العامة 1',
    description: 'مقدمة في الميكانيكا الكلاسيكية، الحركة، الطاقة، والزخم.',
    professor: 'د. يوسف إبراهيم',
    credits: 4,
    schedule: 'الأحد، الثلاثاء | 08:00 - 10:00',
    assignments: [
      { id: 'a1', title: 'تقرير معمل 1', dueDate: '2024-09-25', submitted: true, grade: 94, maxGrade: 100 },
// Fix: Added missing 'maxGrade' property to assignment.
      { id: 'a2', title: 'واجب الحركة الخطية', dueDate: '2024-10-10', submitted: false, maxGrade: 100 },
// Fix: Added missing 'maxGrade' property to assignment.
      { id: 'a3', title: 'اختبار قصير 2', dueDate: '2024-11-12', submitted: false, maxGrade: 100 },
    ],
    announcements: [],
    materials: []
  },
    {
    id: 'ds300',
    code: 'DS 300',
    title: 'هياكل البيانات والخوارزميات',
    description: 'دراسة متعمقة لهياكل البيانات الأساسية وتصميم الخوارزميات وتحليلها.',
    professor: 'د. مريم حسن',
    credits: 3,
    schedule: 'الاثنين، الأربعاء | 11:00 - 12:30',
    assignments: [
      { id: 'a1', title: 'تنفيذ قائمة مرتبطة', dueDate: '2024-10-01', submitted: true, grade: 100, maxGrade: 100 },
// Fix: Added missing 'maxGrade' property to assignment.
      { id: 'a2', title: 'مشكلة الفرز', dueDate: '2024-10-22', submitted: false, maxGrade: 100 },
    ],
    announcements: [
        { id: 'an1', title: 'توضيح بخصوص المشروع', content: 'تم نشر تفاصيل إضافية حول المشروع النهائي على نظام إدارة التعلم.', date: '2024-10-18' },
    ],
    materials: [
        { id: 'm1', title: 'ملاحظات حول التعقيد الزمني', type: 'pdf', url: '#' },
    ]
  },
]);

export const getTranscript = (): TranscriptEntry[] => ([
  {
    semester: 'خريف 2023',
    courses: [
      { code: 'CS 101', title: 'مقدمة في علوم الحاسوب', credits: 3, grade: 92 },
      { code: 'MATH 203', title: 'حساب التفاضل والتكامل المتقدم', credits: 4, grade: 88 },
      { code: 'ENGL 101', title: 'كتابة أكاديمية', credits: 3, grade: 95 },
    ],
    semesterGpa: 3.88,
  },
  {
    semester: 'ربيع 2024',
    courses: [
      { code: 'CS 201', title: 'البرمجة الشيئية', credits: 3, grade: 94 },
      { code: 'DB 250', title: 'أنظمة قواعد البيانات', credits: 3, grade: 89 },
      { code: 'PHIL 150', title: 'مقدمة في المنطق', credits: 3, grade: 91 },
    ],
    semesterGpa: 3.82,
  },
]);
