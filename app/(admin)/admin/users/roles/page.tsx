"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Shield, Plus, MoreVertical, Edit, Trash2, Check, X,
    Users, BookOpen, Settings, BarChart3, FileText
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
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { useDeleteConfirm } from "@/components/ui/delete-confirm-dialog";

interface Permission {
    id: string;
    name: string;
    description: string;
    category: string;
}

interface Role {
    id: string;
    name: string;
    description: string;
    userCount: number;
    permissions: string[];
    isSystem: boolean;
}

const permissions: Permission[] = [
    { id: "users.view", name: "View Users", description: "View user profiles and lists", category: "Users" },
    { id: "users.create", name: "Create Users", description: "Add new users to the system", category: "Users" },
    { id: "users.edit", name: "Edit Users", description: "Modify user information", category: "Users" },
    { id: "users.delete", name: "Delete Users", description: "Remove users from the system", category: "Users" },
    { id: "courses.view", name: "View Courses", description: "View course information", category: "Courses" },
    { id: "courses.create", name: "Create Courses", description: "Add new courses", category: "Courses" },
    { id: "courses.edit", name: "Edit Courses", description: "Modify course details", category: "Courses" },
    { id: "grades.view", name: "View Grades", description: "View student grades", category: "Grades" },
    { id: "grades.edit", name: "Edit Grades", description: "Modify student grades", category: "Grades" },
    { id: "reports.view", name: "View Reports", description: "Access system reports", category: "Reports" },
    { id: "settings.view", name: "View Settings", description: "View system settings", category: "Settings" },
    { id: "settings.edit", name: "Edit Settings", description: "Modify system settings", category: "Settings" },
];

const mockRoles: Role[] = [
    {
        id: "admin",
        name: "Administrator",
        description: "Full system access with all permissions",
        userCount: 3,
        permissions: permissions.map(p => p.id),
        isSystem: true
    },
    {
        id: "teacher",
        name: "Teacher",
        description: "Can manage classes and grades",
        userCount: 45,
        permissions: ["courses.view", "grades.view", "grades.edit", "users.view"],
        isSystem: true
    },
    {
        id: "student",
        name: "Student",
        description: "Basic access to view courses and grades",
        userCount: 1250,
        permissions: ["courses.view", "grades.view"],
        isSystem: true
    },
    {
        id: "dept_head",
        name: "Department Head",
        description: "Department-level management",
        userCount: 8,
        permissions: ["users.view", "courses.view", "courses.edit", "grades.view", "reports.view"],
        isSystem: false
    },
];

export default function RolesPermissionsPage() {
    const [roles, setRoles] = useState<Role[]>(mockRoles);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const { openDeleteDialog, DeleteDialog } = useDeleteConfirm();

    const permissionCategories = [...new Set(permissions.map(p => p.category))];

    const handleEditRole = (role: Role) => {
        setSelectedRole(role);
        setIsEditDialogOpen(true);
    };

    const handleDeleteRole = (role: Role) => {
        openDeleteDialog(
            { id: role.id, name: role.name },
            () => {
                setRoles(roles.filter(r => r.id !== role.id));
                toast.success(`Role "${role.name}" deleted successfully`);
            }
        );
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Roles & Permissions</h2>
                    <p className="text-muted-foreground">
                        Manage user roles and their access permissions
                    </p>
                </div>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Role
                </Button>
            </div>

            {/* Roles List */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {roles.map((role) => (
                    <motion.div
                        key={role.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="h-full">
                            <CardHeader className="pb-3">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                            <Shield className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{role.name}</CardTitle>
                                            {role.isSystem && (
                                                <Badge variant="secondary" className="text-xs mt-1">
                                                    System Role
                                                </Badge>
                                            )}
                                        </div>
                                    </div>
                                    {!role.isSystem && (
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreVertical className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem onClick={() => handleEditRole(role)}>
                                                    <Edit className="mr-2 h-4 w-4" />
                                                    Edit Role
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    onClick={() => handleDeleteRole(role)}
                                                    className="text-red-600"
                                                >
                                                    <Trash2 className="mr-2 h-4 w-4" />
                                                    Delete Role
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <CardDescription className="line-clamp-2">
                                    {role.description}
                                </CardDescription>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Users</span>
                                    <span className="font-medium">{role.userCount}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Permissions</span>
                                    <span className="font-medium">{role.permissions.length}</span>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {role.permissions.slice(0, 3).map((permId) => {
                                        const perm = permissions.find(p => p.id === permId);
                                        return perm ? (
                                            <Badge key={permId} variant="outline" className="text-xs">
                                                {perm.name}
                                            </Badge>
                                        ) : null;
                                    })}
                                    {role.permissions.length > 3 && (
                                        <Badge variant="outline" className="text-xs">
                                            +{role.permissions.length - 3} more
                                        </Badge>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {/* Permissions Reference Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Permissions Reference</CardTitle>
                    <CardDescription>Available permissions in the system</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Permission</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-center">Roles with Access</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {permissions.map((perm) => {
                                const rolesWithPerm = roles.filter(r => r.permissions.includes(perm.id));
                                return (
                                    <TableRow key={perm.id}>
                                        <TableCell className="font-medium">{perm.name}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary">{perm.category}</Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{perm.description}</TableCell>
                                        <TableCell className="text-center">
                                            <span className="font-medium">{rolesWithPerm.length}</span>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Create Role Dialog */}
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Create New Role</DialogTitle>
                        <DialogDescription>
                            Define a new role with specific permissions
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="roleName">Role Name</Label>
                            <Input id="roleName" placeholder="e.g., Department Assistant" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="roleDesc">Description</Label>
                            <Input id="roleDesc" placeholder="Describe what this role can do" />
                        </div>
                        <div className="grid gap-4">
                            <Label>Permissions</Label>
                            {permissionCategories.map((category) => (
                                <div key={category} className="space-y-2">
                                    <h4 className="font-medium text-sm">{category}</h4>
                                    <div className="grid grid-cols-2 gap-2">
                                        {permissions.filter(p => p.category === category).map((perm) => (
                                            <div key={perm.id} className="flex items-center space-x-2">
                                                <Checkbox id={perm.id} />
                                                <label htmlFor={perm.id} className="text-sm">
                                                    {perm.name}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={() => {
                            toast.success("Role created successfully");
                            setIsCreateDialogOpen(false);
                        }}>
                            Create Role
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <DeleteDialog />
        </div>
    );
}
