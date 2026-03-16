'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AIChatbot } from '@/components/ai-chatbot';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would typically send this to a backend endpoint
        console.log(formData);
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSubmitted(false), 5000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const contactMethods = [
        {
            icon: '📧',
            title: 'Email',
            value: 'nam@example.com',
            description: 'Gửi email cho tôi',
        },
        {
            icon: '💼',
            title: 'LinkedIn',
            value: '@namdev',
            description: 'Kết nối trên LinkedIn',
        },
        {
            icon: '🐙',
            title: 'GitHub',
            value: '@namdev',
            description: 'Xem code của tôi',
        },
        {
            icon: '💬',
            title: 'Telegram',
            value: '@namdev',
            description: 'Chat trực tiếp',
        },
    ];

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
                        <Link href="/contact" className="text-white font-semibold">Liên Hệ</Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <div className="pt-24 pb-12 px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Title */}
                    <div className="mb-12 text-center">
                        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
                            Liên Hệ Với Tôi
                        </h1>
                        <p className="text-gray-400 text-lg">
                            Tôi luôn sẵn sàng nghe từ bạn. Hãy liên hệ với tôi thông qua các phương thức dưới đây
                        </p>
                    </div>

                    {/* Contact Methods */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        {contactMethods.map((method, idx) => (
                            <div
                                key={idx}
                                className="p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
                            >
                                <div className="text-3xl mb-3">{method.icon}</div>
                                <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                                <p className="text-gray-400 text-sm mb-2">{method.description}</p>
                                <p className="text-blue-400 font-mono text-sm">{method.value}</p>
                            </div>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <section className="p-8 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/30 backdrop-blur-sm">
                        <h2 className="text-2xl font-bold text-white mb-6">💌 Gửi Tin Nhắn</h2>

                        {submitted && (
                            <div className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/50 text-green-300">
                                ✓ Cảm ơn bạn! Tin nhắn của bạn đã được gửi thành công
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Tên của bạn
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                        placeholder="Nhập tên của bạn"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">
                                        Email của bạn
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                        placeholder="Email@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Chủ đề
                                </label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                                    placeholder="Nhập chủ đề"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Tin nhắn
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none"
                                    placeholder="Nhập tin nhắn của bạn..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition transform hover:scale-105 duration-300"
                            >
                                📤 Gửi Tin Nhắn
                            </button>
                        </form>
                    </section>

                    {/* Availability */}
                    <section className="mt-8 p-8 rounded-lg bg-green-500/10 border border-green-500/30 backdrop-blur-sm text-center">
                        <div className="text-4xl mb-3">⏰</div>
                        <h3 className="text-xl font-bold text-white mb-2">Tôi Sẵn Sàng Nhận Việc</h3>
                        <p className="text-gray-300 mb-4">
                            Tôi hiện đang mở cho các cơ hội làm việc mới, từ các dự án freelance cho đến vị trí toàn thời gian
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <span className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full text-green-300 font-medium">
                                ✓ Available for Projects
                            </span>
                            <span className="inline-block px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-full text-green-300 font-medium">
                                ✓ Quick Response Time
                            </span>
                        </div>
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
