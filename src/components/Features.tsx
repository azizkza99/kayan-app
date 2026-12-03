import {
  Bot,
  Languages,
  ShieldCheck,
  Brain,
  FileText,
  Gauge,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/i18n';
import SectionHeader from './SectionHeader';

interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FEATURES_DATA: Record<'en' | 'ar', {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  items: FeatureItem[];
}> = {
  en: {
    eyebrow: 'Concept capabilities',
    title: 'A practical blueprint for',
    highlight: 'better operational workflows.',
    description: 'The current prototype illustrates six product directions. Production capabilities would be validated and scoped with each pilot.',
    items: [
      {
        icon: Bot,
        title: 'Workflow Mapping',
        description: 'Identify repetitive steps, owners, inputs, and approval points before deciding what should be automated.',
      },
      {
        icon: Languages,
        title: 'Arabic & English Experience',
        description: 'A bilingual interface designed for Arabic-first teams, with clear right-to-left and left-to-right navigation.',
      },
      {
        icon: ShieldCheck,
        title: 'Privacy-Aware Architecture',
        description: 'Start with data classification, minimum-access rules, and deployment requirements before connecting operational information.',
      },
      {
        icon: Brain,
        title: 'Decision-Support Concepts',
        description: 'Prototype summaries and review queues that keep decision ownership with authorized people.',
      },
      {
        icon: FileText,
        title: 'Document Workflow Design',
        description: 'Explore how documents could be classified, reviewed, and routed with explicit human checkpoints.',
      },
      {
        icon: Gauge,
        title: 'Measurable Pilot Outcomes',
        description: 'Define baseline time, error rate, and review quality so a pilot can be evaluated with evidence.',
      },
    ]
  },
  ar: {
    eyebrow: 'إمكانات التصور',
    title: 'مخطط عملي لبناء',
    highlight: 'مسارات تشغيلية أفضل.',
    description: 'يوضح النموذج الحالي ستة اتجاهات محتملة للمنتج، وتُختبر قدرات الإنتاج وتُحدد وفق نطاق كل تجربة أولية.',
    items: [
      {
        icon: Bot,
        title: 'رسم مسار العمل',
        description: 'تحديد الخطوات المتكررة والمسؤولين والمدخلات ونقاط الاعتماد قبل تقرير ما يستحق الأتمتة.',
      },
      {
        icon: Languages,
        title: 'تجربة عربية وإنجليزية',
        description: 'واجهة ثنائية اللغة صُممت للفرق العربية أولاً، مع تنقل واضح في اتجاهي الكتابة.',
      },
      {
        icon: ShieldCheck,
        title: 'بنية تراعي الخصوصية',
        description: 'البدء بتصنيف البيانات، والحد الأدنى من الصلاحيات، ومتطلبات الاستضافة قبل ربط أي معلومات تشغيلية.',
      },
      {
        icon: Brain,
        title: 'تصورات لدعم القرار',
        description: 'نماذج أولية للملخصات وقوائم المراجعة مع إبقاء القرار لدى الأشخاص المخولين.',
      },
      {
        icon: FileText,
        title: 'تصميم دورة المستندات',
        description: 'استكشاف آلية تصنيف المستندات ومراجعتها وتوجيهها مع نقاط تحقق بشرية واضحة.',
      },
      {
        icon: Gauge,
        title: 'نتائج قابلة للقياس',
        description: 'تحديد الزمن الأساسي ونسبة الأخطاء وجودة المراجعة حتى تُقيّم التجربة بالأدلة.',
      },
    ]
  }
};

export default function Features() {
  const { lang } = useLanguage();
  const copy = FEATURES_DATA[lang];

  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="border-y border-rule bg-sheet py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          id="capabilities-title"
          label={copy.eyebrow}
          title={`${copy.title} ${copy.highlight}`}
          description={copy.description}
        />

        <ul className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title} className="group border-t border-rule py-8">
                <Icon className="h-6 w-6 text-pine transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold leading-8 text-ink">{feature.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-7 text-muted">{feature.description}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
