'use client';

import Link from 'next/link';
import { AIChatbot } from '@/components/ai-chatbot';

export default function Projects() {
    const projects = [
        {
            id: 1,
            title: 'Blog cá nhân có Admin Panel',
            stack: '.NET Web API + Next.js',
            emoji: '📝',
            description: 'Xây dựng hệ thống Blog full backend API với Admin Panel quản lý bài viết',
            features: [
                'Full backend API theo Clean Architecture',
                'Admin Panel quản lý bài viết',
                'JWT + Refresh Token Authentication',
                'Phân quyền người dùng',
                'Database design tối ưu',
            ],
            color: 'from-blue-500 to-cyan-500',
        },
        {
            id: 2,
            title: 'Hệ thống Chat Realtime',
            stack: '.NET 8 + SignalR + Next.js',
            emoji: '💬',
            description: 'Chat realtime với WebSocket, lưu lịch sử, quản lý state phức tạp',
            features: [
                'Realtime communication với SignalR',
                'JWT + Cookie Authentication',
                'Lưu lịch sử chat với EF Core',
                'State management với Zustand',
                'Form validation Zod + React Hook Form',
            ],
            color: 'from-purple-500 to-pink-500',
        },
        {
            id: 3,
            title: 'Embedding Dashboard Superset',
            stack: 'Apache Superset + Next.js',
            emoji: '📊',
            description: 'Tích hợp Apache Superset dashboard vào ứng dụng Next.js với guest token',
            features: [
                'Embedding Superset Dashboard',
                'Guest token configuration',
                'Custom UI filter',
                'Tối ưu reload filter',
                'Responsive embedding',
            ],
            color: 'from-pink-500 to-rose-500',
        },
        {
            id: 4,
            title: 'Hệ thống quản lý tài sản',
            stack: 'Oracle + EF6 + RDLC',
            emoji: '🏢',
            description: 'Hệ thống quản lý tài sản phức tạp với Oracle Database và báo cáo RDLC',
            features: [
                'RDLC Report generation',
                'Oracle complex queries',
                'Store Procedure optimization',
                'Tree structure + history',
                'EF6 entity mapping',
                'Performance tuning',
            ],
            color: 'from-green-500 to-emerald-500',
        },
        {
            id: 5,
            title: 'Bot Telegram Xử Lý Phép Tính',
            stack: 'Python + Telegram API',
            emoji: '🤖',
            description: 'Telegram bot xử lý phép tính nhanh và trả kết quả realtime',
            features: [
                'Python Telegram Bot',
                'Mathematical expression parsing',
                'Realtime calculation',
                'Command handling',
                'User interaction',
            ],
            color: 'from-yellow-500 to-orange-500',
        },
    ];

    const ProjectCard = ({ project }: { project: typeof projects[0] }) => (
        <div className={`p-8 rounded-lg bg-gradient-to-br ${project.color}/10 border border-${project.color.split(' ')[1].slice(0, -2)}-500/30 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:scale-105`}>
            <div className="flex items-start justify-between mb-4">
                <div>
                    <div className="text-4xl mb-2">{project.emoji}</div>
                    <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-sm font-semibold text-gray-400">{project.stack}</p>
                </div>
            </div>
            <p className="text-gray-300 mb-6">{project.description}</p>
            <div>
                <p className="text-sm text-gray-400 font-semibold mb-3">Công Nghệ & Tính Năng:</p>
                <ul className="space-y-2">
                    {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                            <span className="text-green-400">•</span>
                            {feature}
                        </li>
                    ))}
                </ul>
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
                        <Link href="/skills" className="text-gray-300 hover:text-white transition">Kỹ Năng</Link>
                        <Link href="/projects" className="text-white font-semibold">Dự Án</Link>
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
                            Các Dự Án
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Các hệ thống backend mạnh mẽ và ứng dụng fullstack được xây dựng với các tôi
                        </p>
                    </div>

                    {/* Projects Grid */}
                    <div className="grid grid-cols-1 gap-8">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>

                    {/* Project Statistics */}
                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-lg bg-blue-500/10 border border-blue-500/30 backdrop-blur-sm text-center">
                            <div className="text-4xl font-bold text-blue-400 mb-2">5+</div>
                            <p className="text-gray-300">Dự Án Lớn Hoàn Thành</p>
                        </div>
                        <div className="p-8 rounded-lg bg-purple-500/10 border border-purple-500/30 backdrop-blur-sm text-center">
                            <div className="text-4xl font-bold text-purple-400 mb-2">10+</div>
                            <p className="text-gray-300">Công Nghệ Sử Dụng</p>
                        </div>
                        <div className="p-8 rounded-lg bg-pink-500/10 border border-pink-500/30 backdrop-blur-sm text-center">
                            <div className="text-4xl font-bold text-pink-400 mb-2">100+</div>
                            <p className="text-gray-300">Giờ Code & Optimize</p>
                        </div>
                    </div>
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
