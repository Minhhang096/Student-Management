"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Plus, Check, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

// Mock Data
const availableCourses = [
    { id: "CS102", title: "Data Structures", credits: 4, professor: "Dr. Alan Turing", schedule: "Mon, Wed 14:00", department: "Computer Science", seats: 5 },
    { id: "CS201", title: "Web Development", credits: 3, professor: "Prof. Tim Berners-Lee", schedule: "Tue, Thu 10:00", department: "Computer Science", seats: 12 },
    { id: "MATH202", title: "Linear Algebra", credits: 4, professor: "Dr. Katherine Johnson", schedule: "Fri 09:00", department: "Mathematics", seats: 8 },
    { id: "ENG103", title: "Creative Writing", credits: 3, professor: "Prof. Maya Angelou", schedule: "Mon 16:00", department: "English", seats: 20 },
    { id: "PSY101", title: "Intro to Psychology", credits: 3, professor: "Dr. Sigmund Freud", schedule: "Wed 11:00", department: "Psychology", seats: 0 }, // Full
    { id: "ART101", title: "Studio Art I", credits: 2, professor: "Ms. Frida Kahlo", schedule: "Thu 13:00", department: "Art", seats: 3 },
];

export default function CourseRegistrationPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedDept, setSelectedDept] = useState("all");
    const [enrolledCourses, setEnrolledCourses] = useState<string[]>(["CS101", "MATH201", "ENG102", "PHYS150", "HIST110", "ART105"]);
    const currentCredits = 18; // Mock current credits
    const maxCredits = 22;

    const handleRegister = (courseId: string, courseTitle: string) => {
        if (currentCredits + 3 > maxCredits) { // Simplified check
            toast.error("Credit limit exceeded!");
            return;
        }
        setEnrolledCourses([...enrolledCourses, courseId]);
        toast.success(`Registered for ${courseTitle}`);
    };

    const filteredCourses = availableCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = selectedDept === "all" || course.department === selectedDept;
        return matchesSearch && matchesDept;
    });

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Course Registration</h2>
                    <p className="text-muted-foreground">
                        Browse and register for Spring 2026 courses
                    </p>
                </div>

                {/* Credit Limit Widget */}
                <Card className="w-full md:w-64 bg-secondary/50 border-none shadow-none">
                    <CardContent className="p-4 py-3">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium">Credit Load</span>
                            <span className={currentCredits > 18 ? "text-amber-600 font-bold" : ""}>
                                {currentCredits} / {maxCredits}
                            </span>
                        </div>
                        <Progress value={(currentCredits / maxCredits) * 100} className="h-2" />
                    </CardContent>
                </Card>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search by course name or code..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Select value={selectedDept} onValueChange={setSelectedDept}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        <SelectItem value="Computer Science">Computer Science</SelectItem>
                        <SelectItem value="Mathematics">Mathematics</SelectItem>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Psychology">Psychology</SelectItem>
                        <SelectItem value="Art">Art</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Course List */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-4"
            >
                {filteredCourses.map((course) => {
                    const isEnrolled = enrolledCourses.includes(course.id);
                    const isFull = course.seats === 0;

                    return (
                        <motion.div key={course.id} variants={item}>
                            <Card className="overflow-hidden hover:shadow-md transition-shadow">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        {/* Status Strip */}
                                        <div className={`w-full md:w-2 h-2 md:h-auto ${isEnrolled ? "bg-emerald-500" :
                                                isFull ? "bg-red-500" : "bg-blue-500"
                                            }`} />

                                        <div className="flex-1 p-6 flex flex-col md:flex-row justify-between gap-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="outline" className="font-mono text-xs">
                                                        {course.id}
                                                    </Badge>
                                                    <Badge variant="secondary" className="text-xs">
                                                        {course.department}
                                                    </Badge>
                                                </div>
                                                <h3 className="text-xl font-semibold">{course.title}</h3>
                                                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                                                    <span className="flex items-center">
                                                        <Info className="w-3 h-3 mr-1" />
                                                        {course.professor}
                                                    </span>
                                                    <span className="flex items-center">
                                                        <AlertCircle className="w-3 h-3 mr-1" />
                                                        {course.schedule}
                                                    </span>
                                                    <span className="font-medium text-foreground">
                                                        {course.credits} Credits
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-col items-end gap-3 min-w-[140px]">
                                                {isEnrolled ? (
                                                    <Button variant="outline" disabled className="w-full border-emerald-500 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10">
                                                        <Check className="mr-2 h-4 w-4" />
                                                        Registered
                                                    </Button>
                                                ) : isFull ? (
                                                    <Button variant="ghost" disabled className="w-full text-red-500">
                                                        Course Full
                                                    </Button>
                                                ) : (
                                                    <div className="flex flex-col gap-2 w-full">
                                                        <div className="text-xs text-right text-muted-foreground">
                                                            {course.seats} seats remaining
                                                        </div>
                                                        <Button onClick={() => handleRegister(course.id, course.title)}>
                                                            <Plus className="mr-2 h-4 w-4" />
                                                            Register
                                                        </Button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}

                {filteredCourses.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        No courses found matching your criteria.
                    </div>
                )}
            </motion.div>
        </div>
    );
}
