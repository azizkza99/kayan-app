import { useLanguage } from '@/i18n';
import TransactionSheet from './TransactionSheet';

const content = {
  en: {
    badge: 'Arabic-first enterprise automation concept',
    title: 'Explore a clearer way to design, test, and improve everyday business workflows.',
    description:
      'Kayan is an interactive product prototype for mapping repetitive office processes, shaping an automation pilot, and evaluating the experience before production investment.',
    requestDemo: 'Share a use case',
    seeHow: 'See how a pilot works',
    trust: ['Privacy-aware design', 'Arabic and English interface', 'Pilot-first delivery'],
  },
  ar: {
    badge: 'تصور عربي أولاً لأتمتة أعمال المؤسسات',
    title: 'اكتشف طريقة أوضح لتصميم مسارات العمل اليومية واختبارها وتحسينها.',
    description:
      'كيان نموذج منتج تفاعلي يساعد على توصيف العمليات المكتبية المتكررة، وصياغة تجربة أتمتة محدودة، وتقييم التجربة قبل الاستثمار في بناء نظام إنتاجي.',
    requestDemo: 'شاركنا حالة استخدام',
    seeHow: 'اطّلع على مراحل التجربة',
    trust: ['تصميم يراعي الخصوصية', 'واجهة عربية وإنجليزية', 'بدء تدريجي بنموذج تجريبي'],
  },
} as const;

export default function Hero() {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-pine-wash px-3.5 py-1.5 text-sm font-medium text-pine-deep">
            <span className="h-1.5 w-1.5 rounded-full bg-pine" aria-hidden="true" />
            {t.badge}
          </p>
          <h1
            id="hero-heading"
            className="mt-7 text-[2.1rem] font-bold leading-[1.45] text-ink sm:text-[2.75rem] lg:text-[2.85rem] lg:leading-[1.45]"
          >
            {t.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg sm:leading-9">{t.description}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#contact"
              className="rounded-md bg-pine px-7 py-3.5 text-center font-medium text-white transition-colors hover:bg-pine-deep active:translate-y-px"
            >
              {t.requestDemo}
            </a>
            <a
              href="#how-it-works"
              className="rounded-md border border-ink/20 px-7 py-3.5 text-center font-medium text-ink transition-colors hover:border-ink hover:bg-sheet"
            >
              {t.seeHow}
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-rule pt-6 text-sm text-muted">
            {t.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-stamp" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <TransactionSheet />
      </div>
    </section>
  );
}
