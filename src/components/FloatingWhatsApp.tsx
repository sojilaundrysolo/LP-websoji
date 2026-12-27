import { motion, MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { siteConfig, waUrl } from '../data/content';

export function FloatingWhatsApp() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.a
        href={waUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Butuh Bantuan? Hubungi ${siteConfig.name} di WhatsApp`}
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
        transition={{
          opacity: { duration: 0.5, delay: 0.6 },
          scale: { duration: 0.5, delay: 0.6 },
          y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
        }}
        whileHover={{ scale: 1.04, y: -4 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 max-w-[calc(100vw-2rem)] inline-flex items-center gap-gutter-sm sm:gap-gutter-md pl-gutter-md sm:pl-gutter-lg pr-gutter-sm sm:pr-gutter-md py-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-lg hover:border-light-primary transition-colors touch-manipulation"
      >
        <div className="flex flex-col text-right">
          <span className="font-headline text-label-md text-light-on-surface">
            Butuh Bantuan?
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Hubungi kami di WhatsApp
          </span>
        </div>
        <span className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
        </span>
      </motion.a>
    </MotionConfig>
  );
}
