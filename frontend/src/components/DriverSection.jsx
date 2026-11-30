import React from 'react';
import { Bike, ShieldCheck, DollarSign, Wallet, ArrowRight, CheckCircle2, Award, Sparkles } from 'lucide-react';

export default function DriverSection({ onOpenAuth, lang }) {
  const t = {
    en: {
      eyebrow: 'PARTNER WITH TEBORIDE',
      title: 'Drive with Pride. Earn with Dignity.',
      sub: 'Join Cameroon’s network of elite verified moto and car drivers. Higher earnings, daily MoMo payouts, and 100% verified passengers.',
      stat1: 'Up to 140,000 XAF',
      stat1Sub: 'Average weekly driver earnings',
      stat2: 'Daily MoMo Payouts',
      stat2Sub: 'Direct to MTN or Orange Money',
      stat3: 'Free Gear Subsidies',
      stat3Sub: 'Helmets, vests & umbrella mounts',
      point1Title: 'Keep More of Your Money',
      point1Desc: 'Industry-lowest platform fee. No arbitrary roadside deductions or surprise commission hikes.',
      point2Title: 'Daily Cashouts Every Evening',
      point2Desc: 'Automated digital payouts directly to your MTN Mobile Money or Orange Money account without waiting.',
      point3Title: 'Safe Passengers Only',
      point3Desc: 'No anonymous riders. Every passenger is facially verified by AWS before they can request your vehicle.',
      cta: 'Register as a Driver Today',
      disclaimer: 'Requires valid Cameroonian National ID (CNI) and Category A or B Driver’s License.',
    },
    fr: {
      eyebrow: 'DEVENEZ CONDUCTEUR PARTENAIRE',
      title: 'Roulez avec Fierté. Gagnez en Sécurité.',
      sub: 'Rejoignez le réseau d’élite des conducteurs certifiés à Douala et Yaoundé. Revenus garantis, virements MoMo quotidiens et passagers vérifiés.',
      stat1: 'Jusqu’à 140 000 XAF',
      stat1Sub: 'Revenu moyen hebdomadaire',
      stat2: 'Paiements MoMo Quotidiens',
      stat2Sub: 'Virement direct sur MTN ou Orange',
      stat3: 'Équipements Subventionnés',
      stat3Sub: 'Casques, gilets et supports parasols',
      point1Title: 'Conservez le Fruit de Vos Efforts',
      point1Desc: 'La commission la plus basse du secteur. Aucune ponction cachée ni changement de règle arbitraire.',
      point2Title: 'Encaissement Chaque Soir',
      point2Desc: 'Vos gains de la journée sont versés chaque soir automatiquement sur votre compte MTN ou Orange Money.',
      point3Title: 'Des Passagers 100% Identifiés',
      point3Desc: 'Fini les clients anonymes suspects la nuit. Chaque passager est authentifié par biométrie faciale AWS.',
      cta: 'Postuler comme Chauffeur Partenaire',
      disclaimer: 'Exige une CNI camerounaise valide et un permis de conduire de catégorie A ou B.',
    },
  }[lang];

  return (
    <section id="drivers" className="py-16 lg:py-24 bg-[#0e302a] text-white relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c5f36b]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#16463d] rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Driver Pitch */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5f36b]/20 text-[#c5f36b] text-xs font-extrabold uppercase tracking-wider">
              <Bike className="w-3.5 h-3.5" />
              <span>{t.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              {t.title}
            </h2>

            <p className="text-base text-[#a3b8b0] leading-relaxed max-w-xl">
              {t.sub}
            </p>

            {/* Benefit points */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#c5f36b]/20 text-[#c5f36b] flex items-center justify-center shrink-0 mt-0.5">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{t.point1Title}</h3>
                  <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.point1Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#c5f36b]/20 text-[#c5f36b] flex items-center justify-center shrink-0 mt-0.5">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{t.point2Title}</h3>
                  <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.point2Desc}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#c5f36b]/20 text-[#c5f36b] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{t.point3Title}</h3>
                  <p className="text-xs text-[#a3b8b0] leading-relaxed">{t.point3Desc}</p>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4 space-y-2">
              <button
                onClick={() => onOpenAuth('DRIVER')}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#c5f36b] hover:bg-[#b5e855] text-[#0e302a] rounded-xl font-display font-extrabold text-sm sm:text-base shadow-lg transition-all"
              >
                <span>{t.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-[11px] text-[#718f83]">
                {t.disclaimer}
              </div>
            </div>

          </div>

          {/* Right Column: Earnings Highlight Box */}
          <div className="lg:col-span-5 bg-[#143a31] border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#c5f36b]">
                DRIVER EARNINGS BENCHMARK
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#c5f36b]/20 text-[#c5f36b]">
                DOUALA & YAOUNDÉ
              </span>
            </div>

            <div className="space-y-6">
              <div className="p-4 bg-[#0e302a] rounded-2xl border border-white/10 space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-display text-[#c5f36b]">
                  {t.stat1}
                </div>
                <div className="text-xs text-[#a3b8b0]">{t.stat1Sub}</div>
              </div>

              <div className="p-4 bg-[#0e302a] rounded-2xl border border-white/10 space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-display text-white">
                  {t.stat2}
                </div>
                <div className="text-xs text-[#a3b8b0]">{t.stat2Sub}</div>
              </div>

              <div className="p-4 bg-[#0e302a] rounded-2xl border border-white/10 space-y-1">
                <div className="text-2xl sm:text-3xl font-black font-display text-white">
                  {t.stat3}
                </div>
                <div className="text-xs text-[#a3b8b0]">{t.stat3Sub}</div>
              </div>
            </div>

            <div className="pt-2 text-center text-xs text-[#a3b8b0]">
              Instant onboarding with selfie facial biometric indexing.
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
