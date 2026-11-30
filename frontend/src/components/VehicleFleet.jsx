import React from 'react';
import { Bike, CarFront, Users, Umbrella, ShieldCheck, Wind, Sparkles } from 'lucide-react';

export default function VehicleFleet({ lang }) {
  const t = {
    en: {
      eyebrow: 'PLATFORM VEHICLE TIERS',
      title: 'Built for Every Journey in Cameroon',
      sub: 'From solo quick trips weaving through Akwa traffic to executive airport rides to Nsimalen.',
      motoTitle: 'TeboMoto Express',
      motoTag: 'Agile & Rain-Ready',
      motoDesc: 'The essential urban heartbeat. Beats Douala and Yaoundé congestion with safety helmets and optional umbrella canopies.',
      motoCap: '1 to 2 Passengers (Max)',
      motoEngine: '125cc Standard Engine',
      motoFeat1: 'Passenger helmet & reflective vest',
      motoFeat2: 'Rain canopy shield option (+100 XAF)',
      motoFeat3: 'Base 200 XAF + 150 XAF/km',
      carBasicTitle: 'TeboCar Basic',
      carBasicTag: 'Economical Commute',
      carBasicDesc: 'Clean, reliable sedans and compact cars for daily commutes, shopping runs, and affordable point-to-point transit.',
      carBasicCap: 'Up to 4 Passengers',
      carBasicFeat1: 'Verified driver & vehicle inspection',
      carBasicFeat2: 'Standard trunk luggage capacity',
      carBasicFeat3: 'Great for daily work commutes',
      carComfortTitle: 'TeboCar Comfort',
      carComfortTag: 'Chilled AC & Spacious',
      carComfortDesc: 'Modern air-conditioned sedans for hot afternoon rides in Douala. Quiet, tinted, and pristine interiors.',
      carComfortCap: 'Up to 4 Passengers',
      carComfortFeat1: 'Full cold air conditioning guaranteed',
      carComfortFeat2: 'Top-rated professional drivers (4.8+ ★)',
      carComfortFeat3: 'Quiet ride & phone charging on board',
      carXlTitle: 'TeboCar XL & Shuttle',
      carXlTag: 'Groups & Airport Transfer',
      carXlDesc: 'Spacious minivans and multi-seat shuttles for large families, business delegations, and airport runs.',
      carXlCap: '5 to 12 Passengers',
      carXlFeat1: 'Huge luggage capacity for flights',
      carXlFeat2: 'Direct Douala (DLA) & Yaoundé (NSI) routes',
      carXlFeat3: 'Group split-fare convenience',
    },
    fr: {
      eyebrow: 'GAMME DE VÉHICULES DE LA PLATEFORME',
      title: 'Conçu Pour Tous Vos Déplacements',
      sub: 'Du trajet express faufilé dans les embouteillages d’Akwa aux navettes aéroport vers Nsimalen.',
      motoTitle: 'TeboMoto Express',
      motoTag: 'Rapide & Anti-Pluie',
      motoDesc: 'Le battement de cœur du transport urbain. Évitez les bouchons de Douala et Yaoundé avec casque certifié et option parapluie.',
      motoCap: '1 à 2 Passagers (Max)',
      motoEngine: 'Moteurs 125cc Certifiés',
      motoFeat1: 'Casque passager et gilet de sécurité',
      motoFeat2: 'Option parapluie anti-pluie (+100 XAF)',
      motoFeat3: '200 XAF base + 150 XAF/km',
      carBasicTitle: 'TeboCar Basic',
      carBasicTag: 'Économique & Fiable',
      carBasicDesc: 'Berlines propres et compactes pour vos trajets quotidiens, courses au marché et déplacements sans stress.',
      carBasicCap: 'Jusqu’à 4 Passagers',
      carBasicFeat1: 'Chauffeur vérifié et contrôle technique',
      carBasicFeat2: 'Coffre spacieux pour vos bagages',
      carBasicFeat3: 'Idéal pour le travail et les courses',
      carComfortTitle: 'TeboCar Comfort',
      carComfortTag: 'Climatisation Glacée & Espace',
      carComfortDesc: 'Berlines récentes climatisées pour affronter la chaleur de Douala. Conduite feutrée et vitres teintées.',
      carComfortCap: 'Jusqu’à 4 Passagers',
      carComfortFeat1: 'Climatisation fraîche garantie',
      carComfortFeat2: 'Chauffeurs d’élite notés au moins 4.8 ★',
      carComfortFeat3: 'Silence à bord et recharge téléphone',
      carXlTitle: 'TeboCar XL & Navette',
      carXlTag: 'Groupes & Aéroports',
      carXlDesc: 'Minibus et vans confortables pour familles nombreuses, délégations d’affaires et transferts vers les aéroports.',
      carXlCap: '5 à 12 Passagers',
      carXlFeat1: 'Capacité bagages XXL pour les vols',
      carXlFeat2: 'Liaisons directes Douala (DLA) et Yaoundé (NSI)',
      carXlFeat3: 'Tarif partagé avantageux pour les groupes',
    },
  }[lang];

  return (
    <section className="py-16 lg:py-24 bg-[#f7f8f3] border-b border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#80a941]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#556960]">
            {t.sub}
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* TeboMoto */}
          <div className="bg-white rounded-3xl border border-[#0e302a]/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#c5f36b] text-[#0e302a] flex items-center justify-center shadow-xs">
                  <Bike className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-[#0e302a]/5 text-[#0e302a] text-[10px] font-extrabold rounded-full uppercase">
                  {t.motoTag}
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-[#0e302a]">{t.motoTitle}</h3>
              <p className="text-xs text-[#556960] leading-relaxed">{t.motoDesc}</p>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-[#18473e] font-semibold">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.motoCap}</span>
              </div>
              <div className="flex items-center gap-2">
                <Umbrella className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.motoFeat2}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.motoFeat1}</span>
              </div>
            </div>
          </div>

          {/* TeboCar Basic */}
          <div className="bg-white rounded-3xl border border-[#0e302a]/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#0e302a]/5 text-[#0e302a] flex items-center justify-center shadow-xs">
                  <CarFront className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-[10px] font-extrabold rounded-full uppercase">
                  {t.carBasicTag}
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-[#0e302a]">{t.carBasicTitle}</h3>
              <p className="text-xs text-[#556960] leading-relaxed">{t.carBasicDesc}</p>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-[#18473e] font-semibold">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carBasicCap}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carBasicFeat1}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 flex items-center justify-center font-bold text-xs text-[#80a941]">✓</span>
                <span>{t.carBasicFeat3}</span>
              </div>
            </div>
          </div>

          {/* TeboCar Comfort */}
          <div className="bg-white rounded-3xl border-2 border-[#80a941] p-6 flex flex-col justify-between shadow-md hover:shadow-lg transition-all space-y-4 relative">
            <span className="absolute -top-3 left-6 px-2.5 py-0.5 bg-[#80a941] text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              POPULAR COMFORT
            </span>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#0e302a] text-[#c5f36b] flex items-center justify-center shadow-xs">
                  <CarFront className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-[#c5f36b]/30 text-[#0e302a] text-[10px] font-extrabold rounded-full uppercase">
                  {t.carComfortTag}
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-[#0e302a]">{t.carComfortTitle}</h3>
              <p className="text-xs text-[#556960] leading-relaxed">{t.carComfortDesc}</p>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-[#18473e] font-semibold">
              <div className="flex items-center gap-2">
                <Wind className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carComfortFeat1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carComfortCap}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carComfortFeat2}</span>
              </div>
            </div>
          </div>

          {/* TeboCar XL & Shuttle */}
          <div className="bg-white rounded-3xl border border-[#0e302a]/10 p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#0e302a]/5 text-[#0e302a] flex items-center justify-center shadow-xs">
                  <Users className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 bg-gray-100 text-gray-700 text-[10px] font-extrabold rounded-full uppercase">
                  {t.carXlTag}
                </span>
              </div>
              <h3 className="text-lg font-bold font-display text-[#0e302a]">{t.carXlTitle}</h3>
              <p className="text-xs text-[#556960] leading-relaxed">{t.carXlDesc}</p>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-[#18473e] font-semibold">
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carXlCap}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
                <span>{t.carXlFeat1}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 flex items-center justify-center font-bold text-xs text-[#80a941]">✓</span>
                <span>{t.carXlFeat2}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
