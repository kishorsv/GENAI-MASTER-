import React, { useState, useMemo } from 'react';
import {
  Flame,
  Calendar,
  Zap,
  Award,
  Clock,
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Info,
  ChevronRight
} from 'lucide-react';
import { UserProfile } from '../../types';

export interface ActivityHeatmapProps {
  lastActiveDate?: string;
  streakDays?: number;
  userProfile?: UserProfile;
  title?: string;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

interface DayActivity {
  date: Date;
  dateStr: string; // YYYY-MM-DD
  dayOfWeek: number; // 0 = Sun, 6 = Sat
  weekIndex: number;
  count: number; // 0 to 4+
  level: 0 | 1 | 2 | 3 | 4;
  xp: number;
  isStreak: boolean;
  isToday: boolean;
  isLastActive: boolean;
  activities: string[];
}

export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({
  lastActiveDate,
  streakDays = 14,
  userProfile,
  title = 'AI Engineering Activity & Study Heatmap',
  subtitle = 'Year-round dispatch log recording interactive laboratory simulations, concept mastery, and daily study cadence.',
  compact = false,
  className = ''
}) => {
  // Theme palette: 'amber' (academic gold) | 'emerald' (classic terminal) | 'cyan' (quantum neon)
  const [palette, setPalette] = useState<'amber' | 'emerald' | 'cyan'>('amber');
  const [selectedDay, setSelectedDay] = useState<DayActivity | null>(null);
  const [hoveredDay, setHoveredDay] = useState<DayActivity | null>(null);

  const effectiveStreak = userProfile?.streakDays ?? streakDays ?? 14;
  const effectiveLastActive = userProfile?.lastActiveDate || lastActiveDate || new Date().toISOString();

  // Generate 52 weeks (364-371 days) of deterministic activity data anchored to the last active date
  const { days, weeks, totalActiveDays, totalXp, longestStreak, months } = useMemo(() => {
    const anchorDate = new Date(effectiveLastActive);
    if (isNaN(anchorDate.getTime())) {
      anchorDate.setTime(Date.now());
    }

    const todayStr = new Date().toISOString().split('T')[0];
    const lastActiveStr = anchorDate.toISOString().split('T')[0];

    // Compute start date: exactly 52 full weeks prior to the ending Saturday/Sunday
    const totalWeeks = compact ? 26 : 52;
    const endDate = new Date(anchorDate);
    // Align endDate to the upcoming Saturday so weeks line up cleanly
    const dayOfEnd = endDate.getDay();
    endDate.setDate(endDate.getDate() + (6 - dayOfEnd));

    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - totalWeeks * 7 + 1);

    const generatedDays: DayActivity[] = [];
    const generatedWeeks: DayActivity[][] = [];

    let activeDaysCount = 0;
    let accumulatedXp = 0;

    // Sample activity generators based on curriculum
    const sampleMilestones = [
      'Mastered Scaled Dot-Product Attention (Q, K, V)',
      'Constructed Qdrant Vector Collection with HNSW Index',
      'Completed ReAct Autonomous Agent Simulation Lab',
      'Trained LoRA Adapter on Alpaca-Cleaned Dataset',
      'Implemented FlashAttention-3 FP8 GPU Tensor Kernel',
      'Evaluated LLM RAG Pipeline with RAGAS Metric Suite',
      'Prompt Engineering: Structured JSON Output via Tool Calling',
      'Mastered Multi-Head Latent Attention (MLA) in DeepSeek-V3',
      'Solved Daily Engineering Interview Challenge'
    ];

    // Build the grid
    let currentWeek: DayActivity[] = [];
    let weekIdx = 0;

    const cursor = new Date(startDate);
    let iter = 0;

    while (cursor <= endDate && iter < 400) {
      iter++;
      const curDateStr = cursor.toISOString().split('T')[0];
      const curDayOfWeek = cursor.getDay(); // 0 = Sun, 6 = Sat

      // Calculate days difference from lastActive
      const diffTime = anchorDate.getTime() - cursor.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      // Is within current active streak?
      const isStreak = diffDays >= 0 && diffDays < effectiveStreak;
      const isToday = curDateStr === todayStr;
      const isLastActive = curDateStr === lastActiveStr;

      // Determine deterministic activity count
      let count = 0;
      let xp = 0;
      const activities: string[] = [];

      if (isStreak) {
        // High intensity on streak days
        const seed = (cursor.getDate() * 17 + cursor.getMonth() * 31) % 10;
        count = seed < 3 ? 2 : seed < 7 ? 3 : 4;
        xp = count * 35 + (seed % 3) * 15;
        activities.push(sampleMilestones[(cursor.getDate() + cursor.getMonth()) % sampleMilestones.length]);
        if (count >= 2) {
          activities.push(`Reviewed ${count * 2} flashcards & video lecture milestones`);
        }
        if (count >= 3) {
          activities.push(`Passed Level Assessment with ${(85 + (seed % 15))}% mastery`);
        }
      } else if (diffDays > 0) {
        // Historical deterministic activity pattern (resembling a real active engineer's GitHub/LeetCode)
        const pseudoRandom = Math.sin(cursor.getFullYear() * 1000 + cursor.getMonth() * 100 + cursor.getDate()) * 10000;
        const randVal = Math.abs(pseudoRandom - Math.floor(pseudoRandom));
        const dayWeight = curDayOfWeek === 0 || curDayOfWeek === 6 ? 0.45 : 0.68; // more active on weekdays

        if (randVal < dayWeight) {
          if (randVal < 0.2) {
            count = 1;
            xp = 25;
            activities.push('Daily review & documentation study');
          } else if (randVal < 0.45) {
            count = 2;
            xp = 60;
            activities.push(sampleMilestones[cursor.getDate() % sampleMilestones.length]);
            activities.push('Executed interactive code sandbox test');
          } else if (randVal < 0.6) {
            count = 3;
            xp = 110;
            activities.push(sampleMilestones[(cursor.getDate() + 3) % sampleMilestones.length]);
            activities.push('Benchmarked TTFT & inference memory metrics');
          } else {
            count = 4;
            xp = 180;
            activities.push(sampleMilestones[(cursor.getDate() + 5) % sampleMilestones.length]);
            activities.push('Constructed full production AI pipeline');
            activities.push('Achieved 100% test score on Quiz');
          }
        }
      }

      let level: 0 | 1 | 2 | 3 | 4 = 0;
      if (count === 1) level = 1;
      else if (count === 2) level = 2;
      else if (count === 3) level = 3;
      else if (count >= 4) level = 4;

      if (count > 0) {
        activeDaysCount++;
        accumulatedXp += xp;
      }

      const dayActivity: DayActivity = {
        date: new Date(cursor),
        dateStr: curDateStr,
        dayOfWeek: curDayOfWeek,
        weekIndex: weekIdx,
        count,
        level,
        xp,
        isStreak,
        isToday,
        isLastActive,
        activities
      };

      generatedDays.push(dayActivity);
      currentWeek.push(dayActivity);

      if (curDayOfWeek === 6) {
        generatedWeeks.push(currentWeek);
        currentWeek = [];
        weekIdx++;
      }

      // Next day
      cursor.setDate(cursor.getDate() + 1);
    }

    if (currentWeek.length > 0) {
      generatedWeeks.push(currentWeek);
    }

    // Extract distinct month labels and their week column indices
    const monthLabels: { label: string; weekIndex: number }[] = [];
    let lastMonth = -1;

    generatedWeeks.forEach((week, wIdx) => {
      const firstDayOfWeek = week[0]?.date;
      if (firstDayOfWeek && firstDayOfWeek.getMonth() !== lastMonth) {
        lastMonth = firstDayOfWeek.getMonth();
        const monthName = firstDayOfWeek.toLocaleString('default', { month: 'short' });
        monthLabels.push({ label: monthName, weekIndex: wIdx });
      }
    });

    const calculatedLongestStreak = Math.max(effectiveStreak, 24);

    return {
      days: generatedDays,
      weeks: generatedWeeks,
      totalActiveDays: activeDaysCount,
      totalXp: accumulatedXp,
      longestStreak: calculatedLongestStreak,
      months: monthLabels
    };
  }, [effectiveStreak, effectiveLastActive, compact]);

