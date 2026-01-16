"use client";

import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
    const footerLinks = {
        academics: [
            { title: "Undergraduate", href: "#" },
            { title: "Graduate", href: "#" },
            { title: "Online Programs", href: "#" },
            { title: "Research", href: "#" },
        ],
        admissions: [
            { title: "Apply", href: "/register" },
            { title: "Visit Campus", href: "#" },
            { title: "Financial Aid", href: "#" },
            { title: "Tuition & Fees", href: "#" },
        ],
        campus: [
            { title: "Student Life", href: "#" },
            { title: "Housing", href: "#" },
            { title: "Dining", href: "#" },
            { title: "Athletics", href: "#" },
        ],
        about: [
            { title: "Our Mission", href: "#" },
            { title: "Leadership", href: "#" },
            { title: "News & Events", href: "#" },
            { title: "Careers", href: "#" },
        ],
    };

    const socialLinks = [
        { icon: Facebook, href: "#", label: "Facebook" },
        { icon: Twitter, href: "#", label: "Twitter" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
        { icon: Instagram, href: "#", label: "Instagram" },
    ];

    return (
        <footer className="bg-muted/30 border-t">
            <div className="container px-4 py-12 md:py-16 mx-auto">
                {/* Top Section */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-6 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2 space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                                <GraduationCap className="h-5 w-5 text-primary-foreground" />
                            </div>
                            <span className="text-lg font-bold">Apex University</span>
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            Excellence in education since 1850. Shaping leaders and innovators for over a century.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <MapPin className="h-4 w-4" />
                                <span>123 University Ave, Cambridge, MA 02138</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Phone className="h-4 w-4" />
                                <span>(617) 555-1234</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4" />
                                <span>info@apexuniversity.edu</span>
                            </div>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="font-semibold mb-4">Academics</h3>
                        <ul className="space-y-2">
                            {footerLinks.academics.map((link) => (
                                <li key={link.title}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Admissions</h3>
                        <ul className="space-y-2">
                            {footerLinks.admissions.map((link) => (
                                <li key={link.title}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">Campus Life</h3>
                        <ul className="space-y-2">
                            {footerLinks.campus.map((link) => (
                                <li key={link.title}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-4">About</h3>
                        <ul className="space-y-2">
                            {footerLinks.about.map((link) => (
                                <li key={link.title}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {link.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator className="my-8" />

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} Apex University. All rights reserved.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-2">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;
                            return (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted transition-colors"
                                    aria-label={social.label}
                                >
                                    <Icon className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                                </Link>
                            );
                        })}
                    </div>

                    {/* Legal Links */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <Link href="#" className="hover:text-foreground transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="hover:text-foreground transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
