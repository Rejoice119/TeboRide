import React, { useEffect, useState } from 'react';
import { AlertCircle, Check, ShieldCheck, X } from 'lucide-react';
import { api } from '../api';
import BiometricVerification from './BiometricVerification';

const copy = {
  en: { title: 'Biometric identity verification', subtitle: 'Verify your identity to continue registration.', role: 'Registering as', rider: 'Passenger', driver: 'Driver', name: 'Full legal name (as printed on ID)', phone: 'Cameroon phone number', license: 'Driver license number', documentNumber: 'ID / passport number', password: 'Password (at least 8 characters)', pin: '4-digit quick access PIN', next: 'Create account', saving: 'Creating your account…', success: 'Account created', close: 'Close', required: 'Complete the biometric verification first.' },
  fr: { title: 'Vérification biométrique', subtitle: 'Vérifiez votre identité pour poursuivre l’inscription.', role: 'Inscription comme', rider: 'Passager', driver: 'Chauffeur', name: 'Nom complet (comme sur la pièce)', phone: 'Numéro camerounais', license: 'Numéro du permis', documentNumber: 'Numéro CNI / passeport', password: 'Mot de passe (8 caractères minimum)', pin: 'Code PIN rapide à 4 chiffres', next: 'Créer le compte', saving: 'Création du compte…', success: 'Compte créé', close: 'Fermer', required: 'Veuillez d’abord vérifier votre identité.' },
};

export default function BiometricModal({ initialRole = 'RIDER', onClose, lang = 'en' }) {
  const t = copy[lang] || copy.en;
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+237 6');
  const [license, setLicense] = useState('');
  const [documentNumber, setDocumentNumber] = useState('');
  const [password, setPassword] = useState('');
  const [quickPin, setQuickPin] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [registered, setRegistered] = useState(null);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const registration = { role, fullName: name.trim(), phoneNumber: phone.replace(/\s+/g, ''), licenseNumber: license.trim(), documentNumber: documentNumber.trim(), password, quickPin };

  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#0F172A]/80 p-3 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="my-5 w-full max-w-2xl rounded-3xl bg-white p-5 shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="biometric-title">
      <header className="mb-5 flex items-start justify-between gap-4">
        <div><span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-700"><ShieldCheck size={15} /> TeboRide identity check</span><h2 id="biometric-title" className="mt-3 text-2xl font-extrabold text-[#0F172A]">{registered ? t.success : t.title}</h2><p className="mt-1 text-sm text-slate-600">{t.subtitle}</p></div>
        <button onClick={onClose} aria-label={t.close} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"><X /></button>
      </header>
      {registered ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center"><Check className="mx-auto text-emerald-600" size={42} /><p className="mt-3 font-bold text-emerald-800">{registered.verificationStatus} · {registered.userId}</p><button onClick={onClose} className="mt-5 rounded-xl bg-[#0F172A] px-5 py-3 font-bold text-white">{t.close}</button></div> : <>
        <div className="mb-5 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold text-slate-700">{t.role}<select value={role} onChange={(e) => { setRole(e.target.value); setVerification(null); }} className="mt-1 block w-full rounded-xl border border-slate-300 p-3"><option value="RIDER">{t.rider}</option><option value="DRIVER">{t.driver}</option></select></label><label className="text-sm font-semibold text-slate-700">{t.name}<input required value={name} onChange={(e) => {setName(e.target.value);setVerification(null)}} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label><label className="text-sm font-semibold text-slate-700">{t.phone}<input required value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label><label className="text-sm font-semibold text-slate-700">{t.documentNumber}<input required value={documentNumber} onChange={(e) => {setDocumentNumber(e.target.value);setVerification(null)}} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label>{role === 'DRIVER' && <label className="text-sm font-semibold text-slate-700">{t.license}<input required value={license} onChange={(e) => setLicense(e.target.value)} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label>}<label className="text-sm font-semibold text-slate-700">{t.password}<input type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label><label className="text-sm font-semibold text-slate-700">{t.pin}<input type="password" required inputMode="numeric" pattern="[0-9]{4}" maxLength={4} autoComplete="off" value={quickPin} onChange={(e) => setQuickPin(e.target.value.replace(/\D/g, '').slice(0, 4))} className="mt-1 block w-full rounded-xl border border-slate-300 p-3" /></label></div>
        <BiometricVerification lang={lang} registration={registration} onRegistered={setRegistered} />
        {error && <p role="alert" className="mt-4 flex gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"><AlertCircle size={18} />{error}</p>}
      </>}
    </section>
  </div>;
}
