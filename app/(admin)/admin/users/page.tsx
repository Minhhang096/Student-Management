"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
    Search, Plus, MoreVertical, Mail, Key,
    Lock, Unlock, Users, UserCheck, UserX, ChevronDown, Trash2
} from "lucide-react";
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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { useDeleteConfirm } from "@/components/ui/delete-confirm-dialog";
import { userAccounts as initialUsers, students, teachers, departments } from "@/lib/mock-db";
import type { UserAccount, Role } from "@/lib/db-types";

const roleColors: Record<Role, string> = {
    ADMIN: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    DEPARTMENT: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    TEACHER: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    STUDENT: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
};

export default function AdminUsersPage() {
    const router = useRouter();
    const [users, setUsers] = useState<UserAccount[]>(initialUsers);
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState<string>("all");
    const [statusFilter, setStatusFilter] = useState<string>("all");
    const [isResetPasswordDialogOpen, setIsResetPasswordDialogOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserAccount | null>(null);
    const { isOpen: isDeleteDialogOpen, itemToDelete, openDeleteDialog, handleConfirm: handleDeleteConfirm, handleClose: handleDeleteClose, DeleteDialog } = useDeleteConfirm();

    const filteredUsers = useMemo(() => {
        return users.filter(user => {
            const matchesSearch = user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.id.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesRole = roleFilter === "all" || user.role === roleFilter;
            const matchesStatus = statusFilter === "all" ||
                (statusFilter === "active" && !user.isLocked) ||
                (statusFilter === "locked" && user.isLocked);
            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [users, searchTerm, roleFilter, statusFilter]);

    // Get department for user
    const getUserDepartment = (user: UserAccount): string => {
        if (user.role === 'STUDENT') {
            const student = students.find(s => s.userId === user.id);
            if (student) {
                const dept = departments.find(d => d.id === student.departmentId);
                return dept?.name || '-';
            }
        }
        if (user.role === 'TEACHER') {
            const teacher = teachers.find(t => t.userId === user.id);
            if (teacher) {
                const dept = departments.find(d => d.id === teacher.departmentId);
                return dept?.name || '-';
            }
        }
        if (user.role === 'DEPARTMENT') {
            return 'Department Management';
        }
        return 'Administration';
    };

    // Stats
    const stats = {
        total: users.length,
        active: users.filter(u => !u.isLocked).length,
        locked: users.filter(u => u.isLocked).length,
        byRole: {
            ADMIN: users.filter(u => u.role === 'ADMIN').length,
            DEPARTMENT: users.filter(u => u.role === 'DEPARTMENT').length,
            TEACHER: users.filter(u => u.role === 'TEACHER').length,
            STUDENT: users.filter(u => u.role === 'STUDENT').length,
        }
    };

    const handleLockUser = (userId: string) => {
        setUsers(users.map(u => u.id === userId ? { ...u, isLocked: true } : u));
        toast.success("User account locked");
    };

    const handleUnlockUser = (userId: string) => {
        setUsers(users.map(u => u.id === userId ? { ...u, isLocked: false } : u));
        toast.success("User account unlocked");
    };

    const handleResetPassword = (user: UserAccount) => {
        setSelectedUser(user);
        setIsResetPasswordDialogOpen(true);
    };

    const confirmResetPassword = () => {
        if (selectedUser) {
            toast.success(`Password reset email sent to ${selectedUser.email}`);
            setIsResetPasswordDialogOpen(false);
            setSelectedUser(null);
        }
    };

    // Navigate to add user page with role
    const handleAddUser = (role: Role) => {
        router.push(`/admin/users/new?role=${role}`);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">User Management</h2>
                    <p className="text-muted-foreground">
                        Manage user accounts, roles, and permissions
                    </p>
                </div>
                {/* Dropdown to select role and navigate to add user page */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create User
                            <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52">
                        <DropdownMenuItem onClick={() => handleAddUser('ADMIN')}>
                            <Badge variant="outline" className={`${roleColors.ADMIN} mr-3`}>Admin</Badge>
                            Administrator
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddUser('DEPARTMENT')}>
                            <Badge variant="outline" className={`${roleColors.DEPARTMENT} mr-3`}>Dept</Badge>
                            Department Head
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddUser('TEACHER')}>
                            <Badge variant="outline" className={`${roleColors.TEACHER} mr-3`}>Teacher</Badge>
                            Teacher
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleAddUser('STUDENT')}>
                            <Badge variant="outline" className={`${roleColors.STUDENT} mr-3`}>Student</Badge>
                            Student
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="py-4">
                        <CardDescription>Total Users</CardDescription>
                        <CardTitle className="text-2xl flex items-center gap-2">
                            <Users className="h-5 w-5 text-muted-foreground" />
                            {stats.total}
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="py-4">
                        <CardDescription>Active Users</CardDescription>
                        <CardTitle className="text-2xl text-emerald-600 flex items-center gap-2">
                            <UserCheck className="h-5 w-5" />
                            {stats.active}
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="py-4">
                        <CardDescription>Locked Accounts</CardDescription>
                        <CardTitle className="text-2xl text-red-600 flex items-center gap-2">
                            <UserX className="h-5 w-5" />
                            {stats.locked}
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="py-4">
                        <CardDescription>By Role</CardDescription>
                        <div className="flex gap-2 mt-1">
                            <Badge variant="outline" className={roleColors.ADMIN}>{stats.byRole.ADMIN}</Badge>
                            <Badge variant="outline" className={roleColors.DEPARTMENT}>{stats.byRole.DEPARTMENT}</Badge>
                            <Badge variant="outline" className={roleColors.TEACHER}>{stats.byRole.TEACHER}</Badge>
                            <Badge variant="outline" className={roleColors.STUDENT}>{stats.byRole.STUDENT}</Badge>
                        </div>
                    </CardHeader>
                </Card>
            </div>

            {/* Filters & Table */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                        <div className="relative flex-1 max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, email, ID..."
                                className="pl-8"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Select value={roleFilter} onValueChange={setRoleFilter}>
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="Role" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Roles</SelectItem>
                                    <SelectItem value="ADMIN">Admin</SelectItem>
                                    <SelectItem value="DEPARTMENT">Department</SelectItem>
                                    <SelectItem value="TEACHER">Teacher</SelectItem>
                                    <SelectItem value="STUDENT">Student</SelectItem>
                                </SelectContent>
                            </Select>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-[140px]">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="locked">Locked</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="w-[100px]">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={user.avatarUrl} />
                                                <AvatarFallback>{user.fullName.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className="font-medium">{user.fullName}</div>
                                                <div className="text-xs text-muted-foreground">{user.email}</div>
                                                <div className="text-xs text-muted-foreground font-mono">ID: {user.id}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={roleColors[user.role]}>
                                            {user.role}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {getUserDepartment(user)}
                                    </TableCell>
                                    <TableCell>
                                        {user.isLocked ? (
                                            <Badge variant="outline" className="bg-red-500/10 text-red-600 border-red-500/20">
                                                <Lock className="h-3 w-3 mr-1" />
                                                Locked
                                            </Badge>
                                        ) : (
                                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                                                Active
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Mail className="mr-2 h-4 w-4" />
                                                    Send Email
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                                                    <Key className="mr-2 h-4 w-4" />
                                                    Reset Password
                                                </DropdownMenuItem>
                                                {user.isLocked ? (
                                                    <DropdownMenuItem onClick={() => handleUnlockUser(user.id)}>
                                                        <Unlock className="mr-2 h-4 w-4" />
                                                        Unlock Account
                                                    </DropdownMenuItem>
                                                ) : (
                                                    <DropdownMenuItem onClick={() => handleLockUser(user.id)} className="text-red-600">
                                                        <Lock className="mr-2 h-4 w-4" />
                                                        Lock Account
                                                    </DropdownMenuItem>
                                                )}
                                                <DropdownMenuItem
                                                    onClick={() => openDeleteDialog(
                                                        { id: user.id, name: user.fullName },
                                                        () => {
                                                            setUsers(users.filter(u => u.id !== user.id));
                                                            toast.success(`User ${user.fullName} has been deleted`);
                                                        }
                                                    )}
                                                    className="text-red-600"
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete User
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Reset Password Dialog */}
            <Dialog open={isResetPasswordDialogOpen} onOpenChange={setIsResetPasswordDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Reset Password</DialogTitle>
                        <DialogDescription>
                            Send a password reset email to {selectedUser?.fullName}?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsResetPasswordDialogOpen(false)}>Cancel</Button>
                        <Button onClick={confirmResetPassword}>Send Reset Email</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <DeleteDialog />
        </div>
    );
}
