"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Plus, MoreVertical, Users, UserCheck, Download, Loader2 } from "lucide-react";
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
import { toast } from "sonner";
import { studentsApi, departmentsApi, classesApi, StudentDto, DepartmentDto, ClassDto } from "@/lib/api-client";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const statusColors: Record<string, string> = {
    Active: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    OnLeave: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    Graduated: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Suspended: "bg-red-500/10 text-red-600 border-red-500/20",
};

export default function DepartmentStudentsPage() {
    const [studentList, setStudentList] = useState<StudentDto[]>([]);
    const [departments, setDepartments] = useState<DepartmentDto[]>([]);
    const [classes, setClasses] = useState<ClassDto[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState<string>("all");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    // Fetch data
    useEffect(() => {
        async function loadData() {
            setIsLoading(true);
            try {
                const [studentsRes, deptsRes, classesRes] = await Promise.all([
                    studentsApi.getAll(),
                    departmentsApi.getAll(),
                    classesApi.getAll()
                ]);
                
                if (studentsRes.success && studentsRes.data) {
                    setStudentList(studentsRes.data);
                }
                if (deptsRes.success && deptsRes.data) {
                    setDepartments(deptsRes.data);
                }
                if (classesRes.success && classesRes.data) {
                    setClasses(classesRes.data);
                }
            } catch (error) {
                toast.error("Failed to load data");
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        }
        loadData();
    }, []);

    const filteredStudents = useMemo(() => {
        return studentList.filter(student => {
            const matchesSearch = student.fullname.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (student.email?.toLowerCase() || '').includes(searchTerm.toLowerCase());
            const matchesDept = departmentFilter === "all" || student.deptId === departmentFilter;
            const matchesStatus = statusFilter === "all" || student.status === statusFilter;
            return matchesSearch && matchesDept && matchesStatus;
        });
    }, [studentList, searchTerm, departmentFilter, statusFilter]);

    const stats = {
        total: studentList.length,
        active: studentList.filter(s => s.status === 'Active').length,
        onLeave: studentList.filter(s => s.status === 'OnLeave').length,
        graduated: studentList.filter(s => s.status === 'Graduated').length,
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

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
                    <Badge variant="outline" className="mb-2 bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                        Student Records
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight">Student Directory</h2>
                    <p className="text-muted-foreground">Manage student records and enrollment status</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Download className="mr-2 h-4 w-4" />Export</Button>
                    <Button><Plus className="mr-2 h-4 w-4" />Add Student</Button>
                </div>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
                {[
                    { label: "Total Students", value: stats.total, icon: Users, color: "text-foreground" },
                    { label: "Active Students", value: stats.active, icon: UserCheck, color: "text-emerald-600" },
                    { label: "On Leave", value: stats.onLeave, color: "text-amber-600" },
                    { label: "Graduated", value: stats.graduated, color: "text-blue-600" },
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
                                    {stat.icon && <stat.icon className="h-5 w-5" />}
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
                                <Input placeholder="Search students..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            </div>
                            <div className="flex gap-2">
                                <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                                    <SelectTrigger className="w-[160px]"><SelectValue placeholder="Department" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Departments</SelectItem>
                                        {departments.map(dept => (<SelectItem key={dept.deptId} value={dept.deptId}>{dept.deptName}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-[130px]"><SelectValue placeholder="Status" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="Active">Active</SelectItem>
                                        <SelectItem value="OnLeave">On Leave</SelectItem>
                                        <SelectItem value="Graduated">Graduated</SelectItem>
                                        <SelectItem value="Suspended">Suspended</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Class</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-[80px]">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredStudents.map((student, index) => {
                                    const classGroup = classes.find(c => c.classId === student.classId);

                                    return (
                                        <motion.tr
                                            key={student.studentId}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-9 w-9">
                                                        <AvatarFallback>{student.fullname.substring(0, 2).toUpperCase()}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <div className="font-medium group-hover:text-primary transition-colors">{student.fullname}</div>
                                                        <div className="text-xs text-muted-foreground">{student.email}</div>
                                                        <div className="text-xs text-muted-foreground font-mono">ID: {student.studentId}</div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{student.deptName || student.deptId}</TableCell>
                                            <TableCell><Badge variant="outline">{classGroup?.className || student.classId}</Badge></TableCell>
                                            <TableCell><Badge variant="outline" className={statusColors[student.status] || ''}>{student.status}</Badge></TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>View Profile</DropdownMenuItem>
                                                        <DropdownMenuItem>Edit Student</DropdownMenuItem>
                                                        <DropdownMenuItem>View Transcript</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </motion.tr>
                                    );
                                })}
                            </TableBody>
                        </Table>
                        {filteredStudents.length === 0 && (
                            <div className="text-center py-12 text-muted-foreground">
                                {searchTerm ? "No students found matching your search" : "No students found"}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
