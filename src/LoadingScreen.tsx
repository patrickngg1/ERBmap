import React, { useEffect, useState } from 'react';

/** UTA brand colors */
export const UTA = {
  blue: '#0064b1',
  blueDark: '#003865',
  orange: '#F58025',
  lightBlue: '#BDD6E6',
  grey: '#C4BCB7',
  white: '#ffffff',
  text: '#003865',
  textMuted: '#5a6c7d',
};

type LoadingScreenProps = {
  onComplete?: () => void;
  /** Simulated progress duration in ms; progress runs to 100% then onComplete */
  duration?: number;
  /** When true, apply fade-out class (call after onComplete) */
  exiting?: boolean;
};

const LoadingScreen: React.FC<LoadingScreenProps> = ({
  onComplete,
  duration = 2200,
  exiting = false,
}) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let rafId: number;

    const tick = () => {
      const elapsed = performance.now() - start;
      const p = Math.min(100, (elapsed / duration) * 100);
      setProgress(p);

      if (p < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        onComplete?.();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [duration, onComplete]);

  return (
    <div
      className={`loading-screen loading-screen--uta${exiting ? ' loading-screen--exiting' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(160deg, ${UTA.white} 0%, ${UTA.lightBlue} 50%, ${UTA.blue} 100%)`,
        color: UTA.text,
        fontFamily: "'Geist', system-ui, sans-serif",
        zIndex: 9999,
        transition: 'opacity 0.5s ease, visibility 0.5s ease',
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 32,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: `linear-gradient(135deg, ${UTA.blue}, ${UTA.blueDark})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: `0 4px 14px ${UTA.blue}40`,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="5" height="5" rx="1" fill="white" fillOpacity=".95" />
            <rect x="8" y="1" width="5" height="5" rx="1" fill="white" fillOpacity=".6" />
            <rect x="1" y="8" width="5" height="5" rx="1" fill="white" fillOpacity=".6" />
            <rect x="8" y="8" width="5" height="5" rx="1" fill="white" fillOpacity=".95" />
          </svg>
        </div>
        <div style={{ textAlign: 'left' }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: UTA.blueDark,
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
            }}
          >
            ERB Map
          </div>
          <div
            style={{
              fontSize: 13,
              color: UTA.textMuted,
              lineHeight: 1.35,
              marginTop: 4,
            }}
          >
            The University of Texas at Arlington
          </div>
        </div>
      </div>

      {/* Progress bar — explicit width so fill % is correct; no transition so bar stays in sync with number */}
      <div
        style={{
          width: 280,
          minWidth: 280,
          maxWidth: '85vw',
          height: 6,
          background: `${UTA.grey}55`,
          borderRadius: 999,
          overflow: 'hidden',
          marginBottom: 12,
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.06)',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress}%`,
            minWidth: 0,
            background: `linear-gradient(90deg, ${UTA.blue}, ${UTA.orange})`,
            borderRadius: 999,
          }}
        />
      </div>
      <div
        style={{
          fontSize: 13,
          color: UTA.textMuted,
          fontFamily: "'Geist Mono', monospace",
          fontWeight: 500,
        }}
      >
        Loading floor plans… {Math.round(progress)}%
      </div>

      <style>{`
        .loading-screen--uta.loading-screen--exiting {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
