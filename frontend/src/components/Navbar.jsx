import React, { useState } from 'react';
import { Bike, CarFront, Menu, Navigation, X, ArrowUpRight } from 'lucide-react';
import { translations } from '../translations';

export default function Navbar({ lang, setLang, navigate }) {
  const [open, setOpen] = useState(false);
  const t=translations[lang].nav;
  const links=[['#how',t.how],['#fleet',t.fleet],['#safety',t.safety],['#ranks',t.ranks]];
  const go=(path)=>{setOpen(false); navigate(path)};
  return <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <a href="/" onClick={e=>{e.preventDefault();go('/')}} className="flex items-center gap-2.5 text-slate-900">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-amber-400"><Navigation size={21}/></span>
        <span className="font-display text-xl font-extrabold tracking-tight">TeboRide<span className="ml-1.5 align-middle rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-500">by TeboTech</span></span>
      </a>
      <nav className="hidden items-center gap-7 md:flex">{links.map(([href,label])=><a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-slate-950">{label}</a>)}</nav>
      <div className="hidden items-center gap-3 md:flex">
        <div className="flex rounded-lg border border-slate-200 p-1" aria-label="Language">
          {['en','fr'].map(code=><button key={code} onClick={()=>setLang(code)} className={`rounded-md px-2 py-1 text-[11px] font-extrabold uppercase ${lang===code?'bg-slate-900 text-white':'text-slate-500'}`}>{code}</button>)}
        </div>
        <button onClick={()=>go('/login')} className="px-2 py-2 text-sm font-bold text-slate-700 hover:text-slate-950">{t.login}</button>
        <button onClick={()=>go('/register/passenger')} className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-400">{t.book}<ArrowUpRight size={16}/></button>
      </div>
      <div className="flex items-center gap-2 md:hidden">
        <button onClick={()=>setLang(lang==='en'?'fr':'en')} className="rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-extrabold uppercase text-slate-700">{lang}</button>
        <button onClick={()=>setOpen(!open)} className="rounded-lg p-2 text-slate-900" aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
      </div>
    </div>
    {open&&<div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
      {links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)} className="block border-b border-slate-100 py-3 text-sm font-semibold text-slate-700">{label}</a>)}
      <div className="mt-4 grid grid-cols-2 gap-2"><button onClick={()=>go('/login')} className="rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-800">{t.login}</button><button onClick={()=>go('/register/passenger')} className="rounded-xl bg-amber-500 py-3 text-sm font-extrabold text-slate-950">{t.book}</button></div>
      <button onClick={()=>go('/register/driver')} className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-bold text-white"><Bike size={17}/>{t.driver}</button>
    </div>}
  </header>
}