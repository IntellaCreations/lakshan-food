const I = ({ children, className = "size-5" }: { children: React.ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
    {children}
  </svg>
);
type P = { className?: string };

export const HomeIcon = (p: P) => <I {...p}><path d="M3 11l9-8 9 8M5.5 9.5V20h13V9.5" /></I>;
export const PackIcon = (p: P) => <I {...p}><path d="M5 3l2 1.5L9.5 3 12 4.5 14.5 3 17 4.5 19 3v18l-2-1.5L14.5 21 12 19.5 9.5 21 7 19.5 5 21z" /><circle cx="12" cy="12" r="3" /></I>;
export const ChatIcon = (p: P) => <I {...p}><path d="M4 4h16v12H10l-5 4v-4H4z" /></I>;
export const ListIcon = (p: P) => <I {...p}><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" /></I>;
export const PlusIcon = (p: P) => <I {...p}><path d="M12 5v14M5 12h14" /></I>;
export const MinusIcon = (p: P) => <I {...p}><path d="M5 12h14" /></I>;
export const CheckIcon = (p: P) => <I {...p}><path d="M4 12.5l5.5 5.5L20 6.5" /></I>;
export const PhoneIcon = (p: P) => <I {...p}><path d="M5 3h4l2 5-2.5 2a13 13 0 005.5 5.5l2-2.5 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z" /></I>;
export const MailIcon = (p: P) => <I {...p}><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></I>;
export const CloseIcon = (p: P) => <I {...p}><path d="M6 6l12 12M18 6L6 18" /></I>;
export const GridIcon = (p: P) => <I {...p}><path d="M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z" /></I>;
