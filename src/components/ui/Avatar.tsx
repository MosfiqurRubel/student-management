const colors = ['bg-blue-100 text-blue-700','bg-green-100 text-green-700','bg-amber-100 text-amber-700',
  'bg-pink-100 text-pink-700','bg-purple-100 text-purple-700','bg-teal-100 text-teal-700','bg-red-100 text-red-700'];
export default function Avatar({ name, size='sm' }: { name: string; size?: 'sm'|'md'|'lg' }) {
  const initials = name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  const col = colors[name.charCodeAt(0) % colors.length];
  const sz = size==='sm'?'w-7 h-7 text-[10px]':size==='md'?'w-9 h-9 text-xs':'w-12 h-12 text-sm';
  return <div className={`${sz} rounded-full ${col} flex items-center justify-center font-semibold shrink-0`}>{initials}</div>;
}
