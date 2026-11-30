import { useCallback, useEffect, useRef, useState } from 'react';

const HASH_ALIAS_MAP = {
  '#home': 'home',
  '#tentang': 'tentang',
  '#tentang-kami': 'tentang',
  '#lokasi': 'lokasi',
};

export function normalizeSectionFromHash(hash) {
  if (!hash) return null;
  return HASH_ALIAS_MAP[String(hash).toLowerCase()] || null;
}

const SECTION_IDS = ['home', 'tentang', 'lokasi'];
const NAVBAR_OFFSET = 88;

/**
 * Synchronizes active navigation section on the homepage using IntersectionObserver
 * paired with viewport-relative position resolution and a single rAF-throttled scroll listener.
 * Also reports whether the window is scrolled past the top hero edge to avoid duplicate listeners.
 */
export function useActiveSection({ pathname, hash }) {
  const isHome = pathname === '/';
  const initialFromHash = isHome ? normalizeSectionFromHash(hash) || 'home' : 'shop';

  const [activeNavId, setActiveNavId] = useState(initialFromHash);
  const [isScrolled, setIsScrolled] = useState(false);

  const lockUntilRef = useRef(0);
  const lockedSectionRef = useRef(null);
  const rafRef = useRef(null);

  const lockActiveSection = useCallback((sectionId, durationMs = 750) => {
    lockedSectionRef.current = sectionId;
    lockUntilRef.current = Date.now() + durationMs;
    setActiveNavId(sectionId);
  }, []);

  // Keep active state aligned with route & hash changes (including browser Back/Forward)
  useEffect(() => {
    if (!isHome) {
      lockedSectionRef.current = null;
      lockUntilRef.current = 0;
      setActiveNavId(pathname.startsWith('/shop') ? 'shop' : '');
      return;
    }

    const hashSection = normalizeSectionFromHash(hash);
    if (hashSection) {
      lockActiveSection(hashSection, 700);
    } else {
      lockedSectionRef.current = null;
      lockUntilRef.current = 0;
      if (window.scrollY < 80) {
        setActiveNavId('home');
      }
    }
  }, [isHome, pathname, hash, lockActiveSection]);

  useEffect(() => {
    const computeActive = () => {
      const currentScrollY = window.scrollY || 0;
      setIsScrolled(currentScrollY > 40);

      if (!isHome) return;

      if (Date.now() < lockUntilRef.current && lockedSectionRef.current) {
        setActiveNavId(lockedSectionRef.current);
        return;
      }

      if (currentScrollY < 80) {
        setActiveNavId('home');
        return;
      }

      const lokasiEl = document.getElementById('lokasi');
      const tentangEl = document.getElementById('tentang');
      const viewportHeight = window.innerHeight || 800;
      const docHeight = document.documentElement.scrollHeight || 0;
      const nearBottom = currentScrollY + viewportHeight >= docHeight - 64;

      if (lokasiEl) {
        const lokasiRect = lokasiEl.getBoundingClientRect();
        if (lokasiRect.top <= viewportHeight * 0.55 || nearBottom) {
          setActiveNavId('lokasi');
          return;
        }
      }

      if (tentangEl) {
        const tentangRect = tentangEl.getBoundingClientRect();
        if (tentangRect.top <= NAVBAR_OFFSET + 140) {
          setActiveNavId('tentang');
          return;
        }
      }

      setActiveNavId('home');
    };

    const scheduleCompute = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        computeActive();
      });
    };

    computeActive();

    let observer = null;
    if (isHome && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(scheduleCompute, {
        root: null,
        rootMargin: `-${NAVBAR_OFFSET}px 0px -30% 0px`,
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      });

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isHome]);

  return {
    activeNavId,
    isScrolled,
    lockActiveSection,
  };
}
