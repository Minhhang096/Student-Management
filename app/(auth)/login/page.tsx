"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { GraduationCap, User, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth, getRoleDashboardPath } from "@/lib/auth-context";
import { toast } from "sonner";

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const result = await login({
                username: formData.username,
                password: formData.password,
            });

            if (result.success && result.user) {
                toast.success("Login successful!");
                const dashboardPath = getRoleDashboardPath(result.user.role);
                setTimeout(() => {
                    router.push(dashboardPath);
                }, 500);
            } else {
                toast.error(result.message || "Login failed");
            }
        } catch (error) {
            toast.error("An error occurred during login");
            console.error(error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const fillDemoCredentials = (role: string) => {
        const credentials = {
            student: { username: "alice", password: "password123" },
            teacher: { username: "turing", password: "password123" },
            department: { username: "department", password: "password123" },
            admin: { username: "admin", password: "password123" },
        };
        const cred = credentials[role as keyof typeof credentials];
        if (cred) {
            setFormData(cred);
            toast.info(`Demo credentials filled for ${role}`);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Card className="border-2 shadow-xl">
                <CardHeader className="space-y-3 text-center">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
                        className="flex justify-center"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                            <GraduationCap className="h-7 w-7 text-primary-foreground" />
                        </div>
                    </motion.div>
                    <CardTitle className="text-2xl font-bold tracking-tight">
                        Welcome Back
                    </CardTitle>
                    <CardDescription className="text-base">
                        Sign in to access your Apex University account
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                <Input
                                    id="username"
                                    type="text"
                                    placeholder="Enter your username"
                                    className="pl-10"
                                    value={formData.username}
                                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                    required
                                    disabled={isSubmitting}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Password</Label>
                                <Link
                                    href="/forgot-password"
                                    className="text-xs text-primary hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>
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
                                    disabled={isSubmitting}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>

                    <div className="mt-6">
                        <Separator className="my-4" />
                        <p className="text-center text-sm text-muted-foreground mb-3">
                            Demo Accounts (for testing)
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fillDemoCredentials("student")}
                                disabled={isSubmitting}
                                className="transition-all hover:scale-105"
                            >
                                Student
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fillDemoCredentials("teacher")}
                                disabled={isSubmitting}
                                className="transition-all hover:scale-105"
                            >
                                Teacher
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fillDemoCredentials("department")}
                                disabled={isSubmitting}
                                className="transition-all hover:scale-105"
                            >
                                Department
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => fillDemoCredentials("admin")}
                                disabled={isSubmitting}
                                className="transition-all hover:scale-105"
                            >
                                Admin
                            </Button>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="flex-col space-y-2">
                    <Separator />
                    <p className="text-sm text-muted-foreground text-center pt-2">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="text-primary hover:underline font-medium">
                            Register here
                        </Link>
                    </p>
                    <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        ← Back to home
                    </Link>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
