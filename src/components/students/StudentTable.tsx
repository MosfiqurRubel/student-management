'use client';
import { useState } from 'react';
import { Eye, Pencil, Trash2, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { Student } from '@/types';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import GpaBar from '@/components/ui/GpaBar';

const DEPTS = ['All','CSE','EEE','BBA','Civil'];
const PAGE = 6;

export default function StudentTable({ students, onView, onEdit, onDelete }:
  { students: Student[]; onView?:(s:Student)=>void; onEdit?:(s:Student)=>void; onDelete?:(s:Student)=>void }) {
  const [dept, setDept] = useState('All');
  const [page, setPage] = useState(1);
  const filtered = dept==='All'?students:students.filter(s=>s.department===dept);
  const total = Math.ceil(filtered.length/PAGE);
  const rows = filtered.slice((page-1)*PAGE, page*PAGE);

  return (
    <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100">
        <p className="text-sm font-medium text-gray-800">All Students</p>
        <div className="flex items-center gap-1.5">
          <Filter size={13} className="text-gray-400" />
          {DEPTS.map(d=>(
            <button key={d} onClick={()=>{setDept(d);setPage(1);}}
              className={`text-xs px-2.5 py-1 rounded-full border transition-all ${dept===d?'border-blue-200 bg-blue-50 text-blue-700 font-medium':'border-gray-100 text-gray-500 hover:bg-gray-50'}`}>
              {d}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
          <colgroup>
            <col style={{width:'210px'}}/><col style={{width:'75px'}}/><col style={{width:'65px'}}/>
            <col style={{width:'90px'}}/><col style={{width:'130px'}}/><col style={{width:'80px'}}/><col style={{width:'90px'}}/>
          </colgroup>
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['Student','Dept.','Year','Status','GPA','Attend.','Actions'].map(h=>(
                <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-4 py-2.5">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((s,i)=>(
              <tr key={s.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===rows.length-1?'border-b-0':''}`}>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={`${s.firstName} ${s.lastName}`} />
                    <div><p className="text-sm font-medium text-gray-800">{s.firstName} {s.lastName}</p><p className="text-[10px] text-gray-400">{s.studentId}</p></div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">{s.department}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{s.year}{['st','nd','rd','th'][Math.min(s.year-1,3)]}</td>
                <td className="px-4 py-3"><Badge label={s.status} variant={s.status.toLowerCase() as any} /></td>
                <td className="px-4 py-3"><GpaBar value={s.gpa} /></td>
                <td className="px-4 py-3"><span className={`text-xs font-semibold ${s.attendance>=85?'text-green-700':s.attendance>=70?'text-amber-700':'text-red-600'}`}>{s.attendance}%</span></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={()=>onView?.(s)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"><Eye size={12}/></button>
                    <button onClick={()=>onEdit?.(s)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-amber-50 text-gray-400 hover:text-amber-600 transition-colors"><Pencil size={12}/></button>
                    <button onClick={()=>onDelete?.(s)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"><Trash2 size={12}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100 bg-gray-50/50">
        <p className="text-xs text-gray-400">Showing {((page-1)*PAGE)+1}–{Math.min(page*PAGE,filtered.length)} of {filtered.length}</p>
        <div className="flex items-center gap-1">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-100 text-gray-400 hover:bg-white disabled:opacity-40"><ChevronLeft size={13}/></button>
          {Array.from({length:total},(_,i)=>i+1).map(p=>(
            <button key={p} onClick={()=>setPage(p)} className={`w-7 h-7 flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${page===p?'bg-blue-600 text-white':'border border-gray-100 text-gray-500 hover:bg-white'}`}>{p}</button>
          ))}
          <button onClick={()=>setPage(p=>Math.min(total,p+1))} disabled={page===total} className="w-7 h-7 flex items-center justify-center rounded-lg border border-gray-100 text-gray-400 hover:bg-white disabled:opacity-40"><ChevronRight size={13}/></button>
        </div>
      </div>
    </div>
  );
}
