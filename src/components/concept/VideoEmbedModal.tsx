import React from 'react';
import { X, ExternalLink, CheckCircle2, Bookmark, Star, Sparkles, Youtube, Check } from 'lucide-react';
import { GenAiVideoResource } from '../../types';

interface VideoEmbedModalProps {
  video: GenAiVideoResource | null;
  conceptName?: string;
  isOpen: boolean;
  onClose: () => void;
  watchStatus: 'not_watched' | 'in_progress' | 'watched';
  onUpdateWatchStatus: (status: 'not_watched' | 'in_progress' | 'watched') => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
}

export const VideoEmbedModal: React.FC<VideoEmbedModalProps> = ({
  video,
  conceptName,
  isOpen,
  onClose,
  watchStatus,
  onUpdateWatchStatus,
  isBookmarked,
  onToggleBookmark
}) => {
  if (!isOpen || !video) return null;

  // Extract YouTube ID if possible
  const getEmbedUrl = (url: string, videoId?: string) => {
    if (videoId && videoId !== 'search') {
      return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    }
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
    }
    return null;
  };

  const embedUrl = getEmbedUrl(video.youtubeUrl, video.videoId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#0a0d17] border border-red-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#05070c] border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-950/80 border border-red-500/40 flex items-center justify-center text-red-400">
              <Youtube className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider block">
                {conceptName || 'GenAI Master Video'} • {video.category} Lecture
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white line-clamp-1">{video.title}</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleBookmark}
              className={`p-2 rounded-lg border text-xs font-mono transition ${
                isBookmarked
                  ? 'bg-amber-950/80 border-amber-500/50 text-amber-300'
                  : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
              }`}
              title={isBookmarked ? 'Saved to Bookmarks' : 'Bookmark Video'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-400 hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="relative w-full bg-black aspect-video flex items-center justify-center border-b border-gray-800">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="text-center p-8 space-y-4 max-w-lg">
              <div className="w-16 h-16 rounded-full bg-red-950/80 border border-red-500/50 flex items-center justify-center mx-auto text-red-400">
                <Youtube className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white">Direct YouTube Search Stream</h4>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                This concept is mapped directly to our live targeted YouTube educational search index. Click below to stream the highest-ranked curated lectures.
              </p>
              <a
                href={video.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold font-mono text-xs uppercase tracking-wider transition shadow-lg shadow-red-950/50"
              >
                <span>Launch YouTube Video Search</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Video Info & Controls Bar */}
        <div className="p-5 bg-[#070a12] space-y-4 overflow-y-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                <span className="text-gray-200 font-bold">{video.creator}</span>
                {video.verified && (
                  <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-400 text-[10px] font-bold">
                    ✓ Verified Source
                  </span>
                )}
                <span>• ⏱️ {video.duration}</span>
                <span>• 🌐 {video.languageLabel}</span>
              </div>
              {video.relevanceScore && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400">
                  <div className="flex">
                    {[...Array(video.relevanceStars || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="font-bold">{video.relevanceScore}% Concept Relevance Match</span>
                </div>
              )}
            </div>

            {/* Watch Status Quick Select */}
            <div className="flex items-center gap-2 bg-gray-900/90 p-1 rounded-xl border border-gray-800 text-xs font-mono">
              <button
                onClick={() => onUpdateWatchStatus('not_watched')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  watchStatus === 'not_watched'
                    ? 'bg-gray-800 text-white font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                ○ Unwatched
              </button>
              <button
                onClick={() => onUpdateWatchStatus('in_progress')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  watchStatus === 'in_progress'
                    ? 'bg-amber-900/60 border border-amber-500/40 text-amber-300 font-bold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                ◐ In Progress
              </button>
              <button
                onClick={() => onUpdateWatchStatus('watched')}
                className={`flex items-center gap-1 px-3 py-1 rounded-lg transition ${
                  watchStatus === 'watched'
                    ? 'bg-emerald-600 text-white font-bold shadow-md'
                    : 'text-gray-400 hover:text-emerald-400'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
                <span>✓ Watched (+25 XP)</span>
              </button>
            </div>
          </div>

          {video.description && (
            <p className="text-xs text-gray-300 font-sans leading-relaxed bg-[#0b0f1a] p-3 rounded-xl border border-gray-800/80">
              {video.description}
            </p>
          )}

          {/* Topics Covered & Also Covers Badges */}
          <div className="space-y-2 pt-2 border-t border-gray-800/80 text-xs font-mono">
            {video.topicsCovered && video.topicsCovered.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-gray-400">Key Subtopics:</span>
                {video.topicsCovered.map((topic, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-gray-900 text-gray-300 border border-gray-800">
                    #{topic}
                  </span>
                ))}
              </div>
            )}

            {video.alsoCovers && video.alsoCovers.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-purple-300">
                <span className="text-gray-400">Also Covers:</span>
                {video.alsoCovers.map((ac, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/30 text-purple-300 font-medium">
                    {ac}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
