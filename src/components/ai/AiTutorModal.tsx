import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Send,
  User,
  Sparkles,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  X,
  RefreshCw,
  Loader2,
  BookOpen,
  Lightbulb,
  Globe,
  ImageIcon,
  Cpu,
  Zap,
  ExternalLink,
  Code2,
  Copy,
  Check,
  Brain,
  HelpCircle,
  Calendar,
  Compass,
  FileText
} from 'lucide-react';
import { ChatMessage, AiTutorPersona } from '../../types';

interface ExtendedChatMessage extends ChatMessage {
  sources?: { title: string; url: string }[];
  imageUrl?: string;
  modelBadge?: string;
}

const TUTOR_PERSONAS: { id: AiTutorPersona; name: string; title: string; avatar: string; greeting: string; specialty: string }[] = [
  {
    id: 'scientist',
    name: 'Dr. Maya Lin',
    title: 'Principal AI Research Scientist',
    avatar: '🔬',
    specialty: 'Attention Mathematics, Loss Formulations & Scaling Laws',
    greeting:
      'Greetings. I specialize in the mathematical foundations of deep learning, transformer attention mechanisms, and optimization theory. What theoretical or algorithmic concept shall we explore today?'
  },
  {
    id: 'architect',
    name: 'Alex Thorne',
    title: 'Staff LLM Systems Architect',
    avatar: '⚡',
    specialty: 'vLLM, TensorRT-LLM, KV-Cache Bandwidth & GPU Cluster Sizing',
    greeting:
      'Welcome. I focus on production AI engineering: high-throughput inference (vLLM, TensorRT-LLM), continuous batching, RAG architectures, and GPU memory sizing. What production challenge are you tackling?'
  },
  {
    id: 'mentor',
    name: 'Samira Chen',
    title: 'Senior AI Educator & Fellow',
    avatar: '✦',
    specialty: 'Intuitive Analogies, ELI5 Mental Models & Code Step-by-Steps',
    greeting:
      'Hello! I love breaking down complex GenAI topics into simple, intuitive mental models. Ask me anything, and we will build understanding step by step.'
  }
];

const QUICK_ACTIONS = [
  { id: 'explain', label: 'Explain Concept', icon: Lightbulb, prompt: 'Please explain the core intuition and mathematical formulation of this concept in depth.' },
  { id: 'quiz', label: 'Generate Quiz', icon: HelpCircle, prompt: 'Generate a 3-question conceptual and code-level quiz with multiple choices to test my understanding.' },
  { id: 'review', label: 'Review Answer', icon: Check, prompt: 'I want to review an answer to a systems design or architecture interview question.' },
  { id: 'study_plan', label: 'Create Study Plan', icon: Calendar, prompt: 'Create a structured 7-day study plan to master this concept from foundations to production.' },
  { id: 'recommend', label: 'Recommend Next Lessons', icon: Compass, prompt: 'Based on this topic, what prerequisite and advanced frontier lessons should I study next?' },
  { id: 'code', label: 'Explain Code', icon: Code2, prompt: 'Provide a clean, production-grade PyTorch implementation and explain every tensor operation line by line.' },
  { id: 'summary', label: 'Summarize Lesson', icon: FileText, prompt: 'Provide an executive summary of key equations, latency trade-offs, and architectural takeaways.' }
];

