-- University Management System Database Schema
-- MySQL Database Creation Script

-- Create database
CREATE DATABASE IF NOT EXISTS university_db;
USE university_db;

-- =============================================
-- TABLES
-- =============================================

-- Departments table
CREATE TABLE IF NOT EXISTS departments (
    dept_id VARCHAR(10) PRIMARY KEY,
    dept_name VARCHAR(100) NOT NULL
);

-- Classes table
CREATE TABLE IF NOT EXISTS classes (
    class_id VARCHAR(20) PRIMARY KEY,
    class_name VARCHAR(100) NOT NULL,
    dept_id VARCHAR(10) NOT NULL,
    cohort_year INT NOT NULL,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE RESTRICT
);

-- Accounts table
CREATE TABLE IF NOT EXISTS accounts (
    account_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    is_locked BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    role VARCHAR(20) NOT NULL DEFAULT 'Student',
    full_name VARCHAR(100),
    email VARCHAR(100)
);

-- Students table
CREATE TABLE IF NOT EXISTS students (
    student_id VARCHAR(20) PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    dob DATE,
    email VARCHAR(100),
    dept_id VARCHAR(10) NOT NULL,
    status VARCHAR(20) DEFAULT 'Active',
    class_id VARCHAR(20) NOT NULL,
    account_id INT,
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE RESTRICT,
    FOREIGN KEY (class_id) REFERENCES classes(class_id) ON DELETE RESTRICT,
    FOREIGN KEY (account_id) REFERENCES accounts(account_id) ON DELETE SET NULL
);

-- Teachers table
CREATE TABLE IF NOT EXISTS teachers (
    teacher_id VARCHAR(20) PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100),
    dept_id VARCHAR(10) NOT NULL,
    account_id INT,
    status VARCHAR(20) DEFAULT 'Active',
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE RESTRICT,
    FOREIGN KEY (account_id) REFERENCES accounts(account_id) ON DELETE SET NULL
);

-- Courses table
CREATE TABLE IF NOT EXISTS courses (
    course_id VARCHAR(20) PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    credits INT NOT NULL,
    dept_id VARCHAR(10) NOT NULL,
    description VARCHAR(500),
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ON DELETE RESTRICT
);

-- Sections table
CREATE TABLE IF NOT EXISTS sections (
    section_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id VARCHAR(20) NOT NULL,
    semester VARCHAR(20) NOT NULL,
    teacher_id VARCHAR(20) NOT NULL,
    capacity INT NOT NULL,
    status VARCHAR(20) DEFAULT 'Open',
    is_grade_locked BOOLEAN DEFAULT FALSE,
    schedule VARCHAR(100),
    room VARCHAR(50),
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE RESTRICT,
    FOREIGN KEY (teacher_id) REFERENCES teachers(teacher_id) ON DELETE RESTRICT
);

-- Enrollments table
CREATE TABLE IF NOT EXISTS enrollments (
    enrollment_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id VARCHAR(20) NOT NULL,
    section_id INT NOT NULL,
    enroll_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Enrolled',
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (section_id) REFERENCES sections(section_id) ON DELETE CASCADE,
    UNIQUE KEY unique_enrollment (student_id, section_id)
);

-- Grades table
CREATE TABLE IF NOT EXISTS grades (
    grade_id INT AUTO_INCREMENT PRIMARY KEY,
    enrollment_id INT NOT NULL UNIQUE,
    midterm DECIMAL(5,2),
    final DECIMAL(5,2),
    other DECIMAL(5,2),
    gpa_point DECIMAL(3,2),
    letter_grade VARCHAR(5),
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    updated_by VARCHAR(20),
    FOREIGN KEY (enrollment_id) REFERENCES enrollments(enrollment_id) ON DELETE CASCADE
);

-- =============================================
-- SEED DATA
-- =============================================

-- Insert Departments
INSERT INTO departments (dept_id, dept_name) VALUES
('CS', 'Computer Science'),
('MATH', 'Mathematics'),
('PHYS', 'Physics'),
('ENG', 'English Literature'),
('BIO', 'Biology');

-- Insert Classes
INSERT INTO classes (class_id, class_name, dept_id, cohort_year) VALUES
('CS2024A', 'Computer Science 2024 - Section A', 'CS', 2024),
('CS2024B', 'Computer Science 2024 - Section B', 'CS', 2024),
('MATH2024', 'Mathematics 2024', 'MATH', 2024),
('PHYS2023', 'Physics 2023', 'PHYS', 2023);

