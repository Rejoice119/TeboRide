import React, { useState } from 'react';
import { Wallet, Smartphone, DollarSign, CheckCircle2, ShieldCheck, ArrowRight, Zap, RefreshCw } from 'lucide-react';

export default function PaymentSection({ lang }) {
  const [selectedMethod, setSelectedMethod] = useState('momo');

  const t = {
    en: {
      eyebrow: 'SEAMLESS CAMEROON PAYMENTS · ZERO HAGGLING',
      title: 'Pay Fast. Pay Fair. Exact XAF.',
      sub: 'Say goodbye to roadside arguments over small change and price renegotiations in the middle of traffic.',
      momoTitle: 'MTN Mobile Money',
      momoDesc: 'Automatic push prompt sent directly to your phone (*126#). Approve with your 5-digit MoMo PIN.',
      orangeTitle: 'Orange Money',
      orangeDesc: 'Instant USSD authorization push via Campay/Monetbil (#150#) straight into the platform escrow.',
      cashTitle: 'Exact Cash (Espèces)',
      cashDesc: 'Prefer cash? Hand the driver the exact locked upfront XAF price agreed before pickup. No surprise surcharges.',
      walletTitle: 'TeboWallet Balance',
      walletDesc: 'Top-up your corporate or personal commuter wallet for seamless 1-tap checkout.',
      compareOldTitle: 'Street Moto / Clando (The Old Way)',
      compareOld1: 'Arguing price under the rain',
      compareOld2: 'Driver claims "Je n’ai pas la monnaie"',
      compareOld3: 'Random pricing depending on your appearance',
      compareOld4: 'No receipt or proof of payment',
      compareNewTitle: 'The TeboRide Way',
      compareNew1: 'Upfront XAF calculated on exact distance',
      compareNew2: 'Instant push to MTN MoMo or Orange Money',
      compareNew3: 'Guaranteed fixed fare locked before boarding',
      compareNew4: 'Digital audit trail & receipt for every ride',
    },
    fr: {
      eyebrow: 'PAIEMENTS LOCAUX AU CAMEROUN · SANS MONNAYAGE',
      title: 'Payez Vite. Payez Juste. En XAF.',
      sub: 'Fini les disputes interminables sur la monnaie et les augmentations de prix improvisées au feu rouge.',
      momoTitle: 'MTN Mobile Money',
      momoDesc: 'Notification automatique directe sur votre téléphone (*126#). Validez simplement avec votre code secret MoMo.',
      orangeTitle: 'Orange Money',
      orangeDesc: 'Push USSD instantané via passerelle certifiée (#150#) avec confirmation immédiate sur l’application.',
      cashTitle: 'Espèces avec Tarif Bloqué',
      cashDesc: 'Vous préférez le liquide ? Réglez exactement le montant XAF convenu à l’avance. Zéro surplus surprise.',
      walletTitle: 'Portefeuille TeboWallet',
      walletDesc: 'Rechargez votre solde entreprise ou particulier pour un paiement en un clic sans friction.',
      compareOldTitle: 'Moto de Rue / Clando (L’Ancien Monde)',
      compareOld1: 'Négocier sous la pluie battante au carrefour',
      compareOld2: 'Le chauffeur affirme « Je n’ai pas la monnaie »',
      compareOld3: 'Tarif à la tête du client et selon l’heure',
      compareOld4: 'Aucune preuve de paiement ni reçu pour l’entreprise',
      compareNewTitle: 'L’Expérience TeboRide',
      compareNew1: 'Prix XAF transparent calculé au kilomètre réel',
      compareNew2: 'Paiement sans contact par MTN MoMo ou Orange Money',
      compareNew3: 'Tarif garanti et bloqué avant même de monter',
      compareNew4: 'Reçu numérique et historique de trajet certifié',
    },
  }[lang];

  return (
    <section id="payments" className="py-16 lg:py-24 bg-white border-b border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-[#80a941]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#556960]">
            {t.sub}
          </p>
        </div>

        {/* 4 Payment Rails Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* MTN MoMo */}
          <div
            onClick={() => setSelectedMethod('momo')}
            className={`p-6 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
              selectedMethod === 'momo'
                ? 'bg-[#fffde8] border-[#f59e0b] shadow-md'
                : 'bg-[#f7f8f3] border-gray-200/80 hover:border-gray-300'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-[#ffcc00] flex items-center justify-center font-display font-black text-[#004f71] text-base shadow-sm">
              MoMo
            </div>
            <h3 className="font-bold text-[#0e302a] text-base">{t.momoTitle}</h3>
            <p className="text-xs text-[#556960] leading-relaxed">{t.momoDesc}</p>
          </div>

          {/* Orange Money */}
          <div
            onClick={() => setSelectedMethod('orange')}
            className={`p-6 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
              selectedMethod === 'orange'
                ? 'bg-[#fff5ee] border-[#ff7900] shadow-md'
                : 'bg-[#f7f8f3] border-gray-200/80 hover:border-gray-300'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-[#ff7900] flex items-center justify-center font-display font-black text-white text-base shadow-sm">
              OM
            </div>
            <h3 className="font-bold text-[#0e302a] text-base">{t.orangeTitle}</h3>
            <p className="text-xs text-[#556960] leading-relaxed">{t.orangeDesc}</p>
          </div>

          {/* Cash */}
          <div
            onClick={() => setSelectedMethod('cash')}
            className={`p-6 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
              selectedMethod === 'cash'
                ? 'bg-[#f2f7f5] border-[#10b981] shadow-md'
                : 'bg-[#f7f8f3] border-gray-200/80 hover:border-gray-300'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-[#10b981] flex items-center justify-center text-white shadow-sm">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0e302a] text-base">{t.cashTitle}</h3>
            <p className="text-xs text-[#556960] leading-relaxed">{t.cashDesc}</p>
          </div>

          {/* TeboWallet */}
          <div
            onClick={() => setSelectedMethod('wallet')}
            className={`p-6 rounded-3xl border-2 transition-all cursor-pointer space-y-3 ${
              selectedMethod === 'wallet'
                ? 'bg-[#f0f4f2] border-[#0e302a] shadow-md'
                : 'bg-[#f7f8f3] border-gray-200/80 hover:border-gray-300'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-[#0e302a] flex items-center justify-center text-[#c5f36b] shadow-sm">
              <Wallet className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-[#0e302a] text-base">{t.walletTitle}</h3>
            <p className="text-xs text-[#556960] leading-relaxed">{t.walletDesc}</p>
          </div>

        </div>

        {/* Side-by-Side Comparison: Old Way vs TeboRide */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Old Way */}
          <div className="bg-red-50/60 border border-red-200/80 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="text-xs font-bold text-red-600 uppercase tracking-wider">
              {t.compareOldTitle}
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-red-950 font-medium">
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-200 text-red-800 flex items-center justify-center text-xs shrink-0 mt-0.5">✕</span>
                <span>{t.compareOld1}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-200 text-red-800 flex items-center justify-center text-xs shrink-0 mt-0.5">✕</span>
                <span>{t.compareOld2}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-200 text-red-800 flex items-center justify-center text-xs shrink-0 mt-0.5">✕</span>
                <span>{t.compareOld3}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-red-200 text-red-800 flex items-center justify-center text-xs shrink-0 mt-0.5">✕</span>
                <span>{t.compareOld4}</span>
              </div>
            </div>
          </div>

          {/* TeboRide Way */}
          <div className="bg-[#0e302a] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-xl">
            <div className="text-xs font-bold text-[#c5f36b] uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.compareNewTitle}</span>
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-[#e1ede8] font-medium">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#c5f36b] shrink-0 mt-0.5" />
                <span>{t.compareNew1}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#c5f36b] shrink-0 mt-0.5" />
                <span>{t.compareNew2}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#c5f36b] shrink-0 mt-0.5" />
                <span>{t.compareNew3}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#c5f36b] shrink-0 mt-0.5" />
                <span>{t.compareNew4}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
