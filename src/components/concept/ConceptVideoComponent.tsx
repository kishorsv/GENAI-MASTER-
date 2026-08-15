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
  Filter,
  Layers,
  HelpCircle
} from 'lucide-react';
import { GenAiVideoResource, UserProfile } from '../../types';
import {
  getVideosForConcept,
  getYouTubeSearchUrl,
  VERIFIED_CONCEPT_VIDEOS
} from '../../data/conceptVideoMapping';
import { ConceptVideoCard } from './ConceptVideoCard';
import { VideoEmbedModal } from './VideoEmbedModal';

export interface ConceptVideoComponentProps {
  conceptId: string;
  conceptName: string;
  conceptCategory?: string;
  subtopic?: string;
  userProfile: UserProfile;
  onUpdateUserProfile?: (updated: Partial<UserProfile>) => void;
  customVideos?: GenAiVideoResource[];
  showMatchingPipeline?: boolean;
  className?: string;
  compact?: boolean;
}

export type VideoDifficultyFilter = 'All' | 'Beginner' | 'Intermediate' | 'Advanced';

export const ConceptVideoComponent: React.FC<ConceptVideoComponentProps> = ({
  conceptId,
  conceptName,
  conceptCategory = 'General AI',
  subtopic,
  userProfile,
  onUpdateUserProfile,
  customVideos,
  showMatchingPipeline = true,
  className = '',
  compact = false
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<VideoDifficultyFilter>('All');
  const [isPipelineOpen, setIsPipelineOpen] = useState<boolean>(showMatchingPipeline);
  const [activeModalVideo, setActiveModalVideo] = useState<GenAiVideoResource | null>(null);

  // Check if this specific concept has specifically curated verified videos
  const hasSpecificLinkedVideos = useMemo(() => {
    const verifiedList = VERIFIED_CONCEPT_VIDEOS[conceptId];
    return Boolean(verifiedList && verifiedList.length > 0) || Boolean(customVideos && customVideos.length > 0);
  }, [conceptId, customVideos]);

  // Retrieve videos (either custom, verified curated, or smart educational fallback search mappings)
  const allConceptVideos = useMemo(() => {
    if (customVideos && customVideos.length > 0) {
      return customVideos;
    }
    return getVideosForConcept(conceptId, conceptName, conceptCategory);
  }, [conceptId, conceptName, conceptCategory, customVideos]);

  // Filter videos by selected difficulty level
  const filteredVideos = useMemo(() => {
    if (selectedDifficulty === 'All') return allConceptVideos;
    return allConceptVideos.filter((v) => {
      const diff = v.difficulty || v.category;
      if (selectedDifficulty === 'Intermediate') {
        return diff === 'Intermediate' || diff === 'Technical' || diff === 'Practical';
      }
      return diff === selectedDifficulty;
    });
  }, [allConceptVideos, selectedDifficulty]);

  // Watch status helpers
  const getWatchStatus = (videoId: string): 'not_watched' | 'in_progress' | 'watched' => {
    return userProfile.watchedVideos?.[videoId] || 'not_watched';
  };

  const handleUpdateWatchStatus = (videoId: string, status: 'not_watched' | 'in_progress' | 'watched') => {
    if (!onUpdateUserProfile) return;
    const currentStatus = getWatchStatus(videoId);
    const updatedWatched = {
      ...(userProfile.watchedVideos || {}),
      [videoId]: status
    };

    let newXp = userProfile.xp;
    if (status === 'watched' && currentStatus !== 'watched') {
      newXp += 25;
    } else if (status !== 'watched' && currentStatus === 'watched') {
      newXp = Math.max(0, newXp - 25);
    }

    onUpdateUserProfile({
      watchedVideos: updatedWatched,
      xp: newXp
    });
  };

  const handleToggleBookmark = (videoId: string) => {
    if (!onUpdateUserProfile) return;
    const currentBookmarks = userProfile.bookmarkedVideoIds || [];
    const isBookmarked = currentBookmarks.includes(videoId);
    const updated = isBookmarked
      ? currentBookmarks.filter((id) => id !== videoId)
      : [...currentBookmarks, videoId];

    onUpdateUserProfile({
      bookmarkedVideoIds: updated
    });
  };

  const watchedCount = useMemo(() => {
    return allConceptVideos.filter((v) => userProfile.watchedVideos?.[v.id] === 'watched').length;
  }, [allConceptVideos, userProfile.watchedVideos]);

  const searchFallbackUrl = getYouTubeSearchUrl(
    conceptName,
    subtopic || conceptCategory,
    selectedDifficulty !== 'All' ? selectedDifficulty : 'Tutorial'
  );

  return (
    <div className={`space-y-6 ${className}`} id={`concept-video-section-${conceptId}`}>
      {/* Component Header Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-gray-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-950/90 border border-red-500/40 flex items-center justify-center text-red-400 font-mono font-bold text-base shadow-lg shadow-red-950/50">
            <Youtube className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                Curated Video Lectures: <span className="text-red-400">"{conceptName}"</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 text-[11px] font-mono font-bold">
                {watchedCount}/{allConceptVideos.length} Watched
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-0.5">
              Mapped curriculum videos across <strong className="text-gray-200">Beginner, Intermediate, and Advanced</strong> difficulty tiers
            </p>
          </div>
        </div>

        {/* Level Filter & Pipeline Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsPipelineOpen(!isPipelineOpen)}
            className="px-3 py-1.5 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono text-cyan-300 flex items-center gap-1.5 transition cursor-pointer"
            title="Toggle Curriculum Matching Blueprint"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>{isPipelineOpen ? 'Hide' : 'Show'} AI Mapping Logic</span>
          </button>

          {/* Difficulty Filter Tabs */}
          <div className="flex flex-wrap gap-1 bg-gray-900/90 p-1 rounded-xl border border-gray-800 text-xs font-mono">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as VideoDifficultyFilter[]).map((level) => (
              <button
                key={level}
                onClick={() => setSelectedDifficulty(level)}
                className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                  selectedDifficulty === level
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-950/50'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {level === 'Intermediate' ? 'Intermediate / Code' : level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Curriculum Mapping Logic Blueprint Box (Collapsible) */}
      {isPipelineOpen && (
        <div className="p-4 sm:p-5 rounded-2xl bg-[#070913] border border-red-500/30 space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-bold text-red-300 uppercase tracking-wider">
                Curriculum-to-Video Match Engine Pipeline
              </span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 font-bold">
              {hasSpecificLinkedVideos ? '✓ Verified Specific Curation' : '⚡ Smart High-Precision Fallback'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs font-mono">
            {/* Step 1: Concept Extraction */}
            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-gray-500 font-bold block">1. CURRICULUM TOPIC</span>
              <p className="text-white font-bold truncate">"{conceptName}"</p>
              <span className="text-[11px] text-gray-400 font-sans block">{conceptCategory}</span>
            </div>

            {/* Step 2: Difficulty Segmentation */}
            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-cyan-400 font-bold block">2. DIFFICULTY TIERS</span>
              <p className="text-cyan-200 font-mono text-[11px] truncate">Beginner • Intermediate • Advanced</p>
              <span className="text-[10px] text-gray-400 font-sans block">Intuition → PyTorch → ArXiv</span>
            </div>

            {/* Step 3: Source Verification */}
            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-amber-400 font-bold block">3. VERIFIED EDUCATORS</span>
              <p className="text-amber-200 font-bold text-[11px] truncate">Karpathy • 3B1B • Stanford • DeepLearning</p>
              <span className="text-[10px] text-gray-400 font-sans block">Zero Clickbait Filter</span>
            </div>

            {/* Step 4: Output Stream */}
            <div className="p-3 rounded-xl bg-[#0a0d17] border border-gray-800 space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold block">4. ATTACHED LECTURES</span>
              <p className="text-emerald-200 font-bold text-[11px]">{filteredVideos.length} Matching Streams</p>
              <span className="text-[10px] text-gray-400 font-sans block">Direct Embed & External</span>
            </div>
          </div>
        </div>
      )}

      {/* Specific Concept Linked Video Alert if not explicitly verified */}
      {!hasSpecificLinkedVideos && (
        <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3 text-xs font-sans">
          <HelpCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="font-bold text-amber-200 font-mono">Dynamic Search Fallback Active</h5>
            <p className="text-gray-300 leading-relaxed">
              No single hardcoded static video was locked for this specific micro-concept. Our YouTube educational engine dynamically generated 3 targeted, high-precision lecture search streams below.
            </p>
          </div>
        </div>
      )}

      {/* Video Cards Grid */}
      <div className={`grid grid-cols-1 ${compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-5`}>
        {filteredVideos.map((video) => (
          <ConceptVideoCard
            key={video.id}
            video={video}
            conceptName={conceptName}
            watchStatus={getWatchStatus(video.id)}
            onUpdateWatchStatus={(status) => handleUpdateWatchStatus(video.id, status)}
            isBookmarked={(userProfile.bookmarkedVideoIds || []).includes(video.id)}
            onToggleBookmark={() => handleToggleBookmark(video.id)}
            onOpenEmbedModal={(v) => setActiveModalVideo(v)}
          />
        ))}
      </div>

      {/* Persistent 'Search YouTube' Fallback Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/40 via-gray-900 to-gray-950 border border-red-500/30 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Youtube className="w-5 h-5 text-red-500" />
            <h4 className="text-sm sm:text-base font-bold text-white">
              Explore More Video Walkthroughs for "{conceptName}"
            </h4>
          </div>
          <p className="text-xs text-gray-400 font-sans">
            Need alternative viewpoints, live coding sessions, or paper deconstructions? Search verified YouTube channels directly.
          </p>
        </div>

        <a
          href={searchFallbackUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition shrink-0 shadow-lg shadow-red-950/50 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Search "{conceptName}" on YouTube</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Video Embed Modal */}
      <VideoEmbedModal
        video={activeModalVideo}
        conceptName={conceptName}
        isOpen={Boolean(activeModalVideo)}
        onClose={() => setActiveModalVideo(null)}
        watchStatus={activeModalVideo ? getWatchStatus(activeModalVideo.id) : 'not_watched'}
        onUpdateWatchStatus={(st) => activeModalVideo && handleUpdateWatchStatus(activeModalVideo.id, st)}
        isBookmarked={Boolean(activeModalVideo && (userProfile.bookmarkedVideoIds || []).includes(activeModalVideo.id))}
        onToggleBookmark={() => activeModalVideo && handleToggleBookmark(activeModalVideo.id)}
      />
    </div>
  );
};