-- Insert Accounts (password is bcrypt hash of 'password123')
INSERT INTO accounts (account_id, username, password, role, full_name, email, is_locked, created_at) VALUES
(1, 'admin', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Admin', 'System Administrator', 'admin@univ.edu', FALSE, '2020-01-01'),
(2, 'department', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Department', 'Emily Davis', 'department@univ.edu', FALSE, '2020-01-01'),
(3, 'turing', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Teacher', 'Dr. Alan Turing', 'a.turing@univ.edu', FALSE, '2019-08-01'),
(4, 'johnson', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Teacher', 'Dr. Katherine Johnson', 'k.johnson@univ.edu', FALSE, '2019-08-01'),
(5, 'hopper', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Teacher', 'Dr. Grace Hopper', 'g.hopper@univ.edu', FALSE, '2019-08-01'),
(6, 'alice', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Student', 'Alice Weaver', 'alice.w@univ.edu', FALSE, '2024-09-01'),
(7, 'bob', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Student', 'Bob Miller', 'bob.m@univ.edu', FALSE, '2024-09-01'),
(8, 'charlie', '$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK', 'Student', 'Charlie Brown', 'charlie.b@univ.edu', FALSE, '2023-09-01');

-- Insert Teachers
INSERT INTO teachers (teacher_id, full_name, email, dept_id, account_id, status) VALUES
('T001', 'Dr. Alan Turing', 'a.turing@univ.edu', 'CS', 3, 'Active'),
('T002', 'Dr. Katherine Johnson', 'k.johnson@univ.edu', 'MATH', 4, 'Active'),
('T003', 'Dr. Grace Hopper', 'g.hopper@univ.edu', 'CS', 5, 'Active');

-- Insert Students
INSERT INTO students (student_id, fullname, email, dob, dept_id, class_id, account_id, status) VALUES
('2024001', 'Alice Weaver', 'alice.w@univ.edu', '2004-05-15', 'CS', 'CS2024A', 6, 'Active'),
('2024002', 'Bob Miller', 'bob.m@univ.edu', '2004-08-22', 'MATH', 'MATH2024', 7, 'Active'),
('2023015', 'Charlie Brown', 'charlie.b@univ.edu', '2003-03-10', 'PHYS', 'PHYS2023', 8, 'Active');

-- Insert Courses
INSERT INTO courses (course_id, course_name, credits, dept_id, description) VALUES
('CS101', 'Introduction to Computer Science', 4, 'CS', 'Foundational concepts in computing'),
('CS201', 'Data Structures & Algorithms', 4, 'CS', 'Core data structures and algorithms'),
('CS450', 'Machine Learning', 4, 'CS', 'Fundamentals of machine learning'),
('MATH201', 'Linear Algebra', 3, 'MATH', 'Vectors, matrices, and linear transformations'),
('ENG102', 'Academic Writing', 3, 'ENG', 'Research and academic writing skills');

-- Insert Sections
INSERT INTO sections (section_id, course_id, teacher_id, semester, capacity, status, is_grade_locked, schedule, room) VALUES
(1, 'CS101', 'T001', 'Spring2026', 50, 'Open', FALSE, 'Mon, Wed 10:00-11:30', 'Science 101'),
(2, 'CS101', 'T003', 'Spring2026', 50, 'Closed', FALSE, 'Tue, Thu 14:00-15:30', 'Science 102'),
(3, 'CS201', 'T001', 'Spring2026', 40, 'Open', FALSE, 'Mon, Wed, Fri 09:00-10:00', 'Tech Lab 201'),
(4, 'MATH201', 'T002', 'Spring2026', 45, 'Open', FALSE, 'Tue, Thu 10:00-11:30', 'Math Hall 101');

-- Insert Enrollments
INSERT INTO enrollments (enrollment_id, student_id, section_id, enroll_date, status) VALUES
(1, '2024001', 1, '2026-01-10', 'Enrolled'),
(2, '2024001', 4, '2026-01-10', 'Enrolled'),
(3, '2024002', 3, '2026-01-12', 'Enrolled'),
(4, '2023015', 2, '2026-01-08', 'Enrolled');

-- Insert Grades
INSERT INTO grades (grade_id, enrollment_id, midterm, final, other, gpa_point, letter_grade, updated_by) VALUES
(1, 1, 85.00, 88.00, 90.00, 3.50, 'B+', 'T001'),
(2, 2, 92.00, 90.00, 88.00, 3.70, 'A-', 'T002');

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX idx_students_dept ON students(dept_id);
CREATE INDEX idx_students_class ON students(class_id);
CREATE INDEX idx_teachers_dept ON teachers(dept_id);
CREATE INDEX idx_courses_dept ON courses(dept_id);
CREATE INDEX idx_sections_course ON sections(course_id);
CREATE INDEX idx_sections_teacher ON sections(teacher_id);
CREATE INDEX idx_sections_semester ON sections(semester);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_section ON enrollments(section_id);
