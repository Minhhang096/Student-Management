# University Management System - Database Schema

## Overview

This document describes the MySQL database schema for the University Management System.

---

## Entity Relationship Diagram

```
┌─────────────────┐
│   departments   │
│─────────────────│
│ dept_id (PK)    │◄──────────────────────────────────────────┐
│ dept_name       │                                           │
└────────┬────────┘                                           │
         │                                                    │
         │ 1:N                                                │
         ▼                                                    │
┌─────────────────┐       ┌─────────────────┐                │
│     classes     │       │    accounts     │                │
│─────────────────│       │─────────────────│                │
│ class_id (PK)   │◄──┐   │ account_id (PK) │◄──────┐        │
│ class_name      │   │   │ username        │       │        │
│ dept_id (FK)────│───┘   │ password        │       │        │
│ cohort_year     │       │ is_locked       │       │        │
└────────┬────────┘       │ created_at      │       │        │
         │                │ role            │       │        │
         │ 1:N            │ full_name       │       │        │
         ▼                │ email           │       │        │
┌─────────────────┐       └────────┬────────┘       │        │
│    students     │                │                │        │
│─────────────────│                │ 1:1            │        │
│ student_id (PK) │◄───────────────┼────────────────┤        │
│ fullname        │                │                │        │
│ dob             │                │                │        │
│ email           │                ▼                │        │
│ dept_id (FK)────│───────────────────────┐        │        │
│ status          │       ┌─────────────────┐      │        │
│ class_id (FK)───│──┐    │    teachers     │      │        │
│ account_id (FK) │  │    │─────────────────│      │        │
└────────┬────────┘  │    │ teacher_id (PK) │◄─────┼────────┤
         │           │    │ full_name       │      │        │
         │           │    │ email           │      │        │
         │           │    │ dept_id (FK)────│──────┼────────┘
         │           │    │ account_id (FK) │──────┘
         │           │    │ status          │
         │           │    └────────┬────────┘
         │           │             │
         │           │             │ 1:N
         │           │             ▼
         │           │    ┌─────────────────┐       ┌─────────────────┐
         │           │    │    sections     │       │     courses     │
         │           │    │─────────────────│       │─────────────────│
         │           │    │ section_id (PK) │       │ course_id (PK)  │◄──┐
         │           │    │ course_id (FK)──│──────►│ course_name     │   │
         │           │    │ semester        │       │ credits         │   │
         │           │    │ teacher_id (FK) │       │ dept_id (FK)────│───┘
         │           │    │ capacity        │       │ description     │
         │           │    │ status          │       └─────────────────┘
         │           │    │ is_grade_locked │
         │           │    │ schedule        │
         │           │    │ room            │
         │           │    └────────┬────────┘
         │           │             │
         │           │             │ 1:N
         │           │             ▼
         │           │    ┌─────────────────┐
         │           │    │   enrollments   │
         │           │    │─────────────────│
         │           └───►│ enrollment_id   │
         │                │ (PK)            │
         └───────────────►│ student_id (FK) │
                          │ section_id (FK) │
                          │ enroll_date     │
                          │ status          │
                          └────────┬────────┘
                                   │
                                   │ 1:1
                                   ▼
                          ┌─────────────────┐
                          │     grades      │
                          │─────────────────│
                          │ grade_id (PK)   │
                          │ enrollment_id   │
                          │ (FK, UNIQUE)    │
                          │ midterm         │
                          │ final           │
                          │ other           │
                          │ gpa_point       │
                          │ letter_grade    │
                          │ updated_at      │
                          │ updated_by      │
                          └─────────────────┘
```

---

## Tables

### 1. `departments`

Stores academic departments.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `dept_id` | VARCHAR(10) | PRIMARY KEY | Department code (e.g., "CS", "MATH") |
| `dept_name` | VARCHAR(100) | NOT NULL | Full department name |

**Example Data:**
```sql
('CS', 'Computer Science')
('MATH', 'Mathematics')
('PHYS', 'Physics')
```

---

### 2. `classes`

