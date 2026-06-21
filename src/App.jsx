import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SplineViewer from './components/SplineViewer';
import Hero from './components/Hero';
import About from './components/About';
import Works from './components/Works';
import Contact from './components/Contact';
import { trackPageView, trackScrollDepth, registerAnalyticsCallback } from './utils/analytics';

function ScrollToHash() {
  const { hash, pathname } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const el = document.getElementById(hash.substring(1));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash, pathname]);
  return null;
}

function PageViewTracker() {
  const location = useLocation();
  useEffect(() => {
    const path = location.pathname + location.hash;
    const title = location.pathname === '/projects' ? 'Projects Directory' : 'Home Portal';
    trackPageView(path, title);
  }, [location]);
  return null;
}

// Custom Scroll Reveal Observer to activate fade-in animations on viewport entry
function ScrollRevealObserver() {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px -10px -50px 0px', // slightly offset trigger point
      threshold: 0.05,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Timeout to make sure React rendering and state loads are complete
    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal-on-scroll');
      revealElements.forEach((el) => observer.observe(el));
    }, 300);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname, hash]);

  return null;
}

function Navbar() {
  const location = useLocation();
  const activeLink = location.pathname === '/projects' ? 'projects' : (location.hash ? location.hash.substring(1) : 'hero');

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">BISHNU NEUPANE</Link>
        <nav className="nav-links">
          <Link to="/#about" className={`nav-link ${activeLink === 'about' ? 'active' : ''}`}>ABOUT</Link>
          <Link to="/projects" className={`nav-link ${activeLink === 'projects' ? 'active' : ''}`}>PROJECTS</Link>
          <Link to="/#contact" className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`}>CONTACT</Link>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">© {new Date().getFullYear()} Bishnu Neupane — All rights reserved.</div>
        <div className="footer-right">KATHMANDU, NEPAL</div>
      </div>
    </footer>
  );
}


function Home() {
  return (
    <>
      <Hero />
      <About />
      <Contact />
      <Footer />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [analyticsEvents, setAnalyticsEvents] = useState([]);
  
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  
  // LERP Coordinates tracking mouse coordinates smoothly
  const mouseCoords = useRef({ x: 0, y: 0 });
  const dotCoords = useRef({ x: 0, y: 0 });
  const outlineCoords = useRef({ x: 0, y: 0 });
  
  const scrollMilestones = useRef({ reached50: false, reached90: false });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  // requestAnimationFrame LERP custom cursor loop
  useEffect(() => {
    if (loading) return;

    const handleMouseMove = (e) => {
      mouseCoords.current.x = e.clientX;
      mouseCoords.current.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let frameId;
    const renderCursor = () => {
      // Instant movement for core dot
      dotCoords.current.x = mouseCoords.current.x;
      dotCoords.current.y = mouseCoords.current.y;
      
      // LERP (12% speed linear interpolation) for smooth outline inertia
      outlineCoords.current.x += (mouseCoords.current.x - outlineCoords.current.x) * 0.12;
      outlineCoords.current.y += (mouseCoords.current.y - outlineCoords.current.y) * 0.12;
      
      if (dotRef.current) {
        dotRef.current.style.left = `${dotCoords.current.x}px`;
        dotRef.current.style.top = `${dotCoords.current.y}px`;
      }
      if (outlineRef.current) {
        outlineRef.current.style.left = `${outlineCoords.current.x}px`;
        outlineRef.current.style.top = `${outlineCoords.current.y}px`;
      }

      frameId = requestAnimationFrame(renderCursor);
    };

    renderCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, [loading]);

  useEffect(() => {
    if (loading) return;
    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .work-item, .logo');
      if (target) {
        document.body.classList.add('cursor-hover');
        if (target.classList.contains('work-item') && outlineRef.current) {
          outlineRef.current.innerText = 'VIEW';
        }
      }
    };
    const handleMouseOut = (e) => {
      const target = e.target.closest('a, button, input, textarea, [role="button"], .work-item, .logo');
      if (target) {
        document.body.classList.remove('cursor-hover');
        if (outlineRef.current) outlineRef.current.innerText = '';
      }
    };
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.body.classList.remove('cursor-hover');
    };
  }, [loading]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const scrollPercent = (window.scrollY / scrollHeight) * 100;
      if (scrollPercent >= 50 && !scrollMilestones.current.reached50) {
        scrollMilestones.current.reached50 = true;
        trackScrollDepth(50);
      }
      if (scrollPercent >= 90 && !scrollMilestones.current.reached90) {
        scrollMilestones.current.reached90 = true;
        trackScrollDepth(90);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    registerAnalyticsCallback((event) => {
      const id = Math.random().toString(36).substr(2, 9);
      setAnalyticsEvents((prev) => [...prev, { id, ...event }]);
      setTimeout(() => {
        setAnalyticsEvents((prev) => prev.filter((e) => e.id !== id));
      }, 4000);
    });
  }, []);

  return (
    <Router>
      <ScrollToHash />
      <PageViewTracker />
      <ScrollRevealObserver />

      {loading && (
        <div className="loading-overlay" style={{ opacity: loading ? 1 : 0 }}>
          <div className="loading-text">BISHNU NEUPANE</div>
          <div className="loading-bar"></div>
        </div>
      )}

      {!loading && (
        <>
          <div className="cursor-dot" ref={dotRef} />
          <div className="cursor-outline" ref={outlineRef} />
        </>
      )}

      <SplineViewer />
      <Navbar />

      <main style={{ position: 'relative', zIndex: 2, pointerEvents: 'none' }}>
        <div style={{ pointerEvents: 'auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<><Works /><Footer /></>} />
          </Routes>
        </div>
      </main>

      <div style={{ pointerEvents: 'none', position: 'fixed', bottom: 20, right: 20, zIndex: 9999 }}>
        {analyticsEvents.map((event) => (
          <div key={event.id} className="analytics-visualizer">
            <div style={{ fontWeight: '600', marginBottom: '4px', color: '#c9ff57', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
              <span className="pulse-dot" style={{ width: '4px', height: '4px', boxShadow: 'none' }}></span>
              GA4 EVENT
            </div>
            <div style={{ color: 'var(--white)', fontWeight: 'bold', fontSize: '0.8rem' }}>{event.eventName}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--gray-1)', marginTop: '4px', fontFamily: 'monospace', wordBreak: 'break-all' }}>
              {JSON.stringify(event.params)}
            </div>
          </div>
        ))}
      </div>
    </Router>
  );
}