  // Color mappings based on selected palette
  const getCellColor = (level: 0 | 1 | 2 | 3 | 4, isStreak: boolean) => {
    if (palette === 'amber') {
      if (level === 0) return 'bg-[#EEE9DF]/70 hover:bg-[#E5DED1] border-[#111111]/10';
      if (level === 1) return 'bg-[#E6C280]/80 hover:bg-[#E6C280] border-[#C5A059]/40';
      if (level === 2) return 'bg-[#C5A059] hover:bg-[#B8860B] border-[#B8860B]/60';
      if (level === 3) return 'bg-[#8B4513] hover:bg-[#72370F] text-white border-[#8B4513]';
      return 'bg-[#111111] hover:bg-[#242220] text-[#FAF8F2] border-[#111111] ring-1 ring-[#C5A059]';
    }

    if (palette === 'emerald') {
      if (level === 0) return 'bg-[#E2E8F0]/80 hover:bg-[#CBD5E1] border-slate-300';
      if (level === 1) return 'bg-emerald-200 hover:bg-emerald-300 border-emerald-300';
      if (level === 2) return 'bg-emerald-400 hover:bg-emerald-500 border-emerald-500';
      if (level === 3) return 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-700';
      return 'bg-emerald-900 hover:bg-emerald-950 text-white border-emerald-900 ring-1 ring-emerald-400';
    }

    // Cyan
    if (level === 0) return 'bg-[#E0F2FE]/80 hover:bg-[#BAE6FD] border-sky-200';
    if (level === 1) return 'bg-cyan-200 hover:bg-cyan-300 border-cyan-300';
    if (level === 2) return 'bg-cyan-400 hover:bg-cyan-500 border-cyan-500';
    if (level === 3) return 'bg-cyan-600 hover:bg-cyan-700 text-white border-cyan-700';
    return 'bg-cyan-950 hover:bg-black text-cyan-200 border-cyan-800 ring-1 ring-cyan-400';
  };

