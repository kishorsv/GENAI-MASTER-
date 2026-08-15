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
      modelBadge: 'gemini-2.5-flash'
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
          content: `Hello! I am **${p.name}** (${p.title}). We are currently focused on **${initialContext}**.\n\nAsk me any mathematical breakdown, production implementation question, or architectural sizing challenge!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'gemini-2.5-flash'
        }
      ]);
    }
  }, [initialContext, isOpen]);

  // Speech Recognition
  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputMessage((prev) => (prev ? prev + ' ' + transcript : transcript));
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
  };

  // Text-To-Speech (TTS)
  const handleSpeakMessage = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const cleanText = text.replace(/[*#`_$[\]]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ExtendedChatMessage = {
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInputMessage('');
    setIsLoading(true);

    try {
      if (generateDiagramMode) {
        const res = await fetch('/api/gemini/generate-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: `Professional high-contrast technical architecture diagram illustrating: ${textToSend}. Clean cream background #F4F0E8, black lines #111111, subtle gold highlights. Clear labels, flowchart nodes, vectors, and mathematical blocks.`,
            resolution: imageResolution,
            aspectRatio: '16:9'
          })
        });
        const data = await res.json();
        if (data.imageUrl) {
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: `Here is the architectural diagram representing: **${textToSend}**`,
              imageUrl: data.imageUrl,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              modelBadge: 'imagen-3.0'
            }
          ]);
        } else {
          throw new Error(data.error || 'Diagram generation failed');
        }
      } else {
        const res = await fetch('/api/gemini/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: textToSend,
            persona: selectedPersona,
            modelTier: selectedModelTier,
            useSearch: useSearchGrounding,
            context: initialContext || currentModuleTitle
          })
        });
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: data.reply || 'Analysis completed.',
            sources: data.sources,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            modelBadge: `gemini-2.5-${selectedModelTier}`
          }
        ]);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `**Simulated Response** (API Offline / Key missing):\n\nRegarding **${textToSend}**:\n1. **Attention Formulation**: Multi-Head Attention projects Queries ($Q$), Keys ($K$), and Values ($V$) into $h$ parallel subspace representations.\n2. **KV-Cache Optimization**: Grouped-Query Attention (GQA) shares Key/Value heads across Query groups, reducing memory bandwidth by 4x–8x during token generation.\n3. **Production Sizing**: A 70B parameter model in FP16 requires 140GB VRAM for weights alone + ~24GB for a 32k context KV cache.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'offline-fallback'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const currentPersonaObj = TUTOR_PERSONAS.find((p) => p.id === selectedPersona)!;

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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm font-sans animate-fadeIn">
      <div className="bg-[#FFFFFF] border-l-2 border-[#111111] w-full max-w-2xl h-full flex flex-col shadow-2xl overflow-hidden text-[#111111]">
        {/* Header Bar */}
        <div className="px-5 py-3.5 border-b border-[#111111]/15 flex items-center justify-between bg-[#FAF8F2]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#111111] text-[#F4F0E8] rounded-xl flex items-center justify-center text-base font-bold shadow-sm">
              {currentPersonaObj.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-editorial font-bold text-[#111111] text-base tracking-tight">
                  {currentPersonaObj.name}
                </h3>
                <span className="text-[10px] px-2 py-0.5 bg-[#111111] text-[#C5A059] font-mono uppercase tracking-wider font-bold rounded">
                  AI MENTOR
                </span>
              </div>
              <p className="text-xs text-[#77736C] font-sans">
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
              className={`p-2 rounded-xl border transition cursor-pointer ${
                isSpeaking
                  ? 'bg-[#111111] text-[#C5A059] border-[#111111]'
                  : 'bg-[#FFFFFF] border-[#111111]/20 text-[#77736C] hover:text-[#111111]'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-[#FFFFFF] hover:bg-[#EEE9DF] text-[#111111] border border-[#111111]/20 rounded-xl transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Feature Action Chips Bar */}
        <div className="px-4 py-2 bg-[#FAF8F2] border-b border-[#111111]/10 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          {QUICK_ACTIONS.map((act) => {
            const Icon = act.icon;
            return (
              <button
                key={act.id}
                onClick={() => handleSendMessage(act.prompt)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFFFF] hover:bg-[#EEE9DF] border border-[#111111]/20 text-[11px] text-[#4A4742] hover:text-[#111111] whitespace-nowrap transition cursor-pointer font-mono"
              >
                <Icon className="w-3 h-3 text-[#B8860B]" />
                <span>{act.label}</span>
              </button>
            );
          })}
        </div>

        {/* Controls Bar: Persona & Model Hierarchy */}
        <div className="px-4 py-2 bg-[#FFFFFF] border-b border-[#111111]/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          {/* Persona Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#77736C]">Advisor:</span>
            {TUTOR_PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePersonaChange(p.id)}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer border ${
                  selectedPersona === p.id
                    ? 'bg-[#111111] text-[#F4F0E8] border-[#111111] font-bold shadow-sm'
                    : 'bg-[#FAF8F2] text-[#4A4742] hover:text-[#111111] border-[#111111]/20'
                }`}
              >
                <span>{p.avatar}</span>
                <span>{p.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          {/* Model Selector */}
          <div className="flex items-center gap-1.5">
            <div className="flex bg-[#FAF8F2] border border-[#111111]/20 rounded-lg p-0.5">
              <button
                onClick={() => setSelectedModelTier('pro')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'pro' ? 'bg-[#111111] text-[#F4F0E8] font-bold' : 'text-[#77736C]'
                }`}
              >
                Pro
              </button>
              <button
                onClick={() => setSelectedModelTier('general')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'general' ? 'bg-[#111111] text-[#C5A059] font-bold' : 'text-[#77736C]'
                }`}
              >
                Flash
              </button>
              <button
                onClick={() => setSelectedModelTier('fast')}
                className={`px-2 py-0.5 rounded text-[10px] font-mono transition cursor-pointer ${
                  selectedModelTier === 'fast' ? 'bg-[#111111] text-[#F4F0E8] font-bold' : 'text-[#77736C]'
                }`}
              >
                Lite
              </button>
            </div>

            <button
              onClick={() => setUseSearchGrounding(!useSearchGrounding)}
              className={`p-1.5 rounded-lg border text-xs font-mono transition cursor-pointer ${
                useSearchGrounding ? 'bg-[#111111] text-[#C5A059] border-[#111111]' : 'bg-[#FAF8F2] border-[#111111]/20 text-[#77736C]'
              }`}
              title="Google Search Grounding"
            >
              <Globe className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Chat Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#FAF8F2]">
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
                      ? 'bg-[#111111] text-[#F4F0E8] border-[#111111] font-mono'
                      : 'bg-[#FFFFFF] text-[#111111] border-[#111111]/20'
                  }`}
                >
                  {isUser ? <User className="w-3.5 h-3.5" /> : currentPersonaObj.avatar}
                </div>

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed border space-y-2.5 ${
                    isUser
                      ? 'bg-[#111111] text-[#F4F0E8] border-[#111111]'
                      : 'bg-[#FFFFFF] border-[#111111]/20 text-[#111111] card-editorial-shadow'
                  }`}
                >
                  <p className="whitespace-pre-wrap font-sans">{msg.content}</p>

                  {/* Render Image If Diagram Gen Response */}
                  {msg.imageUrl && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-[#111111] bg-black/10">
                      <img
                        src={msg.imageUrl}
                        alt="Architectural Diagram"
                        className="w-full h-auto object-cover max-h-72"
                        referrerPolicy="no-referrer"
                      />
                      <div className="p-2 bg-[#FAF8F2] flex justify-between items-center text-[10px] font-mono text-[#111111]">
                        <span>Architecture Diagram</span>
                        <a
                          href={msg.imageUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline flex items-center gap-1 font-bold"
                        >
                          Full Image <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Render Grounded Web Sources */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="pt-2 border-t border-[#111111]/10 space-y-1.5">
                      <span className="text-[10px] font-mono text-[#B8860B] font-bold uppercase tracking-wider flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Grounded Citations:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((s, sIdx) => (
                          <a
                            key={sIdx}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FAF8F2] border border-[#111111]/20 text-[#111111] text-[11px] hover:border-[#111111] transition"
                          >
                            <span>{s.title}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-[#77736C]">
                    <span>{msg.modelBadge || 'gemini'}</span>
                    <div className="flex items-center gap-2">
                      {!isUser && (
                        <button
                          onClick={() => handleCopyText(msg.content, i)}
                          className="hover:text-[#111111] flex items-center gap-1 cursor-pointer"
                        >
                          {copiedIndex === i ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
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

          {/* AI Thinking State with 3 Animated Dots */}
          {isLoading && (
            <div className="flex gap-3 max-w-2xl mr-auto">
              <div className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#111111]/20 text-[#111111] flex items-center justify-center text-xs shrink-0">
                {currentPersonaObj.avatar}
              </div>
              <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border border-[#111111]/20 flex items-center gap-2.5 text-xs text-[#4A4742] font-mono card-editorial-shadow">
                <span>AI is thinking</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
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
          className="p-3.5 bg-[#FAF8F2] border-t border-[#111111]/15 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleListening}
            title={isListening ? 'Stop recording voice' : 'Speak your question (Speech to Text)'}
            className={`p-2.5 rounded-xl border transition cursor-pointer ${
              isListening
                ? 'bg-red-600 text-white border-red-700 animate-pulse'
                : 'bg-[#FFFFFF] border-[#111111]/20 text-[#77736C] hover:text-[#111111]'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={`Ask ${currentPersonaObj.name} anything about AI Engineering...`}
            className="flex-1 bg-[#FFFFFF] border border-[#111111]/25 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-[#111111] placeholder:text-[#77736C] focus:outline-none focus:border-[#111111] transition shadow-sm"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="px-4 py-2.5 bg-[#111111] hover:bg-[#242220] disabled:opacity-40 text-[#F4F0E8] font-mono font-bold text-xs uppercase tracking-wider rounded-xl flex items-center gap-1.5 transition cursor-pointer shadow-sm"
          >
            <Send className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