Stores student class groups by cohort year.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `class_id` | VARCHAR(20) | PRIMARY KEY | Class code (e.g., "CS2024A") |
| `class_name` | VARCHAR(100) | NOT NULL | Full class name |
| `dept_id` | VARCHAR(10) | FOREIGN KEY | References `departments.dept_id` |
| `cohort_year` | INT | NOT NULL | Year of enrollment (e.g., 2024) |

**Example Data:**
```sql
('CS2024A', 'Computer Science 2024 - Section A', 'CS', 2024)
('MATH2024', 'Mathematics 2024', 'MATH', 2024)
```

---

### 3. `accounts`

Stores user authentication and role information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `account_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Unique account ID |
| `username` | VARCHAR(50) | NOT NULL, UNIQUE | Login username |
| `password` | VARCHAR(255) | NOT NULL | BCrypt hashed password |
| `is_locked` | BOOLEAN | DEFAULT FALSE | Account lock status |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Account creation date |
| `role` | VARCHAR(20) | NOT NULL, DEFAULT 'Student' | User role |
| `full_name` | VARCHAR(100) | | User's full name |
| `email` | VARCHAR(100) | | User's email address |

**Roles:** `Admin`, `Department`, `Teacher`, `Student`

---

### 4. `students`

Stores student information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `student_id` | VARCHAR(20) | PRIMARY KEY | Student ID (e.g., "2024001") |
| `fullname` | VARCHAR(100) | NOT NULL | Student's full name |
| `dob` | DATE | | Date of birth |
| `email` | VARCHAR(100) | | Email address |
| `dept_id` | VARCHAR(10) | FOREIGN KEY, NOT NULL | Department |
| `status` | VARCHAR(20) | DEFAULT 'Active' | Student status |
| `class_id` | VARCHAR(20) | FOREIGN KEY, NOT NULL | Class group |
| `account_id` | INT | FOREIGN KEY | Linked user account |

**Status Values:** `Active`, `OnLeave`, `Graduated`, `Suspended`

---

### 5. `teachers`

Stores teacher/faculty information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `teacher_id` | VARCHAR(20) | PRIMARY KEY | Teacher ID (e.g., "T001") |
| `full_name` | VARCHAR(100) | NOT NULL | Teacher's full name |
| `email` | VARCHAR(100) | | Email address |
| `dept_id` | VARCHAR(10) | FOREIGN KEY, NOT NULL | Department |
| `account_id` | INT | FOREIGN KEY | Linked user account |
| `status` | VARCHAR(20) | DEFAULT 'Active' | Employment status |

**Status Values:** `Active`, `Inactive`

---

### 6. `courses`

Stores course catalog.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `course_id` | VARCHAR(20) | PRIMARY KEY | Course code (e.g., "CS101") |
| `course_name` | VARCHAR(100) | NOT NULL | Course title |
| `credits` | INT | NOT NULL | Credit hours |
| `dept_id` | VARCHAR(10) | FOREIGN KEY, NOT NULL | Owning department |
| `description` | VARCHAR(500) | | Course description |

**Example Data:**
```sql
('CS101', 'Introduction to Computer Science', 4, 'CS', 'Foundational concepts')
('MATH201', 'Linear Algebra', 3, 'MATH', 'Vectors and matrices')
```

---

### 7. `sections`

Stores course sections offered each semester.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `section_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Section ID |
| `course_id` | VARCHAR(20) | FOREIGN KEY, NOT NULL | Course |
| `semester` | VARCHAR(20) | NOT NULL | Semester (e.g., "Spring2026") |
| `teacher_id` | VARCHAR(20) | FOREIGN KEY, NOT NULL | Assigned teacher |
| `capacity` | INT | NOT NULL | Maximum enrollment |
| `status` | VARCHAR(20) | DEFAULT 'Open' | Section status |
| `is_grade_locked` | BOOLEAN | DEFAULT FALSE | Grade entry locked |
| `schedule` | VARCHAR(100) | | Meeting times |
| `room` | VARCHAR(50) | | Room location |

**Status Values:** `Open`, `Closed`, `Canceled`

---

### 8. `enrollments`