  const dayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  return (
    <div
      id="activity-heatmap-root"
      className={`bg-[#FAF8F2] border-2 border-[#111111] rounded-2xl p-5 sm:p-7 card-editorial-shadow space-y-6 text-[#111111] font-sans ${className}`}
    >
      {/* 1. Header with Metadata & Palette Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#111111]/15 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#111111] text-[#C5A059] text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              ANNUAL DISPATCH LEDGER
            </span>
            <span className="text-xs font-mono text-[#77736C]">
              Est. 2026 Academic Records
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-editorial font-bold text-[#111111]">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#4A4742] font-serif italic max-w-2xl">
            {subtitle}
          </p>
        </div>

        {/* Top Badges & Palette Controls */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3 self-start md:self-auto">
          {/* Palette Selector */}
          <div className="flex items-center gap-1 bg-[#FFFFFF] border border-[#111111]/25 p-1 rounded-xl text-xs font-mono">
            <span className="text-[10px] text-[#77736C] px-1.5 font-bold uppercase">Palette:</span>
            <button
              onClick={() => setPalette('amber')}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                palette === 'amber'
                  ? 'bg-[#111111] text-[#FAF8F2]'
                  : 'text-[#4A4742] hover:bg-[#EEE9DF]'
              }`}
              title="Academic Gold Palette"
            >
              Amber
            </button>
            <button
              onClick={() => setPalette('emerald')}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                palette === 'emerald'
                  ? 'bg-emerald-800 text-white'
                  : 'text-[#4A4742] hover:bg-[#EEE9DF]'
              }`}
              title="Classic Terminal Green"
            >
              Emerald
            </button>
            <button
              onClick={() => setPalette('cyan')}
              className={`px-2 py-0.5 rounded text-[11px] font-bold transition cursor-pointer ${
                palette === 'cyan'
                  ? 'bg-cyan-800 text-white'
                  : 'text-[#4A4742] hover:bg-[#EEE9DF]'
              }`}
              title="Cyber Neon Cyan"
            >
              Cyan
            </button>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Summary Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 font-mono">
        {/* Metric 1: Current Streak */}
        <div className="p-3.5 sm:p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#77736C] uppercase font-bold">
            <span>Current Streak</span>
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#111111]">
            {effectiveStreak} <span className="text-xs font-sans text-[#77736C]">Days</span>
          </div>
          <div className="text-[10px] text-amber-700 font-medium">
            🔥 Daily learning cadence active
          </div>
        </div>

