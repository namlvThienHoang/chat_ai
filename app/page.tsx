'use client';

import Link from 'next/link';
import { AIChatbot } from '@/components/ai-chatbot';

export default function Home() {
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
            <Link href="/projects" className="text-gray-300 hover:text-white transition">Dự Án</Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition">Liên Hệ</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="mb-6 inline-block px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">
            👨‍💻 Backend Developer
          </div>

          <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-6">
            Nam
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Lập Trình Viên Backend .NET & Next.js
          </p>

          <p className="text-gray-400 mb-8 text-lg">
            Chuyên xây dựng các hệ thống backend mạnh mẽ với .NET 8, Web API, và tích hợp frontend hiện đại với Next.js
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/projects" className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition transform hover:scale-105">
              Xem Dự Án
            </Link>
            <Link href="/contact" className="px-8 py-3 border border-purple-500 text-purple-400 rounded-lg font-semibold hover:bg-purple-500/10 transition">
              Liên Hệ Với Tôi
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            <div className="p-6 rounded-lg bg-blue-500/10 border border-blue-500/30 backdrop-blur-sm hover:bg-blue-500/20 transition-colors">
              <div className="text-4xl mb-3">💼</div>
              <h3 className="font-semibold text-white mb-2">Backend Expert</h3>
              <p className="text-sm text-gray-400">.NET 8, Web API, Clean Architecture</p>
            </div>
            <div className="p-6 rounded-lg bg-purple-500/10 border border-purple-500/30 backdrop-blur-sm hover:bg-purple-500/20 transition-colors">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="font-semibold text-white mb-2">Fullstack Ready</h3>
              <p className="text-sm text-gray-400">Next.js, React, Docker, DevOps</p>
            </div>
            <div className="p-6 rounded-lg bg-pink-500/10 border border-pink-500/30 backdrop-blur-sm hover:bg-pink-500/20 transition-colors">
              <div className="text-4xl mb-3">🗄️</div>
              <h3 className="font-semibold text-white mb-2">Database Pro</h3>
              <p className="text-sm text-gray-400">Oracle, PostgreSQL, EF Core</p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-400">5+</div>
              <p className="text-gray-400 mt-2">Dự Án Lớn</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400">10+</div>
              <p className="text-gray-400 mt-2">Công Nghệ</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-400">4+</div>
              <p className="text-gray-400 mt-2">Năm Kinh Nghiệm</p>
            </div>
          </div>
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
