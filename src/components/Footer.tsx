import { Github, Mail } from 'lucide-react';
import { useLanguage } from '@/i18n';
import BrandMark from './BrandMark';

const NAV_LINKS = [
  { en: 'Capabilities', ar: 'الإمكانات', href: '#capabilities' },
  { en: 'Pilot approach', ar: 'منهج التجربة', href: '#how-it-works' },
  { en: 'Trust principles', ar: 'مبادئ الثقة', href: '#security' },
  { en: 'Share a use case', ar: 'شارك حالة استخدام', href: '#contact' },
];

export default function Footer() {
  const { lang } = useLanguage();
  const copy = lang === 'ar'
    ? {
        label: 'تصور منتج تجريبي',
        description:
          'نموذج واجهة عربي أولاً لاستكشاف أتمتة مسارات العمل. لا يمثل خدمة إنتاجية أو اعتماداً تنظيمياً.',
        explore: 'استكشف',
        project: 'المشروع',
        source: 'عرض المستودع على GitHub',
        email: 'التواصل مع صاحب المشروع',
        rights: 'تصور كيان، مشروع تجريبي من عبدالعزيز أبوثريا.',
      }
    : {
        label: 'Product concept',
        description:
          'An Arabic-first interface prototype for exploring workflow automation. It is not a production service or regulatory certification.',
        explore: 'Explore',
        project: 'Project',
        source: 'View the repository on GitHub',
        email: 'Contact the project owner',
        rights: 'Kayan concept, an experimental project by Abdelaziz Abuthuraya.',
      };

  return (
    <footer className="border-t border-rule bg-sheet">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <a href="#top" className="flex w-fit items-center gap-3 rounded-md">
              <BrandMark />
              <span className="flex flex-col leading-tight">
                <span className="font-kufi text-lg font-bold text-ink" lang="ar">كيان</span>
                <span className="text-xs text-muted">{copy.label}</span>
              </span>
            </a>
            <p className="max-w-md text-sm leading-7 text-muted">{copy.description}</p>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-ink">{copy.explore}</h2>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-pine">
                    {link[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-ink">{copy.project}</h2>
            <a href="https://github.com/azizkza99/kayan-app" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-pine">
              <Github className="h-4 w-4" aria-hidden="true" />
              {copy.source}
            </a>
            <a href="mailto:aziz.kza99@gmail.com" className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-pine">
              <Mail className="h-4 w-4" aria-hidden="true" />
              {copy.email}
            </a>
          </div>
        </div>

        <p className="mt-14 border-t border-rule pt-7 text-xs text-muted">
          &copy; {new Date().getFullYear()} {copy.rights}
        </p>
      </div>
    </footer>
  );
}
