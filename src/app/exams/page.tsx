'use client';
import { ClipboardList, Plus } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Badge from '@/components/ui/Badge';
import { exams } from '@/lib/mock-data';

const typeColor: Record<string,string> = {
  Midterm:'bg-blue-50 text-blue-700', Final:'bg-purple-50 text-purple-700',
  Quiz:'bg-teal-50 text-teal-700', Assignment:'bg-amber-50 text-amber-700'
};

export default function ExamsPage() {
  const upcoming = exams.filter(e=>e.status==='Upcoming').length;
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Exams" subtitle="Schedule & management"
        actions={<button className="flex items-center gap-1.5 text-sm px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"><Plus size={14}/>Schedule Exam</button>} />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Exams" value={exams.length} accent="bg-blue-50" icon={<ClipboardList size={16} className="text-blue-600"/>} />
          <StatCard label="Upcoming" value={upcoming} trend="neutral" accent="bg-purple-50" icon={<ClipboardList size={16} className="text-purple-600"/>} />
          <StatCard label="Completed" value={exams.filter(e=>e.status==='Completed').length} trend="up" accent="bg-green-50" icon={<ClipboardList size={16} className="text-green-600"/>} />
        </div>
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100"><p className="text-sm font-medium text-gray-800">All Scheduled Exams</p></div>
          <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
            <colgroup>
              <col style={{width:'190px'}}/><col style={{width:'90px'}}/><col style={{width:'200px'}}/>
              <col style={{width:'100px'}}/><col style={{width:'90px'}}/><col style={{width:'90px'}}/>
              <col style={{width:'80px'}}/><col style={{width:'95px'}}/>
            </colgroup>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Title','Code','Course','Date','Time','Room','Type','Status'].map(h=>(
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {exams.map((e,i)=>(
                <tr key={e.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===exams.length-1?'border-b-0':''}`}>
                  <td className="px-4 py-3 text-sm font-medium text-gray-800 truncate">{e.title}</td>
                  <td className="px-4 py-3 text-xs font-mono text-blue-700">{e.courseCode}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 truncate">{e.courseName}</td>
                  <td className="px-4 py-3 text-xs text-gray-700">{e.date}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{e.time}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{e.room}</td>
                  <td className="px-4 py-3"><span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${typeColor[e.type]}`}>{e.type}</span></td>
                  <td className="px-4 py-3"><Badge label={e.status} variant={e.status.toLowerCase() as any} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
