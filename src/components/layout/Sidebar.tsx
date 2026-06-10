'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, BookOpen, CalendarCheck,
  BarChart3, ClipboardList, Award, Building2,
  Settings, GraduationCap, ChevronRight, LogOut,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Students', href: '/students', icon: Users, badge: 248 },
  { label: 'Courses', href: '/courses', icon: BookOpen },
  { label: 'Attendance', href: '/attendance', icon: CalendarCheck },
  { label: 'Results', href: '/results', icon: BarChart3 },
  { label: 'Exams', href: '/exams', icon: ClipboardList },
  { label: 'Certificates', href: '/certificates', icon: Award },
  { label: 'Departments', href: '/departments', icon: Building2 },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`flex flex-col bg-white border-r border-gray-100 transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'} min-h-screen shrink-0`}>
      <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100">
        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0">
          <GraduationCap size={16} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">EduManage</p>
            <p className="text-[10px] text-gray-400">Student Portal</p>
          </div>
        )}
        <button onClick={() => setCollapsed(!collapsed)} className="ml-auto p-1 rounded-md hover:bg-gray-100 text-gray-400 transition-colors">
          <ChevronRight size={14} className={`transition-transform duration-300 ${collapsed ? '' : 'rotate-180'}`} />
        </button>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5">
        {!collapsed && <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 pb-1 pt-1">Main Menu</p>}
        {navItems.map(({ label, href, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + '/');
          return (
            <Link key={href} href={href}>
              <span className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all duration-150 group cursor-pointer ${active ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}`}>
                <Icon size={16} className={active ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'} />
                {!collapsed && (
                  <>
                    <span className="flex-1 truncate">{label}</span>
                    {badge && <span className="text-[10px] font-semibold bg-blue-600 text-white px-1.5 py-0.5 rounded-full">{badge}</span>}
                  </>
                )}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 p-3">
        <div className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-gray-50 cursor-pointer group">
          <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-[10px] font-semibold text-blue-700 shrink-0">AR</div>
          {!collapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-gray-800 truncate">Admin Rahman</p>
                <p className="text-[10px] text-gray-400">Administrator</p>
              </div>
              <LogOut size={14} className="text-gray-300 group-hover:text-gray-500 transition-colors" />
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
