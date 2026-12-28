import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  LayoutDashboard, Users, GraduationCap, ClipboardCheck, BookOpen,
  Wallet, FileText, Bell, Settings, Search, Plus, Menu, X, Globe2,
  TrendingUp, UserRound, CalendarDays, ArrowUpRight, Download,
  CheckCircle2, Clock3, BookMarked, Building2, ShieldCheck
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

function App(){
  const [page,setPage] = useState('dashboard');
  const [lang,setLang] = useState('bn');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [students,setStudents] = useState(() => {
    try { return JSON.parse(localStorage.getItem('madrasah_students')) || initialStudents; }
    catch { return initialStudents; }
  });
  const [query,setQuery] = useState('');
  const [showAdd,setShowAdd] = useState(false);
  const [form,setForm] = useState({name:'',className:'হিফজ বিভাগ',guardian:'',phone:''});
  const [notice,setNotice] = useState('ডেমো ডেটা ব্যবহার হচ্ছে — বাস্তব শিক্ষার্থীর তথ্য যোগ করে পরীক্ষা করুন।');

  useEffect(()=>{ localStorage.setItem('madrasah_students',JSON.stringify(students)); },[students]);
  useEffect(()=>{ if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{}); },[]);

  const filtered = useMemo(()=>students.filter(s => [s.name,s.id,s.className,s.guardian].join(' ').toLowerCase().includes(query.toLowerCase())),[students,query]);
  const isBn = lang === 'bn';
  const title = nav.find(n=>n[0]===page)?.[isBn?1:2] || 'Dashboard';

  function addStudent(e){
    e.preventDefault();
    if(!form.name.trim()) return;
    const next = { ...form, id:`M-${1000 + students.length + 1}`, status:'সক্রিয়' };
    setStudents(prev=>[next,...prev]);
    setForm({name:'',className:'হিফজ বিভাগ',guardian:'',phone:''});
    setShowAdd(false);
    setNotice('নতুন শিক্ষার্থী স্থানীয় ডিভাইসে সংরক্ষিত হয়েছে।');
  }

  const Sidebar = () => <aside className={`sidebar ${mobileOpen?'open':''}`}>
    <div className="brand">
      <div className="brand-mark">م</div>
      <div><strong>MADRASAH</strong><small>SMART MANAGEMENT</small></div>
      <button className="icon-btn close-nav" onClick={()=>setMobileOpen(false)}><X size={19}/></button>
    </div>
    <div className="school-switch"><div className="school-icon"><Building2 size={18}/></div><div><b>{isBn?'আমাদের মাদ্রাসা':'My Madrasa'}</b><small>{isBn?'প্রতিষ্ঠান ব্যবস্থাপনা':'Institution workspace'}</small></div></div>
    <div className="nav-label">{isBn?'মূল মেনু':'MAIN MENU'}</div>
    <nav>{nav.map(([id,bn,en,Icon])=><button key={id} className={`nav-item ${page===id?'active':''}`} onClick={()=>{setPage(id);setMobileOpen(false)}}><Icon size={18}/><span>{isBn?bn:en}</span></button>)}</nav>
    <div className="sidebar-bottom"><div className="secure"><ShieldCheck size={17}/><span>{isBn?'আপনার তথ্য এই ডিভাইসে সংরক্ষিত':'Data stored on this device'}</span></div><small>Version 0.1.0 · Free edition</small></div>
  </aside>;

  return <div className="app-shell">
    {mobileOpen && <div className="scrim" onClick={()=>setMobileOpen(false)} />}
    <Sidebar/>
    <main className="main">
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={()=>setMobileOpen(true)}><Menu/></button>
        <div className="breadcrumb"><span>{isBn?'প্রতিষ্ঠান':'Institution'}</span><b>/</b><strong>{title}</strong></div>
        <div className="top-actions">
          <button className="language" onClick={()=>setLang(isBn?'en':'bn')}><Globe2 size={16}/>{isBn?'বাংলা':'English'}</button>
          <button className="icon-btn notification"><Bell size={19}/><i/></button>
          <div className="avatar">A</div>
        </div>
      </header>
      <div className="content">
        <div className="welcome-row">
          <div><div className="eyebrow">{isBn?'আসসালামু আলাইকুম':'ASSALAMU ALAIKUM'}</div><h1>{page==='dashboard'?(isBn?'স্বাগতম, পরিচালক':'Welcome, Director'):title}</h1><p>{isBn?'আপনার মাদ্রাসার কার্যক্রম এক জায়গা থেকে পরিচালনা করুন।':'Manage your madrasa operations from one place.'}</p></div>
          <div className="date-chip"><CalendarDays size={16}/>{new Date().toLocaleDateString(isBn?'bn-BD':'en-US',{day:'numeric',month:'short',year:'numeric'})}</div>
        </div>
        {notice && <div className="notice-strip"><CheckCircle2 size={17}/><span>{notice}</span><button onClick={()=>setNotice('')}><X size={15}/></button></div>}
        {page==='dashboard' && <Dashboard students={students} isBn={isBn} setPage={setPage}/>}
        {page==='students' && <section className="panel">
          <div className="panel-head"><div><h2>{isBn?'শিক্ষার্থীদের তালিকা':'Student Directory'}</h2><p>{isBn?'ভর্তি, প্রোফাইল ও শিক্ষার্থীর তথ্য পরিচালনা করুন।':'Manage admissions and student profiles.'}</p></div><button className="primary-btn" onClick={()=>setShowAdd(true)}><Plus size={17}/>{isBn?'নতুন শিক্ষার্থী':'Add student'}</button></div>
          <div className="table-tools"><div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={isBn?'নাম, আইডি বা বিভাগ দিয়ে খুঁজুন':'Search name, ID or class'}/></div><span className="result-count">{filtered.length} {isBn?'জন শিক্ষার্থী':'students'}</span></div>
          <div className="table-wrap"><table><thead><tr><th>{isBn?'শিক্ষার্থী':'STUDENT'}</th><th>{isBn?'আইডি':'ID'}</th><th>{isBn?'বিভাগ':'CLASS'}</th><th>{isBn?'অভিভাবক':'GUARDIAN'}</th><th>{isBn?'অবস্থা':'STATUS'}</th></tr></thead><tbody>{filtered.map(s=><tr key={s.id}><td><div className="student-cell"><div className="student-avatar">{s.name.slice(0,1)}</div><b>{s.name}</b></div></td><td className="muted">{s.id}</td><td>{s.className}</td><td>{s.guardian||'—'}</td><td><span className="status">{s.status}</span></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty">কোনো শিক্ষার্থী পাওয়া যায়নি।</div>}</div>
        </section>}
        {page!=='dashboard'&&page!=='students'&&<ComingSoon page={page} isBn={isBn}/>}
      </div>
      <footer>© {new Date().getFullYear()} MADRASAH <span>·</span> {isBn?'একটি মাদ্রাসা, সম্পূর্ণ ডিজিটাল ব্যবস্থাপনা':'One institution. Complete digital management.'}</footer>
    </main>
    {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal" onSubmit={addStudent} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>{isBn?'নতুন শিক্ষার্থী ভর্তি':'Add new student'}</h2><p>{isBn?'শিক্ষার্থীর প্রাথমিক তথ্য দিন।':'Enter the student details.'}</p></div><button type="button" className="icon-btn" onClick={()=>setShowAdd(false)}><X/></button></div>
      <label>{isBn?'শিক্ষার্থীর নাম':'Student name'}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
      <label>{isBn?'বিভাগ':'Department'}<select value={form.className} onChange={e=>setForm({...form,className:e.target.value})}><option>হিফজ বিভাগ</option><option>কওমি বিভাগ</option><option>আলিয়া বিভাগ</option><option>নূরানী বিভাগ</option></select></label>
      <label>{isBn?'অভিভাবকের নাম':'Guardian name'}<input value={form.guardian} onChange={e=>setForm({...form,guardian:e.target.value})}/></label>
      <label>{isBn?'মোবাইল নম্বর':'Phone number'}<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setShowAdd(false)}>{isBn?'বাতিল':'Cancel'}</button><button className="primary-btn" type="submit"><Plus size={16}/>{isBn?'সংরক্ষণ':'Save student'}</button></div>
    </form></div>}
  </div>
}

