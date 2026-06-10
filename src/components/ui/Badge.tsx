type Variant = 'active'|'inactive'|'pending'|'completed'|'upcoming'|'ongoing'|'present'|'absent'|'late'|'issued'|'revoked'|'merit'|'achievement'|'participation'|'completion';
const styles: Record<Variant,string> = {
  active:'bg-green-50 text-green-700', inactive:'bg-gray-100 text-gray-500', pending:'bg-amber-50 text-amber-700',
  completed:'bg-blue-50 text-blue-700', upcoming:'bg-purple-50 text-purple-700', ongoing:'bg-teal-50 text-teal-700',
  present:'bg-green-50 text-green-700', absent:'bg-red-50 text-red-600', late:'bg-amber-50 text-amber-700',
  issued:'bg-green-50 text-green-700', revoked:'bg-red-50 text-red-600',
  merit:'bg-yellow-50 text-yellow-700', achievement:'bg-blue-50 text-blue-700',
  participation:'bg-purple-50 text-purple-700', completion:'bg-teal-50 text-teal-700',
};
export default function Badge({ label, variant }: { label: string; variant: Variant }) {
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${styles[variant]||'bg-gray-100 text-gray-500'}`}>{label}</span>;
}
