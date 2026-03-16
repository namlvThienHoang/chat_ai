'use client';

import Link from 'next/link';
import { AIChatbot } from '@/components/ai-chatbot';

export default function About() {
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
                        <Link href="/about" className="text-white font-semibold">Giới Thiệu</Link>
                        <Link href="/skills" className="text-gray-300 hover:text-white transition">Kỹ Năng</Link>
                        <Link href="/projects" className="text-gray-300 hover:text-white transition">Dự Án</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-white transition">Liên Hệ</Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="pt-24 pb-12 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Title */}
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                            Về Tôi
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Nhà phát triển backend .NET với niềm đam mê xây dựng các hệ thống mạnh mẽ và hiệu quả
                        </p>
                    </div>

                    {/* Personal Info */}
                    <section className="mb-12 p-8 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">👤 Thông Tin Cơ Bản</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Tên:</p>
                                <p className="text-lg font-semibold">Nam</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Vai Trò:</p>
                                <p className="text-lg font-semibold">Backend Developer / Fullstack Developer</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Chuyên môn chính:</p>
                                <p className="text-lg font-semibold">.NET C#, Web API</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Định hướng:</p>
                                <p className="text-lg font-semibold">Backend Developer / Fullstack Developer</p>
                            </div>
                        </div>
                    </section>

                    {/* About */}
                    <section className="mb-12 p-8 rounded-lg bg-blue-500/10 border border-blue-500/30 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">🎯 Giới Thiệu</h2>
                        <div className="space-y-4 text-gray-300">
                            <p>
                                Tôi là một lập trình viên backend chuyên sâu với .NET 8 C#, tập trung vào việc thiết kế và xây dựng các Web API mạnh mẽ theo Clean Architecture.
                            </p>
                            <p>
                                Tôi có kinh nghiệm làm việc với các hệ thống phức tạp, từ xác thực JWT nâng cao, quản lý database lớn, tối ưu SQL query cho đến xử lý realtime communication với SignalR.
                            </p>
                            <p>
                                Ngoài backend, tôi cũng thành thạo frontend với Next.js 15 (App Router), React, Tailwind CSS và có khả năng xây dựng fullstack solutions hoàn chỉnh.
                            </p>
                            <p>
                                Đặc biệt, tôi rất am hiểu DevOps với Docker, Docker Compose, Nginx và có kinh nghiệm triển khai hệ thống trên Ubuntu. Tôi không chỉ code mà còn chăm sóc toàn bộ lifecycle của ứng dụng.
                            </p>
                        </div>
                    </section>

                    {/* Key Strengths */}
                    <section className="mb-12 p-8 rounded-lg bg-purple-500/10 border border-purple-500/30 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">💪 Điểm Mạnh</h2>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>Tư duy Backend Architecture:</strong> Thiết kế hệ thống theo Clean Architecture, SOLID principles</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>Xác thực & Bảo mật:</strong> JWT, Refresh Token, 2FA, ASP.NET Identity</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>Database Expertise:</strong> Tối ưu SQL, CTE, Tree Structure, EF Core</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>DevOps & Containerization:</strong> Docker, Docker Compose, CI/CD, Linux</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>Fullstack Capability:</strong> Next.js 15, React, Tailwind CSS, State Management</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-purple-400 mt-1">✓</span>
                                <span><strong>Problem Solving:</strong> Debug lỗi phức tạp, tối ưu performance</span>
                            </li>
                        </ul>
                    </section>

                    {/* Development Goals */}
                    <section className="p-8 rounded-lg bg-pink-500/10 border border-pink-500/30 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">🚀 Định Hướng Phát Triển</h2>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-start gap-3">
                                <span className="text-pink-400 mt-1">→</span>
                                <span>Trở thành Backend Developer chuyên sâu với .NET ecosystem</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-pink-400 mt-1">→</span>
                                <span>Thành thạo DevOps nâng cao (Kubernetes, CI/CD Pipeline)</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-pink-400 mt-1">→</span>
                                <span>Xây dựng các hệ thống production-ready, scalable</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-pink-400 mt-1">→</span>
                                <span>Tối ưu performance và chắc chắn mỗi dòng code</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>

            {/* Footer with AI Chatbot */}
            <footer className="mt-16 border-t border-white/10 bg-black/20">
                <div className="py-12">
                    <AIChatbot />
                </div>
            </footer>
        </main>
    );
}
