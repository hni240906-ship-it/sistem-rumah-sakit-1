import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Plus, Loader2 } from 'lucide-react';
import { Message, AgentRole } from '../types';
import { sendMessageStream } from '../services/geminiService';
import { AGENTS } from '../constants';
import AgentAvatar from './AgentAvatar';

const ChatInterface: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: AgentRole.COORDINATOR,
      content: 'Selamat datang di Sistem Integrasi RS. Saya Koordinator Sistem. Silakan ajukan permintaan terkait pendaftaran, rekam medis, atau penagihan.',
      timestamp: new Date(),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Helper to parse the AI response for Agent Tags
  const parseAgentResponse = (text: string): { role: AgentRole, cleanText: string } => {
    const regex = /<<([A-Z_]+)>>/;
    const match = text.match(regex);
    
    if (match && match[1]) {
      const tag = match[1] as keyof typeof AgentRole;
      const role = AgentRole[tag] ? AgentRole[tag] : AgentRole.COORDINATOR;
      const cleanText = text.replace(regex, '').trim();
      return { role, cleanText };
    }
    
    return { role: AgentRole.COORDINATOR, cleanText: text };
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: AgentRole.USER,
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = await sendMessageStream(input);
      
      let fullContent = '';
      let currentRole = AgentRole.COORDINATOR;
      const messageId = (Date.now() + 1).toString();

      // Create placeholder for AI response
      setMessages(prev => [...prev, {
        id: messageId,
        role: AgentRole.COORDINATOR, // Default start
        content: '',
        timestamp: new Date(),
        isStreaming: true
      }]);

      for await (const chunk of stream) {
        // Correctly access text property without calling it as a function
        const chunkText = chunk.text; 
        if (chunkText) {
          fullContent += chunkText;
        }
        
        const { role, cleanText } = parseAgentResponse(fullContent);
        currentRole = role;

        setMessages(prev => prev.map(msg => 
          msg.id === messageId 
            ? { ...msg, role: currentRole, content: cleanText }
            : msg
        ));
      }

      setMessages(prev => prev.map(msg => 
        msg.id === messageId 
          ? { ...msg, isStreaming: false }
          : msg
      ));

    } catch (error) {
      console.error("Failed to send message", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: AgentRole.COORDINATOR,
        content: "Maaf, terjadi kesalahan koneksi ke AI Core. Mohon periksa API Key atau coba lagi.",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative">
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-32">
        {messages.map((msg) => {
            const isUser = msg.role === AgentRole.USER;
            const agentConfig = AGENTS[msg.role];

            return (
                <div key={msg.id} className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex max-w-[85%] md:max-w-[70%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                        {/* Avatar */}
                        <div className="flex-shrink-0 mt-1">
                            <AgentAvatar role={msg.role} size="sm" />
                        </div>

                        {/* Content */}
                        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                             {!isUser && (
                                <span className={`text-xs font-bold mb-1 ml-1 ${agentConfig.textColor}`}>
                                    {agentConfig.name}
                                </span>
                             )}
                            <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm whitespace-pre-wrap
                                ${isUser 
                                    ? 'bg-blue-600 text-white rounded-tr-none' 
                                    : `${agentConfig.bgColor} ${agentConfig.textColor} border border-slate-200 rounded-tl-none`
                                }`}>
                                {msg.content}
                                {msg.isStreaming && <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-current animate-pulse"/>}
                            </div>
                            <span className="text-[10px] text-slate-400 mt-1 px-1">
                                {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                            </span>
                        </div>
                    </div>
                </div>
            )
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full bg-white border-t border-slate-200 p-4">
        <div className="max-w-4xl mx-auto relative flex items-center gap-2">
            <button className="p-3 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors">
                <Plus size={20} />
            </button>
            <div className="flex-1 relative">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                    placeholder="Ketik perintah untuk sistem multi-agen..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 resize-none max-h-32 min-h-[50px]"
                    rows={1}
                />
            </div>
            <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`p-3 rounded-full transition-all duration-200 
                    ${input.trim() && !isLoading 
                        ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md transform hover:scale-105' 
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
            >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
            </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-2">
            AI dapat melakukan kesalahan. Selalu verifikasi data klinis (RME).
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;