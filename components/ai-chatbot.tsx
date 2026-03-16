'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai'; // ← import này cho transport
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { MessageCircle, Send, X } from 'lucide-react';

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // useChat với transport (thay vì api trực tiếp)
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: '/api/chat', // endpoint của bạn
      // credentials: 'include', // nếu cần cookie/auth
      // headers: { 'Custom-Header': 'value' }, // tùy chọn
    }),
  });

  const displayMessages = messages.length === 0
    ? [
      {
        id: 'initial-1',
        role: 'assistant' as const,
        content: 'Xin chào! Mình là trợ lý AI của Nam. Có gì mình có thể giúp bạn hôm nay không?',
      },
    ]
    : messages;

  // Loading state: dùng status === 'streaming' hoặc kiểm tra messages đang được xử lý
  const isLoading = status === 'streaming';

  // Tự động scroll xuống dưới
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input khi mở
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Gửi tin nhắn
  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    sendMessage({ text: input.trim() });
    setInput('');
  };

  // Enter để gửi
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e as any);
    }
  };

  // Helper để lấy text từ message (vì v5+ dùng parts)
  const getMessageText = (message: any) => {
    const textPart = message.parts?.find((p: any) => p.type === 'text');
    return textPart?.text || message.content || 'Không có nội dung'; // fallback
  };

  return (
    <>
      {/* Nút nổi */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl hover:shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          aria-label="Mở trợ lý AI"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Trợ lý AI của Nam
          </span>
        </button>
      )}

      {/* Cửa sổ chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-24px)] h-[600px] max-h-[calc(100vh-24px)] flex flex-col pointer-events-auto">
          <Card className="flex flex-col h-full bg-gradient-to-b from-slate-900/95 to-slate-800/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-md">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">Trợ lý AI của Nam</h3>
                  <p className="text-xs text-gray-400">Đang online • Powered by Groq</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Đóng chat"
              >
                <X className="w-5 h-5 text-gray-400 hover:text-white" />
              </button>
            </div>

            {/* Tin nhắn */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {displayMessages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none'
                      : 'bg-white/10 text-gray-100 rounded-bl-none border border-white/10'
                      }`}
                  >
                    {getMessageText(message)}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 px-4 py-3 rounded-2xl border border-white/10 rounded-bl-none flex items-center gap-2">
                    <Spinner className="w-5 h-5 text-purple-400" />
                    <span className="text-sm text-gray-300">Đang suy nghĩ...</span>
                  </div>
                </div>
              )}

              {error && (
                <div className="flex justify-center text-center text-red-400 text-sm py-2">
                  Lỗi: {error.message || 'Vui lòng thử lại sau'}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/20">
              <form onSubmit={handleSend} className="flex items-center gap-3">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Nhập tin nhắn của bạn..."
                  className="flex-1 bg-white/5 border-white/20 text-white placeholder:text-gray-500 focus:bg-white/10 focus:border-purple-500/50 rounded-xl py-6"
                  disabled={isLoading}
                />
                <Button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg"
                >
                  {isLoading ? <Spinner className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                </Button>
              </form>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}