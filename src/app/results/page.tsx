'use client';
import { BarChart3 } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Avatar from '@/components/ui/Avatar';
import { examResults } from '@/lib/mock-data';

function gradeColor(g:string){
  if(g==='A+'||g==='A') return 'text-green-700 bg-green-50';
  if(g==='B+'||g==='B') return 'text-blue-700 bg-blue-50';
  if(g==='C+'||g==='C') return 'text-amber-700 bg-amber-50';
  return 'text-red-600 bg-red-50';
}

export default function ResultsPage() {
  const avg = (examResults.reduce((a,r)=>a+r.total,0)/examResults.length).toFixed(1);
  const aPlus = examResults.filter(r=>r.grade==='A+').length;
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Results" subtitle="Spring Semester 2024" />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Results" value={examResults.length} accent="bg-blue-50" icon={<BarChart3 size={16} className="text-blue-600"/>} />
          <StatCard label="Average Score" value={`${avg}/100`} trend="up" accent="bg-green-50" icon={<BarChart3 size={16} className="text-green-600"/>} />
          <StatCard label="A+ Grades" value={aPlus} trend="up" accent="bg-purple-50" icon={<BarChart3 size={16} className="text-purple-600"/>} />
        </div>
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-800">Exam Results — Spring 2024</p>
          </div>
          <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
            <colgroup>
              <col style={{width:'190px'}}/><col style={{width:'100px'}}/><col style={{width:'200px'}}/>
              <col style={{width:'85px'}}/><col style={{width:'75px'}}/><col style={{width:'100px'}}/><col style={{width:'75px'}}/><col style={{width:'65px'}}/>
            </colgroup>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Student','Code','Course','Midterm','Final','Assignment','Total','Grade'].map(h=>(
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {examResults.map((r,i)=>(
                <tr key={r.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===examResults.length-1?'border-b-0':''}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2"><Avatar name={r.studentName}/><span className="text-sm font-medium text-gray-800 truncate">{r.studentName}</span></div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-blue-700">{r.courseCode}</td>
                  <td className="px-4 py-3 text-xs text-gray-600 truncate">{r.courseName}</td>
                  <td className="px-4 py-3 text-xs text-gray-700">{r.midterm}/40</td>
                  <td className="px-4 py-3 text-xs text-gray-700">{r.final}/80</td>
                  <td className="px-4 py-3 text-xs text-gray-700">{r.assignment}/20</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{r.total}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${gradeColor(r.grade)}`}>{r.grade}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
