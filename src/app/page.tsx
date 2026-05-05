'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function ChatPage() {
  const [input, setInput] = useState('');
  
  // 适配最新版解耦架构
  const { messages, sendMessage, status, error } = useChat();
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || status !== 'ready') return;
    
    const content = input;
    setInput('');
    
    await sendMessage({
      role: 'user',
      parts: [{ type: 'text', text: content }]
    });
  };

  return (
    <main className="app-container">
      <header className="chat-header">
        <h1>Antigravity AI</h1>
        <div className="status-indicator">
          <span className={`dot ${status !== 'ready' ? 'active' : ''}`}></span>
          {status === 'ready' ? 'Ready' : 'Thinking...'}
        </div>
      </header>

      <section className="messages-list" ref={scrollRef}>
        {messages.length === 0 && (
          <div className="welcome-screen">
            <div className="welcome-icon">✨</div>
            <h2>准备好开始了吗？</h2>
            <p>你可以问我任何问题，从代码调试到创意写作。</p>
          </div>
        )}
        
        {messages.map((m: any) => (
          <div
            key={m.id}
            className={`message-bubble ${
              m.role === 'user' ? 'message-user' : 'message-assistant'
            }`}
          >
            <div className="message-role">
              {m.role === 'user' ? 'You' : 'Assistant'}
            </div>
            <div className="markdown-content">
              {/* 新版 SDK 使用 parts 数组存储内容 */}
              {m.parts?.map((part: any, i: number) => {
                if (part.type === 'text') {
                  return (
                    <ReactMarkdown
                      key={i}
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ node, inline, className, children, ...props }: any) {
                          const match = /language-(\w+)/.exec(className || '');
                          return !inline && match ? (
                            <SyntaxHighlighter
                              style={vscDarkPlus}
                              language={match[1]}
                              PreTag="div"
                              {...props}
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                          ) : (
                            <code className={className} {...props}>
                              {children}
                            </code>
                          );
                        }
                      }}
                    >
                      {part.text}
                    </ReactMarkdown>
                  );
                }
                if (part.type === 'reasoning') {
                  return (
                    <div key={i} className="reasoning-bubble">
                      {part.reasoning}
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        ))}
        
        {status !== 'ready' && messages[messages.length - 1]?.role !== 'assistant' && (
          <div className="message-bubble message-assistant">
            <div className="typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        {error && (
          <div className="error-message">
            ⚠️ 发生了错误: {error.message}
          </div>
        )}
      </section>

      <form onSubmit={onFormSubmit} className="input-area">
        <input
          value={input}
          placeholder="输入消息，开启智慧对话..."
          onChange={(e) => setInput(e.target.value)}
          autoFocus
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={status !== 'ready' || !input.trim()}
        >
          {status !== 'ready' ? (
            <div className="loader"></div>
          ) : (
            '发送'
          )}
        </button>
      </form>

      <style jsx global>{`
        .status-indicator { font-size: 0.75rem; color: var(--text-secondary); display: flex; align-items: center; justify-content: center; gap: 6px; margin-top: 4px; }
        .dot { width: 6px; height: 6px; background: #4ade80; border-radius: 50%; opacity: 0.4; }
        .dot.active { opacity: 1; box-shadow: 0 0 8px #4ade80; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } 100% { transform: scale(1); opacity: 1; } }
        .welcome-screen { text-align: center; margin-top: 10vh; animation: fadeIn 0.8s ease; }
        .welcome-icon { font-size: 4rem; margin-bottom: 20px; }
        .message-role { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px; opacity: 0.5; font-weight: 800; }
        .reasoning-bubble { background: rgba(255, 255, 255, 0.05); border-left: 2px solid var(--primary); padding: 8px 12px; margin: 8px 0; font-size: 0.85rem; color: var(--text-secondary); font-style: italic; }
        .error-message { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #f87171; padding: 10px; border-radius: 12px; font-size: 0.85rem; text-align: center; }
        .loader { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </main>
  );
}
