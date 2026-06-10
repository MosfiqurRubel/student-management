'use client';
import { Award, Plus } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { certificates } from '@/lib/mock-data';

export default function CertificatesPage() {
  const issued = certificates.filter(c=>c.status==='Issued').length;
  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Certificates" subtitle="Issue & manage certificates"
        actions={<button className="flex items-center gap-1.5 text-sm px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"><Plus size={14}/>Issue Certificate</button>} />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total Certificates" value={certificates.length} accent="bg-blue-50" icon={<Award size={16} className="text-blue-600"/>} />
          <StatCard label="Issued" value={issued} trend="up" accent="bg-green-50" icon={<Award size={16} className="text-green-600"/>} />
          <StatCard label="Pending" value={certificates.filter(c=>c.status==='Pending').length} trend="neutral" accent="bg-amber-50" icon={<Award size={16} className="text-amber-600"/>} />
        </div>
        <div className="bg-white border border-gray-100 rounded-xl overflow-hidden">
          <table className="w-full text-sm" style={{tableLayout:'fixed'}}>
            <colgroup>
              <col style={{width:'190px'}}/><col style={{width:'90px'}}/><col style={{width:'220px'}}/>
              <col style={{width:'120px'}}/><col style={{width:'160px'}}/><col style={{width:'90px'}}/>
            </colgroup>
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Student','Type','Title','Issued On','Issued By','Status'].map(h=>(
                  <th key={h} className="text-left text-[11px] font-semibold text-gray-400 uppercase tracking-wide px-5 py-2.5">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {certificates.map((c,i)=>(
                <tr key={c.id} className={`border-b border-gray-50 hover:bg-gray-50/60 transition-colors ${i===certificates.length-1?'border-b-0':''}`}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2"><Avatar name={c.studentName}/><span className="text-sm font-medium text-gray-800 truncate">{c.studentName}</span></div>
                  </td>
                  <td className="px-5 py-3"><Badge label={c.type} variant={c.type.toLowerCase() as any} /></td>
                  <td className="px-5 py-3 text-xs text-gray-700 truncate">{c.title}</td>
                  <td className="px-5 py-3 text-xs text-gray-500">{c.issuedAt}</td>
                  <td className="px-5 py-3 text-xs text-gray-500 truncate">{c.issuedBy}</td>
                  <td className="px-5 py-3"><Badge label={c.status} variant={c.status.toLowerCase() as any} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
