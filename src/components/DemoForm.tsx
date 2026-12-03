import { useState, type CSSProperties, type FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  AlertCircle,
  Building2,
  Landmark,
} from 'lucide-react';
import { useLanguage } from '@/i18n';

type SubmitState = 'idle' | 'loading' | 'success' | 'error';

// Supabase publishable keys are intentionally safe for public browser clients.
// Environment variables can override these defaults for forks and staging projects.
const DEFAULT_SUPABASE_URL = 'https://inzsgzqrkzahybzzxzqa.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ISJXNrHlbkMYY3R4upaGBw_exADD978';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? DEFAULT_SUPABASE_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ??
  import.meta.env.VITE_SUPABASE_ANON_KEY ??
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;
let supabaseClientPromise: Promise<import('@supabase/supabase-js').SupabaseClient | null> | null = null;

function getSupabaseClient() {
  if (!supabaseUrl || !supabaseKey) return Promise.resolve(null);

  supabaseClientPromise ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(supabaseUrl, supabaseKey),
  );

  return supabaseClientPromise;
}

const TEAM_SIZES = [
  '1–50 employees',
  '51–200 employees',
  '201–1,000 employees',
  '1,000+ employees',
];

export default function DemoForm() {
  const [state, setState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [orgType, setOrgType] = useState<'corporate' | 'government'>('corporate');
  const { lang } = useLanguage();
  const t = lang === 'ar' ? {
    eyebrow: 'شاركنا حالة استخدام', title: 'حوّل فكرتك إلى', highlight: 'نموذج قابل للاختبار.', description: 'كيان حالياً نموذج منتج تجريبي. شاركنا العملية التي تريد تحسينها لنقيّم ملاءمتها لتجربة أولية محدودة وواضحة النطاق.', organizationType: 'نوع الجهة', corporate: 'شركة', government: 'جهة حكومية', fullName: 'الاسم الكامل', workEmail: 'البريد الإلكتروني للعمل', organization: 'اسم الجهة', teamSize: 'حجم الفريق', select: 'اختر النطاق', message: 'صف حالة الاستخدام', messagePlaceholder: 'ما العملية المكتبية التي تريد تبسيطها أو أتمتتها؟', submit: 'إرسال حالة الاستخدام', submitting: 'جارٍ الإرسال...', required: 'مطلوب', success: 'تم تسجيل طلبك', successText: 'شكراً لك. وصلتنا حالة الاستخدام بنجاح وسنراجع مدى ملاءمتها لتجربة أولية.', another: 'إرسال طلب آخر', consent: 'بإرسال النموذج، توافق على استخدام بياناتك للتواصل معك بخصوص طلبك فقط.', errorRequired: 'يرجى تعبئة جميع الحقول المطلوبة.', errorSubmit: 'تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.', errorUnavailable: 'خدمة استقبال الطلبات غير مهيأة حالياً. يرجى المحاولة لاحقاً.', sizes: ['1 إلى 50 موظفاً', '51 إلى 200 موظف', '201 إلى 1,000 موظف', 'أكثر من 1,000 موظف'], namePlaceholder: 'الاسم الكامل', orgPlaceholder: 'اسم الشركة أو الجهة'
  } : { eyebrow: 'Share a use case', title: 'Turn your idea into a', highlight: 'testable prototype.', description: 'Kayan is currently a product concept. Share the workflow you want to improve so we can assess it for a focused pilot.', organizationType: 'Organization type', corporate: 'Corporate', government: 'Government', fullName: 'Full name', workEmail: 'Work email', organization: 'Organization', teamSize: 'Team size', select: 'Select range', message: 'Describe the use case', messagePlaceholder: 'Which back-office workflow would you like to simplify or automate?', submit: 'Submit use case', submitting: 'Submitting...', required: 'required', success: 'Request recorded', successText: 'Thank you. Your use case was delivered successfully and will be reviewed for pilot fit.', another: 'Submit another request', consent: 'By submitting, you agree that your information may be used only to contact you about this request.', errorRequired: 'Please fill in all required fields.', errorSubmit: 'The request could not be sent. Please try again.', errorUnavailable: 'Request intake is not configured yet. Please try again later.', sizes: TEAM_SIZES, namePlaceholder: 'Full name', orgPlaceholder: 'Company or entity name' };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('loading');
    setErrorMsg('');

    const formData = new FormData(e.currentTarget);
    const payload = {
      full_name: (formData.get('full_name') as string)?.trim(),
      work_email: (formData.get('work_email') as string)?.trim(),
      organization: (formData.get('organization') as string)?.trim(),
      organization_type: orgType,
      team_size: formData.get('team_size') as string,
      message: (formData.get('message') as string)?.trim() || null,
    };

    if (!payload.full_name || !payload.work_email || !payload.organization || !payload.team_size) {
      setState('error');
      setErrorMsg(t.errorRequired);
      return;
    }

    try {
      const supabase = await getSupabaseClient();
      if (!supabase) {
        setState('error');
        setErrorMsg(t.errorUnavailable);
        return;
      }

      const { error } = await supabase.from('demo_requests').insert(payload);

      if (error) {
        setState('error');
        setErrorMsg(t.errorSubmit);
        return;
      }

      setState('success');
    } catch (error) {
      console.error('Use-case request submission failed', error);
      setState('error');
      setErrorMsg(t.errorSubmit);
    }
  };

  const fieldClass =
    'w-full rounded-md border border-rule bg-sheet px-4 py-3 text-ink placeholder:text-muted/70 transition-colors hover:border-muted focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/15';
  const orgOptions = [
    { id: 'corporate' as const, label: t.corporate, Icon: Building2 },
    { id: 'government' as const, label: t.government, Icon: Landmark },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-medium text-stamp">{t.eyebrow}</p>
          <h2 id="contact-title" className="mt-3 text-[1.85rem] font-bold leading-[1.45] text-ink sm:text-[2.4rem]">
            {t.title} {t.highlight}
          </h2>
          <p className="mt-5 max-w-md text-base leading-8 text-muted">{t.description}</p>
        </div>

        <div className="rounded-lg border border-rule bg-sheet shadow-sheet">
          {state === 'success' ? (
            <div className="flex flex-col items-center gap-6 px-6 py-16 text-center sm:px-10">
              <span
                className="stamp-land flex h-28 w-28 items-center justify-center rounded-full border-[3px] border-stamp text-stamp"
                style={{ '--tilt': '-8deg' } as CSSProperties}
              >
                <span className="flex h-[5.6rem] w-[5.6rem] flex-col items-center justify-center rounded-full border border-dashed border-stamp/70">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  <span className="mt-1 text-xs font-semibold">{lang === 'ar' ? 'تم الاستلام' : 'Received'}</span>
                </span>
              </span>
              <div role="status" className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-ink">{t.success}</h3>
                <p className="max-w-md text-muted">{t.successText}</p>
              </div>
              <button
                type="button"
                onClick={() => setState('idle')}
                className="rounded-md text-sm font-medium text-pine underline decoration-pine/30 underline-offset-4 hover:decoration-pine"
              >
                {t.another}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-6 sm:p-10" aria-busy={state === 'loading'}>
              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-sm font-medium text-ink">{t.organizationType}</legend>
                <div className="grid grid-cols-2 gap-3">
                  {orgOptions.map(({ id, label, Icon }) => {
                    const active = orgType === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setOrgType(id)}
                        className={`flex items-center gap-3 rounded-md border px-4 py-3.5 text-sm font-medium transition-colors ${
                          active ? 'border-pine bg-pine-wash text-pine-deep' : 'border-rule text-muted hover:border-muted hover:text-ink'
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="full_name" className="text-sm font-medium text-ink">
                    {t.fullName} <span className="text-stamp" aria-hidden="true">*</span>
                  </label>
                  <input id="full_name" name="full_name" type="text" required placeholder={t.namePlaceholder} autoComplete="name" maxLength={120} className={fieldClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="work_email" className="text-sm font-medium text-ink">
                    {t.workEmail} <span className="text-stamp" aria-hidden="true">*</span>
                  </label>
                  <input id="work_email" name="work_email" type="email" dir="ltr" required placeholder="name@company.sa" autoComplete="email" maxLength={254} className={`${fieldClass} text-start rtl:text-right`} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="organization" className="text-sm font-medium text-ink">
                    {t.organization} <span className="text-stamp" aria-hidden="true">*</span>
                  </label>
                  <input id="organization" name="organization" type="text" required placeholder={t.orgPlaceholder} autoComplete="organization" maxLength={160} className={fieldClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="team_size" className="text-sm font-medium text-ink">
                    {t.teamSize} <span className="text-stamp" aria-hidden="true">*</span>
                  </label>
                  <select id="team_size" name="team_size" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>
                      {t.select}
                    </option>
                    {t.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-ink">
                  {t.message}
                </label>
                <textarea id="message" name="message" rows={4} placeholder={t.messagePlaceholder} maxLength={2000} className={`${fieldClass} resize-none`} />
              </div>

              {state === 'error' && (
                <div role="alert" className="rise-in flex items-center gap-3 rounded-md border border-red-700/25 bg-red-50 px-4 py-3">
                  <AlertCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                  <p className="text-sm text-red-800">{errorMsg}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={state === 'loading'}
                className="mt-1 flex items-center justify-center gap-2 rounded-md bg-pine px-8 py-3.5 font-medium text-white transition-colors hover:bg-pine-deep active:translate-y-px disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                    {t.submitting}
                  </>
                ) : (
                  t.submit
                )}
              </button>
              <p className="text-xs leading-6 text-muted">{t.consent}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
