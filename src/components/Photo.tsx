import manifest from '../data/image-manifest.json';
import { asset } from '../lib/assets';

const sizesOf = manifest as Record<string, { width: number; height: number; widths: number[] }>;

interface PhotoProps {
  /** Path as written in the data files, e.g. `assets/real/pollux-team.jpg`. */
  src: string;
  alt: string;
  /** How wide the photo is shown, as in the HTML `sizes` attribute. */
  sizes: string;
  className?: string;
  /** For the photo at the top of a page: load it first instead of on scroll. */
  priority?: boolean;
}

/** A photo from public/assets/real, in the size the screen needs (see scripts/images.mjs). */
export function Photo({ src, alt, sizes, className, priority = false }: PhotoProps) {
  const image = sizesOf[src];
  const base = src.replace(/\.\w+$/, '');
  return (
    <img
      src={asset(src)}
      srcSet={image?.widths.map((w) => `${asset(`${base}-${w}.webp`)} ${w}w`).join(', ')}
      sizes={image && sizes}
      width={image?.width}
      height={image?.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? undefined : 'async'}
      className={className}
    />
  );
}
