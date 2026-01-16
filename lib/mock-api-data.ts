// Mock API Data for testing without backend
// This data matches the database schema

import type { 
    UserDto, 
    DepartmentDto, 
    ClassDto, 
    StudentDto, 
    TeacherDto, 
    CourseDto, 
    SectionDto, 
    EnrollmentDto, 
    GradeDto,
    DashboardStatsDto 
} from './api-client';

// ============================================
// MOCK USERS (password for all: password123)
// ============================================

export const mockUsers: Record<string, { password: string; user: UserDto }> = {
    admin: {
        password: 'password123',
        user: {
            accountId: 1,
            username: 'admin',
            role: 'Admin',
            fullName: 'System Administrator',
            email: 'admin@univ.edu',
            isLocked: false,
            createdAt: '2020-01-01T00:00:00Z',
        }
    },
    department: {
        password: 'password123',
        user: {
            accountId: 2,
            username: 'department',
            role: 'Department',
            fullName: 'Emily Davis',
            email: 'department@univ.edu',
            isLocked: false,
            createdAt: '2020-01-01T00:00:00Z',
        }
    },
    turing: {
        password: 'password123',
        user: {
            accountId: 3,
            username: 'turing',
            role: 'Teacher',
            fullName: 'Dr. Alan Turing',
            email: 'a.turing@univ.edu',
            isLocked: false,
            createdAt: '2019-08-01T00:00:00Z',
            teacher: {
                teacherId: 'T001',
                fullName: 'Dr. Alan Turing',
                email: 'a.turing@univ.edu',
                deptId: 'CS',
                deptName: 'Computer Science',
                status: 'Active',
                accountId: 3,
            }
        }
    },
    johnson: {
        password: 'password123',
        user: {
            accountId: 4,
            username: 'johnson',
            role: 'Teacher',
            fullName: 'Dr. Katherine Johnson',
            email: 'k.johnson@univ.edu',
            isLocked: false,
            createdAt: '2019-08-01T00:00:00Z',
            teacher: {
                teacherId: 'T002',
                fullName: 'Dr. Katherine Johnson',
                email: 'k.johnson@univ.edu',
                deptId: 'MATH',
                deptName: 'Mathematics',
                status: 'Active',
                accountId: 4,
            }
        }
    },
    hopper: {
        password: 'password123',
        user: {
            accountId: 5,
            username: 'hopper',
            role: 'Teacher',
            fullName: 'Dr. Grace Hopper',
            email: 'g.hopper@univ.edu',
            isLocked: false,
            createdAt: '2019-08-01T00:00:00Z',
            teacher: {
                teacherId: 'T003',
                fullName: 'Dr. Grace Hopper',
                email: 'g.hopper@univ.edu',
                deptId: 'CS',
                deptName: 'Computer Science',
                status: 'Active',
                accountId: 5,
            }
        }
    },
    alice: {
        password: 'password123',
        user: {
            accountId: 6,
            username: 'alice',
            role: 'Student',
            fullName: 'Alice Weaver',
            email: 'alice.w@univ.edu',
            isLocked: false,
            createdAt: '2024-09-01T00:00:00Z',
            student: {
                studentId: '2024001',
                fullname: 'Alice Weaver',
                dob: '2004-05-15',
                email: 'alice.w@univ.edu',
                deptId: 'CS',
                deptName: 'Computer Science',
                status: 'Active',
                classId: 'CS2024A',
                className: 'Computer Science 2024 - Section A',
                accountId: 6,
            }
        }
    },
    bob: {
        password: 'password123',
        user: {
            accountId: 7,
            username: 'bob',
            role: 'Student',
            fullName: 'Bob Miller',
            email: 'bob.m@univ.edu',
            isLocked: false,
            createdAt: '2024-09-01T00:00:00Z',
            student: {
                studentId: '2024002',
                fullname: 'Bob Miller',
                dob: '2004-08-22',
                email: 'bob.m@univ.edu',
                deptId: 'MATH',
                deptName: 'Mathematics',
                status: 'Active',
                classId: 'MATH2024',
                className: 'Mathematics 2024',
                accountId: 7,
            }
        }
    },
    charlie: {
        password: 'password123',
        user: {
            accountId: 8,
            username: 'charlie',
            role: 'Student',
            fullName: 'Charlie Brown',
            email: 'charlie.b@univ.edu',
            isLocked: false,
            createdAt: '2023-09-01T00:00:00Z',
            student: {
                studentId: '2023015',
                fullname: 'Charlie Brown',
                dob: '2003-03-10',
                email: 'charlie.b@univ.edu',
                deptId: 'PHYS',
                deptName: 'Physics',
                status: 'Active',
                classId: 'PHYS2023',
                className: 'Physics 2023',
                accountId: 8,
            }
        }
    },
};

