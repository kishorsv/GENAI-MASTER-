import React, { useState, useMemo } from 'react';
import {
  Youtube,
  Search,
  Video,
  Play,
  ExternalLink,
  Bookmark,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldCheck,
  Star,
  Check,
  Layers,
  GraduationCap,
  Code,
  Atom,
  AlertCircle
} from 'lucide-react';
import { GenAiVideoResource, UserProfile, VideoWatchStatus } from '../../types';
import {
  getVideosForConcept,
  getYouTubeSearchUrl,
  VERIFIED_CONCEPT_VIDEOS
} from '../../data/conceptVideoMapping';
import { getConceptById } from '../../data/genAiMasterData';
import { ConceptVideoCard } from './ConceptVideoCard';
import { VideoEmbedModal } from './VideoEmbedModal';

export interface ConceptVideoComponentProps {
  conceptId: string;
  videos?: GenAiVideoResource[];
  conceptName?: string;
  conceptCategory?: string;
  subtopic?: string;
  userProfile?: UserProfile;
  onUpdateUserProfile?: (updated: Partial<UserProfile>) => void;
  customVideos?: GenAiVideoResource[];
  showMatchingPipeline?: boolean;
  className?: string;
  compact?: boolean;
}

export type DifficultyTier = 'Beginner' | 'Intermediate' | 'Advanced';

interface TierConfig {
  id: DifficultyTier;
  label: string;
  sublabel: string;
  colorBadge: string;
  borderAccent: string;
  icon: React.ComponentType<{ className?: string }>;
  searchTerms: string;
}

const DIFFICULTY_TIERS: TierConfig[] = [
  {
    id: 'Beginner',
    label: 'Beginner Level',
    sublabel: 'Intuition, Mental Models & Core Visual Concepts',
    colorBadge: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300',
    borderAccent: 'border-emerald-500/30',
    icon: GraduationCap,
    searchTerms: 'explained visual intuitive beginner guide'
  },
  {
    id: 'Intermediate',
    label: 'Intermediate Level',
    sublabel: 'Technical Deep-Dive, PyTorch / Python Code & Implementation',
    colorBadge: 'bg-amber-950/80 border-amber-500/40 text-amber-300',
    borderAccent: 'border-amber-500/30',
    icon: Code,
    searchTerms: 'code implementation PyTorch tutorial intermediate'
  },
  {
    id: 'Advanced',
    label: 'Advanced Level',
    sublabel: 'Mathematical Formulations, ArXiv Breakthroughs & Hardware Optimization',
    colorBadge: 'bg-red-950/80 border-red-500/40 text-red-300',
    borderAccent: 'border-red-500/30',
    icon: Atom,
    searchTerms: 'math arxiv research hardware optimization advanced'
  }
];

