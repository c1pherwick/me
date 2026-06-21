import React, { useState, useEffect, Suspense, useRef } from 'react';
import { trackSplineInteraction } from '../utils/analytics';

// Lazy load the Spline component for performance optimization (Lighthouse 95+)
const Spline = React.lazy(() => import('@splinetool/react-spline'));

// Class-based Error Boundary to catch any loading or rendering crashes from Spline
class SplineErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("Spline element failed to mount or render. Triggering SVG fallback. Error:", error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Extracted SVG digital sculpture fallback for reuse
function FallbackSVG() {
  return (
    <div className="fallback-svg-container">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#888888" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="50%" cy="50%" r="48" fill="url(#glow)" />
        {/* Multi-layered geometric brutalist vector mesh */}
        <circle cx="50%" cy="50%" r="35" />
        <circle cx="50%" cy="50%" r="25" strokeDasharray="2, 2" />
        <circle cx="50%" cy="50%" r="15" />
        <path d="M 50 0 L 50 100 M 0 50 L 100 50" strokeDasharray="1, 4" />
        <path d="M 15 15 L 85 85 M 15 85 L 85 15" strokeDasharray="2, 6" />
        <polygon points="50,15 85,50 50,85 15,50" strokeDasharray="4, 4" />
      </svg>
    </div>
  );
}

export default function SplineViewer() {
  const [isMobile, setIsMobile] = useState(false);
  const [splineLoaded, setSplineLoaded] = useState(false);
  const [loadTimeout, setLoadTimeout] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const containerRef = useRef(null);

  // Detect mobile viewport or touch devices to serve SVG fallback instantly
  useEffect(() => {
    const checkDevice = () => {
      const mobileWidth = window.innerWidth <= 768;
      const touchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      setIsMobile(mobileWidth || touchDevice);
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  // Performance Safeguard: Trigger fallback if Spline takes > 5 seconds to load
  useEffect(() => {
    if (isMobile) return;

    const timer = setTimeout(() => {
      if (!splineLoaded) {
        console.warn("Spline took too long to respond. Gracefully failing over to vector SVG fallback.");
        setLoadTimeout(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [splineLoaded, isMobile]);

  // Track cursor movement for container parallax rotation (look-at-mouse)
  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xOffset = (clientX - innerWidth / 2) / (innerWidth / 2);
      const yOffset = (clientY - innerHeight / 2) / (innerHeight / 2);
      
      containerRef.current.style.transform = `
        rotateY(${xOffset * 12}deg) 
        rotateX(${-yOffset * 12}deg) 
        translate3d(${xOffset * 20}px, ${yOffset * 20}px, 0)
      `;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Handle Spline interaction GA4 events
  const handleInteraction = (type) => {
    if (!interacted) {
      setInteracted(true);
      trackSplineInteraction(type);
    }
  };

  return (
    <div 
      className="spline-container"
      ref={containerRef}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px'
      }}
    >
      {/* Dark gradient backdrop vignette overlay to isolate text layer */}
      <div className="spline-backdrop" />

      {isMobile || loadTimeout ? (
        <FallbackSVG />
      ) : (
        <SplineErrorBoundary fallback={<FallbackSVG />}>
          <div className="spline-wrapper-interactive"
            style={{
              opacity: splineLoaded ? 1 : 0,
              transition: 'opacity 1s ease',
              pointerEvents: 'auto'
            }}
            onMouseEnter={() => handleInteraction('hover')}
            onClick={() => handleInteraction('click')}
          >
            {/* Shield to prevent mouse drag collision while scrolling */}
            <div className="spline-shield" />
            
            <Suspense fallback={null}>
              <Spline 
                className="spline-element"
                scene="https://prod.spline.design/JxiP-T-JpMh46zWk/scene.splinecode"
                onLoad={() => setSplineLoaded(true)}
              />
            </Suspense>
          </div>
        </SplineErrorBoundary>
      )}
      
      {/* Loading element shown while 3D is initializing */}
      {!isMobile && !splineLoaded && !loadTimeout && (
        <div style={{ position: 'absolute', color: 'var(--text-secondary)', fontSize: '0.8rem', letterSpacing: '0.15em', zIndex: 3 }}>
          LOADING SYSTEM CORES...
        </div>
      )}
    </div>
  );
}
