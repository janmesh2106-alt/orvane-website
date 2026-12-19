import { VISUAL_ASSETS } from '../data/orvaneData';

interface OrvaneMarkProps {
  className?: string;
  alt?: string;
}

/**
 * Official ORVANE brand emblem (white circular O enclosing vermilion V).
 * Rendered directly from the attached high-resolution PNG asset, cropped
 * precisely to the exact outer circle perimeter (828px / 1600px) so no
 * rectangular background edge appears on any surface.
 */
export function OrvaneMark({
  className = 'h-12 w-12',
  alt = '',
}: OrvaneMarkProps) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full select-none ${className}`}
      aria-hidden={alt === '' ? true : undefined}
    >
      <img
        src={VISUAL_ASSETS.officialLogoMark}
        alt={alt}
        referrerPolicy="no-referrer"
        className="pointer-events-none h-[193.2%] w-[193.2%] max-w-none shrink-0 object-cover"
      />
    </span>
  );
}
