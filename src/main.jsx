import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard, Users, GraduationCap, ClipboardCheck, BookOpen, Wallet,
  FileText, Bell, Settings, Search, Plus, Menu, X, Globe2, ArrowUpRight,
  Download, CheckCircle2, CalendarDays, Building2, ShieldCheck, Trash2,
  UserPlus, Save, CalendarCheck
} from 'lucide-react';
import './style.css';

const initialStudents = [
  { id:'M-1001', name:'আব্দুল্লাহ আল মামুন', className:'হিফজ বিভাগ', guardian:'মো. আব্দুল করিম', phone:'01700000001', status:'সক্রিয়' },
  { id:'M-1002', name:'মুহাম্মদ আবির হাসান', className:'নূরানী বিভাগ', guardian:'মো. হাবিবুর রহমান', phone:'01700000002', status:'সক্রিয়' },
  { id:'M-1003', name:'মো. রায়হান আহমেদ', className:'কিতাব বিভাগ', guardian:'মো. জসিম উদ্দিন', phone:'01700000003', status:'সক্রিয়' },
];
const nav = [
  ['dashboard','ড্যাশবোর্ড','Dashboard',LayoutDashboard],
  ['students','শিক্ষার্থী','Students',Users],
  ['teachers','শিক্ষক','Teachers',GraduationCap],
  ['attendance','হাজিরা','Attendance',ClipboardCheck],
  ['academics','শিক্ষা কার্যক্রম','Academics',BookOpen],
  ['finance','হিসাব ব্যবস্থাপনা','Finance',Wallet],
  ['reports','রিপোর্ট','Reports',FileText],
  ['notices','নোটিশ','Notices',Bell],
  ['settings','সেটিংস','Settings',Settings],
];
const readStore = (key, fallback) => {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; }
  catch { return fallback; }
};
const today = () => new Date().toISOString().slice(0,10);

