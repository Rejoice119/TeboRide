import React from 'react';
import {ShieldCheck,KeyRound,Users,MapPin} from 'lucide-react';
import {translations} from '../translations';
export default function SafetySection({lang}) {
 const t=translations[lang].safety;
 const items=[[ShieldCheck,t.face,t.faceText],[KeyRound,t.pin,t.pinText],[Users,t.trust,t.trustText],[MapPin,t.gps,t.gpsText]];
 return <section id="safety" className="bg-slate-900 py-16 text-white sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="max-w-2xl"><span className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-400">{t.eyebrow}</span><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{t.title}</h2></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(([Icon,title,body])=><article key={title} className="rounded-2xl border border-white/10 bg-white/[.06] p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300"><Icon size={21}/></span><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{body}</p></article>)}</div></div></section>
}

