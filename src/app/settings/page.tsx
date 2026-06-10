'use client';
import { useState } from 'react';
import { Settings, User, Bell, Shield, Database, Palette, Globe } from 'lucide-react';
import Topbar from '@/components/layout/Topbar';

const sections = [
  { icon: User, label: 'Profile', desc: 'Update your personal information' },
  { icon: Bell, label: 'Notifications', desc: 'Configure alert preferences' },
  { icon: Shield, label: 'Security', desc: 'Password and 2FA settings' },
  { icon: Palette, label: 'Appearance', desc: 'Theme and display options' },
  { icon: Globe, label: 'Language', desc: 'Language and timezone' },
  { icon: Database, label: 'Data & Export', desc: 'Backup and export data' },
];

export default function SettingsPage() {
  const [active, setActive] = useState('Profile');
  const [notifs, setNotifs] = useState({ email: true, sms: false, push: true, weekly: true });

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <Topbar title="Settings" subtitle="Manage your account and preferences" />
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="flex h-full">
          {/* Settings sidebar */}
          <div className="w-52 shrink-0 border-r border-gray-100 bg-white p-3 space-y-0.5">
            {sections.map(({icon:Icon, label, desc})=>(
              <button key={label} onClick={()=>setActive(label)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm text-left transition-colors ${active===label?'bg-blue-50 text-blue-700 font-medium':'text-gray-600 hover:bg-gray-50'}`}>
                <Icon size={15} className={active===label?'text-blue-600':'text-gray-400'}/>
                <span>{label}</span>
              </button>
            ))}
          </div>

          {/* Settings content */}
          <div className="flex-1 p-6 max-w-2xl">
            {active==='Profile' && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-sm font-semibold text-gray-900 mb-1">Profile Information</h2>
                  <p className="text-xs text-gray-400">Update your account details</p>
                </div>
                <div className="bg-white border border-gray-100 rounded-xl p-5 space-y-4">
                  <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                    <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 font-bold text-lg">AR</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">Admin Rahman</p>
                      <p className="text-xs text-gray-400">Administrator • admin@edumanage.bd</p>
                    </div>
                    <button className="ml-auto text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">Change Photo</button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[['First Name','Admin'],['Last Name','Rahman'],['Email','admin@edumanage.bd'],['Phone','01711-000000'],['Institution','EduManage University'],['Role','Administrator']].map(([l,v])=>(
                      <div key={l}>
                        <label className="text-xs font-medium text-gray-500 mb-1 block">{l}</label>
                        <input defaultValue={v} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"/>
                      </div>
                    ))}
                  </div>
                  <button className="text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Save Changes</button>
                </div>
              </div>
            )}
            {active==='Notifications' && (
              <div className="space-y-5">
                <div><h2 className="text-sm font-semibold text-gray-900 mb-1">Notification Preferences</h2></div>
                <div className="bg-white border border-gray-100 rounded-xl divide-y divide-gray-50">
                  {([['email','Email Notifications','Receive alerts via email'],['sms','SMS Notifications','Receive SMS alerts'],['push','Push Notifications','Browser push alerts'],['weekly','Weekly Report','Weekly summary digest']] as [keyof typeof notifs, string, string][]).map(([k,l,d])=>(
                    <div key={k} className="flex items-center justify-between px-5 py-4">
                      <div><p className="text-sm font-medium text-gray-800">{l}</p><p className="text-xs text-gray-400">{d}</p></div>
                      <button onClick={()=>setNotifs(n=>({...n,[k]:!n[k]}))}
                        className={`w-10 h-5 rounded-full transition-colors relative ${notifs[k]?'bg-blue-600':'bg-gray-200'}`}>
                        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${notifs[k]?'left-5':'left-0.5'}`}/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {active==='Security' && (
              <div className="space-y-5">
                <div><h2 className="text-sm font-semibold text-gray-900 mb-1">Security Settings</h2></div>
                <div className="bg-white border border-gray-100 rounded-xl p-5 space-y-4">
                  {['Current Password','New Password','Confirm New Password'].map(l=>(
                    <div key={l}><label className="text-xs font-medium text-gray-500 mb-1 block">{l}</label>
                      <input type="password" placeholder="••••••••" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-50"/>
                    </div>
                  ))}
                  <button className="text-sm px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Update Password</button>
                </div>
              </div>
            )}
            {!['Profile','Notifications','Security'].includes(active) && (
              <div className="flex items-center justify-center h-48">
                <div className="text-center">
                  <Settings size={32} className="text-gray-200 mx-auto mb-2"/>
                  <p className="text-sm text-gray-400">{active} settings coming soon</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
