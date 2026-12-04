"use client";

import { Sparkles, Bot, ArrowRight, Lock, Send, StopCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useRef, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ArchitectPage() {
    const [input, setInput] = useState("");
    const { messages, sendMessage, status, stop } = useChat({
        transport: new DefaultChatTransport({ api: '/api/architect' }),
    });
    const isLoading = status === 'submitted' || status === 'streaming';
    const textOf = (m: (typeof messages)[number]) =>
        m.parts.map((p) => (p.type === 'text' ? p.text : '')).join('');

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col" suppressHydrationWarning>
            {/* Header */}
            <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md p-4 sticky top-16 z-10">
                <div className="max-w-4xl mx-auto flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold">AI Scenario Architect</h1>
                        <p className="text-xs text-slate-400">Powered by Gemini 2.5 Flash</p>
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="max-w-3xl mx-auto space-y-6">
                    {messages.length === 0 && (
                        <div className="text-center py-20 opacity-50">
                            <Sparkles className="w-12 h-12 mx-auto mb-4 text-indigo-400" />
                            <h2 className="text-2xl font-bold mb-2">Describe your workflow</h2>
                            <p>I will architect the perfect Make.com scenario for you.</p>
                        </div>
                    )}

                    {messages.map(m => (
                        <div key={m.id} className={`flex gap-4 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {m.role === 'assistant' && (
                                <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 mt-1">
                                    <Bot className="w-4 h-4" />
                                </div>
                            )}

                            <div className={`rounded-2xl p-4 max-w-[80%] ${m.role === 'user'
                                ? 'bg-blue-600 text-white'
                                : 'bg-slate-900 border border-slate-800 text-slate-200'
                                }`}>
                                <div className="prose prose-invert prose-sm max-w-none">
                                    <ReactMarkdown
                                        components={{
                                            p: ({ children }) => <span className="block mb-2 last:mb-0">{children}</span>,
                                            pre: ({ children }) => <pre className="bg-black/50 p-2 rounded-lg overflow-x-auto my-2">{children}</pre>,
                                            code: ({ children }) => <code className="bg-black/30 px-1 py-0.5 rounded text-sm font-mono">{children}</code>,
                                        }}
                                    >
                                        {textOf(m)}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-slate-800 bg-slate-950">
                <div className="max-w-3xl mx-auto">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            const text = input.trim();
                            if (!text || isLoading) return;
                            sendMessage({ text });
                            setInput("");
                        }}
                        className="relative flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500/50 transition-all"
                    >
                        <div className="pl-3">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                        </div>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="e.g. 'Sync new Shopify orders to QuickBooks and notify me on Slack...'"
                            className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder:text-slate-500 h-10"
                        />
                        {isLoading ? (
                            <Button type="button" onClick={stop} size="icon" variant="destructive" className="rounded-xl h-10 w-10">
                                <StopCircle className="w-5 h-5" />
                            </Button>
                        ) : (
                            <Button type="submit" size="icon" className="bg-indigo-600 hover:bg-indigo-700 rounded-xl h-10 w-10">
                                <Send className="w-5 h-5" />
                            </Button>
                        )}
                    </form>
                    <div className="text-center mt-2 text-[10px] text-slate-600">
                        AI can make mistakes. Review generated architectures carefully.
                    </div>
                </div>
            </div>
        </div>
    );
}
