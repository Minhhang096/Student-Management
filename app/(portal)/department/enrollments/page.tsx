"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Plus, MoreVertical, GraduationCap, CheckCircle, XCircle, Clock } from "lucide-react";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { enrollments as initialEnrollments, students, courseSections, courses } from "@/lib/mock-db";
import type { Enrollment, EnrollmentStatus } from "@/lib/db-types";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const statusColors: Record<EnrollmentStatus, string> = {
    ENROLLED: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    COMPLETED: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    CANCELED: "bg-red-500/10 text-red-600 border-red-500/20",
};

const statusIcons: Record<EnrollmentStatus, React.ElementType> = {
    ENROLLED: Clock,
    COMPLETED: CheckCircle,
    CANCELED: XCircle,
};

export default function DepartmentEnrollmentsPage() {
    const [enrollmentList] = useState<Enrollment[]>(initialEnrollments);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const filteredEnrollments = useMemo(() => {
        return enrollmentList.filter(enrollment => {
            const student = students.find(s => s.id === enrollment.studentId);
            const section = courseSections.find(s => s.id === enrollment.sectionId);
            const course = section ? courses.find(c => c.id === section.courseId) : null;

            const matchesSearch = student?.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student?.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                section?.courseId.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === "all" || enrollment.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [enrollmentList, searchTerm, statusFilter]);

    const stats = {
        total: enrollmentList.length,
        enrolled: enrollmentList.filter(e => e.status === 'ENROLLED').length,
        completed: enrollmentList.filter(e => e.status === 'COMPLETED').length,
        canceled: enrollmentList.filter(e => e.status === 'CANCELED').length,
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
                    <Badge variant="outline" className="mb-2 bg-amber-500/10 text-amber-600 border-amber-500/20">
                        Enrollment Management
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight">Enrollment Management</h2>
                    <p className="text-muted-foreground">Manage course enrollments and registrations</p>
                </div>
                <Button><Plus className="mr-2 h-4 w-4" />New Enrollment</Button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
                {[
                    { label: "Total Enrollments", value: stats.total, icon: GraduationCap, color: "text-foreground" },
                    { label: "Active Enrollments", value: stats.enrolled, icon: Clock, color: "text-emerald-600" },
                    { label: "Completed", value: stats.completed, icon: CheckCircle, color: "text-blue-600" },
                    { label: "Canceled", value: stats.canceled, icon: XCircle, color: "text-red-600" },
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
                                <CardTitle className={`text-2xl flex items-center gap-2 ${stat.color}`}>
                                    <stat.icon className="h-5 w-5" />
                                    {stat.value}
                                </CardTitle>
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
                                <Input placeholder="Search enrollments..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            </div>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="ENROLLED">Enrolled</SelectItem>
                                    <SelectItem value="COMPLETED">Completed</SelectItem>
                                    <SelectItem value="CANCELED">Canceled</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Course</TableHead>
                                    <TableHead>Section</TableHead>
                                    <TableHead>Enrolled Date</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-[80px]">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredEnrollments.map((enrollment, index) => {
                                    const student = students.find(s => s.id === enrollment.studentId);
                                    const section = courseSections.find(s => s.id === enrollment.sectionId);
                                    const course = section ? courses.find(c => c.id === section.courseId) : null;
                                    const StatusIcon = statusIcons[enrollment.status];

                                    return (
                                        <motion.tr
                                            key={enrollment.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarFallback className="text-xs">{student?.fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <div className="font-medium group-hover:text-primary transition-colors">{student?.fullName}</div>
                                                        <div className="text-xs text-muted-foreground font-mono">{student?.id}</div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <div className="font-medium">{course?.name}</div>
                                                    <div className="text-xs text-muted-foreground">{section?.courseId}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell><Badge variant="outline">Section {section?.sectionNumber}</Badge></TableCell>
                                            <TableCell className="text-muted-foreground">{new Date(enrollment.enrollDate).toLocaleDateString()}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className={statusColors[enrollment.status]}>
                                                    <StatusIcon className="h-3 w-3 mr-1" />
                                                    {enrollment.status}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>View Details</DropdownMenuItem>
                                                        <DropdownMenuItem>Update Status</DropdownMenuItem>
                                                        <DropdownMenuItem className="text-red-600">Cancel Enrollment</DropdownMenuItem>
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
