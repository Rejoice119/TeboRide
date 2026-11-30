import React from 'react';
import { ShieldCheck, MapPin, ArrowRight, ArrowUpRight, Star, KeyRound, Bike, Umbrella, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenAuth, onScrollToFares, lang }) {
  const content = {
    en: {
      badge: 'CAMEROON RIDE-HAILING · DOUALA & YAOUNDÉ',
      title1: 'Your city, in motion.',
      title2: 'Safe, verified, upfront.',
      sub: 'Cameroon’s premier verified ride platform. Move freely across Douala and Yaoundé with transparent XAF pricing, AWS facial biometric security, and rain-ready motorcycle canopy protection.',
      ctaEstimate: 'Estimate Your Fare',
      ctaRegister: 'Verify Your Identity',
      statFares: '200 XAF Base Fare',
      statFaresSub: 'Zero haggling, locked upfront',
      statBiometrics: '95% AWS Match',
      statBiometricsSub: 'One person, one account',
      statPin: '4-Digit Handshake',
      statPinSub: 'Cryptographic trip PIN',
      statRating: '4.9 / 5.0 Rating',
      statRatingSub: 'Over 12,000+ safe rides',
      previewCity: 'DOUALA · AKWA TO BONAMOUSSADI',
      driverName: 'Jean-Paul M.',
      driverStatus: 'AWS Face-Verified Driver · 125cc Moto',
      ridePickup: 'Akwa (Boulevard de la Liberté)',
      rideDropoff: 'Bonamoussadi (Carrefour Market)',
      rideFare: '1,150 XAF',
      fareType: 'Upfront Fare · MTN MoMo Confirmed',
      pinLabel: 'Trip Handshake PIN',
      umbrellaTag: 'Umbrella Canopy Equipped',
      helmetTag: 'Helmet Included',
    },
    fr: {
      badge: 'VTC & MOTO-TAXIS AU CAMEROUN · DOUALA & YAOUNDÉ',
      title1: 'Votre ville, en mouvement.',
      title2: 'Sûr, vérifié, sans palabres.',
      sub: 'La première plateforme de mobilité certifiée au Cameroun. Déplacez-vous à Douala et Yaoundé avec des tarifs XAF transparents fixés à l’avance, une biométrie faciale AWS et des motos équipées de parasols de pluie.',
      ctaEstimate: 'Estimer Mon Trajet',
      ctaRegister: 'Vérifier Mon Compte',
      statFares: 'Tarif Base 200 XAF',
      statFaresSub: 'Zéro négociation, prix bloqué',
      statBiometrics: '95% Précision AWS',
      statBiometricsSub: 'Une personne, un compte',
      statPin: 'Code PIN à 4 Chiffres',
      statPinSub: 'Sécurité départ infaillible',
      statRating: 'Note de 4.9 / 5.0',
      statRatingSub: 'Plus de 12 000 trajets sûrs',
      previewCity: 'DOUALA · AKWA VERS BONAMOUSSADI',
      driverName: 'Jean-Paul M.',
      driverStatus: 'Chauffeur Vérifié AWS · Moto 125cc',
      ridePickup: 'Akwa (Boulevard de la Liberté)',
      rideDropoff: 'Bonamoussadi (Carrefour Market)',
      rideFare: '1 150 XAF',
      fareType: 'Tarif Fixe · MTN MoMo Validé',
      pinLabel: 'Code PIN de Sécurité',
      umbrellaTag: 'Parapluie Anti-Pluie Équipé',
      helmetTag: 'Casque Passager Fourni',
    },
  }[lang];

  return (
    <section id="home" className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-[#f7f8f3] bg-grid-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0e302a]/8 border border-[#0e302a]/15 text-xs font-bold tracking-wider text-[#0e302a]">
              <span className="w-2 h-2 rounded-full bg-[#c5f36b] shadow-[0_0_8px_#c5f36b]"></span>
              <span>{content.badge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0e302a] font-display leading-[1.08]">
              {content.title1}
              <br />
              <span className="text-[#80a941] underline decoration-[#c5f36b] decoration-wavy decoration-2 underline-offset-8">
                {content.title2}
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#556960] max-w-2xl leading-relaxed">
              {content.sub}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onScrollToFares}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0e302a] text-white hover:bg-[#18473e] rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all"
              >
                <span>{content.ctaEstimate}</span>
                <ArrowRight className="w-4 h-4 text-[#c5f36b]" />
              </button>

              <button
                onClick={() => onOpenAuth('RIDER')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white border border-[#0e302a]/20 text-[#0e302a] hover:bg-gray-50 rounded-xl font-bold text-sm shadow-sm transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-[#80a941]" />
                <span>{content.ctaRegister}</span>
                <ArrowUpRight className="w-4 h-4 text-[#80a941]" />
              </button>
            </div>

            {/* Key Stats Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#0e302a]/10">
              <div className="space-y-1">
                <div className="text-lg sm:text-xl font-black font-display text-[#0e302a]">{content.statFares}</div>
                <div className="text-xs text-[#6e8077]">{content.statFaresSub}</div>
              </div>
              <div className="space-y-1">
                <div className="text-lg sm:text-xl font-black font-display text-[#0e302a]">{content.statBiometrics}</div>
                <div className="text-xs text-[#6e8077]">{content.statBiometricsSub}</div>
              </div>
              <div className="space-y-1">
                <div className="text-lg sm:text-xl font-black font-display text-[#0e302a]">{content.statPin}</div>
                <div className="text-xs text-[#6e8077]">{content.statPinSub}</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-lg sm:text-xl font-black font-display text-[#0e302a]">
                  <Star className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                  <span>4.9</span>
                </div>
                <div className="text-xs text-[#6e8077]">{content.statRatingSub}</div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Live Ride Mockup Card */}
          <div className="lg:col-span-5 relative">
            {/* Background Decorative Rings */}
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#c5f36b]/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#0e302a]/10 rounded-full blur-2xl pointer-events-none"></div>

            {/* Ride Card */}
            <div className="relative bg-white rounded-3xl border border-[#0e302a]/10 p-6 sm:p-7 shadow-xl space-y-6">
              
              {/* Card Header with Status */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] animate-ping"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0e302a]">{content.previewCity}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#c5f36b]/40 text-[#0e302a] text-[11px] font-bold">
                  ACTIVE DISPATCH
                </span>
              </div>

              {/* Driver & Vehicle Profile */}
              <div className="flex items-center gap-4 bg-[#f7f8f3] p-4 rounded-2xl border border-[#0e302a]/5">
                <div className="relative">
                  <div className="w-14 h-14 rounded-2xl bg-[#0e302a] text-[#c5f36b] flex items-center justify-center font-display font-black text-xl shadow-sm">
                    JP
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#10b981] border-2 border-white flex items-center justify-center text-white" title="AWS Face Match 95%">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-[#0e302a] text-sm">{content.driverName}</h3>
                    <span className="text-xs text-amber-500 font-bold">★ 4.96</span>
                  </div>
                  <p className="text-xs text-[#6e8077]">{content.driverStatus}</p>
                  <div className="flex items-center gap-2 pt-1 text-[11px] font-semibold text-[#18473e]">
                    <span className="inline-flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-gray-200">
                      <Umbrella className="w-3 h-3 text-[#0e302a]" /> {content.umbrellaTag}
                    </span>
                  </div>
                </div>
              </div>

              {/* Route Visualizer */}
              <div className="space-y-3 relative pl-6 border-l-2 border-dashed border-[#0e302a]/20 ml-3">
                <div className="relative">
                  <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-[#10b981] border-2 border-white shadow-sm"></span>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a9991]">Pickup</div>
                  <div className="text-xs font-semibold text-[#0e302a]">{content.ridePickup}</div>
                </div>
                <div className="relative pt-1">
                  <span className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-[#e76f51] border-2 border-white shadow-sm"></span>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#8a9991]">Destination</div>
                  <div className="text-xs font-semibold text-[#0e302a]">{content.rideDropoff}</div>
                </div>
              </div>

              {/* Handshake PIN & Fare Banner */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {/* 4-digit PIN container */}
                <div className="bg-[#0e302a] text-white p-3 rounded-2xl flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#c5f36b] tracking-wider uppercase">
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>{content.pinLabel}</span>
                  </div>
                  <div className="text-2xl font-black font-display tracking-widest text-white mt-1">
                    4 8 2 1
                  </div>
                  <div className="text-[9px] text-[#c5f36b]/80 mt-1">Give to driver on arrival</div>
                </div>

                {/* Locked Upfront Fare */}
                <div className="bg-[#c5f36b]/20 border border-[#c5f36b] p-3 rounded-2xl flex flex-col justify-between">
                  <div className="text-[10px] font-bold text-[#0e302a] tracking-wider uppercase">
                    Upfront Fare
                  </div>
                  <div className="text-xl font-extrabold font-display text-[#0e302a] mt-1">
                    {content.rideFare}
                  </div>
                  <div className="text-[9px] font-semibold text-[#0e302a]/80 mt-1">
                    MTN MoMo Confirmed
                  </div>
                </div>
              </div>

            </div>

            {/* Floating verification badge */}
            <div className="hidden sm:flex absolute -bottom-5 -right-5 bg-white border border-[#0e302a]/10 rounded-2xl p-3 shadow-lg items-center gap-3 animate-float">
              <div className="w-10 h-10 rounded-xl bg-[#c5f36b] text-[#0e302a] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-xs">
                <div className="font-extrabold text-[#0e302a]">Biometric ID Guard</div>
                <div className="text-[#6e8077]">AWS Rekognition 95% Match</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
