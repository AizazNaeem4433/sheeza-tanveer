   /* eslint-disable */
'use client';

import React, { useState, useEffect, ReactNode, useRef } from 'react';

interface LoadingProps {
  children: ReactNode; // Your main app content
}

const Loading: React.FC<LoadingProps> = ({ children }) => {
  const [progress, setProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false); // Guards against SSR flash
  const [displayedText, setDisplayedText] = useState<string>('');
  const [showDots, setShowDots] = useState<boolean>(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  const fullText = 'Turning Thoughts into Algorithms';

  // Set mounted on client mount (runs every render, but effect only once)
  useEffect(() => {
    setMounted(true);
  }, []);

  // Typing effect logic: Guarded to run only after mount
  useEffect(() => {
    if (!mounted) return;

    let i = 0;
    const typingInterval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(typingInterval);
        setShowDots(true);
      }
    }, 80); // Typing speed: 80ms per character

    return () => clearInterval(typingInterval);
  }, [mounted]);

  // Progress logic: Guarded to run only after mount
  useEffect(() => {
    if (!mounted) return;

    const totalDuration = 3000; // 3 seconds
    const increment = 100 / (totalDuration / 100); // Increment every 100ms
    const interval = setInterval((): void => {
      setProgress((prev: number): number => {
        const next = Math.min(prev + increment, 100);
        if (next >= 100) {
          clearInterval(interval);
          // Trigger reveal after a short delay for smooth 100% display
          setTimeout((): void => {
            setIsLoaded(true);
            if (loaderRef.current) {
              loaderRef.current.classList.add('shutter-up');
            }
          }, 200);
        }
        return next;
      });
    }, 100);

    return (): void => clearInterval(interval);
  }, [mounted]); // Re-run when mounted changes to true

  // Cleanup: Remove loader from DOM after shutter animation ends
  useEffect(() => {
    if (!isLoaded || !loaderRef.current) return;

    const handleTransitionEnd = (): void => {
      if (loaderRef.current) {
        loaderRef.current.remove(); // Fully remove from DOM (safer than display: none)
      }
    };

    loaderRef.current.addEventListener('transitionend', handleTransitionEnd);
    return () => {
      if (loaderRef.current) {
        loaderRef.current.removeEventListener('transitionend', handleTransitionEnd);
      }
    };
  }, [isLoaded]);

  // Render blank dark screen during SSR (before hydration)
  if (!mounted) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: '#0a0a0a',
          zIndex: 9999,
        }}
      />
    );
  }

  return (
    <>
      {/* Loader overlay always rendered, with shutter effect triggered on client */}
      <div ref={loaderRef} className={`loader-overlay ${isLoaded ? 'shutter-up' : ''}`}>
        {/* Centered sleek tagline in one line - fades in after mount */}
        <div className="welcome-text">
          <span className="tagline">
            {displayedText}
            {!showDots && <span className="cursor">|</span>}
            {showDots && <span className="dots">...</span>}
          </span>
        </div>

        {/* Bottom-right percentage - fades in after mount */}
        <div className="percentage">
          {Math.round(progress)}%
        </div>
      </div>

      {/* Your main web content reveals here (always rendered, but covered by loader until slide-up) */}
      <div className={`fade-in-content ${isLoaded ? '' : 'hidden'}`}>
        {children}
      </div>

      <style jsx global>{`
        .loader-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: #0a0a0a; /* Dark background */
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Smooth shutter up */
        }

        .loader-overlay.shutter-up {
          transform: translateY(-100vh); /* Slide up out of view like a shop shutter */
          z-index: 0;
        }

        .welcome-text {
          text-align: center;
          margin-bottom: 2rem;
          opacity: 0; /* Start hidden */
          animation: fadeInText 0.5s ease-out 0.1s forwards; /* Fade in after 100ms */
        }

        @keyframes fadeInText {
          to {
            opacity: 1;
          }
        }

        .tagline {
          display: inline-block;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 3rem;
          font-weight: 700;
          color: #919191;
          letter-spacing: -0.02em;
        }

        .cursor {
          display: inline-block;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 3rem;
          font-weight: 700;
          color: #919191;
          animation: blink 1s infinite;
          margin-left: 0.1em;
        }

        @keyframes blink {
          0%, 50% {
            opacity: 1;
          }
          51%, 100% {
            opacity: 0;
          }
        }

        .dots {
          display: inline-block;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 3rem;
          font-weight: 700;
          color: #919191;
          margin-left: 0.2em;
          animation: dots 1.5s infinite;
        }

        @keyframes dots {
          0%, 20% { content: '.'; }
          40% { content: '..'; }
          60%, 100% { content: '...'; }
        }

        .percentage {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 4rem;
          font-weight: 300;
          color: #ffffff;
          opacity: 0; /* Start hidden */
          animation: fadeInText 0.5s ease-out 0.1s forwards; /* Fade in after 100ms */
          letter-spacing: 0.1em;
        }

        /* Optional fade-in for revealed content */
        .fade-in-content {
          position: relative;
          z-index: 1; /* Ensure content is above any potential overlaps */
          animation: fadeIn 0.6s ease-out;
          min-height: 100vh; /* Full viewport to push any hidden elements */
          width: 100%; /* Ensure full width for backgrounds */
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-content.hidden {
          opacity: 0 !important; /* Stronger override */
          pointer-events: none;
          visibility: hidden;
          height: 0; /* Collapse height to avoid layout shift */
          overflow: hidden;
        }
      `}</style>
    </>
  );
};

export default Loading;