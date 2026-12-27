import { useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { Check, Star, Zap, MessageCircle } from 'lucide-react';
import {
  pricingCategories,
  waUrl,
  type PricingCategory,
} from '../data/content';
import { Icon } from './Icon';

const tabKeys: PricingCategory[] = ['setrika', 'lipat'];

export function PricingSection() {
  const [activeTab, setActiveTab] = useState<PricingCategory>('lipat');
  const current = pricingCategories[activeTab];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col items-center">
        {/* Sliding Pill Tablist */}
        <div
          role="tablist"
          aria-label="Kategori layanan harga"
          className="mt-gutter-md inline-flex items-center p-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
        >
          {tabKeys.map((key) => {
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`tab-cuci-${key}`}
                aria-selected={isActive}
                onClick={() => setActiveTab(key)}
                className={`relative px-gutter-lg py-gutter-sm rounded-full font-label text-label-lg transition-colors cursor-pointer touch-manipulation ${
                  isActive
                    ? 'text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-light-primary shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{pricingCategories[key].label}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Pricing Cards */}
        <div className="w-full mt-gutter-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              role="tabpanel"
              aria-labelledby={`tab-cuci-${activeTab}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch pt-gutter-md"
            >
              {current.plans.map((plan, index) => (
                <motion.article
                  key={plan.id}
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    plan.featured
                      ? 'relative h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-primary-container text-light-on-primary shadow-lg hover:shadow-xl transition-shadow'
                      : plan.fastest
                      ? 'relative overflow-hidden h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-primary/45 shadow-sm hover:shadow-lg transition-shadow'
                      : 'h-full flex flex-col justify-between gap-gutter-lg p-gutter-xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:shadow-lg transition-shadow'
                  }
                >
                  {plan.fastest && (
                    <span
                      aria-hidden="true"
                      className="speed-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-brand-cream/40 to-transparent skew-x-[-20deg]"
                    />
                  )}

                  {plan.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-brand-cream text-on-brand-cream border border-light-outline-variant font-label text-label-sm shadow-sm whitespace-nowrap">
                      <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>{plan.badge}</span>
                    </span>
                  )}

                  <div className="relative z-10 flex flex-col gap-gutter-lg">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <div
                        className={
                          plan.featured
                            ? 'w-12 h-12 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center'
                            : 'relative w-12 h-12 rounded-md bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center'
                        }
                      >
                        {plan.fastest && (
                          <span
                            aria-hidden="true"
                            className="speed-ping absolute inset-0 rounded-md border border-light-primary/50"
                          />
                        )}
                        <Icon name={plan.icon} className="relative z-10 w-6 h-6" />
                      </div>

                      {plan.fastest && (
                        <motion.span
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-cream text-on-brand-cream border border-light-primary/20 font-label text-label-sm shadow-xs"
                        >
                          <Zap className="w-3.5 h-3.5 text-light-primary fill-light-primary" aria-hidden="true" />
                          <span>Paling Cepat</span>
                        </motion.span>
                      )}
                    </div>

                    <header className="flex flex-col gap-gutter-xs">
                      <h3
                        className={`font-headline text-headline-sm ${
                          plan.featured ? 'text-light-on-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {plan.title}
                      </h3>
                      <p
                        className={`font-label text-label-md ${
                          plan.featured
                            ? 'text-light-on-primary-container'
                            : 'text-light-primary'
                        }`}
                      >
                        {plan.subtitle}
                      </p>
                    </header>

                    <div className="flex items-baseline gap-gutter-xs">
                      <span
                        className={`font-label text-label-lg ${
                          plan.featured
                            ? 'text-light-on-primary-container'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        Rp
                      </span>
                      <span
                        className={`font-headline text-headline-lg-mobile md:text-headline-lg tabular-nums ${
                          plan.featured ? 'text-light-on-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span
                        className={`font-body text-body-md ${
                          plan.featured
                            ? 'text-light-on-primary-container'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {plan.unit}
                      </span>
                    </div>

                    <ul className="flex flex-col gap-gutter-md">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-gutter-sm">
                          <Check
                            className={`w-5 h-5 shrink-0 mt-0.5 ${
                              plan.featured
                                ? 'text-light-on-primary-container'
                                : 'text-light-primary'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-body text-body-md ${
                              plan.featured
                                ? 'text-light-on-primary'
                                : 'text-light-on-surface-variant'
                            }`}
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="relative z-10">
                    <motion.a
                      whileHover={{ y: -2, scale: 1.015 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      href={waUrl(plan.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        plan.featured
                          ? 'w-full inline-flex items-center justify-center py-gutter-md px-gutter-lg rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-lg shadow-sm hover:bg-brand-cream hover:text-on-brand-cream transition-colors'
                          : 'w-full inline-flex items-center justify-center py-gutter-md px-gutter-lg rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-secondary-container transition-colors'
                      }
                    >
                      Pesan Sekarang
                    </motion.a>
                  </footer>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Other Services WhatsApp CTA */}
        <div className="w-full mt-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm text-center sm:text-left">
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-md text-light-on-surface">
              Mau layanan lebih santai 1-3 hari atau satuan?
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Chat Soji untuk daftar harga lengkap reguler dan cuci satuan (jas, jaket), Shoes Care, bedcover, atau sprei via WhatsApp.
            </p>
          </div>
          <motion.a
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            href={waUrl('Halo Soji Laundry, saya mau tanya harga untuk layanan lain (cuci satuan / sepatu / bedcover)')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md shadow-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Tanya Layanan Lain via WA</span>
          </motion.a>
        </div>
      </div>
    </MotionConfig>
  );
}