// ============================================
// MOCK DEPARTMENTS
// ============================================

export const mockDepartments: DepartmentDto[] = [
    { deptId: 'CS', deptName: 'Computer Science', studentCount: 2, teacherCount: 2, courseCount: 3 },
    { deptId: 'MATH', deptName: 'Mathematics', studentCount: 1, teacherCount: 1, courseCount: 1 },
    { deptId: 'PHYS', deptName: 'Physics', studentCount: 1, teacherCount: 0, courseCount: 0 },
    { deptId: 'ENG', deptName: 'English Literature', studentCount: 0, teacherCount: 0, courseCount: 1 },
    { deptId: 'BIO', deptName: 'Biology', studentCount: 0, teacherCount: 0, courseCount: 0 },
];

// ============================================
// MOCK CLASSES
// ============================================

export const mockClasses: ClassDto[] = [
    { classId: 'CS2024A', className: 'Computer Science 2024 - Section A', deptId: 'CS', deptName: 'Computer Science', cohortYear: 2024, studentCount: 1 },
    { classId: 'CS2024B', className: 'Computer Science 2024 - Section B', deptId: 'CS', deptName: 'Computer Science', cohortYear: 2024, studentCount: 0 },
    { classId: 'MATH2024', className: 'Mathematics 2024', deptId: 'MATH', deptName: 'Mathematics', cohortYear: 2024, studentCount: 1 },
    { classId: 'PHYS2023', className: 'Physics 2023', deptId: 'PHYS', deptName: 'Physics', cohortYear: 2023, studentCount: 1 },
];

// ============================================
// MOCK STUDENTS
// ============================================

export const mockStudents: StudentDto[] = [
    { studentId: '2024001', fullname: 'Alice Weaver', dob: '2004-05-15', email: 'alice.w@univ.edu', deptId: 'CS', deptName: 'Computer Science', status: 'Active', classId: 'CS2024A', className: 'Computer Science 2024 - Section A', accountId: 6 },
    { studentId: '2024002', fullname: 'Bob Miller', dob: '2004-08-22', email: 'bob.m@univ.edu', deptId: 'MATH', deptName: 'Mathematics', status: 'Active', classId: 'MATH2024', className: 'Mathematics 2024', accountId: 7 },
    { studentId: '2023015', fullname: 'Charlie Brown', dob: '2003-03-10', email: 'charlie.b@univ.edu', deptId: 'PHYS', deptName: 'Physics', status: 'Active', classId: 'PHYS2023', className: 'Physics 2023', accountId: 8 },
];

// ============================================
// MOCK TEACHERS
// ============================================

export const mockTeachers: TeacherDto[] = [
    { teacherId: 'T001', fullName: 'Dr. Alan Turing', email: 'a.turing@univ.edu', deptId: 'CS', deptName: 'Computer Science', status: 'Active', accountId: 3, sectionCount: 2 },
    { teacherId: 'T002', fullName: 'Dr. Katherine Johnson', email: 'k.johnson@univ.edu', deptId: 'MATH', deptName: 'Mathematics', status: 'Active', accountId: 4, sectionCount: 1 },
    { teacherId: 'T003', fullName: 'Dr. Grace Hopper', email: 'g.hopper@univ.edu', deptId: 'CS', deptName: 'Computer Science', status: 'Active', accountId: 5, sectionCount: 1 },
];

// ============================================
// MOCK COURSES
// ============================================

export const mockCourses: CourseDto[] = [
    { courseId: 'CS101', courseName: 'Introduction to Computer Science', credits: 4, deptId: 'CS', deptName: 'Computer Science', description: 'Foundational concepts in computing', sectionCount: 2 },
    { courseId: 'CS201', courseName: 'Data Structures & Algorithms', credits: 4, deptId: 'CS', deptName: 'Computer Science', description: 'Core data structures and algorithms', sectionCount: 1 },
    { courseId: 'CS450', courseName: 'Machine Learning', credits: 4, deptId: 'CS', deptName: 'Computer Science', description: 'Fundamentals of machine learning', sectionCount: 0 },
    { courseId: 'MATH201', courseName: 'Linear Algebra', credits: 3, deptId: 'MATH', deptName: 'Mathematics', description: 'Vectors, matrices, and linear transformations', sectionCount: 1 },
    { courseId: 'ENG102', courseName: 'Academic Writing', credits: 3, deptId: 'ENG', deptName: 'English Literature', description: 'Research and academic writing skills', sectionCount: 0 },
];

