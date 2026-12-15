import { PHOTO_FOCUS, SERVICE_PHOTOS } from "../site";

/** A service photo. If it cannot load, the ink panel behind it shows instead. */
export default function Photo({ title, className = "" }: { title: string; className?: string }) {
  if (!SERVICE_PHOTOS[title]) return null;
  return (
    <img src={SERVICE_PHOTOS[title]} alt="" loading="lazy" decoding="async" style={{ objectPosition: PHOTO_FOCUS[title] }}
      className={`zoom size-full object-cover ${className}`} onError={(e) => e.currentTarget.remove()} />
  );
}
