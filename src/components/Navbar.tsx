import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, MotionConfig } from 'framer-motion';
import { MessageCircle, Menu, X } from 'lucide-react';
import { navLinks, siteConfig, waUrl } from '../data/content';

interface NavbarProps {
  currentPath?: string;
}

export function Navbar({ currentPath = '/' }: NavbarProps) {
  const isHome = currentPath === '/' || currentPath === '';
  const initialActive = currentPath.startsWith('/blog') ? '/blog' : navLinks[0].href;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(initialActive);
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Track which section is currently in view on the home page
  useEffect(() => {
    if (!isHome) {
      setActiveHref(currentPath.startsWith('/blog') ? '/blog' : navLinks[0].href);
      return;
    }

    const sectionIds = navLinks
      .filter((link) => link.href.startsWith('#'))
      .map((link) => link.href.slice(1));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActive = () => {
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 76;
      const scrollPos = window.scrollY + headerHeight + 80;

      let current = navLinks[0].href;
      for (const section of sections) {
        if (section.offsetTop <= scrollPos) {
          current = `#${section.id}`;
        }
      }
      setActiveHref(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, [isHome, currentPath]);

  // Close mobile menu on Escape or click outside header
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [mobileOpen]);

  const scrollToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    setActiveHref(href);
    setMobileOpen(false);

    if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', href);
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 76;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    window.history.replaceState(null, '', href);
  }, []);

  const resolveHref = useCallback(
    (href: string) => {
      if (href.startsWith('#') && !isHome) {
        return `/${href}`;
      }
      return href;
    },
    [isHome]
  );

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith('#') && isHome) {
        e.preventDefault();
        scrollToSection(href);
        return;
      }
      setMobileOpen(false);
    },
    [isHome, scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant"
      >
        <motion.div
          style={{ scaleX }}
          className="h-1 w-full bg-light-primary origin-left"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-sm md:py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
          <a
            href={isHome ? '#beranda' : '/'}
            onClick={(e) => handleNavClick(e, isHome ? '#beranda' : '/')}
            className="flex items-center gap-gutter-sm min-w-0 touch-manipulation"
          >
            <img
              src={siteConfig.logo}
              alt={`Logo ${siteConfig.name}`}
              width={40}
              height={40}
              className="w-10 h-10 rounded-md object-cover border border-light-outline-variant shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-lg text-light-on-surface truncate">
                {siteConfig.name}
              </span>
              <span className="font-label text-label-sm text-light-primary truncate">
                {siteConfig.tagline}
              </span>
            </div>
          </a>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-gutter-xs xl:gap-gutter-sm">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={resolveHref(link.href)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={
                    isActive
                      ? 'px-gutter-md py-gutter-sm rounded-DEFAULT bg-light-surface-container-low font-label text-label-lg text-light-primary transition-colors cursor-pointer whitespace-nowrap touch-manipulation'
                      : 'px-gutter-sm py-gutter-sm rounded-DEFAULT font-label text-label-lg text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low/60 transition-colors cursor-pointer whitespace-nowrap touch-manipulation'
                  }
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <motion.a
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              href={waUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md md:text-label-lg shadow-sm hover:bg-light-primary-container whitespace-nowrap touch-manipulation"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />
              <span className="hidden sm:inline">Pesan Sekarang</span>
              <span className="sm:hidden">Pesan</span>
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer touch-manipulation"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden absolute left-0 right-0 top-full z-40 border-b border-light-outline-variant bg-light-surface-container-lowest shadow-lg"
            >
              <div className="px-gutter-md py-gutter-md flex flex-col gap-gutter-xs">
                {navLinks.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={resolveHref(link.href)}
                      onClick={(e) => handleNavClick(e, link.href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={
                        isActive
                          ? 'px-gutter-md py-3 rounded-DEFAULT bg-light-surface-container-low font-label text-label-lg text-light-primary transition-colors touch-manipulation'
                          : 'px-gutter-md py-3 rounded-DEFAULT font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary transition-colors touch-manipulation'
                      }
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
