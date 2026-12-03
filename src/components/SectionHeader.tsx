export default function SectionHeader({
  id,
  label,
  title,
  description,
  tone = 'light',
}: {
  id: string;
  label: string;
  title: string;
  description: string;
  tone?: 'light' | 'dark';
}) {
  const dark = tone === 'dark';
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
      <div>
        <p className={`text-sm font-medium ${dark ? 'text-[#B9A9FF]' : 'text-stamp'}`}>{label}</p>
        <h2
          id={id}
          className={`mt-3 text-[1.85rem] font-bold leading-[1.45] sm:text-[2.4rem] ${dark ? 'text-white' : 'text-ink'}`}
        >
          {title}
        </h2>
      </div>
      <p className={`max-w-xl text-base leading-8 ${dark ? 'text-white/75' : 'text-muted'}`}>{description}</p>
    </div>
  );
}
