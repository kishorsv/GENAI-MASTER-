import React from 'react';
import { Play, ExternalLink, Bookmark, Star, Sparkles, Check, CheckCircle2, Youtube, Search, Clock, ShieldCheck, Tag } from 'lucide-react';
import { GenAiVideoResource } from '../../types';
import { getYouTubeSearchUrl } from '../../data/conceptVideoMapping';

interface ConceptVideoCardProps {
  video: GenAiVideoResource;
  conceptName: string;
  watchStatus: 'not_watched' | 'in_progress' | 'watched';
  onUpdateWatchStatus: (status: 'not_watched' | 'in_progress' | 'watched') => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onOpenEmbedModal: (video: GenAiVideoResource) => void;
}

export const ConceptVideoCard: React.FC<ConceptVideoCardProps> = ({
  video,
  conceptName,
  watchStatus,
  onUpdateWatchStatus,
  isBookmarked,
  onToggleBookmark,
  onOpenEmbedModal
}) => {
  // Category styling
  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'Beginner':
        return {
          bg: 'bg-emerald-950/80 border-emerald-500/40 text-emerald-300',
          dot: 'bg-emerald-400',
          label: '🟢 Beginner Level'
        };
      case 'Technical':
      case 'Intermediate':
      case 'Practical':
        return {
          bg: 'bg-amber-950/80 border-amber-500/40 text-amber-300',
          dot: 'bg-amber-400',
          label: '🟡 Technical / Code Level'
        };
      case 'Advanced':
      case 'Research':
        return {
          bg: 'bg-red-950/80 border-red-500/40 text-red-300',
          dot: 'bg-red-400',
          label: '🔴 Advanced / Research Level'
        };
      default:
        return {
          bg: 'bg-purple-950/80 border-purple-500/40 text-purple-300',
          dot: 'bg-purple-400',
          label: `🟣 ${category} Lecture`
        };
    }
  };

  const badge = getCategoryBadge(video.category);
  const searchUrl = getYouTubeSearchUrl(conceptName, video.category, video.difficulty);

  return (
    <div className={`relative flex flex-col justify-between rounded-2xl bg-[#0a0d16] border transition-all duration-200 overflow-hidden shadow-lg ${
      watchStatus === 'watched'
        ? 'border-emerald-500/50 bg-[#06100e]'
        : 'border-gray-800 hover:border-red-500/40 hover:bg-[#0e1220]'
    }`}>
      {/* Top Bar with Badge, Channel & Bookmark */}
      <div className="p-5 pb-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono font-bold ${badge.bg}`}>
            <span className={`w-2 h-2 rounded-full ${badge.dot}`} />
            {badge.label}
          </span>

          <div className="flex items-center gap-1.5">
            {/* Bookmark button */}
            <button
              onClick={onToggleBookmark}
              className={`p-1.5 rounded-lg border text-xs transition ${
                isBookmarked
                  ? 'bg-amber-950/90 border-amber-500/60 text-amber-300 shadow-sm'
                  : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
              }`}
              title={isBookmarked ? 'Saved to Bookmarks' : 'Bookmark this video'}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>

            {/* Duration Tag */}
            <span className="flex items-center gap-1 px-2 py-1 rounded bg-gray-900 border border-gray-800 text-[11px] font-mono text-gray-300">
              <Clock className="w-3 h-3 text-gray-400" />
              {video.duration}
            </span>
          </div>
        </div>

        {/* Video Title & Channel */}
        <div className="space-y-1.5">
          <h4 className="text-base font-bold text-white leading-snug group-hover:text-red-300 transition line-clamp-2">
            {video.title}
          </h4>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gray-400">
            <span className="text-gray-200 font-semibold flex items-center gap-1">
              <Youtube className="w-3.5 h-3.5 text-red-500" />
              {video.creator || video.channel}
            </span>
            {video.verified && (
              <span className="inline-flex items-center gap-0.5 text-emerald-400 text-[10px] bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                <ShieldCheck className="w-3 h-3" /> Verified Channel
              </span>
            )}
          </div>
        </div>

        {/* Relevance Score Indicator */}
        {video.relevanceScore && (
          <div className="flex items-center justify-between text-xs font-mono bg-[#060810] p-2 rounded-xl border border-gray-800/80">
            <div className="flex items-center gap-1 text-amber-400">
              <div className="flex">
                {[...Array(video.relevanceStars || 5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-bold text-[11px]">{video.relevanceScore}% Match</span>
            </div>
            <span className="text-[10px] text-gray-400 font-sans truncate max-w-[130px]">
              Exact Concept Relevance
            </span>
          </div>
        )}

        {/* Video Description snippet */}
        {video.description && (
          <p className="text-xs text-gray-300 font-sans leading-relaxed line-clamp-3">
            {video.description}
          </p>
        )}

        {/* Granular Subtopics Covered */}
        {video.topicsCovered && video.topicsCovered.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono text-gray-400">
            {video.topicsCovered.slice(0, 4).map((topic, i) => (
              <span key={i} className="px-1.5 py-0.5 rounded bg-gray-900/90 text-gray-300 border border-gray-800/90">
                #{topic}
              </span>
            ))}
            {video.topicsCovered.length > 4 && (
              <span className="text-gray-500 text-[10px]">+{video.topicsCovered.length - 4} more</span>
            )}
          </div>
        )}

        {/* Also Covers Multi-Concept Badge */}
        {video.alsoCovers && video.alsoCovers.length > 0 && (
          <div className="p-2 rounded-lg bg-purple-950/40 border border-purple-500/20 text-[11px] font-mono text-purple-300 space-y-0.5">
            <span className="text-purple-400 text-[10px] font-bold block uppercase tracking-wider">
              Also Covers in this Lecture:
            </span>
            <div className="flex flex-wrap gap-1 font-sans">
              {video.alsoCovers.map((ac, i) => (
                <span key={i} className="px-1.5 py-0.2 rounded bg-purple-900/50 text-purple-200 border border-purple-700/50 text-[10px]">
                  {ac}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Area: Watch Tracking & Action Buttons */}
      <div className="p-4 bg-[#05070c] border-t border-gray-800/90 space-y-3">
        {/* Watch Status Selector */}
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-400 text-[11px]">Watch Status:</span>
          <div className="flex items-center gap-1 bg-gray-900 p-0.5 rounded-lg border border-gray-800 text-[10px]">
            <button
              onClick={() => onUpdateWatchStatus('not_watched')}
              className={`px-2 py-0.5 rounded transition cursor-pointer ${
                watchStatus === 'not_watched'
                  ? 'bg-[#1E293B] text-[#F8FAFC] font-bold border border-[#334155]'
                  : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              Not Watched
            </button>
            <button
              onClick={() => onUpdateWatchStatus('in_progress')}
              className={`px-2 py-0.5 rounded transition cursor-pointer ${
                watchStatus === 'in_progress'
                  ? 'bg-amber-950/80 text-amber-300 font-bold border border-amber-500/50'
                  : 'text-[#64748B] hover:text-[#94A3B8]'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => onUpdateWatchStatus('watched')}
              className={`flex items-center gap-1 px-2 py-0.5 rounded transition cursor-pointer ${
                watchStatus === 'watched'
                  ? 'bg-emerald-600 text-white font-bold shadow-sm'
                  : 'text-[#64748B] hover:text-emerald-400'
              }`}
            >
              <Check className="w-3 h-3" />
              <span>Watched</span>
            </button>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onOpenEmbedModal(video)}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-xs font-mono font-bold text-gray-200 hover:text-white transition cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            <span>Quick Stream</span>
          </button>

          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono font-bold text-xs uppercase tracking-wider transition shadow-md shadow-red-950/40 cursor-pointer"
          >
            <span>Watch on YouTube</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* YouTube Precision Search Fallback Query Button */}
        <a
          href={searchUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-800/80 text-[11px] font-mono text-gray-400 hover:text-cyan-300 transition"
        >
          <Search className="w-3 h-3 text-cyan-400" />
          <span>Search More "{conceptName}" on YouTube</span>
        </a>
      </div>
    </div>
  );
};