// ============================================
// MOCK SECTIONS
// ============================================

export const mockSections: SectionDto[] = [
    { sectionId: 1, courseId: 'CS101', courseName: 'Introduction to Computer Science', semester: 'Spring2026', teacherId: 'T001', teacherName: 'Dr. Alan Turing', capacity: 50, enrolledCount: 2, status: 'Open', isGradeLocked: false, schedule: 'Mon, Wed 10:00-11:30', room: 'Science 101' },
    { sectionId: 2, courseId: 'CS101', courseName: 'Introduction to Computer Science', semester: 'Spring2026', teacherId: 'T003', teacherName: 'Dr. Grace Hopper', capacity: 50, enrolledCount: 1, status: 'Open', isGradeLocked: false, schedule: 'Tue, Thu 14:00-15:30', room: 'Science 102' },
    { sectionId: 3, courseId: 'CS201', courseName: 'Data Structures & Algorithms', semester: 'Spring2026', teacherId: 'T001', teacherName: 'Dr. Alan Turing', capacity: 40, enrolledCount: 1, status: 'Open', isGradeLocked: false, schedule: 'Mon, Wed, Fri 09:00-10:00', room: 'Tech Lab 201' },
    { sectionId: 4, courseId: 'MATH201', courseName: 'Linear Algebra', semester: 'Spring2026', teacherId: 'T002', teacherName: 'Dr. Katherine Johnson', capacity: 45, enrolledCount: 1, status: 'Open', isGradeLocked: false, schedule: 'Tue, Thu 10:00-11:30', room: 'Math Hall 101' },
];

// ============================================
// MOCK ENROLLMENTS
// ============================================

export const mockEnrollments: EnrollmentDto[] = [
    { enrollmentId: 1, studentId: '2024001', studentName: 'Alice Weaver', sectionId: 1, courseName: 'Introduction to Computer Science', semester: 'Spring2026', enrollDate: '2026-01-10T00:00:00Z', status: 'Enrolled', grade: { gradeId: 1, enrollmentId: 1, midterm: 85, final: 88, other: 90, gpaPoint: 3.5, letterGrade: 'B+', updatedAt: '2026-01-15T00:00:00Z', updatedBy: 'T001' } },
    { enrollmentId: 2, studentId: '2024001', studentName: 'Alice Weaver', sectionId: 4, courseName: 'Linear Algebra', semester: 'Spring2026', enrollDate: '2026-01-10T00:00:00Z', status: 'Enrolled', grade: { gradeId: 2, enrollmentId: 2, midterm: 92, final: 90, other: 88, gpaPoint: 3.7, letterGrade: 'A-', updatedAt: '2026-01-15T00:00:00Z', updatedBy: 'T002' } },
    { enrollmentId: 3, studentId: '2024002', studentName: 'Bob Miller', sectionId: 3, courseName: 'Data Structures & Algorithms', semester: 'Spring2026', enrollDate: '2026-01-12T00:00:00Z', status: 'Enrolled' },
    { enrollmentId: 4, studentId: '2023015', studentName: 'Charlie Brown', sectionId: 2, courseName: 'Introduction to Computer Science', semester: 'Spring2026', enrollDate: '2026-01-08T00:00:00Z', status: 'Enrolled' },
];

// ============================================
// MOCK GRADES
// ============================================

export const mockGrades: GradeDto[] = [
    { gradeId: 1, enrollmentId: 1, midterm: 85, final: 88, other: 90, gpaPoint: 3.5, letterGrade: 'B+', updatedAt: '2026-01-15T00:00:00Z', updatedBy: 'T001' },
    { gradeId: 2, enrollmentId: 2, midterm: 92, final: 90, other: 88, gpaPoint: 3.7, letterGrade: 'A-', updatedAt: '2026-01-15T00:00:00Z', updatedBy: 'T002' },
];

// ============================================
// MOCK DASHBOARD STATS
// ============================================

export const mockDashboardStats: DashboardStatsDto = {
    totalStudents: 3,
    totalTeachers: 3,
    totalCourses: 5,
    totalEnrollments: 4,
    activeSections: 4,
    totalDepartments: 5,
};

// ============================================
// Helper function to simulate API delay
// ============================================

export const simulateDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));
