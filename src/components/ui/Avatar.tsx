import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/** Soft tints for the letter fallback, picked per name so it stays stable. */
const TINTS = [
  'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
  'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
  'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
  'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
  'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
];

const tintFor = (name: string) => {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) | 0;
  return TINTS[Math.abs(hash) % TINTS.length];
};

/**
 * Round avatar with a letter fallback. The initial is always drawn underneath;
 * the photo fades in on top only once it has actually loaded, so a slow,
 * blocked, broken or missing image never leaves an empty circle.
 */
const Avatar = ({
  src,
  name,
  className,
}: {
  src?: string;
  name: string;
  className?: string;
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!src);

  // A cached image can finish loading before React attaches onLoad.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, []);

  const initial = name.trim().charAt(0).toUpperCase() || '?';

  return (
    <span
      className={cn(
        'relative inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full text-lg font-semibold ring-1 ring-black/5 dark:ring-white/10',
        tintFor(name),
        className,
      )}
    >
      <span aria-hidden="true">{initial}</span>
      {!failed && (
        <img
          ref={imgRef}
          src={src}
          alt=""
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) =>
            e.currentTarget.naturalWidth > 0 ? setLoaded(true) : setFailed(true)
          }
          onError={() => setFailed(true)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </span>
  );
};

export default Avatar;
