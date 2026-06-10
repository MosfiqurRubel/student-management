'use client';
import { useState } from 'react';
import { X, UserPlus, ArrowRight, ArrowLeft, Check, Upload } from 'lucide-react';

interface Props { onClose: () => void; onSave?: (data: any) => void; }

const steps = ['Personal Info', 'Academic', 'Contact'];

export default function AddStudentModal({ onClose, onSave }: Props) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    firstName:'', lastName:'', studentId:'', dob:'', gender:'Male', bloodGroup:'B+', religion:'Islam',
    department:'CSE', program:'B.Sc. Engineering', batch:'2024', year:'1', section:'A', rollNo:'',
    email:'', phone:'', address:'', guardianName:'', guardianPhone:'', notes:''
  });

  const set = (k: string, v: string) => setForm(f => ({...f, [k]: v}));

  const Field = ({label, k, type='text', req=false, hint='', opts=null}: any) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}{req && <span className="text-red-500 ml-0.5">*</span>}</label>
      {opts ? (
        <select value={(form as any)[k]} onChange={e=>set(k,e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 bg-white">
          {opts.map((o:string)=><option key={o}>{o}</option>)}
        </select>
      ) : type==='textarea' ? (
        <textarea value={(form as any)[k]} onChange={e=>set(k,e.target.value)} rows={3}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50 resize-none" />
      ) : (
        <input type={type} value={(form as any)[k]} onChange={e=>set(k,e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50" />
      )}
      {hint && <p className="text-[11px] text-gray-400">{hint}</p>}
    </div>
  );

  const initials = `${form.firstName?.[0]||''}${form.lastName?.[0]||''}`.toUpperCase() || '??';

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center"><UserPlus size={15} className="text-blue-600"/></div>
            <div><p className="text-sm font-semibold text-gray-900">Add New Student</p><p className="text-[11px] text-gray-400">Step {step+1} of {steps.length} — {steps[step]}</p></div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-100 hover:bg-gray-50 text-gray-400"><X size={15}/></button>
        </div>

        {/* Steps */}
        <div className="flex items-center px-6 py-3 bg-gray-50 border-b border-gray-100 gap-2">
          {steps.map((s,i)=>(
            <div key={s} className="flex items-center gap-2 flex-1">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 transition-all
                ${i<step?'bg-blue-600 text-white':i===step?'bg-blue-600 text-white ring-2 ring-blue-200':'bg-white border border-gray-200 text-gray-400'}`}>
                {i<step?<Check size={11}/>:i+1}
              </div>
              <span className={`text-xs font-medium ${i===step?'text-blue-700':i<step?'text-gray-700':'text-gray-400'}`}>{s}</span>
              {i<steps.length-1 && <div className={`flex-1 h-px ${i<step?'bg-blue-400':'bg-gray-200'}`}/>}
            </div>
          ))}
        </div>

        {/* Body */}
        <div className="px-6 py-5 max-h-[420px] overflow-y-auto space-y-4">
          {step===0 && (
            <>
              {/* Avatar upload */}
              <div className="flex items-center gap-4 p-3 border border-dashed border-gray-200 rounded-xl">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-sm font-semibold text-blue-700">{initials}</div>
                <div className="flex-1"><p className="text-sm font-medium text-gray-700">Profile Photo</p><p className="text-[11px] text-gray-400">JPG, PNG or WEBP — max 2MB</p></div>
                <button className="flex items-center gap-1.5 text-xs border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 text-gray-500"><Upload size={12}/>Upload</button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Field label="First Name" k="firstName" req />
                <Field label="Last Name" k="lastName" req />
                <Field label="Student ID" k="studentId" req hint="Format: STU-YYYY-NNN" />
                <Field label="Date of Birth" k="dob" type="date" req />
                <Field label="Gender" k="gender" req opts={['Male','Female','Other']} />
                <Field label="Blood Group" k="bloodGroup" opts={['A+','A-','B+','B-','O+','O-','AB+','AB-']} />
              </div>
              <Field label="Religion" k="religion" opts={['Islam','Hinduism','Christianity','Buddhism','Other']} />
            </>
          )}
          {step===1 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Department" k="department" req opts={['CSE','EEE','BBA','Civil','ME']} />
                <Field label="Program" k="program" req opts={['B.Sc. Engineering','BBA','MBA','M.Sc.']} />
                <Field label="Batch / Year" k="batch" req opts={['2024','2023','2022','2021','2020']} />
                <Field label="Current Year" k="year" opts={['1','2','3','4']} />
                <Field label="Section" k="section" opts={['A','B','C']} />
                <Field label="Roll No." k="rollNo" />
              </div>
              <Field label="Notes / Remarks" k="notes" type="textarea" hint="Visible to administrators only" />
            </div>
          )}
          {step===2 && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Email" k="email" type="email" req />
                <Field label="Phone" k="phone" type="tel" req />
              </div>
              <Field label="Address" k="address" type="textarea" />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Guardian Name" k="guardianName" req />
                <Field label="Guardian Phone" k="guardianPhone" type="tel" req />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50">
          <p className="text-[11px] text-gray-400">{step===2?'Review and save student record':'Fill all required fields to continue'}</p>
          <div className="flex items-center gap-2">
            {step>0 && (
              <button onClick={()=>setStep(s=>s-1)} className="flex items-center gap-1.5 text-sm px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-white transition-colors">
                <ArrowLeft size={13}/>Back
              </button>
            )}
            {step<steps.length-1 ? (
              <button onClick={()=>setStep(s=>s+1)} className="flex items-center gap-1.5 text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors">
                Next<ArrowRight size={13}/>
              </button>
            ) : (
              <button onClick={()=>{onSave?.(form);onClose();}} className="flex items-center gap-1.5 text-sm px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition-colors">
                <Check size={13}/>Save Student
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
