'use client';

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Globe, Link, Mail, X, ExternalLink, Code, Database, Sparkles } from "lucide-react";

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero", "about", "skills", "projects", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      { threshold: [0.3, 0.6, 0.8] }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const skillItems = [
    { title: "Frontend Development", description: "Crafting responsive interfaces with modern React and Tailwind workflows.", icon: Code, image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80" },
    { title: "Backend Development", description: "Building reliable APIs and scalable services for today’s web products.", icon: Database, image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80" },
    { title: "UI/UX Design", description: "Designing polished user experiences with clear visual hierarchy and flow.", icon: Sparkles, image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80" },
  ];

  const techStack = ["Next.js", "Node.js", "Express", "Prisma", "TypeScript", "JavaScript"];

  const projectItems = [
    { title: "Project One", description: "A modern SaaS dashboard built for fast, elegant product teams.", tag: "Next.js", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80" },
    { title: "Project Two", description: "An e-commerce experience focused on smooth conversions and storytelling.", tag: "React", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80" },
    { title: "Project Three", description: "A content platform designed for creators with strong editorial polish.", tag: "UI/UX", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      
      {/* 1. Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex-1 text-left text-xl font-bold tracking-tight">
            <a href="#hero">AkmalHossain</a>
          </div>

          <nav className="hidden flex-1 items-center justify-center gap-6 text-sm mb-8 font-medium md:flex">
            {[
              { id: "about", label: "About" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "contact", label: "Contact" },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-3 py-2 transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/60 hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex flex-1 justify-end">
            <Button asChild size="sm">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section id="hero" className="w-full px-0 pb-24 pt-0 mt-10 md:pb-28 lg:pb-32">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-8 shadow-sm sm:p-10 md:p-12 lg:p-16 xl:px-20 xl:py-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-20">
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="font-extrabold tracking-tight">
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl">Building Scalable</div>
                <div className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-3xl text-transparent sm:text-4xl md:text-5xl lg:text-6xl">Web Applications</div>
                <div className="text-xl sm:text-xl md:text-2xl lg:text-3xl">With Modern Technologies</div>
              </h1>              <p className="text-lg font-semibold sm:text-xl">
                <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">Hi, I am Akmal</span>
              </p>              <p className="mx-auto max-w-[42rem] leading-normal text-muted-foreground sm:text-md sm:leading-8 lg:mx-0">
               Full-Stack Developer passionate about creating fast, secure, and user-friendly web applications using React, Next.js, TypeScript, Node.js, Express and Prisma.
              </p>
              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <Button asChild>
                  <a href="#projects">View My Work</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#contact">Contact Me</a>
                </Button>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[680px]">
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.24),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.2),_transparent_35%)] blur-3xl"
                  animate={{
                    scale: [1, 1.08, 1],
                    rotate: [0, 8, -6, 0],
                    opacity: [0.65, 0.9, 0.7],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.img
                  src="/image2.svg"
                  alt="akmalhossain"
                  className="relative z-10 h-[420px] w-full rounded-[2rem] object-contain"
                  animate={{ y: [0, -8, 0], scale: [1, 1.01, 1] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="border-muted" />

      {/* 3. About Me Section */}
      <section id="about" className="w-full px-0 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[2rem] bg-slate-50/70 p-8 shadow-sm md:grid-cols-[1.05fr_0.95fr] md:p-10 lg:p-12 dark:bg-slate-900/50">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">About Me</h2>
            <p className="leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              I’m a full-stack AI-driven developer building modern web applications with a strong focus on product experience, performance, and intelligent automation. I work with Next.js, React, Prisma, Node.js, and Express to create fast, scalable, and user-friendly digital products.
            </p>
            <p className="leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              I enjoy turning complex ideas into simple, elegant solutions and combining clean architecture with AI-powered features that make products smarter and more useful.
            </p>
          </div>

          <div className="mx-auto w-full max-w-[420px]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
              alt="A creative developer working with a laptop"
              className="h-[280px] w-full rounded-[1.5rem] object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      <hr className="border-muted" />

      {/* 4. Skills Section */}
      <section id="skills" className="w-full px-0 py-20 space-y-8 bg-slate-50/50 md:py-24 dark:bg-slate-900/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center space-y-4 text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">My Skills</h2>
          <p className="max-w-[42rem] text-muted-foreground">I work with a modern stack focused on speed, clarity, and maintainable products.</p>
        </div>

        <div className="mx-auto flex flex-wrap justify-center gap-3 md:max-w-[64rem] lg:gap-4">
          {techStack.map((tech) => (
            <span key={tech} className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium shadow-sm">
              {tech}
            </span>
          ))}
        </div>

        <div className="mx-auto grid w-full max-w-7xl justify-center gap-4 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-3 lg:gap-6 lg:px-8">
          {skillItems.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card key={index} className="overflow-hidden">
                <img src={skill.image} alt={skill.title} className="h-32 w-full object-cover" />
                <CardHeader className="flex flex-row items-center space-y-0 gap-4">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{skill.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{skill.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <hr className="border-muted" />

      {/* 5. Projects Section */}
      <section id="projects" className="w-full px-0 py-20 space-y-6 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center space-y-4 px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-bold text-3xl leading-[1.1] sm:text-3xl md:text-5xl">Projects</h2>
        </div>
        <div className="mx-auto grid w-full max-w-7xl justify-center gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8 xl:gap-8">
          {projectItems.map((project, index) => (
            <Card key={index} className="flex flex-col justify-between overflow-hidden">
              <img src={project.image} alt={project.title} className="h-36 w-full object-cover" />
              <CardHeader>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex items-center justify-between">
                <span className="rounded bg-secondary px-2 py-1 text-xs font-semibold text-muted-foreground">{project.tag}</span>
                <a href="#" className="flex items-center gap-1 text-sm hover:underline">
                  Live Demo <ExternalLink className="h-3 w-3" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <hr className="border-muted" />

      {/* 6. Contact Section */}
      <section id="contact" className="w-full px-0 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-6 rounded-[2rem] bg-slate-50/70 p-6 shadow-sm md:grid-cols-[1.02fr_0.98fr] md:gap-8 md:p-8 lg:p-10 dark:bg-slate-900/50">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-bold text-3xl sm:text-4xl">Get In Touch</h2>
            <p className="text-muted-foreground">Have a project in mind? Let’s connect and build something meaningful together.</p>
            <form className="space-y-3 pt-2" onSubmit={(e) => e.preventDefault()}>
              <Input type="text" placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
              <Textarea placeholder="Your Message" rows={4} />
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>

          <div className="mx-auto w-full max-w-[360px] md:max-w-[420px]">
            <img
              src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=900&q=80"
              alt="Team discussing a project"
              className="h-[260px] w-full rounded-[1.25rem] object-cover md:h-[300px]"
            />
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <footer className="border-t bg-background/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row sm:px-6 lg:px-8">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2026 SkillBridge. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1877F2] hover:text-[#1877F2]">
              <Globe className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2] hover:text-[#0A66C2]">
              <Link className="h-5 w-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-black hover:text-black dark:hover:border-white dark:hover:text-white">
              <X className="h-5 w-5" />
            </a>
            <a href="mailto:example@email.com" className="rounded-full border border-border p-2 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}