function App(){
  const [page,setPage] = useState('dashboard');
  const [lang,setLang] = useState('bn');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [students,setStudents] = useState(()=>readStore('madrasah_students',initialStudents));
  const [teachers,setTeachers] = useState(()=>readStore('madrasah_teachers',[]));
  const [attendance,setAttendance] = useState(()=>readStore('madrasah_attendance',{}));
  const [query,setQuery] = useState('');
  const [showAdd,setShowAdd] = useState(false);
  const [showTeacher,setShowTeacher] = useState(false);
  const [form,setForm] = useState({name:'',className:'হিফজ বিভাগ',guardian:'',phone:''});
  const [teacherForm,setTeacherForm] = useState({name:'',subject:'',phone:''});
  const [attendanceDate,setAttendanceDate] = useState(today());
  const [notice,setNotice] = useState('প্রোটোটাইপ মোড: তথ্য শুধু এই ব্রাউজারের LocalStorage-এ থাকে। বাস্তব শিক্ষার্থীর সংবেদনশীল তথ্য দেবেন না।');

  useEffect(()=>{localStorage.setItem('madrasah_students',JSON.stringify(students));},[students]);
  useEffect(()=>{localStorage.setItem('madrasah_teachers',JSON.stringify(teachers));},[teachers]);
  useEffect(()=>{localStorage.setItem('madrasah_attendance',JSON.stringify(attendance));},[attendance]);
  useEffect(()=>{if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{});},[]);

  const filtered = useMemo(()=>students.filter(s=>[s.name,s.id,s.className,s.guardian].join(' ').toLowerCase().includes(query.toLowerCase())),[students,query]);
  const isBn=lang==='bn';
  const title=nav.find(n=>n[0]===page)?.[isBn?1:2]||'Dashboard';
  const todays=attendance[attendanceDate]||{};
  const present=Object.values(todays).filter(v=>v==='উপস্থিত').length;
  const absent=Object.values(todays).filter(v=>v==='অনুপস্থিত').length;

  function addStudent(e){
    e.preventDefault(); if(!form.name.trim()) return;
    const next={...form,id:`M-${String(Date.now()).slice(-6)}`,status:'সক্রিয়'};
    setStudents(prev=>[next,...prev]); setForm({name:'',className:'হিফজ বিভাগ',guardian:'',phone:''});
    setShowAdd(false); setNotice('শিক্ষার্থীর রেকর্ড এই ডিভাইসে সংরক্ষিত হয়েছে।');
  }
  function addTeacher(e){
    e.preventDefault(); if(!teacherForm.name.trim()) return;
    setTeachers(prev=>[{...teacherForm,id:`T-${String(Date.now()).slice(-6)}`},...prev]);
    setTeacherForm({name:'',subject:'',phone:''}); setShowTeacher(false);
    setNotice('শিক্ষকের রেকর্ড এই ডিভাইসে সংরক্ষিত হয়েছে।');
  }
  function markAttendance(studentId,status){
    setAttendance(prev=>({...prev,[attendanceDate]:{...(prev[attendanceDate]||{}),[studentId]:status}}));
  }
  function exportStudents(){
    const rows=[['ID','Name','Department','Guardian','Phone','Status'],...students.map(s=>[s.id,s.name,s.className,s.guardian,s.phone,s.status])];
    const csv='\uFEFF'+rows.map(r=>r.map(v=>`"${String(v||'').replaceAll('"','""')}"`).join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));
    const a=document.createElement('a');a.href=url;a.download='madrasah-students.csv';a.click();URL.revokeObjectURL(url);
  }

  const Sidebar=()=><aside className={`sidebar ${mobileOpen?'open':''}`}>
    <div className="brand"><div className="brand-mark">م</div><div><strong>MADRASAH</strong><small>SMART MANAGEMENT</small></div><button className="icon-btn close-nav" onClick={()=>setMobileOpen(false)}><X size={19}/></button></div>
    <div className="school-switch"><div className="school-icon"><Building2 size={18}/></div><div><b>{isBn?'আমাদের মাদ্রাসা':'My Madrasa'}</b><small>{isBn?'স্থানীয় ডেমো ওয়ার্কস্পেস':'Local demo workspace'}</small></div></div>
    <div className="nav-label">{isBn?'মূল মেনু':'MAIN MENU'}</div>
    <nav>{nav.map(([id,bn,en,Icon])=><button key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>{setPage(id);setMobileOpen(false)}}><Icon size={18}/><span>{isBn?bn:en}</span></button>)}</nav>
    <div className="sidebar-bottom"><div className="secure"><ShieldCheck size={17}/><span>{isBn?'তথ্য শুধু এই ডিভাইসে':'Device-only storage'}</span></div><small>Version 0.2.0 · Prototype</small></div>
  </aside>;

  return <div className="app-shell">
    {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}<Sidebar/>
    <main className="main">
      <header className="topbar"><button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="breadcrumb"><span>{isBn?'প্রতিষ্ঠান':'Institution'}</span><b>/</b><strong>{title}</strong></div><div className="top-actions"><button className="language" onClick={()=>setLang(isBn?'en':'bn')}><Globe2 size={16}/>{isBn?'বাংলা':'English'}</button><div className="avatar">A</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow">{isBn?'আসসালামু আলাইকুম':'ASSALAMU ALAIKUM'}</div><h1>{page==='dashboard'?(isBn?'স্বাগতম, পরিচালক':'Welcome, Director'):title}</h1><p>{isBn?'আপনার মাদ্রাসার কার্যক্রম এক জায়গা থেকে পরিচালনা করুন।':'Manage your madrasa operations from one place.'}</p></div><div className="date-chip"><CalendarDays size={16}/>{new Date().toLocaleDateString(isBn?'bn-BD':'en-US',{day:'numeric',month:'short',year:'numeric'})}</div></div>
        {notice&&<div className="notice-strip"><CheckCircle2 size={17}/><span>{notice}</span><button onClick={()=>setNotice('')}><X size={15}/></button></div>}
        {page==='dashboard'&&<Dashboard students={students} teachers={teachers} attendance={attendance} isBn={isBn} setPage={setPage}/>}
        {page==='students'&&<section className="panel"><div className="panel-head"><div><h2>{isBn?'শিক্ষার্থীদের তালিকা':'Student Directory'}</h2><p>{isBn?'শিক্ষার্থী ভর্তি ও স্থানীয় রেকর্ড পরিচালনা করুন।':'Manage student admissions and local records.'}</p></div><div style={{display:'flex',gap:8,flexWrap:'wrap'}}><button className="secondary-btn" onClick={exportStudents}><Download size={16}/>{isBn?'CSV এক্সপোর্ট':'Export CSV'}</button><button className="primary-btn" onClick={()=>setShowAdd(true)}><Plus size={17}/>{isBn?'নতুন শিক্ষার্থী':'Add student'}</button></div></div><div className="table-tools"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={isBn?'নাম, আইডি বা বিভাগ দিয়ে খুঁজুন':'Search name, ID or class'}/></div><span className="result-count">{filtered.length} {isBn?'জন শিক্ষার্থী':'students'}</span></div><div className="table-wrap"><table><thead><tr><th>{isBn?'শিক্ষার্থী':'STUDENT'}</th><th>{isBn?'আইডি':'ID'}</th><th>{isBn?'বিভাগ':'CLASS'}</th><th>{isBn?'অভিভাবক':'GUARDIAN'}</th><th>{isBn?'অবস্থা':'STATUS'}</th><th>{isBn?'অ্যাকশন':'ACTION'}</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><div className="student-cell"><div className="student-avatar">{s.name.slice(0,1)}</div><b>{s.name}</b></div></td><td className="muted">{s.id}</td><td>{s.className}</td><td>{s.guardian||'—'}</td><td><span className="status">{s.status}</span></td><td><button className="icon-btn" title="Delete student" onClick={()=>{if(confirm('এই শিক্ষার্থীর রেকর্ড মুছে ফেলবেন?'))setStudents(prev=>prev.filter(x=>x.id!==s.id));}}><Trash2 size={16}/></button></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">কোনো শিক্ষার্থী পাওয়া যায়নি।</div>}</div></section>}
        {page==='teachers'&&<section className="panel"><div className="panel-head"><div><h2>{isBn?'শিক্ষক তালিকা':'Teacher Directory'}</h2><p>{isBn?'শিক্ষকের প্রাথমিক তথ্য সংরক্ষণ করুন।':'Store basic teacher records locally.'}</p></div><button className="primary-btn" onClick={()=>setShowTeacher(true)}><UserPlus size={16}/>{isBn?'শিক্ষক যোগ':'Add teacher'}</button></div><div className="table-wrap"><table><thead><tr><th>{isBn?'নাম':'NAME'}</th><th>{isBn?'আইডি':'ID'}</th><th>{isBn?'বিষয়/বিভাগ':'SUBJECT'}</th><th>{isBn?'মোবাইল':'PHONE'}</th><th>{isBn?'অ্যাকশন':'ACTION'}</th></tr></thead><tbody>{teachers.map(t=><tr key={t.id}><td><b>{t.name}</b></td><td className="muted">{t.id}</td><td>{t.subject||'—'}</td><td>{t.phone||'—'}</td><td><button className="icon-btn" onClick={()=>setTeachers(prev=>prev.filter(x=>x.id!==t.id))}><Trash2 size={16}/></button></td></tr>)}</tbody></table>{teachers.length===0&&<div className="empty">{isBn?'এখনো কোনো শিক্ষক যোগ করা হয়নি।':'No teachers added yet.'}</div>}</div></section>}
        {page==='attendance'&&<section className="panel"><div className="panel-head"><div><h2>{isBn?'দৈনিক হাজিরা':'Daily Attendance'}</h2><p>{isBn?'তারিখ নির্বাচন করে শিক্ষার্থীদের উপস্থিতি চিহ্নিত করুন।':'Choose a date and mark each student.'}</p></div><label style={{fontSize:12,color:'#52675b'}}>{isBn?'তারিখ':'Date'} <input type="date" value={attendanceDate} onChange={e=>setAttendanceDate(e.target.value)} style={{marginLeft:6,padding:8,border:'1px solid #e1e9e1',borderRadius:8}}/></label></div><div style={{display:'flex',gap:12,flexWrap:'wrap',marginBottom:16}}><span className="status">{isBn?'উপস্থিত':'Present'}: {present}</span><span className="status" style={{background:'#fbefed',color:'#a34d43'}}>{isBn?'অনুপস্থিত':'Absent'}: {absent}</span><span className="status" style={{background:'#f4f0e5',color:'#96763b'}}>{isBn?'চিহ্নিত হয়নি':'Unmarked'}: {students.length-present-absent}</span></div><div className="table-wrap"><table><thead><tr><th>{isBn?'শিক্ষার্থী':'STUDENT'}</th><th>{isBn?'বিভাগ':'CLASS'}</th><th>{isBn?'হাজিরা':'ATTENDANCE'}</th></tr></thead><tbody>{students.map(s=><tr key={s.id}><td><b>{s.name}</b><div className="muted">{s.id}</div></td><td>{s.className}</td><td><select aria-label={`Attendance for ${s.name}`} value={todays[s.id]||''} onChange={e=>markAttendance(s.id,e.target.value)} style={{padding:'7px 10px',border:'1px solid #e1e9e1',borderRadius:8,background:'#fff'}}><option value="">{isBn?'নির্বাচন করুন':'Select'}</option><option value="উপস্থিত">{isBn?'উপস্থিত':'Present'}</option><option value="অনুপস্থিত">{isBn?'অনুপস্থিত':'Absent'}</option><option value="ছুটি">{isBn?'ছুটি':'Leave'}</option></select></td></tr>)}</tbody></table>{students.length===0&&<div className="empty">{isBn?'আগে শিক্ষার্থী যোগ করুন।':'Add students first.'}</div>}</div></section>}
        {page!=='dashboard'&&page!=='students'&&page!=='teachers'&&page!=='attendance'&&<ComingSoon page={page} isBn={isBn}/>}
      </div><footer>© {new Date().getFullYear()} MADRASAH <span>·</span> {isBn?'একটি মাদ্রাসা, সম্পূর্ণ ডিজিটাল ব্যবস্থাপনা':'One institution. Complete digital management.'}</footer>
    </main>
    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal" onSubmit={addStudent} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>{isBn?'নতুন শিক্ষার্থী ভর্তি':'Add new student'}</h2><p>{isBn?'শিক্ষার্থীর প্রাথমিক তথ্য দিন।':'Enter student details.'}</p></div><button type="button" className="icon-btn" onClick={()=>setShowAdd(false)}><X/></button></div><label>{isBn?'শিক্ষার্থীর নাম':'Student name'}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>{isBn?'বিভাগ':'Department'}<select value={form.className} onChange={e=>setForm({...form,className:e.target.value})}><option>হিফজ বিভাগ</option><option>কওমি বিভাগ</option><option>আলিয়া বিভাগ</option><option>নূরানী বিভাগ</option><option>মক্তব</option></select></label><label>{isBn?'অভিভাবকের নাম':'Guardian name'}<input value={form.guardian} onChange={e=>setForm({...form,guardian:e.target.value})}/></label><label>{isBn?'মোবাইল নম্বর':'Phone number'}<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowAdd(false)}>{isBn?'বাতিল':'Cancel'}</button><button className="primary-btn" type="submit"><Save size={16}/>{isBn?'সংরক্ষণ':'Save student'}</button></div></form></div>}
    {showTeacher&&<div className="modal-backdrop" onClick={()=>setShowTeacher(false)}><form className="modal" onSubmit={addTeacher} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>{isBn?'নতুন শিক্ষক যোগ':'Add teacher'}</h2><p>{isBn?'শিক্ষকের প্রাথমিক তথ্য দিন।':'Enter basic teacher details.'}</p></div><button type="button" className="icon-btn" onClick={()=>setShowTeacher(false)}><X/></button></div><label>{isBn?'শিক্ষকের নাম':'Teacher name'}<input required value={teacherForm.name} onChange={e=>setTeacherForm({...teacherForm,name:e.target.value})}/></label><label>{isBn?'বিষয়/বিভাগ':'Subject / department'}<input value={teacherForm.subject} onChange={e=>setTeacherForm({...teacherForm,subject:e.target.value})}/></label><label>{isBn?'মোবাইল নম্বর':'Phone number'}<input value={teacherForm.phone} onChange={e=>setTeacherForm({...teacherForm,phone:e.target.value})}/></label><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowTeacher(false)}>{isBn?'বাতিল':'Cancel'}</button><button className="primary-btn" type="submit"><Save size={16}/>{isBn?'সংরক্ষণ':'Save teacher'}</button></div></form></div>}
  </div>
}

