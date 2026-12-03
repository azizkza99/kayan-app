// A folded sheet with a round seal: Kayan routes paperwork to an approval.
export default function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#0B5D4B" />
      <path d="M11 8h10l5 5v15H11z" fill="#F3F5F2" />
      <path d="M21 8v5h5" fill="#CBD3CE" />
      <path d="M14 15h6M14 18.5h8" stroke="#0B5D4B" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="23" cy="24" r="5.2" fill="none" stroke="#5B3FD1" strokeWidth="1.8" />
      <path d="m20.8 24 1.5 1.5 2.9-3" fill="none" stroke="#5B3FD1" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
