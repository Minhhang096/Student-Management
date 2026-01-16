"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, FlaskConical, Building2, Lightbulb, Globe } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const programs = [
    {
        icon: BookOpen,
        title: "Liberal Arts & Sciences",
        description: "Explore the humanities, social sciences, and natural sciences with distinguished faculty.",
        courses: "45+ Majors",
    },
    {
        icon: FlaskConical,
        title: "Engineering & Technology",
        description: "Cutting-edge programs in engineering, computer science, and applied sciences.",
        courses: "30+ Specializations",
    },
    {
        icon: Building2,
        title: "Business & Economics",
        description: "Prepare for leadership roles with our renowned business and economics programs.",
        courses: "20+ Concentrations",
    },
    {
        icon: Users,
        title: "Medicine & Health",
        description: "World-class medical education and research in healthcare and life sciences.",
        courses: "15+ Programs",
    },
    {
        icon: Lightbulb,
        title: "Innovation & Design",
        description: "Foster creativity and entrepreneurship through interdisciplinary programs.",
        courses: "25+ Programs",
    },
    {
        icon: Globe,
        title: "Global Studies",
        description: "Engage with international affairs, languages, and cross-cultural studies.",
        courses: "35+ Programs",
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
};

export function Programs() {
    return (
        <section id="programs" className="py-16 md:py-24 bg-background">
            <div className="container px-4 md:px-6 lg:px-8 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-4 mb-12 md:mb-16"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                        World-Class Academic Programs
                    </h2>
                    <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                        Choose from over 150 undergraduate and graduate programs designed to prepare you for success.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {programs.map((program) => {
                        const Icon = program.icon;
                        return (
                            <motion.div key={program.title} variants={item}>
                                <Card className="h-full group hover:shadow-xl hover:border-primary/50 hover:scale-105 transition-all duration-300">
                                    <CardHeader>
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                            <Icon className="h-6 w-6 text-primary" />
                                        </div>
                                        <CardTitle className="text-xl">{program.title}</CardTitle>
                                        <CardDescription className="text-xs text-primary font-medium">
                                            {program.courses}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {program.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
