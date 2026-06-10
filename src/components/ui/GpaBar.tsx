function color(g:number){return g>=3.7?'bg-green-500':g>=3.0?'bg-blue-500':g>=2.0?'bg-amber-500':'bg-red-500';}
function textColor(g:number){return g>=3.7?'text-green-700':g>=3.0?'text-blue-700':g>=2.0?'text-amber-700':'text-red-600';}
export default function GpaBar({ value, max=4.0 }: { value:number; max?:number }) {
  return (
    <div className="flex items-center gap-2 min-w-25">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color(value)}`} style={{width:`${Math.round((value/max)*100)}%`}} />
      </div>
      <span className={`text-xs font-semibold min-w-7 text-right ${textColor(value)}`}>{value.toFixed(1)}</span>
    </div>
  );
}
