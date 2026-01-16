"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Mail, Lock, Eye, EyeOff, User, Loader2, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import type { UserRole } from "@/lib/types";

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [step, setStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        role: "" as UserRole | "",
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        // Student specific
        major: "",
        enrollmentYear: new Date().getFullYear(),
        // Staff specific
        department: "",
        officeLocation: "",
    });

    const handleNext = () => {
        if (step === 1) {
            if (!formData.email || !formData.password || !formData.confirmPassword) {
                toast.error("Please fill in all fields");
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                toast.error("Passwords do not match");
                return;
            }
            if (formData.password.length < 8) {
                toast.error("Password must be at least 8 characters");
                return;
            }
        }
        if (step === 2 && !formData.role) {
            toast.error("Please select a role");
            return;
        }
        setStep(step + 1);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.firstName || !formData.lastName || !formData.dateOfBirth) {
            toast.error("Please fill in all profile fields");
            return;
        }

        setIsSubmitting(true);

        try {
            const profile =
                formData.role === "Student"
                    ? {
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        dateOfBirth: formData.dateOfBirth,
                        major: formData.major,
                        enrollmentYear: formData.enrollmentYear,
                        gpa: 0,
                    }
                    : {
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        dateOfBirth: formData.dateOfBirth,
                        department: formData.department,
                        officeLocation: formData.officeLocation,
                        hireDate: new Date().toISOString().split("T")[0],
                    };

            const result = await register({
                email: formData.email,
                password: formData.password,
                role: formData.role as UserRole,
                profile,
            });

            if (result.success) {
                toast.success(result.message || "Registration successful!");
                setTimeout(() => {
                    router.push("/login");
                }, 1500);
            } else {
                toast.error(result.message || "Registration failed");
            }
        } catch (error) {
            toast.error("An error occurred during registration");
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="border-2 shadow-xl">
            <CardHeader className="space-y-3 text-center">
                <div className="flex justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                        <GraduationCap className="h-7 w-7 text-primary-foreground" />
                    </div>
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">
                    Create Account
                </CardTitle>
                <CardDescription className="text-base">
                    Join Apex University - Step {step} of 3
                </CardDescription>
            </CardHeader>

            <CardContent>
                {/* Step Indicators */}
                <div className="flex items-center justify-center mb-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center">
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${i < step
                                    ? "bg-primary text-primary-foreground"
                                    : i === step
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-muted text-muted-foreground"
                                    }`}
                            >
                                {i < step ? <Check className="h-4 w-4" /> : i}
                            </div>
                            {i < 3 && (
                                <div
                                    className={`h-0.5 w-12 mx-1 ${i < step ? "bg-primary" : "bg-muted"
                                        }`}
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step 1: Account Details */}
                {step === 1 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="john.smith@university.edu"
                                    className="pl-10"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="pl-10 pr-10"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="confirmPassword"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="pl-10"
                                    value={formData.confirmPassword}
                                    onChange={(e) =>
                                        setFormData({ ...formData, confirmPassword: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full" size="lg">
                            Continue
                        </Button>
                    </form>
                )}

                {/* Step 2: Role Selection */}
                {step === 2 && (
                    <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="role">Select Your Role</Label>
                            <Select
                                value={formData.role}
                                onValueChange={(value) => setFormData({ ...formData, role: value as UserRole })}
                            >
                                <SelectTrigger id="role">
                                    <SelectValue placeholder="Choose a role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Student">Student</SelectItem>
                                    <SelectItem value="Teacher">Teacher</SelectItem>
                                    <SelectItem value="Department">Department Staff</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className="text-xs text-muted-foreground mt-2">
                                Note: Admin accounts are created by existing administrators
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                                Back
                            </Button>
                            <Button type="submit" className="flex-1">
                                Continue
                            </Button>
                        </div>
                    </form>
                )}

                {/* Step 3: Profile Information */}
                {step === 3 && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">First Name</Label>
                                <Input
                                    id="firstName"
                                    placeholder="John"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    required
                                    disabled={isSubmitting}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input
                                    id="lastName"
                                    placeholder="Smith"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    required
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="dateOfBirth">Date of Birth</Label>
                            <Input
                                id="dateOfBirth"
                                type="date"
                                value={formData.dateOfBirth}
                                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                required
                                disabled={isSubmitting}
                            />
                        </div>

                        {formData.role === "Student" && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="major">Major</Label>
                                    <Input
                                        id="major"
                                        placeholder="e.g., Computer Science"
                                        value={formData.major}
                                        onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </>
                        )}

                        {(formData.role === "Teacher" || formData.role === "Department") && (
                            <>
                                <div className="space-y-2">
                                    <Label htmlFor="department">Department</Label>
                                    <Input
                                        id="department"
                                        placeholder="e.g., Computer Science"
                                        value={formData.department}
                                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="officeLocation">Office Location</Label>
                                    <Input
                                        id="officeLocation"
                                        placeholder="e.g., Science Building, Room 301"
                                        value={formData.officeLocation}
                                        onChange={(e) => setFormData({ ...formData, officeLocation: e.target.value })}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </>
                        )}

                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setStep(2)}
                                className="flex-1"
                                disabled={isSubmitting}
                            >
                                Back
                            </Button>
                            <Button type="submit" className="flex-1" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Creating...
                                    </>
                                ) : (
                                    "Create Account"
                                )}
                            </Button>
                        </div>
                    </form>
                )}
            </CardContent>

            <CardFooter className="flex-col space-y-2">
                <Separator />
                <p className="text-sm text-muted-foreground text-center pt-2">
                    Already have an account?{" "}
                    <Link href="/login" className="text-primary hover:underline font-medium">
                        Sign in
                    </Link>
                </p>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
                    ← Back to home
                </Link>
            </CardFooter>
        </Card>
    );
}
