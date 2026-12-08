import type { ServiceArtworkKey } from '../config/salonConfig';

interface ServiceArtworkProps {
  variant: ServiceArtworkKey;
  title: string;
}

/**
 * Refined editorial blush-and-rose studio illustrations for service cards
 * that complement the generated bridal and beauty photographs.
 */
export function ServiceArtwork({ variant, title }: ServiceArtworkProps) {
  return (
    <div
      role="img"
      aria-label={`${title} editorial beauty illustration`}
      className="relative w-full h-full overflow-hidden bg-gradient-to-br from-[#FFF8FA] via-[#FCEBF2] to-[#F8C8DC]/55 flex items-center justify-center p-6 select-none"
    >
      {/* Subtle architectural frame lines */}
      <div
        className="absolute inset-3.5 border border-[#D85B91]/20 rounded-xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-[#F8C8DC]/45 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 240 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[210px] max-h-[136px] relative z-10"
        aria-hidden="true"
      >
        {variant === 'engagement' && (
          <>
            <circle cx="120" cy="80" r="52" stroke="#D85B91" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="120" cy="84" r="32" stroke="#D85B91" strokeWidth="1.75" fill="#FFFFFF" fillOpacity="0.7" />
            <circle cx="120" cy="84" r="24" stroke="#F8C8DC" strokeWidth="1.5" />
            <path
              d="M120 34L130 46L120 55L110 46L120 34Z"
              fill="#F8C8DC"
              stroke="#D85B91"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path d="M120 22V28M104 30L108 35M136 30L132 35" stroke="#D85B91" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="72" cy="84" r="3" fill="#D85B91" fillOpacity="0.45" />
            <circle cx="168" cy="84" r="3" fill="#D85B91" fillOpacity="0.45" />
          </>
        )}

        {variant === 'bridal-dressing' && (
          <>
            <path
              d="M72 132C82 96 96 64 120 34C144 64 158 96 168 132"
              stroke="#D85B91"
              strokeWidth="1.5"
              fill="#FFFFFF"
              fillOpacity="0.6"
            />
            <path
              d="M84 132C94 102 104 76 120 52C136 76 146 102 156 132"
              stroke="#D85B91"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <path
              d="M95 54C102 66 111 72 120 72C129 72 138 66 145 54"
              stroke="#D85B91"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="120" cy="79" r="5" fill="#F8C8DC" stroke="#D85B91" strokeWidth="1.4" />
            <circle cx="107" cy="74" r="2.5" fill="#D85B91" fillOpacity="0.6" />
            <circle cx="133" cy="74" r="2.5" fill="#D85B91" fillOpacity="0.6" />
            <path d="M68 132H172" stroke="#D85B91" strokeOpacity="0.3" strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}

        {variant === 'hair-cutting' && (
          <>
            <circle cx="94" cy="108" r="14" stroke="#D85B91" strokeWidth="1.75" fill="#FFFFFF" fillOpacity="0.7" />
            <circle cx="146" cy="108" r="14" stroke="#D85B91" strokeWidth="1.75" fill="#FFFFFF" fillOpacity="0.7" />
            <path d="M103 97L144 36" stroke="#D85B91" strokeWidth="1.75" strokeLinecap="round" />
            <path d="M137 97L96 36" stroke="#D85B91" strokeWidth="1.75" strokeLinecap="round" />
            <circle cx="120" cy="72" r="3" fill="#D85B91" />
            <path
              d="M66 56C78 44 96 44 106 54"
              stroke="#D85B91"
              strokeOpacity="0.4"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M174 56C162 44 144 44 134 54"
              stroke="#D85B91"
              strokeOpacity="0.4"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </>
        )}

        {variant === 'hair-treatment' && (
          <>
            <path
              d="M120 26C106 52 94 72 94 94C94 111 105.6 124 120 124C134.4 124 146 111 146 94C146 72 134 52 120 26Z"
              fill="#FFFFFF"
              fillOpacity="0.75"
              stroke="#D85B91"
              strokeWidth="1.7"
            />
            <path
              d="M120 52C112 68 106 80 106 94C106 103 112 110 120 110"
              stroke="#F8C8DC"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M64 118C76 94 82 68 80 42"
              stroke="#D85B91"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M176 118C164 94 158 68 160 42"
              stroke="#D85B91"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )}

        {variant === 'cleanup' && (
          <>
            <circle cx="120" cy="80" r="46" fill="#FFFFFF" fillOpacity="0.65" stroke="#D85B91" strokeOpacity="0.3" strokeWidth="1.2" />
            <path
              d="M120 44C112 58 108 72 108 86C108 98 113 108 120 114C127 108 132 98 132 86C132 72 128 58 120 44Z"
              fill="#F8C8DC"
              fillOpacity="0.65"
              stroke="#D85B91"
              strokeWidth="1.5"
            />
            <path
              d="M120 114C104 109 92 97 86 81C100 79 112 85 120 96C128 85 140 79 154 81C148 97 136 109 120 114Z"
              fill="#FFFFFF"
              fillOpacity="0.8"
              stroke="#D85B91"
              strokeWidth="1.4"
            />
            <circle cx="80" cy="54" r="3" fill="#D85B91" fillOpacity="0.35" />
            <circle cx="160" cy="54" r="4" fill="#F8C8DC" stroke="#D85B91" strokeWidth="1.2" />
          </>
        )}

        {variant === 'threading' && (
          <>
            <path
              d="M54 78C76 56 104 54 120 68C136 54 164 56 186 78"
              stroke="#D85B91"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M62 86C82 68 104 68 118 78"
              stroke="#D85B91"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M178 86C158 68 136 68 122 78"
              stroke="#D85B91"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M72 114L168 94M72 94L168 114"
              stroke="#D85B91"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle cx="120" cy="104" r="4" fill="#F8C8DC" stroke="#D85B91" strokeWidth="1.4" />
          </>
        )}

        {variant === 'waxing' && (
          <>
            <rect
              x="76"
              y="66"
              width="88"
              height="52"
              rx="18"
              fill="#FFFFFF"
              fillOpacity="0.78"
              stroke="#D85B91"
              strokeWidth="1.6"
            />
            <path d="M76 80H164" stroke="#D85B91" strokeOpacity="0.35" strokeWidth="1.2" />
            <path
              d="M94 66C100 56 110 52 120 52C130 52 140 56 146 66"
              fill="#F8C8DC"
              fillOpacity="0.75"
              stroke="#D85B91"
              strokeWidth="1.5"
            />
            <path d="M138 56L164 32" stroke="#D85B91" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="120" cy="98" r="6" fill="#F8C8DC" stroke="#D85B91" strokeWidth="1.2" />
          </>
        )}

        {variant === 'skin-care' && (
          <>
            <rect
              x="98"
              y="56"
              width="44"
              height="68"
              rx="12"
              fill="#FFFFFF"
              fillOpacity="0.82"
              stroke="#D85B91"
              strokeWidth="1.6"
            />
            <rect x="110" y="42" width="20" height="14" rx="4" fill="#F8C8DC" stroke="#D85B91" strokeWidth="1.4" />
            <path d="M120 30V42" stroke="#D85B91" strokeWidth="2" strokeLinecap="round" />
            <rect x="108" y="76" width="24" height="26" rx="4" fill="#FFF5F8" stroke="#D85B91" strokeOpacity="0.35" />
            <path
              d="M66 112C72 94 80 84 90 78M174 112C168 94 160 84 150 78"
              stroke="#D85B91"
              strokeOpacity="0.45"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
