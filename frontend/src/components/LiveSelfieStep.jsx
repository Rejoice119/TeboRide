import React, { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import CameraCapture from './CameraCapture';

export default function LiveSelfieStep({ lang, value, onChange, onBack, onVerify, loading }) {
  const [preview, setPreview] = useState('');
  useEffect(() => { if (!value) { setPreview(''); return; } const url = URL.createObjectURL(value); setPreview(url); return () => URL.revokeObjectURL(url); }, [value]);
  const fr = lang === 'fr';
  return <section className="space-y-3"><div><h3 className="font-bold text-[#0F172A]">{fr ? '2. Selfie en direct' : '2. Live selfie'}</h3><p className="text-sm text-slate-600">{fr ? 'Centrez votre visage dans l’ovale, assurez un bon éclairage et retirez vos lunettes de soleil.' : 'Center your face in the oval, ensure good lighting, and remove sunglasses.'}</p></div>
    {preview ? <div className="space-y-3"><img src={preview} alt={fr ? 'Aperçu du selfie' : 'Selfie preview'} className="mx-auto max-h-64 rounded-2xl border border-slate-200 object-contain"/><button type="button" onClick={() => onChange(null)} className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold"><RefreshCw size={15}/>{fr ? 'Reprendre le selfie' : 'Retake selfie'}</button></div> : <CameraCapture lang={lang} mode="user" onCapture={onChange}/>}
    <div className="flex gap-2"><button type="button" onClick={onBack} className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-700">{fr ? 'Retour' : 'Back'}</button><button type="button" disabled={!value || loading} onClick={onVerify} className="flex-1 rounded-xl bg-[#F59E0B] px-4 py-3 font-extrabold text-[#0F172A] disabled:opacity-40">{loading ? (fr ? 'Analyse du visage…' : 'Analyzing facial features & verifying ID…') : (fr ? 'Vérifier mon identité' : 'Verify my identity')}</button></div>
  </section>;
}
