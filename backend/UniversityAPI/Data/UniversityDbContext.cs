using Microsoft.EntityFrameworkCore;
using UniversityAPI.Models;

namespace UniversityAPI.Data;

public class UniversityDbContext : DbContext
{
    public UniversityDbContext(DbContextOptions<UniversityDbContext> options) : base(options)
    {
    }

    public DbSet<Department> Departments { get; set; }
    public DbSet<Class> Classes { get; set; }
    public DbSet<Account> Accounts { get; set; }
    public DbSet<Student> Students { get; set; }
    public DbSet<Teacher> Teachers { get; set; }
    public DbSet<Course> Courses { get; set; }
    public DbSet<Section> Sections { get; set; }
    public DbSet<Enrollment> Enrollments { get; set; }
    public DbSet<Grade> Grades { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Department configuration
        modelBuilder.Entity<Department>(entity =>
        {
            entity.HasKey(e => e.DeptId);
            entity.HasMany(d => d.Classes)
                  .WithOne(c => c.Department)
                  .HasForeignKey(c => c.DeptId);
            entity.HasMany(d => d.Students)
                  .WithOne(s => s.Department)
                  .HasForeignKey(s => s.DeptId);
            entity.HasMany(d => d.Teachers)
                  .WithOne(t => t.Department)
                  .HasForeignKey(t => t.DeptId);
            entity.HasMany(d => d.Courses)
                  .WithOne(c => c.Department)
                  .HasForeignKey(c => c.DeptId);
        });

        // Class configuration
        modelBuilder.Entity<Class>(entity =>
        {
            entity.HasKey(e => e.ClassId);
            entity.HasMany(c => c.Students)
                  .WithOne(s => s.Class)
                  .HasForeignKey(s => s.ClassId);
        });

        // Account configuration
        modelBuilder.Entity<Account>(entity =>
        {
            entity.HasKey(e => e.AccountId);
            entity.HasIndex(e => e.Username).IsUnique();
            entity.HasOne(a => a.Student)
                  .WithOne(s => s.Account)
                  .HasForeignKey<Student>(s => s.AccountId);
            entity.HasOne(a => a.Teacher)
                  .WithOne(t => t.Account)
                  .HasForeignKey<Teacher>(t => t.AccountId);
        });

        // Student configuration
        modelBuilder.Entity<Student>(entity =>
        {
            entity.HasKey(e => e.StudentId);
            entity.HasMany(s => s.Enrollments)
                  .WithOne(e => e.Student)
                  .HasForeignKey(e => e.StudentId);
        });

        // Teacher configuration
        modelBuilder.Entity<Teacher>(entity =>
        {
            entity.HasKey(e => e.TeacherId);
            entity.HasMany(t => t.Sections)
                  .WithOne(s => s.Teacher)
                  .HasForeignKey(s => s.TeacherId);
        });

        // Course configuration
        modelBuilder.Entity<Course>(entity =>
        {
            entity.HasKey(e => e.CourseId);
            entity.HasMany(c => c.Sections)
                  .WithOne(s => s.Course)
                  .HasForeignKey(s => s.CourseId);
        });

        // Section configuration
        modelBuilder.Entity<Section>(entity =>
        {
            entity.HasKey(e => e.SectionId);
            entity.HasMany(s => s.Enrollments)
                  .WithOne(e => e.Section)
                  .HasForeignKey(e => e.SectionId);
        });

        // Enrollment configuration
        modelBuilder.Entity<Enrollment>(entity =>
        {
            entity.HasKey(e => e.EnrollmentId);
            entity.HasIndex(e => new { e.StudentId, e.SectionId }).IsUnique();
            entity.HasOne(e => e.Grade)
                  .WithOne(g => g.Enrollment)
                  .HasForeignKey<Grade>(g => g.EnrollmentId);
        });

        // Grade configuration
        modelBuilder.Entity<Grade>(entity =>
        {
            entity.HasKey(e => e.GradeId);
        });

        // Seed data
        SeedData(modelBuilder);
    }

