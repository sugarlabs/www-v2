import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Click-to-play YouTube embed. Shows the video thumbnail and only loads the
 * player (privacy-enhanced domain) once clicked, so pages don't pull in
 * YouTube's scripts and trackers until someone actually wants the video.
 */
const YouTubeEmbed = ({ id, title }: { id: string; title: string }) => {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (playing) playerRef.current?.focus();
  }, [playing]);

  if (playing) {
    return (
      <iframe
        ref={playerRef}
        className="h-full w-full rounded-lg border-0"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block h-full w-full overflow-hidden rounded-lg bg-gray-900 shadow-md ring-1 ring-black/5 dark:ring-white/10"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-90 transition-opacity duration-200 group-hover:opacity-100"
      />
      <span className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-colors duration-200 group-hover:bg-red-500">
          <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
        </span>
      </span>
      <span className="absolute bottom-3 left-4 text-left text-sm font-medium text-white drop-shadow">
        {title}
      </span>
      <span className="sr-only">Play video</span>
    </button>
  );
};

export default YouTubeEmbed;
