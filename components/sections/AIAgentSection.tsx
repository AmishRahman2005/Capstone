"use client";

import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Mic, MicOff, Volume2, VolumeX, Paperclip, RefreshCw, Bot, User, CheckCircle2, FileText, CornerDownLeft, Copy, Check } from "lucide-react";
import { queryDigitalTwin } from "@/lib/rag-engine";
import { ChatMessage } from "@/lib/types";
import { unlockAchievement } from "@/lib/achievements";

interface AIAgentSectionProps {
  onUnlockAchievement: (ach: any) => void;
}

export default function AIAgentSection({ onUnlockAchievement }: AIAgentSectionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      role: "assistant",
      content: `### Welcome to My Digital Twin AI Workspace

I am an interactive AI Agent grounded in Amish's complete technical background, engineering projects, and systems architecture knowledge.

#### How I can assist you:
- **Project Deep Dives**: Learn how *Startup Forge*, *HealthHub AI*, or *FIFA Predictor* were architected.
- **Tailored Outputs**: Generate a custom cover letter or request resume optimization advice.
- **Technical Queries**: Explore Amish's experience with *React 19, Next.js 15, FastAPI, Gemini API, or Vector Search*.

Try selecting one of the suggested prompts below or ask any question!`,
      timestamp: "Just now",
      citations: [
        { title: "Amish Portfolio Knowledge Base", source: "RAG Engine" },
      ],
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chatBottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const suggestedPrompts = [
    "What projects has Amish built?",
    "How did he build FIFA Predictor?",
    "What technologies does he know?",
    "Generate a cover letter for me.",
    "Suggest improvements to my resume.",
    "Explain one of his projects.",
  ];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    unlockAchievement("ai-companion", onUnlockAchievement);

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      attachedFile: attachedFile || undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setAttachedFile(null);
    setIsLoading(true);

    try {
      const response = await queryDigitalTwin(query, attachedFile || undefined);

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: response.content,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        citations: response.citations,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Speech Recognition (Voice Input)
  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Web Speech API is not supported in this browser version.");
      return;
    }

    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      const recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.start();
    }
  };

  // Speech Output (Voice Synthesis)
  const speakMessage = (id: string, text: string) => {
    if (typeof window === "undefined") return;
    if (speakingMsgId === id) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[#*`]/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.onend = () => setSpeakingMsgId(null);
    setSpeakingMsgId(id);
    window.speechSynthesis.speak(utterance);
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="agent" className="py-24 border-b border-[#103C2F]/10 dark:border-[#E9E2D0]/10 bg-[#FAF8F3] dark:bg-[#101312]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[#CC6A32] font-semibold">
            <Sparkles className="w-4 h-4 text-[#CC6A32]" />
            <span>Interactive AI Centerpiece</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-[#103C2F] dark:text-[#FAF8F3] tracking-tight">
            My <span className="text-[#CC6A32] italic font-serif">Digital Twin</span> AI Agent.
          </h2>
          <p className="text-base sm:text-lg text-[#66635E] dark:text-[#A3A09A] font-body leading-relaxed">
            An autonomous conversational workspace trained on Amish's resume, technical case studies, and engineering architecture.
          </p>
        </div>

        {/* AI Workspace Canvas */}
        <div className="rounded-2xl bg-white dark:bg-[#161A18] border border-[#103C2F]/20 dark:border-[#E9E2D0]/20 shadow-2xl overflow-hidden flex flex-col h-[640px]">
          {/* Workspace Header */}
          <div className="px-6 py-4 bg-[#103C2F] text-white flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#CC6A32] text-white flex items-center justify-center font-bold">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold font-heading text-sm sm:text-base">
                  Amish Digital Twin v3.6
                </h3>
                <div className="flex items-center space-x-2 text-[11px] text-[#E9E2D0]/80 font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>RAG Engine Online • Gemini 1.5 Grounded</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setMessages(messages.slice(0, 1))}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono text-[#E9E2D0] transition-colors flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Chat</span>
            </button>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-grain/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-3xl ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    msg.role === "user"
                      ? "bg-[#CC6A32] text-white"
                      : "bg-[#103C2F] text-[#FAF8F3]"
                  }`}
                >
                  {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`space-y-2 text-xs sm:text-sm p-4 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-[#CC6A32] text-white rounded-tr-xs"
                      : "bg-[#FAF8F3] dark:bg-black/40 text-[#1B1B1B] dark:text-[#FAF8F3] border border-[#103C2F]/10 dark:border-[#E9E2D0]/10 rounded-tl-xs"
                  }`}
                >
                  {msg.attachedFile && (
                    <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-black/20 text-[11px] font-mono text-white mb-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Attached: {msg.attachedFile}</span>
                    </div>
                  )}

                  <div className="prose dark:prose-invert prose-xs leading-relaxed space-y-2 whitespace-pre-line font-body">
                    {msg.content}
                  </div>

                  {/* Citations Grounding */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="pt-2 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex flex-wrap gap-1.5 text-[11px] font-mono text-[#66635E] dark:text-[#A3A09A]">
                      <span className="font-semibold text-[#CC6A32]">Citations:</span>
                      {msg.citations.map((c, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-[#103C2F]/5 dark:bg-[#E9E2D0]/10">
                          {c.title}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Controls */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#66635E] dark:text-[#A3A09A] pt-1">
                    <span>{msg.timestamp}</span>
                    {msg.role === "assistant" && (
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => copyToClipboard(msg.id, msg.content)}
                          className="hover:text-[#CC6A32] flex items-center gap-1"
                        >
                          {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                        </button>
                        <button
                          onClick={() => speakMessage(msg.id, msg.content)}
                          className="hover:text-[#CC6A32] flex items-center gap-1"
                        >
                          {speakingMsgId === msg.id ? <VolumeX className="w-3 h-3 text-[#CC6A32]" /> : <Volume2 className="w-3 h-3" />}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center space-x-3 text-xs font-mono text-[#CC6A32]">
                <div className="w-8 h-8 rounded-lg bg-[#103C2F] text-white flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <span>Synthesizing RAG response...</span>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Suggested Prompt Chips */}
          <div className="px-6 py-2.5 bg-[#FAF8F3]/80 dark:bg-black/40 border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 overflow-x-auto flex items-center space-x-2 no-scrollbar">
            <span className="text-[11px] font-mono uppercase text-[#66635E] dark:text-[#A3A09A] shrink-0 font-semibold">
              Prompts:
            </span>
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                className="px-3 py-1 rounded-full bg-white dark:bg-[#161A18] border border-[#103C2F]/15 dark:border-[#E9E2D0]/15 text-xs font-body text-[#103C2F] dark:text-[#E9E2D0] hover:border-[#CC6A32] whitespace-nowrap transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-4 bg-white dark:bg-[#161A18] border-t border-[#103C2F]/10 dark:border-[#E9E2D0]/10 flex items-center space-x-3"
          >
            {/* File Upload Trigger */}
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setAttachedFile(file.name);
                }
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Upload PDF / Job Description Document"
              className={`p-2 rounded-lg text-[#66635E] hover:text-[#103C2F] dark:hover:text-[#FAF8F3] transition-colors ${
                attachedFile ? "bg-[#CC6A32]/20 text-[#CC6A32]" : ""
              }`}
            >
              <Paperclip className="w-5 h-5" />
            </button>

            {/* Voice Input */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              title="Voice Input (Speech-to-Text)"
              className={`p-2 rounded-lg transition-colors ${
                isListening ? "bg-red-500 text-white animate-pulse" : "text-[#66635E] hover:text-[#103C2F]"
              }`}
            >
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                attachedFile
                  ? `Ask questions about ${attachedFile}...`
                  : "Ask Amish's Digital Twin anything about his code, projects, or background..."
              }
              className="flex-1 bg-transparent text-sm text-[#1B1B1B] dark:text-[#FAF8F3] placeholder-[#66635E] focus:outline-none font-body"
            />

            <button
              type="submit"
              disabled={isLoading || (!input.trim() && !attachedFile)}
              className="p-2.5 rounded-xl bg-[#CC6A32] text-white hover:bg-[#B85822] disabled:opacity-50 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
