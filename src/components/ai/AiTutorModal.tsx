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
  Check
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

const SUGGESTED_QUESTIONS = [
  'Explain Scaled Dot-Product Attention with mathematical intuition',
  'Why does Grouped-Query Attention (GQA) reduce KV-cache memory bandwidth?',
  'How does LoRA represent weight updates with low-rank matrices W = W_0 + B*A?',
  'What is the fundamental difference between SFT and DPO alignment?',
  'Generate an architectural diagram of a production RAG pipeline'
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
        // Call diagram generator endpoint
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
        // Call search grounded endpoint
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
        // Call standard multi-model AI tutor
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
            'Scaled Dot-Product Attention allows each token to compute dynamic query-key correlations across context sequences. Softmax(Q K^T / sqrt(d_k)) * V acts as a content-based associative retrieval operation.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          modelBadge: 'Offline Fallback'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePersonaChange = (personaId: AiTutorPersona) => {
    setSelectedPersona(personaId);
    const p = TUTOR_PERSONAS.find((x) => x.id === personaId)!;
    setMessages([
      {
        role: 'assistant',
        content: p.greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelBadge: selectedModelTier === 'pro' ? 'gemini-3.1-pro-preview' : selectedModelTier === 'fast' ? 'gemini-3.1-flash-lite' : 'gemini-3.5-flash'
      }
    ]);
  };

  const handleSpeakMessage = (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!window.speechSynthesis) return;

    const utterance = new SpeechSynthesisUtterance(text.replace(/[`*#$]/g, ''));
    utterance.rate = 1.05;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md">
      <div className="bg-[#0b0e17] border border-emerald-500/30 w-full max-w-4xl h-[90vh] max-h-[820px] flex flex-col rounded-2xl shadow-2xl overflow-hidden text-[#E2E8F0] font-sans">
        {/* Header Bar */}
        <div className="px-6 py-3.5 border-b border-gray-800 flex items-center justify-between bg-[#0e121e]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-950/80 border border-emerald-500/40 rounded-xl flex items-center justify-center text-lg shadow-xs">
              {currentPersonaObj.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-white text-base tracking-tight">{currentPersonaObj.name}</h3>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono uppercase tracking-wider font-bold rounded">
                  Faculty Fellow
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {currentPersonaObj.title} • Context: <strong className="text-emerald-400 font-mono">{initialContext || currentModuleTitle}</strong>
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
                  ? 'bg-emerald-500 text-black border-emerald-400'
                  : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-gray-900 hover:bg-red-950/80 hover:text-red-400 text-gray-400 border border-gray-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Controls Bar: Model Hierarchy + Grounding / Image Toggles */}
        <div className="px-6 py-2.5 bg-[#090b12] border-b border-gray-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Persona Switcher */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">Advisor:</span>
            {TUTOR_PERSONAS.map((p) => (
              <button
                key={p.id}
                onClick={() => handlePersonaChange(p.id)}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs rounded-lg transition-all cursor-pointer border ${
                  selectedPersona === p.id
                    ? 'bg-emerald-950 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-gray-900/60 text-gray-400 hover:text-white border-gray-800'
                }`}
              >
                <span>{p.avatar}</span>
                <span>{p.name.split(' ')[1]}</span>
              </button>
            ))}
          </div>

          {/* Model Tier Selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400">Model:</span>
            <div className="flex bg-gray-900 border border-gray-800 rounded-lg p-0.5">
              <button
                onClick={() => setSelectedModelTier('pro')}
                title="Complex tasks: gemini-3.1-pro-preview"
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition ${
                  selectedModelTier === 'pro' ? 'bg-purple-900/80 text-purple-200 font-bold border border-purple-500/40' : 'text-gray-400 hover:text-white'
                }`}
              >
                Pro (Reasoning)
              </button>
              <button
                onClick={() => setSelectedModelTier('general')}
                title="General tasks: gemini-3.5-flash"
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition ${
                  selectedModelTier === 'general' ? 'bg-emerald-900/80 text-emerald-200 font-bold border border-emerald-500/40' : 'text-gray-400 hover:text-white'
                }`}
              >
                Flash (Standard)
              </button>
              <button
                onClick={() => setSelectedModelTier('fast')}
                title="Fast tasks: gemini-3.1-flash-lite"
                className={`px-2 py-0.5 rounded text-[11px] font-mono transition ${
                  selectedModelTier === 'fast' ? 'bg-cyan-900/80 text-cyan-200 font-bold border border-cyan-500/40' : 'text-gray-400 hover:text-white'
                }`}
              >
                Lite (Fast)
              </button>
            </div>
          </div>

          {/* Grounding & Image Generator Toggles */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setUseSearchGrounding(!useSearchGrounding);
                if (!useSearchGrounding) setGenerateDiagramMode(false);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-mono transition ${
                useSearchGrounding
                  ? 'bg-blue-950 border-blue-500 text-blue-300 font-bold'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <Globe className="w-3 h-3 text-blue-400" />
              <span>Search Grounding</span>
            </button>

            <button
              onClick={() => {
                setGenerateDiagramMode(!generateDiagramMode);
                if (!generateDiagramMode) setUseSearchGrounding(false);
              }}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-mono transition ${
                generateDiagramMode
                  ? 'bg-purple-950 border-purple-500 text-purple-300 font-bold'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3 h-3 text-purple-400" />
              <span>AI Diagram Gen</span>
            </button>

            {generateDiagramMode && (
              <select
                value={imageResolution}
                onChange={(e) => setImageResolution(e.target.value as any)}
                className="bg-gray-900 border border-purple-500/50 rounded-lg px-2 py-1 text-[11px] font-mono text-purple-300 focus:outline-none"
              >
                <option value="1K">1K Res</option>
                <option value="2K">2K Res</option>
                <option value="4K">4K Res</option>
              </select>
            )}
          </div>
        </div>

        {/* Chat Message Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#07090f]">
          {messages.map((msg, i) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={i}
                className={`flex gap-3.5 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 border ${
                    isUser
                      ? 'bg-emerald-600 text-black border-emerald-400 font-mono'
                      : 'bg-gray-900 text-emerald-400 border-gray-800'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : currentPersonaObj.avatar}
                </div>

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed border space-y-3 ${
                    isUser
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-100'
                      : 'bg-[#0f121d] border-gray-800 text-gray-200 shadow-xs'
                  }`}
                >
                  <p className="whitespace-pre-wrap font-sans">{msg.content}</p>

                  {/* Render Image If Diagram Gen Response */}
                  {msg.imageUrl && (
                    <div className="mt-3 rounded-xl overflow-hidden border border-purple-500/40 bg-black/40">
                      <img
                        src={msg.imageUrl}
                        alt="Architectural Diagram"
                        className="w-full h-auto object-cover max-h-80"
                        referrerPolicy="no-referrer"
                      />
                      <div className="p-2 bg-[#0a0d14] flex justify-between items-center text-[10px] font-mono text-purple-300">
                        <span>Architectural Diagram Schematic</span>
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
                    <div className="pt-2 border-t border-gray-800 space-y-1.5">
                      <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider flex items-center gap-1">
                        <Globe className="w-3 h-3" /> Grounded Citations &amp; Papers:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.sources.map((s, sIdx) => (
                          <a
                            key={sIdx}
                            href={s.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-950/60 border border-blue-500/30 text-blue-300 text-[11px] hover:border-blue-400 transition"
                          >
                            <span>{s.title}</span>
                            <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-gray-500">
                    <span className="text-gray-400">{msg.modelBadge || 'gemini'}</span>
                    <div className="flex items-center gap-2">
                      {!isUser && (
                        <button
                          onClick={() => handleCopyText(msg.content, i)}
                          className="hover:text-gray-300 flex items-center gap-1"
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
            <div className="flex gap-3 max-w-3xl mr-auto">
              <div className="w-8 h-8 rounded-lg bg-gray-900 border border-gray-800 text-emerald-400 flex items-center justify-center text-xs shrink-0">
                {currentPersonaObj.avatar}
              </div>
              <div className="p-4 rounded-2xl bg-[#0f121d] border border-gray-800 flex items-center gap-2 text-xs text-gray-400 font-mono">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                <span>{currentPersonaObj.name} is synthesizing mathematical &amp; architectural reasoning...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="px-6 py-2 bg-[#090b12] border-t border-gray-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono text-emerald-400 shrink-0 font-bold uppercase tracking-wider flex items-center gap-1">
            <Lightbulb className="w-3 h-3" /> Prompts:
          </span>
          {SUGGESTED_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              className="px-2.5 py-1 rounded-lg bg-gray-900/80 hover:bg-gray-800 text-gray-300 border border-gray-800 text-[11px] whitespace-nowrap transition cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar with Voice & Dispatch Controls */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-4 bg-[#0e121e] border-t border-gray-800 flex items-center gap-2"
        >
          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleListening}
            title={isListening ? 'Stop recording voice' : 'Speak your question (Speech to Text)'}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              isListening
                ? 'bg-red-600 text-white border-red-400 animate-pulse'
                : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder={
              generateDiagramMode
                ? `Describe technical architecture diagram to generate in ${imageResolution} resolution...`
                : useSearchGrounding
                ? `Ask latest research question (Google Search Grounded)...`
                : `Ask ${currentPersonaObj.name} regarding ${initialContext || currentModuleTitle}...`
            }
            className="flex-1 bg-[#06080d] border border-gray-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none focus:border-emerald-500 transition"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-black font-extrabold text-xs uppercase tracking-wider rounded-xl flex items-center gap-2 transition cursor-pointer shadow-xs"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

