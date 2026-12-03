import { useLanguage } from '@/i18n';

export default function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();
  const isArabic = lang === 'ar';
  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={isArabic ? 'تغيير اللغة إلى الإنجليزية' : 'Switch language to Arabic'}
      className={`rounded-md px-3 py-2 text-sm font-medium text-pine transition-colors hover:bg-pine-wash ${className}`}
    >
      <span lang={isArabic ? 'en' : 'ar'}>{isArabic ? 'English' : 'العربية'}</span>
    </button>
  );
}
