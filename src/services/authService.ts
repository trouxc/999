import type { Student } from '../types';

const ADMIN_USERS: Omit<Student, 'gpa' | 'completedCredits' | 'totalCredits'>[] = [
  {
    id: 'admin_troy',
    name: 'علي ميثم',
    major: 'إدارة',
    studentId: 'troy',
    avatarUrl: 'https://picsum.photos/seed/admin1/200',
    role: 'admin',
    email: 'troy@university.edu',
    password: '20'
  },
  {
    id: 'admin_manar',
    name: 'منار علي',
    major: 'إدارة',
    studentId: 'manar',
    avatarUrl: 'https://picsum.photos/seed/admin2/200',
    role: 'admin',
    email: 'manar@university.edu',
    password: '28'
  },
  {
    id: 'admin_crryhot',
    name: 'عباس خالد',
    major: 'إدارة',
    studentId: 'crryhot',
    avatarUrl: 'https://picsum.photos/seed/admin3/200',
    role: 'admin',
    email: 'crryhot@university.edu',
    password: '239'
  }
];

const getRegisteredUsers = (): Student[] => {
  const users = localStorage.getItem('registered_users');
  return users ? JSON.parse(users) : [];
};

const saveRegisteredUsers = (users: Student[]) => {
  localStorage.setItem('registered_users', JSON.stringify(users));
};

export const getRegisteredStudents = (): Student[] => {
    return getRegisteredUsers().filter(user => user.role === 'student');
}

export const login = (username: string, password: string): Promise<Student> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check admin users first
      const admin = ADMIN_USERS.find(u => u.studentId === username && u.password === password);
      if (admin) {
        // For admins, we return a full Student profile
        resolve({
            ...admin,
            gpa: 4.0,
            completedCredits: 128,
            totalCredits: 128,
        });
        return;
      }

      // Check registered student users
      const registeredUsers = getRegisteredUsers();
      const student = registeredUsers.find(u => (u.email === username || u.studentId === username) && u.password === password);

      if (student) {
        resolve(student);
      } else {
        reject(new Error('اسم المستخدم أو كلمة المرور غير صحيحة.'));
      }
    }, 500); // Simulate network delay
  });
};

export const register = (userData: Pick<Student, 'name' | 'studentId' | 'password'>): Promise<Student> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const registeredUsers = getRegisteredUsers();
            const userExists = registeredUsers.some(u => u.studentId === userData.studentId);
            
            if (userExists) {
                reject(new Error('اسم المستخدم هذا مسجل مسبقاً.'));
                return;
            }

            const newUser: Student = {
                id: `st_${Date.now()}`,
                name: userData.name,
                studentId: userData.studentId,
                password: userData.password,
                major: 'تخصص غير محدد', // Default value
                email: '', // Default value
                gpa: 0.0,
                completedCredits: 0,
                totalCredits: 128,
                avatarUrl: `https://i.pravatar.cc/150?u=${userData.studentId}`,
                role: 'student'
            };

            const updatedUsers = [...registeredUsers, newUser];
            saveRegisteredUsers(updatedUsers);
            resolve(newUser);
        }, 500);
    });
};

export const setCurrentUserSession = (user: Student) => {
    sessionStorage.setItem('current_user', JSON.stringify(user));
};

export const getCurrentUserSession = (): Student | null => {
    const user = sessionStorage.getItem('current_user');
    return user ? JSON.parse(user) : null;
};

export const logout = () => {
    sessionStorage.removeItem('current_user');
};
