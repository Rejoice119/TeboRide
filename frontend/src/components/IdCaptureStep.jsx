import React, { useEffect, useState } from 'react';
import { RefreshCw, Upload } from 'lucide-react';
import CameraCapture from './CameraCapture';

export default function IdCaptureStep({ lang, value, onChange, onNext }) {
  const [preview, setPreview] = useState('');
  useEffect(() => { if (!value) { setPreview(''); return; } const url = URL.createObjectURL(value); setPreview(url); return () => URL.revokeObjectURL(url); }, [value]);
  const fr = lang === 'fr';
  return <section className="space-y-3"><div><h3 className="font-bold text-[#0F172A]">{fr ? '1. Document d’identité' : '1. Identification document'}</h3><p className="text-sm text-slate-600">{fr ? 'Importez une photo ou photographiez votre carte nationale ou passeport.' : 'Upload a photo or use your rear camera to capture your national ID or passport.'}</p></div>
    {preview ? <div className="space-y-3"><img src={preview} alt={fr ? 'Aperçu du document' : 'ID document preview'} className="max-h-56 w-full rounded-2xl border border-slate-200 bg-slate-50 object-contain"/><div className="flex flex-wrap gap-2"><label className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700">{fr ? 'Importer / remplacer' : 'Upload / replace'}<input type="file" accept="image/jpeg,image/png" className="sr-only" onChange={(e) => e.target.files?.[0] && onChange(e.target.files[0])}/></label><button type="button" onClick={() => onChange(null)} className="flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-bold"><RefreshCw size={15}/>{fr ? 'Reprendre' : 'Retake'}</button></div></div> : <><label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 p-3 text-sm font-bold"><Upload size={16}/>{fr ? 'Choisir une photo' : 'Choose image file'}<input type="file" accept="image/jpeg,image/png" className="sr-only" onChange={(e) => e.target.files?.[0] && onChange(e.target.files[0])}/></label><div className="text-center text-xs font-bold uppercase text-slate-400">{fr ? 'ou' : 'or'}</div><CameraCapture lang={lang} mode="environment" onCapture={onChange}/></>}
    <button type="button" disabled={!value} onClick={onNext} className="w-full rounded-xl bg-[#0F172A] px-4 py-3 font-bold text-white disabled:opacity-40">{fr ? 'Continuer vers le selfie' : 'Continue to selfie'}</button>
  </section>;
}
