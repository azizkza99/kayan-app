import { ShieldCheck, Server, FileCheck, Lock, Eye, Scale } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/i18n';
import SectionHeader from './SectionHeader';

interface SecurityPointItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const SECURITY_DATA: Record<'en' | 'ar', {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  stats: [string, string, string];
  items: SecurityPointItem[];
}> = {
  en: {
    eyebrow: 'Trust by design',
    title: 'Clear principles,',
    highlight: 'honest boundaries.',
    description: 'This prototype demonstrates privacy-aware interface and database patterns; it is not a certified production platform. Hosting region, controls, integrations, and regulatory scope must be verified for each deployment.',
    stats: ['Database guard', 'Arabic-first', 'Current status'],
    items: [
      {
        icon: Server,
        title: 'Deployment Requirements First',
        description: 'Data residency and hosting constraints are documented and verified before any production architecture is selected.',
      },
      {
        icon: Lock,
        title: 'Least-Privilege Access',
        description: 'The request table uses row-level security, and the browser receives only a public client key—not an administrative secret.',
      },
      {
        icon: FileCheck,
        title: 'Evidence Before Claims',
        description: 'Performance, accuracy, and control claims should be measured during a scoped pilot before appearing in production messaging.',
      },
      {
        icon: Eye,
        title: 'Human Review Points',
        description: 'Proposed workflows keep exceptions and consequential decisions visible to authorized reviewers.',
      },
      {
        icon: Scale,
        title: 'Compliance Is Verified',
        description: 'NCA, PDPL, and sector requirements need formal review and evidence; this concept does not claim certification.',
      },
      {
        icon: ShieldCheck,
        title: 'Data Minimization',
        description: 'Collect only what a pilot needs, define retention explicitly, and keep sensitive production data out of early prototypes.',
      },
    ],
  },
  ar: {
    eyebrow: 'الثقة ضمن التصميم',
    title: 'مبادئ واضحة،',
    highlight: 'وحدود صريحة.',
    description: 'يعرض هذا النموذج أنماطاً تراعي الخصوصية في الواجهة وقاعدة البيانات، لكنه ليس منصة إنتاجية معتمدة. يجب التحقق من منطقة الاستضافة والضوابط والتكاملات والنطاق التنظيمي لكل تنفيذ.',
    stats: ['حماية قاعدة البيانات', 'العربية أولاً', 'الحالة الحالية'],
    items: [
      {
        icon: Server,
        title: 'متطلبات النشر أولاً',
        description: 'تُوثق قيود إقامة البيانات والاستضافة ويُتحقق منها قبل اختيار أي بنية إنتاجية.',
      },
      {
        icon: Lock,
        title: 'أقل صلاحية ممكنة',
        description: 'يستخدم جدول الطلبات سياسات أمان على مستوى الصف، ولا تصل للمتصفح أي مفاتيح إدارية سرية.',
      },
      {
        icon: FileCheck,
        title: 'الدليل قبل الادعاء',
        description: 'يجب قياس الأداء والدقة والضوابط في تجربة محددة النطاق قبل عرضها كوعود إنتاجية.',
      },
      {
        icon: Eye,
        title: 'نقاط مراجعة بشرية',
        description: 'تُبقي المسارات المقترحة الحالات الاستثنائية والقرارات المؤثرة ظاهرة للمراجعين المخولين.',
      },
      {
        icon: Scale,
        title: 'الامتثال يُثبت ولا يُفترض',
        description: 'تتطلب متطلبات NCA وPDPL والقطاعات مراجعة وأدلة رسمية؛ ولا يدعي هذا التصور الحصول على اعتماد.',
      },
      {
        icon: ShieldCheck,
        title: 'تقليل البيانات',
        description: 'جمع ما تحتاجه التجربة فقط، وتحديد الاحتفاظ بوضوح، وإبعاد البيانات الحساسة عن النماذج المبكرة.',
      },
    ],
  },
};

const STAT_VALUES = ['RLS', 'RTL', 'Pilot'];

export default function Security() {
  const { lang } = useLanguage();
  const copy = SECURITY_DATA[lang];

  return (
    <section id="security" aria-labelledby="security-title" className="bg-pine-night py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeader
          id="security-title"
          tone="dark"
          label={copy.eyebrow}
          title={`${copy.title} ${copy.highlight}`}
          description={copy.description}
        />

        <dl className="mt-12 grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 rtl:divide-x-reverse">
          {copy.stats.map((label, index) => (
            <div key={label} className="px-4 py-5 first:ps-0 sm:px-6">
              <dt className="text-xs text-white/65 sm:text-sm">{label}</dt>
              <dd className="mt-1 font-kufi text-xl font-semibold sm:text-2xl" lang="en">
                {STAT_VALUES[index]}
              </dd>
            </div>
          ))}
        </dl>

        <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((point) => {
            const Icon = point.icon;
            return (
              <li key={point.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#B9A9FF]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-7 text-white">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-white/70">{point.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
