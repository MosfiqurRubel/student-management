'use client';
import { Users, UserCheck, BarChart3, CalendarCheck, BookOpen, GraduationCap, TrendingUp } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import StudentTable from '@/components/students/StudentTable';
import { students } from '@/lib/mock-data';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

const recentActivity = [
  { text: 'Nadia Akter enrolled in Machine Learning', time: '2m ago', type: 'active' },
  { text: 'Midterm results published for CSE-301', time: '1h ago', type: 'completed' },
  { text: 'Karim Islam marked absent (BBA-102)', time: '3h ago', type: 'absent' },
  { text: 'New certificate issued to Rafi Hossain', time: '5h ago', type: 'issued' },
  { text: 'Mahfuz Rahman status changed to Inactive', time: '1d ago', type: 'inactive' },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Dashboard" subtitle="Welcome back, Admin Rahman" />
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Students" value={248} change="+12 this month" trend="up" accent="bg-blue-50" icon={<Users size={16} className="text-blue-600"/>} />
          <StatCard label="Active Students" value={214} change="86.3% of total" trend="neutral" accent="bg-green-50" icon={<UserCheck size={16} className="text-green-600"/>} />
          <StatCard label="Average GPA" value="3.42" change="+0.1 from last term" trend="up" accent="bg-purple-50" icon={<BarChart3 size={16} className="text-purple-600"/>} />
          <StatCard label="Attendance Rate" value="91%" change="-2% this week" trend="down" accent="bg-amber-50" icon={<CalendarCheck size={16} className="text-amber-600"/>} />
        </div>

        {/* Quick stats row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Students by Department</p>
            <div className="space-y-2.5">
              {[{d:'CSE',n:98,c:'bg-blue-500'},{d:'EEE',n:76,c:'bg-teal-500'},{d:'BBA',n:62,c:'bg-amber-500'},{d:'Civil',n:44,c:'bg-purple-500'},{d:'ME',n:38,c:'bg-pink-500'}].map(({d,n,c})=>(
                <div key={d} className="flex items-center gap-2.5">
                  <span className="text-xs text-gray-500 w-10">{d}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${c}`} style={{width:`${Math.round((n/100)*100)}%`}}/>
                  </div>
                  <span className="text-xs font-semibold text-gray-700 w-6 text-right">{n}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">GPA Distribution</p>
            <div className="space-y-2.5">
              {[{r:'3.5 – 4.0',n:82,c:'bg-green-500'},{r:'3.0 – 3.5',n:95,c:'bg-blue-500'},{r:'2.5 – 3.0',n:48,c:'bg-amber-500'},{r:'Below 2.5',n:23,c:'bg-red-400'}].map(({r,n,c})=>(
                <div key={r} className="flex items-center gap-2.5">
                  <span className="text-[11px] text-gray-500 w-20 shrink-0">{r}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${c}`} style={{width:`${Math.round((n/100)*100)}%`}}/>
                  </div>
                  <span className="text-xs font-semibold text-gray-700 w-6 text-right">{n}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Recent Activity</p>
            <div className="space-y-2.5">
              {recentActivity.map((a,i)=>(
                <div key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"/>
                  <div>
                    <p className="text-xs text-gray-700 leading-snug">{a.text}</p>
                    <p className="text-[10px] text-gray-400">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Table */}
        <StudentTable students={students} />
      </div>
    </div>
  );
}
