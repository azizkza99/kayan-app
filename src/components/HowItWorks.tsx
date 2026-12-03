import { Plug, Brain, Rocket, BarChart3 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/i18n';
import SectionHeader from './SectionHeader';

interface StepMeta {
  icon: LucideIcon;
}

interface StepContent {
  title: string;
  description: string;
}

const STEP_ICONS: StepMeta[] = [
  { icon: Plug },
  { icon: Brain },
  { icon: Rocket },
  { icon: BarChart3 },
];

const STEPS_DATA: Record<'en' | 'ar', {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  cta: string;
  items: StepContent[];
}> = {
  en: {
    eyebrow: 'How It Works',
    title: 'A responsible pilot in',
    highlight: 'four clear stages.',
    description: 'A proposed discovery path for testing one workflow before committing to a production system.',
    cta: 'Share a workflow to evaluate',
    items: [
      {
        title: 'Define the Problem',
        description: 'Select one workflow, document its current steps, and agree on the users, data boundaries, and measurable outcome.',
      },
      {
        title: 'Design the Prototype',
        description: 'Shape the interface, approval points, and exception handling with realistic but non-sensitive test data.',
      },
      {
        title: 'Run a Controlled Pilot',
        description: 'Test the proposed flow with a limited group, human review, and an agreed rollback path. Production integrations are a separate scope.',
      },
      {
        title: 'Measure & Decide',
        description: 'Compare time, errors, and user feedback against the baseline, then decide whether to refine, stop, or plan production delivery.',
      },
    ],
  },
  ar: {
    eyebrow: 'آلية العمل',
    title: 'تجربة مسؤولة خلال',
    highlight: 'أربع مراحل واضحة.',
    description: 'مسار استكشاف مقترح لاختبار عملية واحدة قبل الالتزام ببناء نظام إنتاجي.',
    cta: 'شاركنا عملية لتقييمها',
    items: [
      {
        title: 'تحديد المشكلة',
        description: 'اختيار عملية واحدة، وتوثيق خطواتها الحالية، والاتفاق على المستخدمين وحدود البيانات والنتيجة القابلة للقياس.',
      },
      {
        title: 'تصميم النموذج الأولي',
        description: 'صياغة الواجهة ونقاط الاعتماد ومعالجة الحالات الاستثنائية باستخدام بيانات اختبار واقعية وغير حساسة.',
      },
      {
        title: 'تنفيذ تجربة محكومة',
        description: 'اختبار المسار المقترح مع مجموعة محدودة ومراجعة بشرية وخطة تراجع متفق عليها. تكاملات الإنتاج تُحدد في نطاق مستقل.',
      },
      {
        title: 'القياس واتخاذ القرار',
        description: 'مقارنة الزمن والأخطاء وملاحظات المستخدمين بالوضع الأساسي، ثم تقرير التحسين أو الإيقاف أو التخطيط للتنفيذ الإنتاجي.',
      },
    ],
  },
};

export default function HowItWorks() {
  const { lang } = useLanguage();
  const copy = STEPS_DATA[lang];
  const locale = lang === 'ar' ? 'ar-SA' : 'en-US';

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader id="how-title" label={copy.eyebrow} title={`${copy.title} ${copy.highlight}`} description={copy.description} />

        {/* A real sequence, so the stages are numbered and joined by the routing line. */}
        <ol className="relative mt-16 grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute inset-x-6 top-6 hidden border-t-2 border-dashed border-rule lg:block" />
          {copy.items.map((step, index) => {
            const Icon = STEP_ICONS[index].icon;
            return (
              <li key={step.title} className="relative flex gap-5 lg:block">
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-pine bg-paper font-kufi text-lg font-bold text-pine">
                  {(index + 1).toLocaleString(locale)}
                </span>
                <div className="lg:mt-7">
                  <h3 className="flex items-center gap-2 text-lg font-semibold leading-8 text-ink">
                    <Icon className="h-4 w-4 text-stamp" strokeWidth={1.8} aria-hidden="true" />
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-7 text-muted">{step.description}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-lg border border-rule bg-sheet p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-kufi text-lg font-semibold text-ink">{copy.cta}</p>
          <a href="#contact" className="rounded-md bg-pine px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-pine-deep">
            {lang === 'ar' ? 'ابدأ بالنموذج' : 'Open the form'}
          </a>
        </div>
      </div>
    </section>
  );
}
