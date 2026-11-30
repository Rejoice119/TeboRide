import React, { useState } from 'react';
import { KeyRound, ShieldCheck, CheckCircle2, ArrowRight, Smartphone, RefreshCw, AlertTriangle, Lock } from 'lucide-react';

export default function PinHandshakeDemo({ lang }) {
  const [pinDigits, setPinDigits] = useState(['7', '2', '9', '4']);
  const [enteredDigits, setEnteredDigits] = useState(['', '', '', '']);
  const [status, setStatus] = useState('WAITING'); // 'WAITING' | 'MATCH' | 'MISMATCH'

  const handleSimulateHandshake = () => {
    // Generate new random PIN
    const newPin = Array.from({ length: 4 }, () => Math.floor(Math.random() * 10).toString());
    setPinDigits(newPin);
    setEnteredDigits(['', '', '', '']);
    setStatus('WAITING');

    // Simulate driver typing
    newPin.forEach((digit, index) => {
      setTimeout(() => {
        setEnteredDigits((prev) => {
          const next = [...prev];
          next[index] = digit;
          return next;
        });
        if (index === 3) {
          setStatus('MATCH');
        }
      }, (index + 1) * 350);
    });
  };

  const t = {
    en: {
      eyebrow: 'CRYPTOGRAPHIC TRIP HANDSHAKE',
      title: 'The 4-Digit Security PIN',
      sub: 'How TeboRide eliminates phantom trips and rogue drivers in crowded African transit intersections.',
      step1Title: '1. Server Issues Your PIN',
      step1Desc: 'When your driver is dispatched, the API generates an encrypted 4-digit token hashed in the database.',
      step2Title: '2. Meet Your Driver & Moto',
      step2Desc: 'Confirm the license plate, verified face badge, and helmet. You share your 4-digit PIN verbally.',
      step3Title: '3. Handshake Unlocks Trip',
      step3Desc: 'The driver enters the PIN in their app. Only when verified does the trip switch to IN_PROGRESS.',
      passengerScreen: 'Passenger Screen',
      driverTerminal: 'Driver Terminal Input',
      simulateBtn: 'Simulate Live Handshake',
      statusWaiting: 'STATUS: WAITING AT PICKUP',
      statusVerified: 'VERIFIED! TRIP TRANSITIONED TO IN_PROGRESS',
      benefitTitle: 'Zero Ride Hijacking Guarantee',
      benefitDesc: 'In bustling areas like Ndokoti or Bastos, several bikes might arrive at once. The PIN guarantees you never board the wrong vehicle.',
    },
    fr: {
      eyebrow: 'SÉCURISATION DU DÉPART PAR CODE PIN',
      title: 'Le Handshake PIN à 4 Chiffres',
      sub: 'Comment TeboRide élimine les faux chauffeurs et les erreurs de moto dans les carrefours bondés.',
      step1Title: '1. Le Serveur Génère Votre PIN',
      step1Desc: 'Dès l’attribution de la course, le serveur génère un code secret temporaire hashé dans la base MySQL.',
      step2Title: '2. Rencontre avec le Chauffeur',
      step2Desc: 'Vous vérifiez la plaque, le visage certifié et le casque. Vous lui communiquez votre code à 4 chiffres.',
      step3Title: '3. Déverrouillage de la Course',
      step3Desc: 'Le chauffeur saisit le code sur son application. La course passe alors instantanément à EN COURS.',
      passengerScreen: 'Écran Passager',
      driverTerminal: 'Terminal du Chauffeur',
      simulateBtn: 'Simuler le Handshake en Direct',
      statusWaiting: 'STATUT : CHAUFFEUR ARRIVÉ AU POINT DE RENCONTRE',
      statusVerified: 'VALIDÉ ! LA COURSE PASSE À EN COURS (IN_PROGRESS)',
      benefitTitle: 'Garantie Zéro Confusion de Véhicule',
      benefitDesc: 'Aux carrefours très fréquentés comme Ndokoti ou Bastos, plusieurs motos attendent. Le PIN vous protège à 100%.',
    },
  }[lang];

  return (
    <section id="handshake" className="py-16 lg:py-24 bg-[#0e302a] text-white relative overflow-hidden bg-dots-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c5f36b]/15 text-[#c5f36b] text-xs font-extrabold uppercase tracking-wider">
            <KeyRound className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#a3b8b0]">
            {t.sub}
          </p>
        </div>

        {/* Interactive Handshake Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Passenger Screen Mockup */}
          <div className="lg:col-span-5 bg-[#143a31] border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-center justify-between text-xs text-[#a3b8b0] border-b border-white/10 pb-3">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#c5f36b]">
                <Smartphone className="w-4 h-4" />
                <span>{t.passengerScreen}</span>
              </span>
              <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded text-white">Rider App</span>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-[#a3b8b0]">Your Secure Trip PIN:</div>
              <div className="flex items-center justify-center gap-3 py-4 bg-[#0e302a] rounded-2xl border border-white/10">
                {pinDigits.map((digit, i) => (
                  <div
                    key={i}
                    className="w-12 h-14 rounded-xl bg-white/5 border-2 border-[#c5f36b] flex items-center justify-center font-display font-black text-2xl text-[#c5f36b] shadow-inner"
                  >
                    {digit}
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-[#a3b8b0] text-center leading-relaxed">
              Show or read these 4 digits to your driver only after checking their vehicle registration and face.
            </p>
          </div>

          {/* Center Transition & Action */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center gap-4 py-2">
            <button
              onClick={handleSimulateHandshake}
              className="w-14 h-14 rounded-2xl bg-[#c5f36b] hover:bg-[#b5e855] text-[#0e302a] flex items-center justify-center shadow-lg hover:rotate-180 transition-all duration-500"
              title={t.simulateBtn}
            >
              <RefreshCw className="w-6 h-6" />
            </button>
            <button
              onClick={handleSimulateHandshake}
              className="text-xs font-bold text-[#c5f36b] hover:underline text-center"
            >
              {t.simulateBtn}
            </button>
          </div>

          {/* Driver Terminal Mockup */}
          <div className="lg:col-span-5 bg-[#143a31] border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-center justify-between text-xs text-[#a3b8b0] border-b border-white/10 pb-3">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#c5f36b]">
                <ShieldCheck className="w-4 h-4" />
                <span>{t.driverTerminal}</span>
              </span>
              <span className="text-[11px] bg-white/10 px-2 py-0.5 rounded text-white">Driver App</span>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-[#a3b8b0]">Entered PIN Verification:</div>
              <div className="flex items-center justify-center gap-3 py-4 bg-[#0e302a] rounded-2xl border border-white/10">
                {enteredDigits.map((digit, i) => (
                  <div
                    key={i}
                    className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center font-display font-black text-2xl transition-all ${
                      status === 'MATCH'
                        ? 'bg-[#10b981]/20 border-[#10b981] text-[#10b981]'
                        : digit
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-white/5 border-white/20 text-gray-500'
                    }`}
                  >
                    {digit || '•'}
                  </div>
                ))}
              </div>
            </div>

            {/* Dynamic Status Banner */}
            <div className={`p-3 rounded-xl text-center text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              status === 'MATCH'
                ? 'bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30'
                : 'bg-white/5 text-[#a3b8b0] border border-white/10'
            }`}>
              {status === 'MATCH' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.statusVerified}</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>{t.statusWaiting}</span>
                </>
              )}
            </div>
          </div>

        </div>

        {/* 3 Step Explanation Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-14 pt-12 border-t border-white/10">
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
            <div className="text-xs font-bold text-[#c5f36b] uppercase">{t.step1Title}</div>
            <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.step1Desc}</p>
          </div>
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
            <div className="text-xs font-bold text-[#c5f36b] uppercase">{t.step2Title}</div>
            <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.step2Desc}</p>
          </div>
          <div className="bg-white/5 p-5 rounded-2xl border border-white/10 space-y-2">
            <div className="text-xs font-bold text-[#c5f36b] uppercase">{t.step3Title}</div>
            <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.step3Desc}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