export const AiTutorModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  initialContext?: string;
  currentModuleTitle?: string;
  currentSkillLevel?: string;
}> = ({
  isOpen,
  onClose,
  initialContext,
  currentModuleTitle = 'Generative AI Foundations',
  currentSkillLevel = 'Intermediate'
}) => {
  const [selectedPersona, setSelectedPersona] = useState<AiTutorPersona>('scientist');
  const [selectedModelTier, setSelectedModelTier] = useState<'pro' | 'general' | 'fast'>('general');
  const [useSearchGrounding, setUseSearchGrounding] = useState<boolean>(false);
  const [generateDiagramMode, setGenerateDiagramMode] = useState<boolean>(false);
  const [imageResolution, setImageResolution] = useState<'1K' | '2K' | '4K'>('1K');
  
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([
    {
      role: 'assistant',
      content: TUTOR_PERSONAS[0].greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelBadge: 'gemini-3.5-flash'
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (initialContext && isOpen) {
      const p = TUTOR_PERSONAS.find((x) => x.id === selectedPersona)!;
      setMessages([
        {
          role: 'assistant',
          content: `${p.greeting}\n\n*Currently analyzing topic:* **${initialContext}**. What specific aspect would you like to explore?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: selectedModelTier === 'pro' ? 'gemini-3.1-pro-preview' : selectedModelTier === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-3.5-flash'
        }
      ]);
    }
  }, [isOpen, initialContext]);

  if (!isOpen) return null;

  const currentPersonaObj = TUTOR_PERSONAS.find((p) => p.id === selectedPersona) || TUTOR_PERSONAS[0];

  // Speech Recognition (Mic Input)
  const toggleListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice input is not supported in this browser. Please type your message.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage((prev) => (prev ? `${prev} ${transcript}` : transcript));
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || isLoading) return;

    const userMsg: ExtendedChatMessage = {
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputMessage('');
    setIsLoading(true);

    try {
      if (generateDiagramMode || text.toLowerCase().includes('diagram') || text.toLowerCase().includes('generate architecture')) {
        const res = await fetch('/api/ai/generate-diagram-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: text,
            imageSize: imageResolution,
            aspectRatio: '16:9'
          })
        });
        const data = await res.json();

        const assistantMsg: ExtendedChatMessage = {
          role: 'assistant',
          content: data.explanation || `Generated ${imageResolution} architecture schematic for: "${text}"`,
          imageUrl: data.imageUrl,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'gemini-3.1-flash-image'
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setGenerateDiagramMode(false);
      } else if (useSearchGrounding) {
        const res = await fetch('/api/ai/search-grounded', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: text,
            topic: initialContext || currentModuleTitle
          })
        });
        const data = await res.json();

        const assistantMsg: ExtendedChatMessage = {
          role: 'assistant',
          content: data.text || "Here are the grounded search findings from current AI literature:",
          sources: data.sources || [],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'gemini-3.5-flash + Google Search'
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        const res = await fetch('/api/ai/tutor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
            currentModule: initialContext || currentModuleTitle,
            skillLevel: currentSkillLevel,
            preferredModel: selectedModelTier,
            rolePersona: `${currentPersonaObj.name}, ${currentPersonaObj.title} (${currentPersonaObj.specialty})`
          })
        });
        const data = await res.json();

        const assistantMsg: ExtendedChatMessage = {
          role: 'assistant',
          content: data.reply || "I've analyzed your question! Let's examine the mathematical and engineering foundation.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: data.modelUsed || (selectedModelTier === 'pro' ? 'gemini-3.1-pro-preview' : selectedModelTier === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-3.5-flash')
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I encountered a connection latency spike while communicating with the Gemini model engine. In short: Transformer attention computes $$\\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$, and RAG combines dense semantic retrieval with reciprocal rank fusion for grounded generation.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'offline-fallback'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeakMessage = async (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
      return;
    }

    try {
      setIsSpeaking(true);
      const res = await fetch('/api/ai/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: text.slice(0, 400),
          voiceName: selectedPersona === 'scientist' ? 'Puck' : selectedPersona === 'architect' ? 'Charon' : 'Aoede'
        })
      });

      if (res.ok) {
        const blob = await res.blob();
        const audio = new Audio(URL.createObjectURL(blob));
        audio.onended = () => setIsSpeaking(false);
        audio.onerror = () => setIsSpeaking(false);
        audio.play();
      } else {
        const utterance = new SpeechSynthesisUtterance(text.slice(0, 300));
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      setIsSpeaking(false);
    }
  };

  const handlePersonaChange = (personaId: AiTutorPersona) => {
    setSelectedPersona(personaId);
    const p = TUTOR_PERSONAS.find((x) => x.id === personaId)!;
    setMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        content: `*Switched advisor to **${p.name}** (${p.title})* — ${p.greeting}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelBadge: 'persona-switch'
      }
    ]);
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
      <div className="bg-[#111827] border-l border-[#1E293B] w-full max-w-2xl h-full flex flex-col shadow-2xl overflow-hidden text-[#F8FAFC] font-sans animate-fadeIn">
        {/* Header Bar */}
        <div className="px-5 py-3.5 border-b border-[#1E293B] flex items-center justify-between bg-[#0B1220]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#1E293B] border border-[#334155] rounded-xl flex items-center justify-center text-lg shadow-sm">
              {currentPersonaObj.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-extrabold text-white text-base tracking-tight">{currentPersonaObj.name}</h3>
                <span className="text-[10px] px-2 py-0.5 bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-[#06B6D4] font-mono uppercase tracking-wider font-bold rounded">
                  AI Mentor
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] font-sans">
                {currentPersonaObj.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                const lastMsg = [...messages].reverse().find((m) => m.role === 'assistant');
                if (lastMsg) handleSpeakMessage(lastMsg.content);
              }}
              title="Voice Synthesis (TTS)"
              className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                isSpeaking
                  ? 'bg-[#06B6D4] text-[#0B1220] border-[#06B6D4]'
                  : 'bg-[#1E293B] border-[#334155] text-[#94A3B8] hover:text-white'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-[#1E293B] hover:bg-red-950/80 hover:text-red-400 text-[#94A3B8] border border-[#334155] rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Feature Action Chips Bar */}
        <div className="px-4 py-2 bg-[#070B14] border-b border-[#1E293B] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {QUICK_ACTIONS.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                onClick={() => handleSendMessage(act.prompt)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#111827] hover:bg-[#1E293B] border border-[#1E293B] hover:border-[#06B6D4]/50 text-[11px] text-[#94A3B8] hover:text-white whitespace-nowrap transition cursor-pointer font-sans"
              >
                <Icon className="w-3 h-3 text-[#06B6D4]" />
                <span>{act.label}</span>
              </button>
            );
          })}
        </div>

        {/* Controls Bar: Persona & Model Hierarchy */}
        <div className="px-4 py-2 bg-[#0B1220] border-b border-[#1E293B] flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Persona Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B]">Advisor:</span>
            {TUTOR_PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePersonaChange(p.id)}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer border ${
                  selectedPersona === p.id
                    ? 'bg-[#06B6D4]/10 border-[#06B6D4] text-[#06B6D4] font-bold'
                    : 'bg-[#111827] text-[#94A3B8] hover:text-white border-[#1E293B]'
                }`}
              >
                <span>{p.avatar}</span>
                <span>{p.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          {/* Model Selector */}
          <div className="flex items-center gap-1.5">
            <div className="flex bg-[#111827] border border-[#1E293B] rounded-lg p-0.5">
              <button
                onClick={() => setSelectedModelTier('pro')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'pro' ? 'bg-[#2563EB] text-white font-bold' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Pro
              </button>
              <button
                onClick={() => setSelectedModelTier('general')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'general' ? 'bg-[#06B6D4] text-[#0B1220] font-bold' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Flash
              </button>
              <button
                onClick={() => setSelectedModelTier('fast')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'fast' ? 'bg-[#1E293B] text-white font-bold' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Lite
              </button>
            </div>

            <button
              onClick={() => setUseSearchGrounding(!useSearchGrounding)}
              className={`p-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${
                useSearchGrounding ? 'bg-[#06B6D4]/20 border-[#06B6D4] text-[#06B6D4]' : 'bg-[#111827] border-[#1E293B] text-[#94A3B8]'
              }`}
              title="Google Search Grounding"
            >
              <Globe className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Chat Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#070B14]">
          {messages.map((msg, i) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={i}
                className={`flex gap-3 max-w-2xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border ${
                    isUser
                      ? 'bg-[#06B6D4] text-[#0B1220] border-[#06B6D4] font-mono'
                      : 'bg-[#1E293B] text-[#06B6D4] border-[#334155]'
                  }`}
                >
                  {isUser ? <User className="w-3.5 h-3.5" /> : currentPersonaObj.avatar}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed border space-y-2.5 ${
                    isUser
                      ? 'bg-[#0B1220] border-[#06B6D4]/40 text-white'
                      : 'bg-[#111827] border-[#1E293B] text-[#F8FAFC] shadow-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap font-sans">{msg.content}</p>

                  {/* Render Image If Diagram Gen Response */}
                  {msg.imageUrl && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-[#06B6D4]/40 bg-black/40">
                      <img
                        src={msg.imageUrl}
                        alt="Architectural Diagram"
                        className="w-full h-auto object-cover max-h-72"
                        referrerPolicy="no-referrer"
                      />
                      <div className="p-2 bg-[#0B1220] flex justify-between items-center text-[10px] font-mono text-[#06B6D4]">
                        <span>Architecture Diagram</span>
                        <a
                          href={msg.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline flex items-center gap-1"
                        >
                          Full Image <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Render Grounded Web Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="pt-2 border-t border-[#1E293B] space-y-1.5">
                      <span className="text-[10px] font-mono text-[#06B6D4] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Grounded Citations:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((s, sIdx) => (
                          <a
                            key={sIdx}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#1E293B] border border-[#334155] text-[#06B6D4] text-[11px] hover:border-[#06B6D4] transition"
                          >
                            <span>{s.title}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-[#64748B]">
                    <span>{msg.modelBadge || 'gemini'}</span>
                    <div className="flex items-center gap-2">
                      {!isUser && (
                        <button
                          onClick={() => handleCopyText(msg.content, i)}
                          className="hover:text-white flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIndex === i ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedIndex === i ? 'Copied' : 'Copy'}</span>
                        </button>
                      )}
                      <span>{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 max-w-2xl mr-auto">
              <div className="w-7 h-7 rounded-lg bg-[#1E293B] border border-[#334155] text-[#06B6D4] flex items-center justify-center text-xs shrink-0">
                {currentPersonaObj.avatar}
              </div>
              <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#1E293B] flex items-center gap-2 text-xs text-[#94A3B8] font-mono">
                <Loader2 className="w-4 h-4 animate-spin text-[#06B6D4]" />
                <span>{currentPersonaObj.name} is synthesizing reasoning...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3.5 bg-[#0B1220] border-t border-[#1E293B] flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleListening}
            title={isListening ? 'Stop recording voice' : 'Speak your question (Speech to Text)'}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              isListening
                ? 'bg-red-600 text-white border-red-400 animate-pulse'
                : 'bg-[#111827] border-[#1E293B] text-[#94A3B8] hover:text-white'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Ask ${currentPersonaObj.name} anything about AI Engineering...`}
            className="flex-1 bg-[#111827] border border-[#1E293B] rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#06B6D4] transition"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="px-4 py-2.5 bg-gradient-to-r from-[#06B6D4] to-[#2563EB] hover:opacity-90 disabled:opacity-40 text-[#0B1220] font-heading font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
