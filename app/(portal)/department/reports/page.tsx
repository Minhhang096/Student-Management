"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Users, BookOpen, GraduationCap, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { courses, courseSections, students, enrollments, departments } from "@/lib/mock-db";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function DepartmentReportsPage() {
    const stats = {
        totalStudents: students.length,
        activeStudents: students.filter(s => s.status === 'ACTIVE').length,
        totalCourses: courses.length,
        totalSections: courseSections.length,
        openSections: courseSections.filter(s => s.status === 'OPEN').length,
        totalEnrollments: enrollments.length,
        activeEnrollments: enrollments.filter(e => e.status === 'ENROLLED').length,
        avgEnrollmentPerSection: Math.round(enrollments.length / courseSections.length * 10) / 10 || 0,
    };

    const enrollmentByDept = departments.map(dept => {
        const deptStudents = students.filter(s => s.departmentId === dept.id);
        const deptEnrollments = enrollments.filter(e => deptStudents.some(s => s.id === e.studentId));
        return { department: dept.name, id: dept.id, students: deptStudents.length, enrollments: deptEnrollments.length };
    });

    const reportCards = [
        { title: "Enrollment Report", description: "Student enrollment statistics and trends", icon: GraduationCap, color: "text-emerald-600", bgColor: "bg-emerald-500/10", stats: `${stats.activeEnrollments} active` },
        { title: "Course Analysis", description: "Course popularity and capacity utilization", icon: BookOpen, color: "text-blue-600", bgColor: "bg-blue-500/10", stats: `${stats.openSections} open sections` },
        { title: "Student Demographics", description: "Student distribution across departments", icon: Users, color: "text-purple-600", bgColor: "bg-purple-500/10", stats: `${stats.activeStudents} active` },
        { title: "Performance Metrics", description: "Academic performance summaries", icon: TrendingUp, color: "text-amber-600", bgColor: "bg-amber-500/10", stats: "Coming soon" },
    ];

    return (
        <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <Badge variant="outline" className="mb-2 bg-rose-500/10 text-rose-600 border-rose-500/20">
                        Analytics
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
                    <p className="text-muted-foreground">View academic reports and statistical analysis</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Calendar className="mr-2 h-4 w-4" />Select Period</Button>
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export All</Button>
                </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
                {[
                    { label: "Total Students", value: stats.totalStudents, sub: `${stats.activeStudents} active`, color: "text-foreground" },
                    { label: "Total Courses", value: stats.totalCourses, sub: `${stats.totalSections} sections`, color: "text-foreground" },
                    { label: "Total Enrollments", value: stats.totalEnrollments, sub: `${stats.avgEnrollmentPerSection} avg per section`, color: "text-foreground" },
                    { label: "Departments", value: departments.length, sub: "Active departments", color: "text-foreground" },
                ].map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <Card className="hover:shadow-md transition-shadow">
                            <CardHeader className="pb-2">
                                <CardDescription>{stat.label}</CardDescription>
                                <CardTitle className="text-3xl">{stat.value}</CardTitle>
                            </CardHeader>
                            <CardContent><p className="text-sm text-emerald-600">{stat.sub}</p></CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Report Cards */}
            <motion.div variants={itemVariants} className="space-y-4">
                <h3 className="text-xl font-semibold">Available Reports</h3>
                <div className="grid gap-4 md:grid-cols-2">
                    {reportCards.map((report, index) => {
                        const Icon = report.icon;
                        return (
                            <motion.div
                                key={report.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + index * 0.1 }}
                                whileHover={{ scale: 1.02, y: -2 }}
                            >
                                <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:border-primary/50">
                                    <CardHeader>
                                        <div className="flex items-start gap-4">
                                            <div className={`h-12 w-12 rounded-lg ${report.bgColor} flex items-center justify-center`}>
                                                <Icon className={`h-6 w-6 ${report.color}`} />
                                            </div>
                                            <div className="flex-1">
                                                <CardTitle className="text-lg">{report.title}</CardTitle>
                                                <CardDescription>{report.description}</CardDescription>
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-muted-foreground">{report.stats}</span>
                                            <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Generate</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Department Summary */}
            <motion.div variants={itemVariants}>
                <Card>
                    <CardHeader>
                        <CardTitle>Enrollment by Department</CardTitle>
                        <CardDescription>Student and enrollment distribution across departments</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                            {enrollmentByDept.map((dept, index) => (
                                <motion.div
                                    key={dept.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + index * 0.05 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                                >
                                    <div>
                                        <p className="font-medium">{dept.department}</p>
                                        <p className="text-sm text-muted-foreground">{dept.students} students</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-bold">{dept.enrollments}</p>
                                        <p className="text-sm text-muted-foreground">enrollments</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
