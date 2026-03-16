'use client';

import Link from 'next/link';
import { AIChatbot } from '@/components/ai-chatbot';

export default function Skills() {
    const skills = {
        backend: [
            { name: '.NET 8 Web API', level: 95 },
            { name: 'Entity Framework (EF Core, EF6)', level: 90 },
            { name: 'ASP.NET Identity', level: 85 },
            { name: 'JWT Authentication + Refresh Token', level: 90 },
            { name: 'Cookie Authentication', level: 85 },
            { name: 'SignalR (Realtime)', level: 85 },
            { name: 'AutoMapper', level: 80 },
            { name: 'FluentValidation', level: 85 },
            { name: 'Serilog', level: 80 },
            { name: 'Unity Container (DI)', level: 85 },
        ],
        frontend: [
            { name: 'Next.js (App Router v15)', level: 90 },
            { name: 'React', level: 90 },
            { name: 'Tailwind CSS', level: 95 },
            { name: 'Zustand', level: 85 },
            { name: 'React Query', level: 85 },
            { name: 'React Hook Form + Zod', level: 90 },
        ],
        database: [
            { name: 'Oracle Database', level: 88 },
            { name: 'PostgreSQL', level: 85 },
            { name: 'SQL Optimization', level: 90 },
            { name: 'Store Procedure', level: 85 },
            { name: 'CTE & Tree Structure', level: 80 },
            { name: 'IQueryable Optimization', level: 85 },
        ],
        devops: [
            { name: 'Docker', level: 90 },
            { name: 'Docker Compose', level: 85 },
            { name: 'Nginx', level: 80 },
            { name: 'Ubuntu (22.04 LTS)', level: 85 },
            { name: 'WSL', level: 80 },
            { name: 'CI/CD Basics', level: 75 },
        ],
        tools: [
            { name: 'Node.js v20.18.3', level: 85 },
            { name: 'VS Code', level: 95 },
            { name: 'Git', level: 90 },
            { name: 'Terminal/CLI', level: 85 },
            { name: 'Python', level: 70 },
        ],
    };

    const SkillCard = ({ title, items }: { title: string; items: Array<{ name: string; level: number }> }) => (
        <div className="p-8 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6">{title}</h3>
            <div className="space-y-4">
                {items.map((skill, idx) => (
                    <div key={idx}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-300 font-medium">{skill.name}</span>
                            <span className="text-sm text-gray-400">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                                style={{ width: `${skill.level}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            {/* Header Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
                <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        Nam
                    </Link>
                    <div className="hidden md:flex gap-8">
                        <Link href="/" className="text-gray-300 hover:text-white transition">Trang Chủ</Link>
                        <Link href="/about" className="text-gray-300 hover:text-white transition">Giới Thiệu</Link>
                        <Link href="/skills" className="text-white font-semibold">Kỹ Năng</Link>
                        <Link href="/projects" className="text-gray-300 hover:text-white transition">Dự Án</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-white transition">Liên Hệ</Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="pt-24 pb-12 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Title */}
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                            Kỹ Năng & Tech Stack
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Tôi thành thạo các công nghệ hiện đại và luôn học hỏi những kiến thức mới
                        </p>
                    </div>

                    {/* Backend Skills */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-2">
                            <span>⚙️</span> Backend (.NET & Web API)
                        </h2>
                        <SkillCard title="Backend Technologies" items={skills.backend} />
                    </div>

                    {/* Frontend Skills */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-purple-400 mb-6 flex items-center gap-2">
                            <span>🎨</span> Frontend (Next.js & React)
                        </h2>
                        <SkillCard title="Frontend Technologies" items={skills.frontend} />
                    </div>

                    {/* Database Skills */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-pink-400 mb-6 flex items-center gap-2">
                            <span>🗄️</span> Database & SQL
                        </h2>
                        <SkillCard title="Database Technologies" items={skills.database} />
                    </div>

                    {/* DevOps Skills */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-green-400 mb-6 flex items-center gap-2">
                            <span>🚀</span> DevOps & Infrastructure
                        </h2>
                        <SkillCard title="DevOps & Infrastructure" items={skills.devops} />
                    </div>

                    {/* Tools */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
                            <span>🛠️</span> Tools & Utilities
                        </h2>
                        <SkillCard title="Tools" items={skills.tools} />
                    </div>

                    {/* Key Competencies */}
                    <section className="p-8 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">🎯 Năng Lực Chính</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-blue-300">Architecture & Design</h3>
                                <p className="text-gray-300">Clean Architecture, SOLID Principles, RESTful API Design, Microservices Concepts</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-purple-300">Security & Authentication</h3>
                                <p className="text-gray-300">JWT, OAuth2, 2FA, Password Hashing, Data Encryption, XSS/CSRF Protection</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-pink-300">Database & Performance</h3>
                                <p className="text-gray-300">Query Optimization, Index Design, N+1 Problem Solving, Caching Strategies</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-lg font-semibold text-green-300">DevOps & Deployment</h3>
                                <p className="text-gray-300">Containerization, CI/CD Pipelines, Server Configuration, Linux Administration</p>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Footer with AI Chatbot */}
            < footer className="mt-16 border-t border-white/10 bg-black/20" >
                <div className="py-12">
                    <AIChatbot />
                </div>
            </footer >
        </main >
    );
}
