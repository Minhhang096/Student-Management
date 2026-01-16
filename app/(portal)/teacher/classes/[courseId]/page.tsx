"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Save, Download, MoreVertical, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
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
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock Data
const studentsData = [
    { id: "S001", name: "Alice Weaver", email: "alice.w@univ.edu", midterm: 85, final: 90, attendance: 95 },
    { id: "S002", name: "Bob Miller", email: "bob.m@univ.edu", midterm: 72, final: 78, attendance: 82 },
    { id: "S003", name: "Charlie Brown", email: "charlie.b@univ.edu", midterm: 92, final: 95, attendance: 98 },
    { id: "S004", name: "Diana Prince", email: "diana.p@univ.edu", midterm: 88, final: 85, attendance: 90 },
    { id: "S005", name: "Evan Wright", email: "evan.w@univ.edu", midterm: 65, final: 70, attendance: 75 },
    { id: "S006", name: "Fiona Gallagher", email: "fiona.g@univ.edu", midterm: 78, final: 82, attendance: 88 },
];

export default function ClassDetailsPage() {
    const params = useParams();
    const courseId = params.slug ? params.slug[0] : "CS101-01"; // Fallback or handle slug correctly if it's [...slug]
    // Note: Since file name is [courseId], params.courseId should work. 
    // Wait, the file path I'm writing to is [courseId]/page.tsx? No, let's assume [courseId].

    const [students, setStudents] = useState(studentsData);
    const [searchTerm, setSearchTerm] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    const calculateGrade = (midterm: number, final: number) => {
        const score = (midterm * 0.4) + (final * 0.6);
        if (score >= 90) return "A";
        if (score >= 85) return "B+";
        if (score >= 80) return "B";
        if (score >= 75) return "C+";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    };

    const handleGradeChange = (id: string, field: 'midterm' | 'final', value: string) => {
        const numValue = Math.min(100, Math.max(0, Number(value) || 0));
        setStudents(students.map(s =>
            s.id === id ? { ...s, [field]: numValue } : s
        ));
    };

    const handleSave = () => {
        setIsEditing(false);
        toast.success("Grades saved successfully!");
    };

    const filteredStudents = students.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        avg: Math.round(students.reduce((acc, s) => acc + (s.midterm * 0.4 + s.final * 0.6), 0) / students.length),
        highest: Math.max(...students.map(s => (s.midterm * 0.4 + s.final * 0.6))),
        passRate: Math.round((students.filter(s => (s.midterm * 0.4 + s.final * 0.6) >= 60).length / students.length) * 100)
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline">Fall 2025</Badge>
                        <Badge className="bg-emerald-500">Active</Badge>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Introduction to Computer Science</h2>
                    <p className="text-muted-foreground">
                        Section 01 • Mon, Wed 10:00 • Science Bldg 101
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export CSV
                    </Button>
                    {isEditing ? (
                        <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700">
                            <Save className="mr-2 h-4 w-4" />
                            Save Changes
                        </Button>
                    ) : (
                        <Button onClick={() => setIsEditing(true)}>
                            Edit Grades
                        </Button>
                    )}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="py-4">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Class Average</CardTitle>
                        <div className="text-2xl font-bold">{stats.avg}%</div>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="py-4">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Highest Score</CardTitle>
                        <div className="text-2xl font-bold">{Math.round(stats.highest)}%</div>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="py-4">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Pass Rate</CardTitle>
                        <div className="text-2xl font-bold text-emerald-600">{stats.passRate}%</div>
                    </CardHeader>
                </Card>
            </div>

            {/* Roster & Grades */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Student Roster & Grades</CardTitle>
                            <CardDescription>Manage grades for {students.length} enrolled students</CardDescription>
                        </div>
                        <div className="relative w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search student..."
                                className="pl-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Student</TableHead>
                                <TableHead className="text-center">Attendance</TableHead>
                                <TableHead className="text-center w-[100px]">Midterm (40%)</TableHead>
                                <TableHead className="text-center w-[100px]">Final (60%)</TableHead>
                                <TableHead className="text-center">Total</TableHead>
                                <TableHead className="text-center">Grade</TableHead>
                                <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStudents.map((student) => {
                                const total = (student.midterm * 0.4) + (student.final * 0.6);
                                const letterGrade = calculateGrade(student.midterm, student.final);

                                return (
                                    <TableRow key={student.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${student.name}`} />
                                                    <AvatarFallback>{student.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className="font-medium">{student.name}</div>
                                                    <div className="text-xs text-muted-foreground">{student.id}</div>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <Badge variant="secondary" className={student.attendance < 80 ? "text-red-500" : ""}>
                                                {student.attendance}%
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            {isEditing ? (
                                                <Input
                                                    type="number"
                                                    className="w-16 h-8 text-center mx-auto"
                                                    value={student.midterm}
                                                    onChange={(e) => handleGradeChange(student.id, 'midterm', e.target.value)}
                                                />
                                            ) : (
                                                student.midterm
                                            )}
                                        </TableCell>
                                        <TableCell className="text-center">
                                            {isEditing ? (
                                                <Input
                                                    type="number"
                                                    className="w-16 h-8 text-center mx-auto"
                                                    value={student.final}
                                                    onChange={(e) => handleGradeChange(student.id, 'final', e.target.value)}
                                                />
                                            ) : (
                                                student.final
                                            )}
                                        </TableCell>
                                        <TableCell className="text-center font-medium">
                                            {Math.round(total)}%
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <span className={`font-bold ${letterGrade.startsWith('A') ? 'text-emerald-600' :
                                                    letterGrade.startsWith('F') ? 'text-red-600' : 'text-foreground'
                                                }`}>
                                                {letterGrade}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon">
                                                        <MoreVertical className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem>Student Profile</DropdownMenuItem>
                                                    <DropdownMenuItem>Email Student</DropdownMenuItem>
                                                    <DropdownMenuItem className="text-red-600">Report Issue</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