    private void SeedData(ModelBuilder modelBuilder)
    {
        // Seed Departments
        modelBuilder.Entity<Department>().HasData(
            new Department { DeptId = "CS", DeptName = "Computer Science" },
            new Department { DeptId = "MATH", DeptName = "Mathematics" },
            new Department { DeptId = "PHYS", DeptName = "Physics" },
            new Department { DeptId = "ENG", DeptName = "English Literature" },
            new Department { DeptId = "BIO", DeptName = "Biology" }
        );

        // Seed Classes
        modelBuilder.Entity<Class>().HasData(
            new Class { ClassId = "CS2024A", ClassName = "Computer Science 2024 - Section A", DeptId = "CS", CohortYear = 2024 },
            new Class { ClassId = "CS2024B", ClassName = "Computer Science 2024 - Section B", DeptId = "CS", CohortYear = 2024 },
            new Class { ClassId = "MATH2024", ClassName = "Mathematics 2024", DeptId = "MATH", CohortYear = 2024 },
            new Class { ClassId = "PHYS2023", ClassName = "Physics 2023", DeptId = "PHYS", CohortYear = 2023 }
        );

        // Seed Accounts (password is hashed "password123")
        modelBuilder.Entity<Account>().HasData(
            new Account { AccountId = 1, Username = "admin", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Admin", FullName = "System Administrator", Email = "admin@univ.edu", IsLocked = false, CreatedAt = new DateTime(2020, 1, 1) },
            new Account { AccountId = 2, Username = "department", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Department", FullName = "Emily Davis", Email = "department@univ.edu", IsLocked = false, CreatedAt = new DateTime(2020, 1, 1) },
            new Account { AccountId = 3, Username = "turing", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Teacher", FullName = "Dr. Alan Turing", Email = "a.turing@univ.edu", IsLocked = false, CreatedAt = new DateTime(2019, 8, 1) },
            new Account { AccountId = 4, Username = "johnson", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Teacher", FullName = "Dr. Katherine Johnson", Email = "k.johnson@univ.edu", IsLocked = false, CreatedAt = new DateTime(2019, 8, 1) },
            new Account { AccountId = 5, Username = "hopper", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Teacher", FullName = "Dr. Grace Hopper", Email = "g.hopper@univ.edu", IsLocked = false, CreatedAt = new DateTime(2019, 8, 1) },
            new Account { AccountId = 6, Username = "alice", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Student", FullName = "Alice Weaver", Email = "alice.w@univ.edu", IsLocked = false, CreatedAt = new DateTime(2024, 9, 1) },
            new Account { AccountId = 7, Username = "bob", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Student", FullName = "Bob Miller", Email = "bob.m@univ.edu", IsLocked = false, CreatedAt = new DateTime(2024, 9, 1) },
            new Account { AccountId = 8, Username = "charlie", Password = "$2a$11$K2vXsKpWkGqWy7E.U6TxKelIQR6.WZYpPJG3IWC5FbJXzRYk7DXPK", Role = "Student", FullName = "Charlie Brown", Email = "charlie.b@univ.edu", IsLocked = false, CreatedAt = new DateTime(2023, 9, 1) }
        );

        // Seed Teachers
        modelBuilder.Entity<Teacher>().HasData(
            new Teacher { TeacherId = "T001", FullName = "Dr. Alan Turing", Email = "a.turing@univ.edu", DeptId = "CS", AccountId = 3, Status = "Active" },
            new Teacher { TeacherId = "T002", FullName = "Dr. Katherine Johnson", Email = "k.johnson@univ.edu", DeptId = "MATH", AccountId = 4, Status = "Active" },
            new Teacher { TeacherId = "T003", FullName = "Dr. Grace Hopper", Email = "g.hopper@univ.edu", DeptId = "CS", AccountId = 5, Status = "Active" }
        );

        // Seed Students
        modelBuilder.Entity<Student>().HasData(
            new Student { StudentId = "2024001", Fullname = "Alice Weaver", Email = "alice.w@univ.edu", Dob = new DateTime(2004, 5, 15), DeptId = "CS", ClassId = "CS2024A", AccountId = 6, Status = "Active" },
            new Student { StudentId = "2024002", Fullname = "Bob Miller", Email = "bob.m@univ.edu", Dob = new DateTime(2004, 8, 22), DeptId = "MATH", ClassId = "MATH2024", AccountId = 7, Status = "Active" },
            new Student { StudentId = "2023015", Fullname = "Charlie Brown", Email = "charlie.b@univ.edu", Dob = new DateTime(2003, 3, 10), DeptId = "PHYS", ClassId = "PHYS2023", AccountId = 8, Status = "Active" }
        );

        // Seed Courses
        modelBuilder.Entity<Course>().HasData(
            new Course { CourseId = "CS101", CourseName = "Introduction to Computer Science", Credits = 4, DeptId = "CS", Description = "Foundational concepts in computing" },
            new Course { CourseId = "CS201", CourseName = "Data Structures & Algorithms", Credits = 4, DeptId = "CS", Description = "Core data structures and algorithms" },
            new Course { CourseId = "CS450", CourseName = "Machine Learning", Credits = 4, DeptId = "CS", Description = "Fundamentals of machine learning" },
            new Course { CourseId = "MATH201", CourseName = "Linear Algebra", Credits = 3, DeptId = "MATH", Description = "Vectors, matrices, and linear transformations" },
            new Course { CourseId = "ENG102", CourseName = "Academic Writing", Credits = 3, DeptId = "ENG", Description = "Research and academic writing skills" }
        );

        // Seed Sections
        modelBuilder.Entity<Section>().HasData(
            new Section { SectionId = 1, CourseId = "CS101", TeacherId = "T001", Semester = "Spring2026", Capacity = 50, Status = "Open", IsGradeLocked = false, Schedule = "Mon, Wed 10:00-11:30", Room = "Science 101" },
            new Section { SectionId = 2, CourseId = "CS101", TeacherId = "T003", Semester = "Spring2026", Capacity = 50, Status = "Closed", IsGradeLocked = false, Schedule = "Tue, Thu 14:00-15:30", Room = "Science 102" },
            new Section { SectionId = 3, CourseId = "CS201", TeacherId = "T001", Semester = "Spring2026", Capacity = 40, Status = "Open", IsGradeLocked = false, Schedule = "Mon, Wed, Fri 09:00-10:00", Room = "Tech Lab 201" },
            new Section { SectionId = 4, CourseId = "MATH201", TeacherId = "T002", Semester = "Spring2026", Capacity = 45, Status = "Open", IsGradeLocked = false, Schedule = "Tue, Thu 10:00-11:30", Room = "Math Hall 101" }
        );

        // Seed Enrollments
        modelBuilder.Entity<Enrollment>().HasData(
            new Enrollment { EnrollmentId = 1, StudentId = "2024001", SectionId = 1, EnrollDate = new DateTime(2026, 1, 10), Status = "Enrolled" },
            new Enrollment { EnrollmentId = 2, StudentId = "2024001", SectionId = 4, EnrollDate = new DateTime(2026, 1, 10), Status = "Enrolled" },
            new Enrollment { EnrollmentId = 3, StudentId = "2024002", SectionId = 3, EnrollDate = new DateTime(2026, 1, 12), Status = "Enrolled" },
            new Enrollment { EnrollmentId = 4, StudentId = "2023015", SectionId = 2, EnrollDate = new DateTime(2026, 1, 8), Status = "Enrolled" }
        );

        // Seed Grades
        modelBuilder.Entity<Grade>().HasData(
            new Grade { GradeId = 1, EnrollmentId = 1, Midterm = 85, Final = 88, Other = 90, GpaPoint = 3.5m, LetterGrade = "B+", UpdatedAt = DateTime.UtcNow, UpdatedBy = "T001" },
            new Grade { GradeId = 2, EnrollmentId = 2, Midterm = 92, Final = 90, Other = 88, GpaPoint = 3.7m, LetterGrade = "A-", UpdatedAt = DateTime.UtcNow, UpdatedBy = "T002" }
        );
    }
}
