import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '@/i18n';
import BrandMark from './BrandMark';

const SHEET = {
  ar: {
    title: 'طلب صرف مستلزمات مكتبية',
    tag: 'مثال توضيحي',
    fields: [
      ['الجهة الطالبة', 'إدارة الموارد البشرية'],
      ['نوع الطلب', 'مستلزمات مكتبية'],
      ['الأولوية', 'عادية'],
    ],
    routing: 'مسار المعاملة',
    steps: [
      { name: 'استلام الطلب', by: 'النظام', stamp: 'مستلم' },
      { name: 'تدقيق البيانات', by: 'موظف المشتريات', stamp: 'مدقّق' },
      { name: 'اعتماد المدير', by: 'المدير المباشر', stamp: 'معتمد' },
      { name: 'أرشفة وإشعار', by: 'النظام', stamp: 'مؤرشف' },
    ],
    routingNow: 'قيد التوجيه',
    complete: 'اكتملت المعاملة',
    replay: 'أعد العرض',
  },
  en: {
    title: 'Office supplies request',
    tag: 'Illustrative example',
    fields: [
      ['Requested by', 'Human resources'],
      ['Request type', 'Office supplies'],
      ['Priority', 'Normal'],
    ],
    routing: 'Routing',
    steps: [
      { name: 'Request received', by: 'System', stamp: 'Received' },
      { name: 'Details checked', by: 'Procurement officer', stamp: 'Checked' },
      { name: 'Manager approval', by: 'Line manager', stamp: 'Approved' },
      { name: 'Filed and notified', by: 'System', stamp: 'Filed' },
    ],
    routingNow: 'Routing',
    complete: 'Transaction complete',
    replay: 'Replay',
  },
} as const;

const TILTS = ['-9deg', '6deg', '-4deg', '10deg'];
const STEP_MS = 950;

function reducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

function Stamp({ label, tilt }: { label: string; tilt: string }) {
  return (
    <span
      className="stamp-land flex h-14 w-14 items-center justify-center rounded-full border-[2.5px] border-stamp text-center text-stamp"
      style={{ '--tilt': tilt } as CSSProperties}
    >
      <span className="flex h-[2.85rem] w-[2.85rem] items-center justify-center rounded-full border border-dashed border-stamp/70 px-1 bg-stamp-wash/60 text-[0.66rem] font-bold leading-tight">
        {label}
      </span>
    </span>
  );
}

export default function TransactionSheet() {
  const { lang } = useLanguage();
  const copy = SHEET[lang];
  const total = copy.steps.length;
  const [stamped, setStamped] = useState(() => (reducedMotion() ? total : 0));
  const timer = useRef<number>();

  const play = useCallback(() => {
    window.clearInterval(timer.current);
    if (reducedMotion()) {
      setStamped(total);
      return;
    }
    setStamped(0);
    timer.current = window.setInterval(() => {
      setStamped((current) => {
        if (current + 1 >= total) window.clearInterval(timer.current);
        return Math.min(current + 1, total);
      });
    }, STEP_MS);
  }, [total]);

  useEffect(() => {
    const start = window.setTimeout(play, 600);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(timer.current);
    };
  }, [play]);

  const done = stamped >= total;

  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      {/* The page underneath gives the sheet a physical stack. */}
      <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2deg] rounded-lg border border-rule bg-sheet/70" />
      <figure className="relative rounded-lg border border-rule bg-sheet shadow-sheet lg:-rotate-1">
        <figcaption className="flex items-start justify-between gap-4 border-b border-rule px-6 py-5">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8" />
            <div>
              <p className="font-kufi text-[0.95rem] font-semibold leading-snug text-ink">{copy.title}</p>
              <p className="text-xs text-muted">{copy.tag}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={play}
            disabled={!done}
            className="flex shrink-0 items-center gap-1.5 rounded-md border border-rule px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-pine hover:text-pine disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {copy.replay}
          </button>
        </figcaption>

        <dl className="grid gap-x-6 gap-y-2 border-b border-dashed border-rule px-6 py-4 text-sm sm:grid-cols-3">
          {copy.fields.map(([key, value]) => (
            <div key={key} className="py-1">
              <dt className="text-xs text-muted">{key}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="px-6 pb-6 pt-5">
          <p className="text-xs font-medium text-muted">{copy.routing}</p>
          <ol className="mt-2 divide-y divide-rule border-y border-rule">
            {copy.steps.map((step, index) => {
              const isStamped = index < stamped;
              return (
                <li key={step.name} className="flex min-h-[4.5rem] items-center justify-between gap-4 py-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300 ${
                        isStamped ? 'bg-pine text-white' : 'bg-paper text-muted'
                      }`}
                    >
                      {(index + 1).toLocaleString(lang === 'ar' ? 'ar-SA' : 'en-US')}
                    </span>
                    <div>
                      <p className={`text-sm font-medium transition-colors ${isStamped ? 'text-ink' : 'text-muted'}`}>{step.name}</p>
                      <p className="text-xs text-muted">{step.by}</p>
                    </div>
                  </div>
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-dashed border-rule">
                    {isStamped ? <Stamp label={step.stamp} tilt={TILTS[index % TILTS.length]} /> : null}
                  </span>
                </li>
              );
            })}
          </ol>
          <p role="status" className={`mt-4 flex items-center gap-2 text-sm font-medium ${done ? 'text-pine' : 'text-muted'}`}>
            <span className={`h-2 w-2 rounded-full ${done ? 'bg-pine' : 'bg-stamp'}`} aria-hidden="true" />
            {done ? copy.complete : copy.routingNow}
          </p>
        </div>
      </figure>
    </div>
  );
}
