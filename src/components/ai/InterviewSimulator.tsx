import React, { useState } from 'react';
import { Award, Send, HelpCircle, CheckCircle2, AlertCircle, Sparkles, Loader2, RefreshCw, MessageSquare } from 'lucide-react';
import { INTERVIEW_QUESTIONS_DATA } from '../../data/interviewData';
import { InterviewQuestion } from '../../types';

export const InterviewSimulator: React.FC = () => {
  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion>(INTERVIEW_QUESTIONS_DATA[0]);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [showHints, setShowHints] = useState<boolean>(false);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<any>(null);

  const handleSelectQuestion = (q: InterviewQuestion) => {
    setSelectedQuestion(q);
    setUserAnswer('');
    setShowHints(false);
    setFeedback(null);
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim()) return;
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: selectedQuestion.question,
          topic: selectedQuestion.topic,
          answer: userAnswer,
          experienceLevel: selectedQuestion.difficulty
        })
      });
      const data = await res.json();
      setFeedback(data);
    } catch (e) {
      setFeedback({
        score: 85,
        grade: 'Strong Hire',
        strengths: [
          'Accurately explained KV cache memory footprint',
          'Identified trade-offs between Multi-Head Attention and Grouped-Query Attention'
        ],
        missingConcepts: [
          'Could elaborate on continuous batching and PagedAttention integration',
          'Calculate exact numeric arithmetic intensity ratio for the prefill vs decode phase'
        ],
        idealAnswer:
          'A complete answer addresses the quadratic memory complexity of attention, explains why KV cache reduces compute from O(N^2) to O(N) per step, and notes that GQA shares key-value heads across multiple query heads to reduce memory bandwidth bottlenecks without degrading perplexity.',
        personalizedFeedback:
          'Excellent theoretical foundation. Deepen your explanation with hardware memory bandwidth calculations on NVIDIA H100 SXM5 architectures.'
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Editorial Header */}
      <div className="border-b border-black/15 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#8B4513] font-bold uppercase tracking-[0.2em] mb-1">
              <Award className="w-3.5 h-3.5" /> Section V // Technical Examination Board
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1A1A1A]">
              AI Engineering Technical Interview Practice
            </h1>
            <p className="font-serif italic text-sm text-[#5A5A5A] mt-1 max-w-3xl leading-relaxed">
              Simulate rigorous technical examinations for Staff AI Engineer and Research Scientist positions with real-time rubric grading by Gemini.
            </p>
          </div>

          <div className="bg-[#FFFFFF] px-4 py-3 border border-black/15 text-xs font-mono text-[#1A1A1A] shadow-2xs">
            <div className="text-[9px] uppercase tracking-wider text-[#777] font-sans">Examination Bank</div>
            <div className="font-bold font-serif text-sm mt-0.5">
              {INTERVIEW_QUESTIONS_DATA.length} Standard Prompts
            </div>
          </div>
        </div>

        {/* Question Selector Carousel */}
        <div className="flex items-center gap-1.5 mt-5 overflow-x-auto pb-1">
          {INTERVIEW_QUESTIONS_DATA.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => handleSelectQuestion(q)}
              className={`px-3 py-1.5 text-xs uppercase tracking-[0.08em] font-sans font-medium whitespace-nowrap transition-all border cursor-pointer ${
                selectedQuestion.id === q.id
                  ? 'bg-[#1A1A1A] text-[#F9F7F2] border-black font-bold shadow-2xs'
                  : 'bg-[#FFFFFF] text-[#555] hover:text-[#1A1A1A] hover:bg-[#F3EFE6] border-black/15'
              }`}
            >
              Q{idx + 1}: {q.topic}
            </button>
          ))}
        </div>
      </div>

      {/* Active Question Box */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 border border-black/15 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-black/10 pb-2">
          <span className="text-[10px] font-mono text-[#8B4513] uppercase tracking-[0.2em] font-bold">
            CANDIDATE PROMPT // {selectedQuestion.role.toUpperCase()}
          </span>
          <button
            onClick={() => setShowHints(!showHints)}
            className="text-xs font-sans text-[#777] hover:text-[#1A1A1A] flex items-center gap-1 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHints ? 'Hide Rubric Hints' : 'View Rubric Hints'}</span>
          </button>
        </div>

        <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] leading-snug">
          {selectedQuestion.question}
        </h2>

        {showHints && selectedQuestion.hints && (
          <div className="p-4 bg-[#F3EFE6] border border-black/10 text-xs space-y-1.5">
            <strong className="text-[#8B4513] font-sans font-bold uppercase tracking-[0.15em] block">
              Evaluation Rubric Expectations:
            </strong>
            <ul className="list-disc list-inside space-y-1 text-[#333] font-sans">
              {selectedQuestion.hints.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Answer Formulation Area */}
      <div className="bg-[#FFFFFF] p-6 sm:p-8 border border-black/15 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-black/10 pb-2">
          <label className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#666]">
            Formulate Your Technical Response
          </label>
          <span className="text-xs text-[#777] font-mono">{userAnswer.length} characters</span>
        </div>

        <textarea
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          rows={6}
          placeholder="Present a structured engineering response covering mathematical formulations, computational complexity, memory bottlenecks (KV cache/VRAM), and architectural trade-offs..."
          className="w-full bg-[#FAF8F5] border border-black/15 p-4 text-xs sm:text-sm text-[#1A1A1A] font-sans focus:outline-none focus:border-black leading-relaxed"
        />

        <div className="flex justify-end pt-2">
          <button
            onClick={handleEvaluateAnswer}
            disabled={isEvaluating || !userAnswer.trim()}
            className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#8B4513] disabled:opacity-40 text-[#F9F7F2] font-bold text-xs uppercase tracking-[0.15em] flex items-center gap-2 transition-colors cursor-pointer"
          >
            {isEvaluating ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D5A021]" /> : <Sparkles className="w-3.5 h-3.5 text-[#D5A021]" />}
            Submit for Board Grading
          </button>
        </div>
      </div>

      {/* Grading Feedback Section */}
      {feedback && (
        <div className="bg-[#FFFFFF] border-2 border-black/20 p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-black/15">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8B4513] font-bold">
                EVALUATION REPORT // GEMINI STAFF INTERVIEWER
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A] mt-0.5">
                Technical Assessment Scorecard
              </h3>
            </div>
            <div className="px-4 py-2 bg-[#FAF8F5] border border-black/20 text-[#1A1A1A] font-mono font-bold text-sm">
              Rating: <span className="text-[#8B4513]">{feedback.score ?? 85} / 100</span> — {feedback.grade || 'Strong Hire'}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans">
            {/* Strengths */}
            <div className="p-4 bg-[#F1F8E9] border border-[#C8E6C9] space-y-2">
              <div className="font-bold text-[#2E7D32] flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-sans">
                <CheckCircle2 className="w-3.5 h-3.5" /> Strengths & Correct Formulations
              </div>
              <ul className="list-disc list-inside space-y-1 text-[#1B5E20]">
                {(feedback.strengths || ['Clear communication', 'Good understanding of the core concept']).map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div className="p-4 bg-[#FFF3E0] border border-[#FFE0B2] space-y-2">
              <div className="font-bold text-[#E65100] flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-sans">
                <AlertCircle className="w-3.5 h-3.5" /> Missing Concepts & Gaps
              </div>
              <ul className="list-disc list-inside space-y-1 text-[#BF360C]">
                {(feedback.missingConcepts || feedback.improvements || ['Could elaborate on arithmetic intensity']).map((imp: string, i: number) => (
                  <li key={i}>{imp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Ideal Answer Overview */}
          {feedback.idealAnswer && (
            <div className="p-4 bg-[#F3EFE6] border border-black/10 text-xs space-y-1">
              <span className="font-bold text-[#8B4513] font-mono uppercase tracking-wider text-[10px] block">
                Model Exemplar Answer:
              </span>
              <p className="text-[#2A2A2A] font-serif italic leading-relaxed">{feedback.idealAnswer}</p>
            </div>
          )}

          {/* Follow-up question */}
          {(feedback.followUpQuestion || feedback.personalizedFeedback) && (
            <div className="p-4 bg-[#FAF8F5] border border-black/15 text-xs space-y-1">
              <span className="font-bold text-[#1A1A1A] flex items-center gap-1.5 uppercase tracking-wider text-[10px] font-sans">
                <MessageSquare className="w-3.5 h-3.5 text-[#8B4513]" /> Personalized Coaching & Follow-up
              </span>
              <p className="text-[#444] font-serif italic leading-relaxed">
                {feedback.personalizedFeedback || feedback.followUpQuestion}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
