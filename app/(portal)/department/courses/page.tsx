"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Plus, MoreVertical, BookOpen, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { courses as initialCourses, courseSections, enrollments } from "@/lib/mock-db";
import type { Course } from "@/lib/db-types";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export default function DepartmentCoursesPage() {
    const [courseList] = useState<Course[]>(initialCourses);
    const [searchTerm, setSearchTerm] = useState("");
    const [levelFilter, setLevelFilter] = useState<string>("all");

    const filteredCourses = useMemo(() => {
        return courseList.filter(course => {
            const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.id.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesLevel = levelFilter === "all" || course.level === levelFilter;
            return matchesSearch && matchesLevel;
        });
    }, [courseList, searchTerm, levelFilter]);

    // Get stats for each course
    const getCourseStats = (courseId: string) => {
        const sections = courseSections.filter(s => s.courseId === courseId);
        const openSections = sections.filter(s => s.status === 'OPEN').length;
        const totalEnrolled = sections.reduce((sum, s) => sum + s.enrolledCount, 0);
        return { sections: sections.length, openSections, enrolled: totalEnrolled };
    };

    // Overall stats
    const stats = {
        total: courseList.length,
        withOpenSections: courseList.filter(c => courseSections.some(s => s.courseId === c.id && s.status === 'OPEN')).length,
        totalCredits: courseList.reduce((sum, c) => sum + c.credits, 0),
        totalEnrolled: enrollments.filter(e => e.status === 'ENROLLED').length,
    };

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
                    <Badge variant="outline" className="mb-2 bg-blue-500/10 text-blue-600 border-blue-500/20">
                        Course Management
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight">Course Catalog</h2>
                    <p className="text-muted-foreground">
                        Manage courses, prerequisites, and curriculum
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Add Course
                    </Button>
                </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
                {[
                    { label: "Total Courses", value: stats.total, color: "text-foreground" },
                    { label: "With Open Sections", value: stats.withOpenSections, color: "text-emerald-600" },
                    { label: "Total Credits Offered", value: stats.totalCredits, color: "text-foreground" },
                    { label: "Students Enrolled", value: stats.totalEnrolled, color: "text-blue-600" },
                ].map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                    >
                        <Card className="hover:shadow-md transition-shadow">
                            <CardHeader className="py-4">
                                <CardDescription>{stat.label}</CardDescription>
                                <CardTitle className={`text-2xl ${stat.color}`}>{stat.value}</CardTitle>
                            </CardHeader>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Filters & Table */}
            <motion.div variants={itemVariants}>
                <Card>
                    <CardHeader>
                        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                            <div className="relative flex-1 max-w-sm">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search courses..."
                                    className="pl-8"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <Select value={levelFilter} onValueChange={setLevelFilter}>
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="All Levels" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Levels</SelectItem>
                                    <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                                    <SelectItem value="Graduate">Graduate</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Course</TableHead>
                                    <TableHead className="text-center">Credits</TableHead>
                                    <TableHead className="text-center">Sections</TableHead>
                                    <TableHead className="text-center">Enrolled</TableHead>
                                    <TableHead>Level</TableHead>
                                    <TableHead className="w-[80px]">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredCourses.map((course, index) => {
                                    const stats = getCourseStats(course.id);
                                    return (
                                        <motion.tr
                                            key={course.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <TableCell>
                                                <div>
                                                    <div className="font-mono text-xs text-muted-foreground">{course.id}</div>
                                                    <div className="font-medium group-hover:text-primary transition-colors">{course.name}</div>
                                                    <div className="text-xs text-muted-foreground line-clamp-1">{course.description}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center font-medium">{course.credits}</TableCell>
                                            <TableCell className="text-center">
                                                <span className="font-medium">{stats.sections}</span>
                                                {stats.openSections > 0 && (
                                                    <span className="text-emerald-600 text-xs ml-1">({stats.openSections} open)</span>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-center">{stats.enrolled}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{course.level || "N/A"}</Badge>
                                            </TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>View Details</DropdownMenuItem>
                                                        <DropdownMenuItem>Edit Course</DropdownMenuItem>
                                                        <DropdownMenuItem>Manage Sections</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </motion.tr>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
