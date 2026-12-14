import React from 'react';

/**
 * Small animated owl mascot used on the vocab practice session and the
 * Noun Builder session to make answer feedback feel more alive.
 *
 * status: 'idle' | 'correct' | 'incorrect'
 */
export default function OwlMascot({ status = 'idle', size = 110 }) {
  const isCorrect = status === 'correct';
  const isIncorrect = status === 'incorrect';

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 130 130"
        className={isIncorrect ? 'animate-owl-droop' : 'animate-owl-bounce'}
      >
        <defs>
          <radialGradient id="owlBody" cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor={isIncorrect ? '#cbd5e1' : '#fdba74'} />
            <stop offset="100%" stopColor={isIncorrect ? '#64748b' : '#c2410c'} />
          </radialGradient>
          <radialGradient id="owlEye" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fbbf24" />
          </radialGradient>
        </defs>

        <ellipse cx="65" cy="115" rx="34" ry="7" fill="#000" opacity="0.25" />

        <path
          d="M20 45 Q0 55 15 75"
          stroke={isIncorrect ? '#475569' : '#c2410c'}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          className={isIncorrect ? '' : 'animate-owl-wing-l'}
        />
        <path
          d="M110 45 Q130 55 115 75"
          stroke={isIncorrect ? '#475569' : '#c2410c'}
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          className={isIncorrect ? '' : 'animate-owl-wing-r'}
        />

        <circle cx="65" cy="65" r="48" fill="url(#owlBody)" />

        <circle cx="47" cy="55" r="15" fill="#fff" />
        <circle cx="83" cy="55" r="15" fill="#fff" />
        <circle cx="47" cy="55" r="15" fill="url(#owlEye)" opacity="0.35" />
        <circle cx="83" cy="55" r="15" fill="url(#owlEye)" opacity="0.35" />

        {isIncorrect ? (
          <>
            <path d="M43 58 Q47 62 51 58" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M79 58 Q83 62 87 58" stroke="#1c1917" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="49" cy="55" r="6" fill="#1c1917" />
            <circle cx="85" cy="55" r="6" fill="#1c1917" />
            <circle cx="51" cy="52" r="2" fill="#fff" />
            <circle cx="87" cy="52" r="2" fill="#fff" />
          </>
        )}

        {isIncorrect ? (
          <path d="M58 76 Q65 70 72 76" stroke="#9a3412" strokeWidth="3" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M58 70 L72 70 L65 78 Z" fill="#9a3412" />
        )}

        <path d="M30 28 L42 40" stroke="#9a3412" strokeWidth="7" strokeLinecap="round" />
        <path d="M100 28 L88 40" stroke="#9a3412" strokeWidth="7" strokeLinecap="round" />
      </svg>

      {isCorrect && (
        <>
          <div className="absolute top-0 left-[48%] w-1.5 h-1.5 rounded-sm bg-pink-400 animate-confetti" />
          <div className="absolute top-0 left-[36%] w-1.5 h-1.5 rounded-sm bg-emerald-400 animate-confetti" style={{ animationDelay: '0.2s' }} />
          <div className="absolute top-0 left-[62%] w-1.5 h-1.5 rounded-sm bg-blue-400 animate-confetti" style={{ animationDelay: '0.4s' }} />
          <div className="absolute top-0 left-[50%] w-1.5 h-1.5 rounded-sm bg-amber-400 animate-confetti" style={{ animationDelay: '0.6s' }} />
        </>
      )}
    </div>
  );
}
