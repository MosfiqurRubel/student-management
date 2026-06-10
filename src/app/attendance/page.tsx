'use client';
import { CalendarCheck, UserCheck, UserX, Clock } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { attendanceRecords } from '@/lib/mock-data';

export default function AttendancePage() {
  const present = attendanceRecords.filter(a=>a.status==='Present').length;
  const absent = attendanceRecords.filter(a=>a.status==='Absent').length;
  const late = attendanceRecords.filter(a=>a.status==='Late').length;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Attendance" subtitle="Today — March 10, 2024" />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Records" value={attendanceRecords.length} accent="bg-blue-50" icon={<CalendarCheck size={16} className="text-blue-600"/>} />
          <StatCard label="Present" value={present} trend="up" accent="bg-green-50" icon={<UserCheck size={16} className="text-green-600"/>} />
          <StatCard label="Absent" value={absent} trend="down" accent="bg-red-50" icon={<UserX size={16} className="text-red-500"/>} />
          <StatCard label="Late" value={late} trend="neutral" accent="bg-amber-50" icon={<Clock size={16} className="text-amber-600"/>} />
        </div>

        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100">
            <p className="text-sm font-medium text-gray-800">Attendance Records</p>
          </div>
          <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
            <colgroup>
              <col style={{width:'200px'}}/><col style={{width:'220px'}}/><col style={{width:'110px'}}/><col style={{width:'100px'}}/>
            </colgroup>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Student','Course','Date','Status'].map(h=>(
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-5 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {attendanceRecords.map((r,i)=>(
                <tr key={r.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===attendanceRecords.length-1?'border-b-0':''}`}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={r.studentName} />
                      <span className="text-sm font-medium text-gray-800 truncate">{r.studentName}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs text-gray-600 truncate">{r.courseName}</td>
                  <td className="px-5 py-3 text-xs text-gray-500">{r.date}</td>
                  <td className="px-5 py-3"><Badge label={r.status} variant={r.status.toLowerCase() as any} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
