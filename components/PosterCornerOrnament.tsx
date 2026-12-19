export function PosterFrameOverlay() {
  const cornerSvg = (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <path
        d="M4 76V26C4 13.85 13.85 4 26 4H76"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeOpacity="0.85"
      />
      <path
        d="M10 70V28C10 18.06 18.06 10 28 10H70"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M14 42C14 26.5 26.5 14 42 14C34 19 29 26 27 34C22 28 28 22 34 27C26 29 19 34 14 42Z"
        fill="currentColor"
        fillOpacity="0.8"
      />
      <circle cx="19" cy="19" r="2.5" fill="currentColor" fillOpacity="0.9" />
      <circle cx="54" cy="10" r="1.5" fill="currentColor" fillOpacity="0.7" />
      <circle cx="10" cy="54" r="1.5" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );

  return (
    <div className="pointer-events-none absolute inset-2 sm:inset-4 z-10 border border-gold/45">
      <div className="absolute -top-0.5 -left-0.5 w-11 h-11 sm:w-16 sm:h-16 text-gold-light">
        {cornerSvg}
      </div>
      <div className="absolute -top-0.5 -right-0.5 w-11 h-11 sm:w-16 sm:h-16 text-gold-light scale-x-[-1]">
        {cornerSvg}
      </div>
      <div className="absolute -bottom-0.5 -left-0.5 w-11 h-11 sm:w-16 sm:h-16 text-gold-light scale-y-[-1]">
        {cornerSvg}
      </div>
      <div className="absolute -bottom-0.5 -right-0.5 w-11 h-11 sm:w-16 sm:h-16 text-gold-light scale-x-[-1] scale-y-[-1]">
        {cornerSvg}
      </div>
    </div>
  );
}