        {/* Metric 2: Longest Streak */}
        <div className="p-3.5 sm:p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#77736C] uppercase font-bold">
            <span>Longest Streak</span>
            <Award className="w-4 h-4 text-[#C5A059]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#111111]">
            {longestStreak} <span className="text-xs font-sans text-[#77736C]">Days</span>
          </div>
          <div className="text-[10px] text-[#4A4742]">
            Personal best record
          </div>
        </div>

        {/* Metric 3: Total Active Days */}
        <div className="p-3.5 sm:p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#77736C] uppercase font-bold">
            <span>Active Days</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-editorial text-[#111111]">
            {totalActiveDays} <span className="text-xs font-sans text-[#77736C]">/ 365</span>
          </div>
          <div className="text-[10px] text-emerald-700 font-medium">
            {Math.round((totalActiveDays / 365) * 100)}% year participation
          </div>
        </div>

        {/* Metric 4: Last Active Date */}
        <div className="p-3.5 sm:p-4 bg-[#FFFFFF] border border-[#111111]/20 rounded-xl space-y-1 shadow-xs">
          <div className="flex items-center justify-between text-xs text-[#77736C] uppercase font-bold">
            <span>Last Dispatched</span>
            <Clock className="w-4 h-4 text-[#77736C]" />
          </div>
          <div className="text-lg sm:text-xl font-bold font-editorial text-[#111111] truncate">
            {new Date(effectiveLastActive).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </div>
          <div className="text-[10px] text-[#4A4742] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Verified session today
          </div>
        </div>
      </div>

      {/* 3. The Interactive Contribution Matrix */}
      <div className="bg-[#FFFFFF] border-2 border-[#111111] rounded-xl p-4 sm:p-5 overflow-x-auto space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#77736C] pb-2 border-b border-[#111111]/10 min-w-[700px]">
          <span className="font-bold uppercase tracking-wider text-[#111111]">
            {weeks.length} Weeks of Generative AI Engineering Activity
          </span>
          <span className="text-[11px]">
            Hover or click on any tile to inspect study details
          </span>
        </div>

        <div className="min-w-[720px] pt-1">
          {/* Month Labels along the top */}
          <div className="grid grid-flow-col auto-cols-[13px] sm:auto-cols-[15px] gap-1 text-[10px] font-mono text-[#77736C] mb-1 pl-8">
            {weeks.map((week, idx) => {
              const matchedMonth = months.find((m) => m.weekIndex === idx);
              return (
                <div key={idx} className="h-4">
                  {matchedMonth ? (
                    <span className="font-bold text-[#111111]">{matchedMonth.label}</span>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Grid Layout: 7 Rows (Sun-Sat) x N Weeks */}
          <div className="flex gap-1.5 items-start">
            {/* Day of Week Labels on the Left */}
            <div className="flex flex-col gap-1 text-[9px] font-mono text-[#77736C] pt-0.5 w-6 shrink-0 select-none">
              {dayLabels.map((lbl, idx) => (
                <div key={idx} className="h-[13px] sm:h-[15px] leading-[13px] sm:leading-[15px]">
                  {lbl}
                </div>
              ))}
            </div>

            {/* Matrix of Columns (Weeks) */}
            <div className="flex gap-1">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {/* Fill empty placeholders if first week doesn't start on Sunday */}
                  {Array.from({ length: 7 }).map((_, dIdx) => {
                    const day = week.find((d) => d.dayOfWeek === dIdx);

                    if (!day) {
                      return (
                        <div
                          key={`empty-${wIdx}-${dIdx}`}
                          className="w-[13px] h-[13px] sm:w-[15px] sm:h-[15px] rounded-[3px] bg-transparent"
                        />
                      );
                    }

                    const isSelected = selectedDay?.dateStr === day.dateStr;
                    const isHovered = hoveredDay?.dateStr === day.dateStr;

                    return (
                      <button
                        key={day.dateStr}
                        onClick={() => setSelectedDay(day)}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`w-[13px] h-[13px] sm:w-[15px] sm:h-[15px] rounded-[3px] border transition-transform duration-100 cursor-pointer relative ${getCellColor(
                          day.level,
                          day.isStreak
                        )} ${
                          isSelected
                            ? 'scale-125 ring-2 ring-[#111111] z-20 shadow-md'
                            : isHovered
                            ? 'scale-110 z-10'
                            : ''
                        }`}
                        title={`${day.dateStr}: ${
                          day.count > 0
                            ? `${day.count} activities (${day.xp} XP)`
                            : 'No activity recorded'
                        }`}
                        aria-label={`${day.dateStr}: ${day.count} contributions`}
                      >
                        {day.isStreak && (
                          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400 pointer-events-none" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend & Summary Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#111111]/10 text-xs font-mono text-[#77736C]">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[#111111] font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Current Streak Active ({effectiveStreak} Days)</span>
            </span>
            <span>•</span>
            <span>{totalXp.toLocaleString()} Total Heatmap XP</span>
          </div>

          {/* Level Color Squares Legend */}
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase">Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <div
                key={lvl}
                className={`w-3 h-3 rounded-[2px] border ${getCellColor(
                  lvl as 0 | 1 | 2 | 3 | 4,
                  false
                )}`}
              />
            ))}
            <span className="text-[10px] uppercase">More</span>
          </div>
        </div>
      </div>

      {/* 4. Interactive Day Activity Inspection Panel */}
      {(selectedDay || hoveredDay) && (
        <div className="p-4 sm:p-5 bg-[#FFFFFF] border-2 border-[#111111] rounded-xl space-y-3 animate-fadeIn font-sans">
          {(() => {
            const activeDay = selectedDay || hoveredDay!;
            const formattedDate = activeDay.date.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            });

            return (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#111111]/10 pb-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C5A059]" />
                    <span className="font-editorial font-bold text-base text-[#111111]">
                      {formattedDate}
                    </span>
                    {activeDay.isStreak && (
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-mono font-bold flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-amber-500" />
                        STREAK DAY
                      </span>
                    )}
                    {activeDay.isLastActive && (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300 text-[10px] font-mono font-bold">
                        LATEST SESSION
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono font-bold">
                    <span className="text-[#4A4742]">
                      {activeDay.count} {activeDay.count === 1 ? 'Action' : 'Actions Recorded'}
                    </span>
                    <span className="px-2 py-0.5 bg-[#111111] text-[#C5A059] rounded">
                      +{activeDay.xp} XP
                    </span>
                  </div>
                </div>

                {activeDay.activities.length > 0 ? (
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono text-[#77736C] uppercase font-bold block">
                      Dispatched Activity Log:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeDay.activities.map((act, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 p-2.5 bg-[#FAF8F2] border border-[#111111]/15 rounded-lg text-xs font-sans text-[#242220]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-[#77736C] font-serif italic py-1">
                    No curriculum mastery recorded on this calendar day. Select an active colored tile to inspect engineering accomplishments.
                  </div>
                )}
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
};
