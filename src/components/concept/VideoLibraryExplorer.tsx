import React, { useState, useMemo } from 'react';
import {
  Video,
  Search,
  Filter,
  Bookmark,
  CheckCircle2,
  Clock,
  Sparkles,
  Play,
  ExternalLink,
  Youtube,
  Star,
  Award,
  Layers,
  ArrowRight,
  TrendingUp,
  Flame,
  Check
} from 'lucide-react';
import { GenAiVideoResource, UserProfile } from '../../types';
import { getAllCuratedVideos, getYouTubeSearchUrl } from '../../data/conceptVideoMapping';
import { ConceptVideoCard } from './ConceptVideoCard';
import { VideoEmbedModal } from './VideoEmbedModal';
import { ALL_GENAI_CONCEPTS } from '../../data/genAiMasterData';

interface VideoLibraryExplorerProps {
  userProfile: UserProfile;
  onSelectConcept: (conceptId: string) => void;
  onUpdateUserProfile: (updated: Partial<UserProfile>) => void;
}

export const VideoLibraryExplorer: React.FC<VideoLibraryExplorerProps> = ({
  userProfile,
  onSelectConcept,
  onUpdateUserProfile
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedChannel, setSelectedChannel] = useState<string>('All');
  const [selectedDuration, setSelectedDuration] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'watched' | 'in_progress' | 'bookmarked'>('all');
  const [activeModalVideo, setActiveModalVideo] = useState<GenAiVideoResource | null>(null);

  const allVideos = useMemo(() => getAllCuratedVideos(), []);

  // Channels list
  const channels = useMemo(() => {
    const set = new Set<string>();
    allVideos.forEach((v) => {
      if (v.creator) set.add(v.creator);
      if (v.channel) set.add(v.channel);
    });
    return ['All', ...Array.from(set)];
  }, [allVideos]);

  // Watch status helper
  const getWatchStatus = (videoId: string): 'not_watched' | 'in_progress' | 'watched' => {
    return userProfile.watchedVideos?.[videoId] || 'not_watched';
  };

  const handleUpdateWatchStatus = (videoId: string, status: 'not_watched' | 'in_progress' | 'watched') => {
    const currentStatus = getWatchStatus(videoId);
    const updatedWatched = {
      ...(userProfile.watchedVideos || {}),
      [videoId]: status
    };

    let newXp = userProfile.xp;
    if (status === 'watched' && currentStatus !== 'watched') {
      newXp += 25; // Reward +25 XP per watched video
    } else if (status !== 'watched' && currentStatus === 'watched') {
      newXp = Math.max(0, newXp - 25);
    }

    onUpdateUserProfile({
      watchedVideos: updatedWatched,
      xp: newXp
    });
  };

  const handleToggleBookmark = (videoId: string) => {
    const currentBookmarks = userProfile.bookmarkedVideoIds || [];
    const isBookmarked = currentBookmarks.includes(videoId);
    const updated = isBookmarked
      ? currentBookmarks.filter((id) => id !== videoId)
      : [...currentBookmarks, videoId];

    onUpdateUserProfile({
      bookmarkedVideoIds: updated
    });
  };

  // Filtered list
  const filteredVideos = useMemo(() => {
    return allVideos.filter((v) => {
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = v.title.toLowerCase().includes(q);
        const matchesCreator = (v.creator || '').toLowerCase().includes(q);
        const matchesDesc = (v.description || '').toLowerCase().includes(q);
        const matchesTopics = (v.topicsCovered || []).some((t) => t.toLowerCase().includes(q));
        const matchesAlso = (v.alsoCovers || []).some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCreator && !matchesDesc && !matchesTopics && !matchesAlso) {
          return false;
        }
      }

      // Difficulty filter
      if (selectedDifficulty !== 'All') {
        if (v.category !== selectedDifficulty && v.difficulty !== selectedDifficulty) {
          return false;
        }
      }

      // Channel filter
      if (selectedChannel !== 'All') {
        if (v.creator !== selectedChannel && v.channel !== selectedChannel) {
          return false;
        }
      }

      // Status filter
      const status = getWatchStatus(v.id);
      const isBookmarked = (userProfile.bookmarkedVideoIds || []).includes(v.id);

      if (selectedStatus === 'watched' && status !== 'watched') return false;
      if (selectedStatus === 'in_progress' && status !== 'in_progress') return false;
      if (selectedStatus === 'bookmarked' && !isBookmarked) return false;

      // Duration filter
      if (selectedDuration !== 'All') {
        const minsMatch = v.duration.match(/(\d+):/);
        const mins = minsMatch ? parseInt(minsMatch[1], 10) : 20;
        if (selectedDuration === '<15 min' && mins >= 15) return false;
        if (selectedDuration === '15–30 min' && (mins < 15 || mins > 30)) return false;
        if (selectedDuration === '30–60 min' && (mins < 30 || mins > 60)) return false;
        if (selectedDuration === '60+ min' && mins < 60) return false;
      }

      return true;
    });
  }, [allVideos, searchQuery, selectedDifficulty, selectedChannel, selectedStatus, selectedDuration, userProfile]);

  // Progress stats
  const totalVideos = allVideos.length;
  const watchedCount = Object.values(userProfile.watchedVideos || {}).filter((s) => s === 'watched').length;
  const watchPercent = totalVideos > 0 ? Math.round((watchedCount / totalVideos) * 100) : 0;
  const savedCount = (userProfile.bookmarkedVideoIds || []).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-8 font-sans text-gray-100">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#120810] via-[#0b0d17] to-[#04060b] border border-red-500/30 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-300 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Youtube className="w-4 h-4 text-red-500" />
              INTELLIGENT YOUTUBE CURATION ENGINE
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-mono text-xs font-bold">
              100% Concept-Mapped
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Generative AI Video Knowledge Base
              </h1>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-sans">
                Curated, verified lectures from Andrej Karpathy, 3Blue1Brown, Stanford CS224N/CS25, Umar Jamil, DeepLearning.AI, Hugging Face, and MIT. Mapped precision-by-concept across every level.
              </p>
            </div>

            {/* Overall Video Watch Progress Card */}
            <div className="p-4 rounded-2xl bg-[#070a12]/90 border border-gray-800 space-y-3 shrink-0 min-w-[240px]">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Video Mastery:</span>
                <span className="text-red-400 font-bold">{watchPercent}% Completed</span>
              </div>

              <div className="w-full h-2.5 rounded-full bg-gray-900 overflow-hidden border border-gray-800">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-amber-500 rounded-full transition-all duration-500"
                  style={{ width: `${watchPercent}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span>{watchedCount}/{totalVideos} Watched</span>
                <span className="text-amber-400 font-bold">⭐ {watchedCount * 25} XP Earned</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-[#0a0d16] border border-gray-800 rounded-2xl p-5 space-y-4 shadow-xl">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by concept (e.g. Self-Attention, LoRA, KV Cache, RAG, HNSW, FlashAttention, DPO)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#060810] border border-gray-800 focus:border-red-500 focus:ring-1 focus:ring-red-500/50 text-xs sm:text-sm text-white placeholder-gray-500 transition font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-gray-500 hover:text-gray-300"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-800/80">
          {/* Status Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-[#05070c] p-1 rounded-xl border border-gray-800 text-xs font-mono">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-3 py-1 rounded-lg transition ${
                selectedStatus === 'all' ? 'bg-red-600 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
            >
              All ({allVideos.length})
            </button>
            <button
              onClick={() => setSelectedStatus('bookmarked')}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition ${
                selectedStatus === 'bookmarked' ? 'bg-amber-600 text-white font-bold' : 'text-gray-400 hover:text-amber-400'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 fill-current" />
              <span>Saved ({savedCount})</span>
            </button>
            <button
              onClick={() => setSelectedStatus('watched')}
              className={`flex items-center gap-1 px-3 py-1 rounded-lg transition ${
                selectedStatus === 'watched' ? 'bg-emerald-600 text-white font-bold' : 'text-gray-400 hover:text-emerald-400'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Watched ({watchedCount})</span>
            </button>
          </div>

          {/* Level Filter */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-gray-400">Level:</span>
            {['All', 'Beginner', 'Technical', 'Advanced'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedDifficulty(lvl)}
                className={`px-2.5 py-1 rounded-lg border transition ${
                  selectedDifficulty === lvl
                    ? 'bg-gray-800 border-red-500/50 text-white font-bold'
                    : 'bg-[#060810] border-gray-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Channel Dropdown Filter */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-gray-400">Source:</span>
            <select
              value={selectedChannel}
              onChange={(e) => setSelectedChannel(e.target.value)}
              className="px-2.5 py-1 rounded-lg bg-[#060810] border border-gray-800 text-gray-200 focus:border-red-500 text-xs font-mono"
            >
              {channels.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs font-mono text-gray-400 px-1">
        <span>Showing {filteredVideos.length} mapped video lectures</span>
        <span>Click "Quick Stream" to preview inline or "Watch on YouTube"</span>
      </div>

      {/* Videos Grid */}
      {filteredVideos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const conceptObj = ALL_GENAI_CONCEPTS.find((c) => c.id === video.conceptId);
            const conceptName = conceptObj ? conceptObj.name : video.title.split(' ')[0];

            return (
              <div key={video.id} className="flex flex-col justify-between">
                <ConceptVideoCard
                  video={video}
                  conceptName={conceptName}
                  watchStatus={getWatchStatus(video.id)}
                  onUpdateWatchStatus={(st) => handleUpdateWatchStatus(video.id, st)}
                  isBookmarked={(userProfile.bookmarkedVideoIds || []).includes(video.id)}
                  onToggleBookmark={() => handleToggleBookmark(video.id)}
                  onOpenEmbedModal={(v) => setActiveModalVideo(v)}
                />

                {/* Concept Jump Link */}
                {video.conceptId && (
                  <button
                    onClick={() => onSelectConcept(video.conceptId!)}
                    className="mt-2 flex items-center justify-between px-3 py-1.5 rounded-xl bg-gray-950 hover:bg-gray-900 border border-gray-800/80 text-[11px] font-mono text-emerald-400 hover:text-emerald-300 transition"
                  >
                    <span>Study Concept in 7-Stage Flow →</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 px-4 bg-[#0a0d16] border border-gray-800 rounded-3xl space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-950/60 border border-red-500/40 flex items-center justify-center mx-auto text-red-400">
            <Youtube className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No exact video matches found</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto font-sans">
            Try adjusting your search query or filters. You can also run a direct targeted YouTube search for your desired topic.
          </p>
          <a
            href={getYouTubeSearchUrl(searchQuery || 'Generative AI Transformers', 'explained', 'All')}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition shadow-lg shadow-red-950/50"
          >
            <Search className="w-4 h-4" />
            <span>Search "{searchQuery || 'GenAI'}" on YouTube</span>
          </a>
        </div>
      )}

      {/* Embed Modal for Inline Viewing */}
      <VideoEmbedModal
        video={activeModalVideo}
        conceptName={activeModalVideo ? activeModalVideo.title : ''}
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