function Dashboard({students,isBn,setPage}){
  const stats=[
    {label:isBn?'মোট শিক্ষার্থী':'Total students',value:students.length,delta:isBn?'নমুনা ও স্থানীয় রেকর্ড':'Sample & local records',Icon:Users,tone:'green'},
    {label:isBn?'মোট শিক্ষক':'Total teachers',value:'—',delta:isBn?'তথ্য যোগ করা হয়নি':'No records yet',Icon:GraduationCap,tone:'blue'},
    {label:isBn?'আজকের উপস্থিতি':'Today attendance',value:'—',delta:isBn?'হাজিরা নেওয়া হয়নি':'Not recorded',Icon:ClipboardCheck,tone:'amber'},
    {label:isBn?'মাসিক বকেয়া':'Monthly dues',value:'৳ —',delta:isBn?'হিসাব সংযুক্ত হয়নি':'Finance not configured',Icon:Wallet,tone:'purple'},
  ];
  return <>
    <div className="stats-grid">{stats.map((s,i)=><div className="stat-card" key={i}><div className={`stat-icon ${s.tone}`}><s.Icon size={19}/></div><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div><div className="stat-delta">{s.delta}</div></div>)}</div>
    <div className="dashboard-grid">
      <section className="panel quick-panel"><div className="panel-head"><div><h2>{isBn?'দ্রুত কাজ':'Quick actions'}</h2><p>{isBn?'প্রতিদিনের প্রয়োজনীয় কাজ':'Common daily tasks'}</p></div><ArrowUpRight size={19} className="muted-icon"/></div><div className="quick-grid">
        {[[Users,isBn?'শিক্ষার্থী যোগ':'Add student','students'],[ClipboardCheck,isBn?'হাজিরা নিন':'Take attendance','attendance'],[BookMarked,isBn?'হিফজ অগ্রগতি':'Hifz progress','academics'],[Wallet,isBn?'ফি জমা':'Record payment','finance']].map(([Icon,label,target])=><button key={target} className="quick-action" onClick={()=>setPage(target)}><span><Icon size={20}/></span><b>{label}</b><ArrowUpRight size={15}/></button>)}
      </div></section>
      <section className="panel activity-panel"><div className="panel-head"><div><h2>{isBn?'সাম্প্রতিক কার্যক্রম':'Recent activity'}</h2><p>{isBn?'সিস্টেমের সাম্প্রতিক অবস্থা':'Latest system activity'}</p></div></div><div className="activity"><span className="activity-dot green-dot"/><div><b>{isBn?'MADRASAH চালু হয়েছে':'MADRASAH initialized'}</b><small>{isBn?'প্রাথমিক ড্যাশবোর্ড প্রস্তুত':'Starter dashboard is ready'}</small></div><time>Now</time></div><div className="activity"><span className="activity-dot blue-dot"/><div><b>{isBn?'স্থানীয় ডেটা স্টোরেজ':'Local data storage'}</b><small>{isBn?'এই ডিভাইসে শিক্ষার্থী সংরক্ষণ':'Student records saved on device'}</small></div><time>Local</time></div></section>
    </div>
    <section className="panel roadmap"><div className="panel-head"><div><h2>{isBn?'পরবর্তী ডেভেলপমেন্ট':'Development roadmap'}</h2><p>{isBn?'ধাপে ধাপে পূর্ণাঙ্গ সফটওয়্যার তৈরি হবে':'Building the complete system in stages'}</p></div><span className="phase-pill">Phase 01</span></div><div className="roadmap-items"><div className="roadmap-item done"><CheckCircle2/><span>{isBn?'প্রাথমিক ডিজাইন':'Starter UI'}</span></div><div className="roadmap-item done"><CheckCircle2/><span>{isBn?'শিক্ষার্থী স্থানীয় রেকর্ড':'Local student records'}</span></div><div className="roadmap-item"><Clock3/><span>{isBn?'শিক্ষক ও হাজিরা':'Teachers & attendance'}</span></div><div className="roadmap-item"><Clock3/><span>{isBn?'ডেটাবেস ও অনলাইন সিঙ্ক':'Cloud database & sync'}</span></div></div></section>
  </>
}