function Dashboard({students,teachers,attendance,isBn,setPage}){
  const todayKey=today(); const records=attendance[todayKey]||{};
  const present=Object.values(records).filter(v=>v==='উপস্থিত').length;
  const stats=[
    {label:isBn?'মোট শিক্ষার্থী':'Total students',value:students.length,delta:isBn?'স্থানীয় রেকর্ড':'Local records',Icon:Users,tone:'green'},
    {label:isBn?'মোট শিক্ষক':'Total teachers',value:teachers.length,delta:isBn?'স্থানীয় রেকর্ড':'Local records',Icon:GraduationCap,tone:'blue'},
    {label:isBn?'আজ উপস্থিত':'Present today',value:present,delta:isBn?'চিহ্নিত উপস্থিতি':'Marked present',Icon:ClipboardCheck,tone:'amber'},
    {label:isBn?'মাসিক বকেয়া':'Monthly dues',value:'—',delta:isBn?'হিসাব মডিউল অসম্পূর্ণ':'Finance not implemented',Icon:Wallet,tone:'purple'},
  ];
  return <><div className="stats-grid">{stats.map((s,i)=><div className="stat-card" key={i}><div className={`stat-icon ${s.tone}`}><s.Icon size={19}/></div><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-delta">{s.delta}</div></div>)}</div><div className="dashboard-grid"><section className="panel quick-panel"><div className="panel-head"><div><h2>{isBn?'দ্রুত কাজ':'Quick actions'}</h2><p>{isBn?'প্রতিদিনের প্রয়োজনীয় কাজ':'Common daily tasks'}</p></div><ArrowUpRight size={19} className="muted-icon"/></div><div className="quick-grid">{[[Users,isBn?'শিক্ষার্থী যোগ':'Add student','students'],[GraduationCap,isBn?'শিক্ষক যোগ':'Add teacher','teachers'],[ClipboardCheck,isBn?'হাজিরা নিন':'Take attendance','attendance'],[Wallet,isBn?'ফি ব্যবস্থাপনা':'Finance','finance']].map(([Icon,label,target])=><button key={target} className="quick-action" onClick={()=>setPage(target)}><span><Icon size={20}/></span><b>{label}</b><ArrowUpRight size={15}/></button>)}</div></section><section className="panel activity-panel"><div className="panel-head"><div><h2>{isBn?'সিস্টেমের অবস্থা':'System status'}</h2><p>{isBn?'স্থানীয় ডেটার সারাংশ':'Local data summary'}</p></div></div><div className="activity"><span className="activity-dot green-dot"/><div><b>{isBn?'শিক্ষার্থী রেকর্ড':'Student records'}</b><small>{students.length} {isBn?'টি রেকর্ড':'records'}</small></div></div><div className="activity"><span className="activity-dot blue-dot"/><div><b>{isBn?'শিক্ষক রেকর্ড':'Teacher records'}</b><small>{teachers.length} {isBn?'টি রেকর্ড':'records'}</small></div></div></section></div><section className="panel roadmap"><div className="panel-head"><div><h2>{isBn?'উন্নয়নের অগ্রগতি':'Development status'}</h2><p>{isBn?'পরবর্তী মডিউলগুলো ধাপে ধাপে যুক্ত হবে':'Additional modules are still under development'}</p></div><span className="phase-pill">Phase 02</span></div><div className="roadmap-items"><div className="roadmap-item done"><CheckCircle2/><span>{isBn?'ড্যাশবোর্ড ও শিক্ষার্থী':'Dashboard & students'}</span></div><div className="roadmap-item done"><CheckCircle2/><span>{isBn?'শিক্ষক ও দৈনিক হাজিরা':'Teachers & attendance'}</span></div><div className="roadmap-item"><CalendarCheck/><span>{isBn?'পরীক্ষা ও হিফজ':'Exams & Hifz'}</span></div><div className="roadmap-item"><Wallet/><span>{isBn?'ডেটাবেস ও হিসাব':'Database & finance'}</span></div></div></section></>
}
function ComingSoon({page,isBn}){
  const data={academics:['শিক্ষা কার্যক্রম','Academics','কওমি, আলিয়া ও হিফজ বিভাগের শ্রেণি, বিষয় ও অগ্রগতি।'],finance:['হিসাব ব্যবস্থাপনা','Finance','ফি, আয়-ব্যয়, অনুদান ও রসিদ।'],reports:['রিপোর্ট','Reports','রিপোর্ট ও ডেটা এক্সপোর্ট।'],notices:['নোটিশ','Notices','শিক্ষক, শিক্ষার্থী ও অভিভাবকদের বিজ্ঞপ্তি।'],settings:['সেটিংস','Settings','প্রতিষ্ঠানের তথ্য, ভাষা ও ব্যবহারকারীর অনুমতি।']};
  const d=data[page]||data.settings;return <section className="panel coming"><div className="coming-icon"><BookOpen size={28}/></div><span className="phase-pill">PLANNED MODULE</span><h2>{isBn?d[0]:d[1]}</h2><p>{isBn?d[2]:'This module is planned for a future phase.'}</p><small>{isBn?'এই মডিউলটি এখনো বাস্তবায়িত হয়নি।':'This module is not implemented yet.'}</small></section>
}
createRoot(document.getElementById('root')).render(<App/>);
