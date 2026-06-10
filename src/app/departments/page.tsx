'use client';
import { Building2, Plus } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { departments } from '@/lib/mock-data';

export default function DepartmentsPage() {
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Departments" subtitle="Academic structure"
        actions={<button className="flex items-center gap-1.5 text-sm px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"><Plus size={14}/>Add Department</button>} />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Departments" value={departments.length} accent="bg-blue-50" icon={<Building2 size={16} className="text-blue-600"/>} />
          <StatCard label="Total Students" value={departments.reduce((a,d)=>a+d.totalStudents,0)} trend="up" accent="bg-green-50" icon={<Building2 size={16} className="text-green-600"/>} />
          <StatCard label="Total Faculty" value={departments.reduce((a,d)=>a+d.totalFaculty,0)} accent="bg-purple-50" icon={<Building2 size={16} className="text-purple-600"/>} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          {departments.map(d=>(
            <div key={d.id} className="bg-white border border-gray-100 rounded-xl p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <span className="text-xs font-bold text-blue-700">{d.shortName}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{d.name}</p>
                    <p className="text-xs text-gray-400">Est. {d.established}</p>
                  </div>
                </div>
                <Badge label={d.status} variant={d.status.toLowerCase() as any} />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <Avatar name={d.head} size="sm" />
                <div><p className="text-xs font-medium text-gray-700">{d.head}</p><p className="text-[10px] text-gray-400">Department Head</p></div>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-50">
                {[['Students',d.totalStudents],['Courses',d.totalCourses],['Faculty',d.totalFaculty]].map(([l,v])=>(
                  <div key={l} className="text-center">
                    <p className="text-base font-semibold text-gray-900">{v}</p>
                    <p className="text-[11px] text-gray-400">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