function ComingSoon({page,isBn}){
  const data={
    teachers:['শিক্ষক ব্যবস্থাপনা','Teacher management','শিক্ষক প্রোফাইল, দায়িত্ব, হাজিরা ও বেতন ব্যবস্থাপনা।'],
    attendance:['হাজিরা ব্যবস্থাপনা','Attendance','দৈনিক শ্রেণিভিত্তিক হাজিরা ও মাসিক রিপোর্ট।'],
    academics:['শিক্ষা কার্যক্রম','Academics','কওমি, আলিয়া ও হিফজ বিভাগের শ্রেণি, বিষয় ও অগ্রগতি।'],
    finance:['হিসাব ব্যবস্থাপনা','Finance','ফি, আয়-ব্যয়, অনুদান ও রসিদ।'],
    reports:['রিপোর্ট','Reports','PDF ও Excel রিপোর্ট তৈরি।'],
    notices:['নোটিশ','Notices','শিক্ষক, শিক্ষার্থী ও অভিভাবকদের বিজ্ঞপ্তি।'],
    settings:['সেটিংস','Settings','প্রতিষ্ঠানের তথ্য, ভাষা ও ব্যবহারকারীর অনুমতি।']
  };
  const d=data[page]||data.settings;
  return <section className="panel coming"><div className="coming-icon"><BookOpen size={28}/></div><span className="phase-pill">PLANNED MODULE</span><h2>{isBn?d[0]:d[1]}</h2><p>{isBn?d[2]:'This module is planned for the next development phase.'}</p><small>{isBn?'এই মডিউলটি পরবর্তী ডেভেলপমেন্ট ধাপে যুক্ত হবে।':'This module will be added in a future phase.'}</small></section>
}

createRoot(document.getElementById('root')).render(<App/>);