export { ChevronDown, Plus, Search, Play, ArrowLeft, ArrowRight, MapPin, MessageCircle } from 'lucide-react';

/** lucide no incluye logos de marcas. */
export const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" />
  </svg>
);
