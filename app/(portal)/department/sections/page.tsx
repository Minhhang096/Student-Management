"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Plus, MoreVertical, Clock, MapPin } from "lucide-react";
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
import { Progress } from "@/components/ui/progress";
import { courseSections as initialSections, courses, teachers } from "@/lib/mock-db";
import type { CourseSection } from "@/lib/db-types";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

const statusColors: Record<string, string> = {
    OPEN: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    CLOSED: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    CANCELED: "bg-red-500/10 text-red-600 border-red-500/20",
};

export default function DepartmentSectionsPage() {
    const [sections] = useState<CourseSection[]>(initialSections);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [termFilter, setTermFilter] = useState<string>("all");

    const filteredSections = useMemo(() => {
        return sections.filter(section => {
            const course = courses.find(c => c.id === section.courseId);
            const matchesSearch = course?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                section.courseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                section.sectionNumber.includes(searchTerm);
            const matchesStatus = statusFilter === "all" || section.status === statusFilter;
            const matchesTerm = termFilter === "all" || section.term === termFilter;
            return matchesSearch && matchesStatus && matchesTerm;
        });
    }, [sections, searchTerm, statusFilter, termFilter]);

    const terms = [...new Set(sections.map(s => s.term))];

    const stats = {
        total: sections.length,
        open: sections.filter(s => s.status === 'OPEN').length,
        closed: sections.filter(s => s.status === 'CLOSED').length,
        totalCapacity: sections.reduce((sum, s) => sum + s.capacity, 0),
        totalEnrolled: sections.reduce((sum, s) => sum + s.enrolledCount, 0),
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
                    <Badge variant="outline" className="mb-2 bg-purple-500/10 text-purple-600 border-purple-500/20">
                        Section Management
                    </Badge>
                    <h2 className="text-3xl font-bold tracking-tight">Course Sections</h2>
                    <p className="text-muted-foreground">
                        Manage course sections, schedules, and capacity
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Section
                </Button>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-4">
                {[
                    { label: "Total Sections", value: stats.total, color: "text-foreground" },
                    { label: "Open Sections", value: stats.open, color: "text-emerald-600" },
                    { label: "Closed Sections", value: stats.closed, color: "text-amber-600" },
                    { label: "Overall Enrollment", value: `${stats.totalEnrolled}/${stats.totalCapacity}`, color: "text-foreground", showProgress: true },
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
                                {stat.showProgress && (
                                    <Progress value={(stats.totalEnrolled / stats.totalCapacity) * 100} className="h-2 mt-2" />
                                )}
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
                                <Input placeholder="Search sections..." className="pl-8" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                            </div>
                            <div className="flex gap-2">
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger className="w-[130px]"><SelectValue placeholder="Status" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Status</SelectItem>
                                        <SelectItem value="OPEN">Open</SelectItem>
                                        <SelectItem value="CLOSED">Closed</SelectItem>
                                        <SelectItem value="CANCELED">Canceled</SelectItem>
                                    </SelectContent>
                                </Select>
                                <Select value={termFilter} onValueChange={setTermFilter}>
                                    <SelectTrigger className="w-[150px]"><SelectValue placeholder="Term" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Terms</SelectItem>
                                        {terms.map(term => (<SelectItem key={term} value={term}>{term}</SelectItem>))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Section</TableHead>
                                    <TableHead>Instructor</TableHead>
                                    <TableHead>Schedule</TableHead>
                                    <TableHead className="text-center">Enrollment</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-[80px]">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredSections.map((section, index) => {
                                    const course = courses.find(c => c.id === section.courseId);
                                    const teacher = teachers.find(t => t.id === section.teacherId);
                                    const fillRate = (section.enrolledCount / section.capacity) * 100;

                                    return (
                                        <motion.tr
                                            key={section.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.03 }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <TableCell>
                                                <div>
                                                    <div className="font-medium group-hover:text-primary transition-colors">{course?.name}</div>
                                                    <div className="text-xs text-muted-foreground">{section.courseId} - Section {section.sectionNumber}</div>
                                                    <div className="text-xs text-muted-foreground">{section.term}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell><div className="font-medium">{teacher?.fullName}</div></TableCell>
                                            <TableCell>
                                                <div className="text-sm">
                                                    <div className="flex items-center gap-1"><Clock className="h-3 w-3" />{section.schedule || "TBD"}</div>
                                                    <div className="flex items-center gap-1 text-muted-foreground"><MapPin className="h-3 w-3" />{section.room || "TBD"}</div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-1 w-24">
                                                    <div className="text-sm font-medium text-center">{section.enrolledCount}/{section.capacity}</div>
                                                    <Progress value={fillRate} className="h-2" />
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline" className={statusColors[section.status]}>{section.status}</Badge>
                                            </TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem>View Roster</DropdownMenuItem>
                                                        <DropdownMenuItem>Edit Section</DropdownMenuItem>
                                                        <DropdownMenuItem>Manage Enrollment</DropdownMenuItem>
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
