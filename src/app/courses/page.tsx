'use client';
import { BookOpen, Users, Plus, Pencil, Trash2, Eye } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { courses } from '@/lib/mock-data';

export default function CoursesPage() {
  const active = courses.filter(c=>c.status==='Active').length;
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Courses" subtitle={`${courses.length} courses listed`}
        actions={<button className="flex items-center gap-1.5 text-sm px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"><Plus size={14}/>Add Course</button>} />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Courses" value={courses.length} accent="bg-blue-50" icon={<BookOpen size={16} className="text-blue-600"/>} />
          <StatCard label="Active Courses" value={active} trend="up" accent="bg-green-50" icon={<BookOpen size={16} className="text-green-600"/>} />
          <StatCard label="Total Enrolled" value={courses.reduce((a,c)=>a+c.enrolled,0)} accent="bg-purple-50" icon={<Users size={16} className="text-purple-600"/>} />
        </div>
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
            <p className="text-sm font-medium text-gray-800">All Courses</p>
          </div>
          <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
            <colgroup>
              <col style={{width:'80px'}}/><col style={{width:'220px'}}/><col style={{width:'80px'}}/>
              <col style={{width:'170px'}}/><col style={{width:'150px'}}/><col style={{width:'120px'}}/><col style={{width:'90px'}}/>
            </colgroup>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Code','Title','Dept.','Instructor','Schedule','Enrolled','Status'].map(h=>(
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courses.map((c,i)=>(
                <tr key={c.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===courses.length-1?'border-b-0':''}`}>
                  <td className="px-4 py-3 text-xs font-mono font-semibold text-blue-700">{c.code}</td>
                  <td className="px-4 py-3"><p className="text-sm font-medium text-gray-800 truncate">{c.title}</p><p className="text-[10px] text-gray-400">{c.credits} credits</p></td>
                  <td className="px-4 py-3 text-xs text-gray-500">{c.department}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2"><Avatar name={c.instructor} size="sm"/><span className="text-xs text-gray-700 truncate">{c.instructor}</span></div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 truncate">{c.schedule}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{width:`${Math.round((c.enrolled/c.capacity)*100)}%`}}/>
                      </div>
                      <span className="text-xs text-gray-600 shrink-0">{c.enrolled}/{c.capacity}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge label={c.status} variant={c.status.toLowerCase() as any} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