export const ConceptVideoComponent: React.FC<ConceptVideoComponentProps> = ({
  conceptId,
  videos,
  conceptName: propConceptName,
  conceptCategory = 'Generative AI',
  subtopic,
  userProfile,
  onUpdateUserProfile,
  customVideos,
  showMatchingPipeline = true,
  className = '',
  compact = false
}) => {
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<'All' | DifficultyTier>('All');
  const [isPipelineOpen, setIsPipelineOpen] = useState<boolean>(showMatchingPipeline);
  const [activeModalVideo, setActiveModalVideo] = useState<GenAiVideoResource | null>(null);

  // Fallback local state for watch tracking and bookmarks with localStorage persistence
  const [localWatchedVideos, setLocalWatchedVideos] = useState<Record<string, 'not_watched' | 'in_progress' | 'watched'>>(() => {
    try {
      const saved = localStorage.getItem('genai_watched_videos');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [localBookmarks, setLocalBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('genai_bookmarked_videos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Derive human-readable concept name
  const conceptName = useMemo(() => {
    if (propConceptName) return propConceptName;
    const lookup = getConceptById(conceptId);
    if (lookup?.name) return lookup.name;
    const clean = conceptId.replace(/^c-|^c\d+-/, '').replace(/-/g, ' ');
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }, [conceptId, propConceptName]);

  // Video source resolution: `videos` prop -> `customVideos` -> `getVideosForConcept`
  const allConceptVideos = useMemo(() => {
    if (videos && videos.length > 0) return videos;
    if (customVideos && customVideos.length > 0) return customVideos;
    return getVideosForConcept(conceptId, conceptName, conceptCategory);
  }, [conceptId, conceptName, conceptCategory, videos, customVideos]);

  // Watch status helpers
  const getWatchStatus = (videoId: string): 'not_watched' | 'in_progress' | 'watched' => {
    if (userProfile?.watchedVideos) {
      return userProfile.watchedVideos[videoId] || 'not_watched';
    }
    return localWatchedVideos[videoId] || 'not_watched';
  };

  const getIsBookmarked = (videoId: string): boolean => {
    if (userProfile?.bookmarkedVideoIds) {
      return userProfile.bookmarkedVideoIds.includes(videoId);
    }
    return localBookmarks.includes(videoId);
  };

  const handleUpdateWatchStatus = (videoId: string, status: VideoWatchStatus) => {
    const currentStatus = getWatchStatus(videoId);
    
    // Update local state & localStorage
    setLocalWatchedVideos((prev) => {
      const updated = {
        ...prev,
        [videoId]: status
      };
      try {
        localStorage.setItem('genai_watched_videos', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    if (userProfile && onUpdateUserProfile) {
      const updatedWatched = {
        ...(userProfile.watchedVideos || {}),
        [videoId]: status
      };

      const updatedHistory = {
        ...(userProfile.videoWatchHistory || {}),
        [videoId]: {
          status,
          conceptId,
          updatedAt: new Date().toISOString()
        }
      };

      let newXp = userProfile.xp;
      if (status === 'watched' && currentStatus !== 'watched') {
        newXp += 25; // Reward +25 XP per completed lecture
      } else if (status !== 'watched' && currentStatus === 'watched') {
        newXp = Math.max(0, newXp - 25);
      }

      onUpdateUserProfile({
        watchedVideos: updatedWatched,
        videoWatchHistory: updatedHistory,
        xp: newXp
      });
    }
  };

  const handleToggleBookmark = (videoId: string) => {
    const isBookmarked = getIsBookmarked(videoId);
    
    // Update local state & localStorage
    setLocalBookmarks((prev) => {
      const updated = isBookmarked ? prev.filter((id) => id !== videoId) : [...prev, videoId];
      try {
        localStorage.setItem('genai_bookmarked_videos', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    if (userProfile && onUpdateUserProfile) {
      const currentBookmarks = userProfile.bookmarkedVideoIds || [];
      const updated = isBookmarked
        ? currentBookmarks.filter((id) => id !== videoId)
        : [...currentBookmarks, videoId];

      onUpdateUserProfile({
        bookmarkedVideoIds: updated
      });
    }
  };

  // Group videos into Beginner, Intermediate, Advanced
  const tieredVideos = useMemo(() => {
    const groups: Record<DifficultyTier, GenAiVideoResource[]> = {
      Beginner: [],
      Intermediate: [],
      Advanced: []
    };

    allConceptVideos.forEach((v) => {
      const diff = v.difficulty || v.category || 'Beginner';
      if (diff === 'Beginner' || diff === 'Visual') {
        groups.Beginner.push(v);
      } else if (diff === 'Intermediate' || diff === 'Technical' || diff === 'Practical') {
        groups.Intermediate.push(v);
      } else if (diff === 'Advanced' || diff === 'Research') {
        groups.Advanced.push(v);
      } else {
        // default fallback
        groups.Intermediate.push(v);
      }
    });

    return groups;
  }, [allConceptVideos]);

  // Overall watched progress
  const totalWatchedCount = useMemo(() => {
    return allConceptVideos.filter((v) => getWatchStatus(v.id) === 'watched').length;
  }, [allConceptVideos, userProfile?.watchedVideos, localWatchedVideos]);

  // Generate dynamic search URL for specific tier
  const constructSearchUrl = (tier: DifficultyTier, searchTerms: string) => {
    const query = `${conceptName} ${tier} ${searchTerms} transformer LLM`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  };

  return (
    <div className={`space-y-8 ${className}`} id={`concept-video-component-${conceptId}`}>
      {/* Component Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-950/90 border border-red-500/40 flex items-center justify-center text-red-400 font-mono font-bold text-base shadow-lg shadow-red-950/50">
            <Youtube className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Video Curriculum: <span className="text-red-400">"{conceptName}"</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 text-[11px] font-mono font-bold">
                {totalWatchedCount}/{allConceptVideos.length} Watched
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              Structured across <strong className="text-gray-200">Beginner, Intermediate, and Advanced</strong> sections with verified lectures
            </p>
          </div>
        </div>

        {/* Level Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPipelineOpen(!isPipelineOpen)}
            className="px-3 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition cursor-pointer"
            title="Toggle Curriculum Mapping Blueprint"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isPipelineOpen ? 'Hide' : 'Show'} AI Mapping Logic</span>
          </button>

          <div className="flex flex-wrap gap-1 bg-gray-900/90 p-1 rounded-xl border border-gray-800 text-xs font-mono">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedDifficultyFilter(tab)}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  selectedDifficultyFilter === tab
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-950/50'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'Intermediate' ? 'Intermediate (Code)' : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Curriculum Mapping Logic Blueprint (Collapsible) */}
      {isPipelineOpen && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070913] border border-red-500/30 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-red-300 uppercase tracking-wider">
                Concept-to-Video Match Engine Pipeline
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              ✓ Verified Quality Guarantee
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold block">1. CONCEPT EXTRACTION</span>
              <p className="text-white font-bold truncate">"{conceptName}"</p>
              <span className="text-[11px] text-gray-400 font-sans block">{conceptCategory}</span>
            </div>

            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-cyan-400 font-bold block">2. 3-TIER SEGMENTATION</span>
              <p className="text-cyan-200 font-mono text-[11px] truncate">Beginner • Intermediate • Advanced</p>
              <span className="text-[10px] text-gray-400 font-sans block">Intuition → PyTorch → ArXiv</span>
            </div>

            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-amber-400 font-bold block">3. VERIFIED CURATION</span>
              <p className="text-amber-200 font-bold text-[11px] truncate">Karpathy • 3B1B • Stanford • MIT</p>
              <span className="text-[10px] text-gray-400 font-sans block">95%+ Relevance Cutoff</span>
            </div>

            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold block">4. FALLBACK RESOLVER</span>
              <p className="text-emerald-200 font-bold text-[11px]">Direct YouTube Query Stream</p>
              <span className="text-[10px] text-gray-400 font-sans block">Targeted Search Launcher</span>
            </div>
          </div>
        </div>
      )}

      {/* THREE DISTINCT CARD SECTIONS FOR BEGINNER, INTERMEDIATE, AND ADVANCED */}
      <div className="space-y-8">
        {DIFFICULTY_TIERS.map((tier) => {
          // Skip if filter is set to another tier
          if (selectedDifficultyFilter !== 'All' && selectedDifficultyFilter !== tier.id) {
            return null;
          }

          const tierVideos = tieredVideos[tier.id] || [];
          const hasVideos = tierVideos.length > 0;
          const TierIcon = tier.icon;
          const tierSearchUrl = constructSearchUrl(tier.id, tier.searchTerms);
          const watchedInTier = tierVideos.filter((v) => getWatchStatus(v.id) === 'watched').length;

          return (
            <div
              key={tier.id}
              className={`p-5 sm:p-6 rounded-3xl bg-[#0B1220] border ${tier.borderAccent} space-y-5 shadow-xl transition-all`}
              id={`video-section-${tier.id.toLowerCase()}`}
            >
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E293B] pb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl border ${tier.colorBadge}`}>
                    <TierIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight font-heading">
                        {tier.label}
                      </h4>
                      {hasVideos && (
                        <span className="px-2 py-0.5 rounded bg-[#111827] border border-[#1E293B] text-[11px] font-mono text-[#94A3B8]">
                          {watchedInTier}/{tierVideos.length} Watched
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#94A3B8] font-sans mt-0.5">{tier.sublabel}</p>
                  </div>
                </div>

                {/* Section Quick Search Action */}
                <a
                  href={tierSearchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] border border-[#1E293B] text-xs font-mono text-[#94A3B8] hover:text-white transition shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5 text-[#06B6D4]" />
                  <span>Search {tier.id} on YouTube</span>
                  <ExternalLink className="w-3 h-3 text-[#64748B]" />
                </a>
              </div>

              {/* Section Body: Render Video Cards OR 'Search YouTube' Fallback Card */}
              {hasVideos ? (
                <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-5`}>
                  {tierVideos.map((video) => (
                    <ConceptVideoCard
                      key={video.id}
                      video={video}
                      conceptName={conceptName}
                      watchStatus={getWatchStatus(video.id)}
                      onUpdateWatchStatus={(status) => handleUpdateWatchStatus(video.id, status)}
                      isBookmarked={getIsBookmarked(video.id)}
                      onToggleBookmark={() => handleToggleBookmark(video.id)}
                      onOpenEmbedModal={(v) => setActiveModalVideo(v)}
                    />
                  ))}
                </div>
              ) : (
                /* Fallback Card when NO video exists for this specific difficulty level */
                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#111827] to-[#0B1220] border border-dashed border-[#1E293B] text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-red-950/60 border border-red-500/30 flex items-center justify-center mx-auto text-red-400 shadow-lg">
                    <Youtube className="w-7 h-7" />
                  </div>

                  <div className="space-y-1 max-w-md mx-auto">
                    <h5 className="text-base font-bold text-white font-heading">
                      No Static {tier.label} Video Linked Yet
                    </h5>
                    <p className="text-xs text-[#94A3B8] font-sans leading-relaxed">
                      No hardcoded {tier.id.toLowerCase()} lecture is tied to &quot;{conceptName}&quot;. Click below to launch a targeted YouTube educational search stream with verified filters.
                    </p>
                  </div>

                  <a
                    href={tierSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-mono font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-950/60 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    <span>Search YouTube for &quot;{conceptName} {tier.id}&quot;</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Persistent Global Search YouTube Fallback Banner */}
      <div className="p-5 rounded-3xl bg-gradient-to-r from-red-950/40 via-gray-900 to-gray-950 border border-red-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Youtube className="w-5 h-5 text-red-500" />
            <h4 className="text-sm sm:text-base font-bold text-white">
              Looking for more lectures on "{conceptName}"?
            </h4>
          </div>
          <p className="text-xs text-gray-400 font-sans">
            Stream alternative explanations, conference talks, and implementation walkthroughs directly on YouTube.
          </p>
        </div>

        <a
          href={constructSearchUrl('Intermediate', 'explained visual pytorch tutorial')}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition shrink-0 shadow-lg shadow-red-950/50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Search "{conceptName}" on YouTube</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Inline Video Embed Modal */}
      <VideoEmbedModal
        video={activeModalVideo}
        conceptName={conceptName}
        isOpen={Boolean(activeModalVideo)}
        onClose={() => setActiveModalVideo(null)}
        watchStatus={activeModalVideo ? getWatchStatus(activeModalVideo.id) : 'not_watched'}
        onUpdateWatchStatus={(st) => activeModalVideo && handleUpdateWatchStatus(activeModalVideo.id, st)}
        isBookmarked={Boolean(activeModalVideo && getIsBookmarked(activeModalVideo.id))}
        onToggleBookmark={() => activeModalVideo && handleToggleBookmark(activeModalVideo.id)}
      />
    </div>
  );
};