Stores student course enrollments.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `enrollment_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Enrollment ID |
| `student_id` | VARCHAR(20) | FOREIGN KEY, NOT NULL | Student |
| `section_id` | INT | FOREIGN KEY, NOT NULL | Section |
| `enroll_date` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Enrollment date |
| `status` | VARCHAR(20) | DEFAULT 'Enrolled' | Enrollment status |

**Constraints:** `UNIQUE (student_id, section_id)` - prevents duplicate enrollments

**Status Values:** `Enrolled`, `Completed`, `Dropped`, `Canceled`

---

### 9. `grades`

Stores student grades for enrollments.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `grade_id` | INT | PRIMARY KEY, AUTO_INCREMENT | Grade ID |
| `enrollment_id` | INT | FOREIGN KEY, UNIQUE, NOT NULL | Enrollment |
| `midterm` | DECIMAL(5,2) | | Midterm score (0-100) |
| `final` | DECIMAL(5,2) | | Final exam score (0-100) |
| `other` | DECIMAL(5,2) | | Other assessments (0-100) |
| `gpa_point` | DECIMAL(3,2) | | GPA points (0.0-4.0) |
| `letter_grade` | VARCHAR(5) | | Letter grade (A, B+, etc.) |
| `updated_at` | DATETIME | AUTO UPDATE | Last update timestamp |
| `updated_by` | VARCHAR(20) | | Teacher who updated |

**Grade Calculation:**
- Midterm: 30%
- Final: 50%
- Other: 20%

**GPA Scale:**
| Score | GPA | Grade |
|-------|-----|-------|
| 90-100 | 4.0 | A |
| 85-89 | 3.7 | A- |
| 80-84 | 3.3 | B+ |
| 75-79 | 3.0 | B |
| 70-74 | 2.7 | B- |
| 65-69 | 2.3 | C+ |
| 60-64 | 2.0 | C |
| 55-59 | 1.7 | C- |
| 50-54 | 1.0 | D |
| 0-49 | 0.0 | F |

---

## Indexes

```sql
CREATE INDEX idx_students_dept ON students(dept_id);
CREATE INDEX idx_students_class ON students(class_id);
CREATE INDEX idx_teachers_dept ON teachers(dept_id);
CREATE INDEX idx_courses_dept ON courses(dept_id);
CREATE INDEX idx_sections_course ON sections(course_id);
CREATE INDEX idx_sections_teacher ON sections(teacher_id);
CREATE INDEX idx_sections_semester ON sections(semester);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_section ON enrollments(section_id);
```

---

## Sample Queries

### Get all students in a department
```sql
SELECT s.*, c.class_name, d.dept_name
FROM students s
JOIN classes c ON s.class_id = c.class_id
JOIN departments d ON s.dept_id = d.dept_id
WHERE s.dept_id = 'CS';
```

### Get teacher's sections with enrollment count
```sql
SELECT sec.*, c.course_name, COUNT(e.enrollment_id) as enrolled
FROM sections sec
JOIN courses c ON sec.course_id = c.course_id
LEFT JOIN enrollments e ON sec.section_id = e.section_id
WHERE sec.teacher_id = 'T001'
GROUP BY sec.section_id;
```

### Get student's grades with course info
```sql
SELECT e.*, c.course_name, g.midterm, g.final, g.other, g.gpa_point, g.letter_grade
FROM enrollments e
JOIN sections sec ON e.section_id = sec.section_id
JOIN courses c ON sec.course_id = c.course_id
LEFT JOIN grades g ON e.enrollment_id = g.enrollment_id
WHERE e.student_id = '2024001';
```

### Calculate student GPA
```sql
SELECT s.student_id, s.fullname, AVG(g.gpa_point) as gpa
FROM students s
JOIN enrollments e ON s.student_id = e.student_id
JOIN grades g ON e.enrollment_id = g.enrollment_id
WHERE e.status = 'Completed'
GROUP BY s.student_id;
```

---

## Quick Reference

| Table | PK | Main FKs |
|-------|-----|----------|
| departments | dept_id | - |
| classes | class_id | dept_id |
| accounts | account_id | - |
| students | student_id | dept_id, class_id, account_id |
| teachers | teacher_id | dept_id, account_id |
| courses | course_id | dept_id |
| sections | section_id | course_id, teacher_id |
| enrollments | enrollment_id | student_id, section_id |
| grades | grade_id | enrollment_id |
