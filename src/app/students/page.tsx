'use client';
import { useState } from 'react';
import { Plus, Users, UserCheck, UserX, Clock } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';
import StatCard from '@/components/ui/StatCard';
import StudentTable from '@/components/students/StudentTable';
import AddStudentModal from '@/components/students/AddStudentModal';
import { students as mockStudents } from '@/lib/mock-data';
import { Student } from '@/types';

export default function StudentsPage() {
  const [showModal, setShowModal] = useState(false);
  const [students, setStudents] = useState<Student[]>(mockStudents);

  const active = students.filter(s=>s.status==='Active').length;
  const inactive = students.filter(s=>s.status==='Inactive').length;
  const pending = students.filter(s=>s.status==='Pending').length;

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar
        title="Students"
        subtitle={`${students.length} total students enrolled`}
        actions={
          <button onClick={()=>setShowModal(true)}
            className="flex items-center gap-1.5 text-sm px-3.5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
            <Plus size={14}/> Add Student
          </button>
        }
      />
      <div className="flex-1 overflow-y-auto p-6 space-y-5 bg-gray-50">
        <div className="grid grid-cols-4 gap-4">
          <StatCard label="Total Students" value={students.length} accent="bg-blue-50" icon={<Users size={16} className="text-blue-600"/>} />
          <StatCard label="Active" value={active} change={`${Math.round((active/students.length)*100)}% of total`} trend="up" accent="bg-green-50" icon={<UserCheck size={16} className="text-green-600"/>} />
          <StatCard label="Inactive" value={inactive} trend="down" accent="bg-red-50" icon={<UserX size={16} className="text-red-500"/>} />
          <StatCard label="Pending" value={pending} trend="neutral" accent="bg-amber-50" icon={<Clock size={16} className="text-amber-600"/>} />
        </div>
        <StudentTable
          students={students}
          onView={s=>alert(`Viewing: ${s.firstName} ${s.lastName}`)}
          onEdit={s=>alert(`Editing: ${s.firstName} ${s.lastName}`)}
          onDelete={s=>setStudents(prev=>prev.filter(x=>x.id!==s.id))}
        />
      </div>
      {showModal && <AddStudentModal onClose={()=>setShowModal(false)} />}
    </div>
  );
}
