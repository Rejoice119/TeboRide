import React, { useState } from 'react';
import imageCompression from 'browser-image-compression';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { api } from '../api';
import IdCaptureStep from './IdCaptureStep';
import LiveSelfieStep from './LiveSelfieStep';

export default function BiometricVerification({ lang = 'en', registration, onRegistered }) {
  const [step, setStep] = useState(0);
  const [idCard, setIdCard] = useState(null);
  const [selfie, setSelfie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const fr = lang === 'fr';

  async function verify() {
    if (!idCard || !selfie) return;
    setLoading(true); setError(''); setResult(null);
    try {
      const options = { maxSizeMB: 0.49, maxWidthOrHeight: 1024, useWebWorker: true };
      const [smallId, smallSelfie] = await Promise.all([imageCompression(idCard, options), imageCompression(selfie, options)]);
      const response = await api.registerVerified({ ...registration, id_card: smallId, selfie: smallSelfie });
      setResult({ ...response, verified: true }); onRegistered(response);
    } catch (e) { setError(e.message || (fr ? 'Vérification impossible. Réessayez.' : 'Could not verify identity. Please try again.')); }
    finally { setLoading(false); }
  }

  return <div className="rounded-2xl border border-slate-200 p-4 sm:p-5">
    {!result?.verified && <div className="mb-4 flex items-center gap-2 text-xs font-bold text-slate-500"><span className={`rounded-full px-3 py-1 ${step === 0 ? 'bg-amber-100 text-amber-900' : 'bg-slate-100'}`}>{fr ? 'Document' : 'ID document'}</span><span>→</span><span className={`rounded-full px-3 py-1 ${step === 1 ? 'bg-amber-100 text-amber-900' : 'bg-slate-100'}`}>{fr ? 'Selfie' : 'Live selfie'}</span></div>}
    {result?.verified ? <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800"><CheckCircle2 /><div><b>{fr ? 'Compte créé et identité vérifiée' : 'Account created and identity verified'}</b><p className="text-sm">{fr ? 'Score de confiance' : 'Confidence score'}: {result.confidenceScore}% · {result.userId}</p></div></div> : step === 0 ? <IdCaptureStep lang={lang} value={idCard} onChange={(file) => { setIdCard(file); setError(''); }} onNext={() => { setError(''); setStep(1); }} /> : <LiveSelfieStep lang={lang} value={selfie} onChange={(file) => { setSelfie(file); setError(''); }} onBack={() => { setStep(0); setError(''); }} onVerify={verify} loading={loading} />}
    {error && <p role="alert" className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"><AlertCircle size={17} className="mt-0.5 shrink-0" />{error}</p>}
  </div>;
}
