"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import CosmicBackground from "@/components/CosmicBackground";
import {
  Sparkles,
  Zap,
  Cpu,
  Globe,
  Send,
  Terminal,
  Activity,
  Star,
  Orbit,
  Search,
} from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGES = [
  "Welcome to the Cosmic AI Command Center.",
  "All systems nominal. Neural pathways engaged.",
  "Ready to explore the universe of knowledge.",
];

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [welcomeIndex, setWelcomeIndex] = useState(0);
  const [displayedWelcome, setDisplayedWelcome] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [searchMode, setSearchMode] = useState(false);
  const [activeModel, setActiveModel] = useState("deepseek-v4");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Typewriter welcome message
  useEffect(() => {
    const msg = WELCOME_MESSAGES[welcomeIndex];
    let i = 0;
    setDisplayedWelcome("");
    setTypingDone(false);

    const interval = setInterval(() => {
      if (i < msg.length) {
        setDisplayedWelcome(msg.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          if (welcomeIndex < WELCOME_MESSAGES.length - 1) {
            setWelcomeIndex((prev) => prev + 1);
          } else {
            setTypingDone(true);
          }
        }, 800);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [welcomeIndex]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, search: searchMode }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "No response received." },
      ]);
      if (data.model) setActiveModel(data.model);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Connection lost. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <CosmicBackground />

      <main className="relative z-10 min-h-screen p-4 md:p-8 flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-400 flex items-center justify-center pulse-ring">
              <Orbit className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 via-cyan-300 to-pink-400 bg-clip-text text-transparent">
                Cosmic AI Command
              </h1>
              <p className="text-sm text-muted-foreground font-mono">
                <span className="text-green-400">●</span> All systems operational
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-green-400" />
              <span className="text-muted-foreground">Latency:</span>
              <span className="text-green-400 font-mono">~120ms</span>
            </div>
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="text-muted-foreground">Model:</span>
              <span className="text-cyan-400 font-mono">{activeModel}</span>
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Sparkles, label: "Neural Cores", value: "1,024", color: "text-purple-400" },
            { icon: Zap, label: "TOPS", value: "8.2T", color: "text-cyan-400" },
            { icon: Star, label: "Knowledge Base", value: "∞", color: "text-pink-400" },
            { icon: Globe, label: "Connected Nodes", value: "47", color: "text-teal-400" },
          ].map((stat, i) => (
            <Card
              key={i}
              className="glass border-white/5 backdrop-blur-xl hover:border-purple-500/20 transition-all duration-300 hover:scale-[1.02]"
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className={`text-lg font-bold font-mono ${stat.color}`}>{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
          {/* AI Terminal */}
          <Card className="lg:col-span-2 glass border-white/5 backdrop-blur-xl flex flex-col min-h-[500px] max-h-[calc(100vh-400px)]">
            <CardHeader className="pb-3 shrink-0">
              <CardTitle className="flex items-center gap-2 text-base">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span>AI Command Terminal</span>
                {loading && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-cyan-400">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    Processing...
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <Separator className="bg-white/5" />
            <CardContent className="flex-1 flex flex-col p-0 min-h-0">
              <ScrollArea className="flex-1 px-6 py-4" ref={scrollRef}>
                {!typingDone && messages.length === 0 ? (
                  <div className="flex items-center h-full min-h-[200px]">
                    <p className="text-lg text-muted-foreground font-mono">
                      {displayedWelcome}
                      <span className="cursor-blink" />
                    </p>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex items-center h-full min-h-[200px]">
                    <p className="text-muted-foreground font-mono">
                      {WELCOME_MESSAGES.join(" ")}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                            msg.role === "user"
                              ? "bg-gradient-to-r from-purple-600/30 to-cyan-600/20 border border-purple-500/20"
                              : "bg-white/5 border border-white/5"
                          }`}
                        >
                          <p className="text-xs text-muted-foreground mb-1 font-mono">
                            {msg.role === "user" ? "> OPERATOR" : "// COSMIC.AI"}
                          </p>
                          <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                        </div>
                      </div>
                    ))}
                    {loading && (
                      <div className="flex justify-start">
                        <div className="bg-white/5 border border-white/5 rounded-2xl px-4 py-3">
                          <p className="text-xs text-muted-foreground mb-1 font-mono">// COSMIC.AI</p>
                          <div className="flex gap-1.5">
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </ScrollArea>
              <Separator className="bg-white/5" />
              <div className="p-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchMode(!searchMode)}
                  className={`shrink-0 transition-all ${
                    searchMode
                      ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                      : "text-muted-foreground hover:text-cyan-400"
                  }`}
                  title={searchMode ? "Web Search: ON" : "Web Search: OFF"}
                >
                  <Search className="w-4 h-4" />
                </Button>
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter command..."
                  className="bg-white/5 border-white/10 font-mono text-sm focus-visible:ring-purple-500/50"
                  disabled={loading}
                />
                <Button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  size="icon"
                  className="bg-purple-600 hover:bg-purple-500 shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Right Panel — Info Cards */}
          <div className="flex flex-col gap-4 min-h-0">
            {/* System Status */}
            <Card className="glass border-white/5 backdrop-blur-xl flex-1">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  System Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Quantum Core", status: "Online", pct: 100, color: "bg-green-400" },
                  { label: "Neural Network", status: "Active", pct: 87, color: "bg-cyan-400" },
                  { label: "Memory Banks", status: "Optimal", pct: 92, color: "bg-purple-400" },
                  { label: "API Gateway", status: "Connected", pct: 100, color: "bg-teal-400" },
                ].map((item, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="font-mono text-green-400">{item.status}</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-1000`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card className="glass border-white/5 backdrop-blur-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Star className="w-4 h-4 text-pink-400" />
                  Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    "Code generation & analysis",
                    "Research & knowledge synthesis",
                    "Creative content creation",
                    "System automation & deployment",
                  ].map((cap, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0" />
                      {cap}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-muted-foreground font-mono">
          COSMIC AI COMMAND CENTER v3.7.1 &mdash; Powered by Hermes Agent &amp; DeepSeek
        </footer>
      </main>
    </>
  );
}
