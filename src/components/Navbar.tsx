import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n';
import BrandMark from './BrandMark';
import LanguageToggle from './LanguageToggle';

const NAV_LINKS = [
  { en: 'Capabilities', ar: 'الإمكانات', href: '#capabilities' },
  { en: 'How it works', ar: 'آلية العمل', href: '#how-it-works' },
  { en: 'Trust', ar: 'الثقة', href: '#security' },
  { en: 'Contact', ar: 'تواصل معنا', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const demoLabel = isArabic ? 'شارك حالة استخدام' : 'Share a use case';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label={isArabic ? 'التنقل الرئيسي' : 'Primary navigation'}
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || mobileOpen ? 'border-rule bg-paper/90 backdrop-blur-lg' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 rounded-md" aria-label={isArabic ? 'كيان، العودة للأعلى' : 'Kayan, back to top'}>
            <BrandMark />
            <span className="flex items-baseline gap-2">
              <span className="font-kufi text-xl font-bold text-ink" lang="ar">كيان</span>
              <span className="text-sm font-medium text-muted" lang="en">Kayan</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
                {link[lang]}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <LanguageToggle />
            <a
              href="#contact"
              className="rounded-md bg-pine px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-pine-deep"
            >
              {demoLabel}
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <LanguageToggle />
            <button
              type="button"
              className="rounded-md p-2 text-ink"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={
                mobileOpen
                  ? isArabic ? 'إغلاق قائمة التنقل' : 'Close navigation menu'
                  : isArabic ? 'فتح قائمة التنقل' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div id="mobile-navigation" className="rise-in flex flex-col gap-1 border-t border-rule py-4 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-3 text-base text-ink hover:bg-sheet"
              >
                {link[lang]}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 rounded-md bg-pine px-5 py-3 text-center text-sm font-medium text-white"
            >
              {demoLabel}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
