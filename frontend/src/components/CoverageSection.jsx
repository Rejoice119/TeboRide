import React from 'react';
import { MapPin, Navigation, Sparkles, CheckCircle2, Clock } from 'lucide-react';

export default function CoverageSection({ lang }) {
  const t = {
    en: {
      eyebrow: 'NETWORK COVERAGE IN CAMEROON',
      title: 'Connecting Cameroon’s Major Economic Corridors',
      sub: 'Operating with full driver density across Douala & Yaoundé, with Southwest and West expansion underway.',
      dlaTitle: 'Douala (Littoral)',
      dlaStatus: 'FULL ACTIVE COVERAGE',
      dlaDesc: 'Average pickup under 3.5 minutes. Covering commercial and residential arteries from Akwa to Bonamoussadi.',
      dlaHubs: ['Akwa', 'Bonanjo', 'Deido', 'Bonamoussadi', 'Ndokoti', 'Makepe', 'Bali', 'Aéroport DLA'],
      ydeTitle: 'Yaoundé (Centre)',
      ydeStatus: 'FULL ACTIVE COVERAGE',
      ydeDesc: 'Serving the 7 hills of the capital. Reliable moto climbs and air-conditioned diplomatic rides in Bastos.',
      ydeHubs: ['Bastos', 'Poste Centrale', 'Omnisports', 'Biyem-Assi', 'Mendong', 'Nlongkak', 'Aéroport NSI'],
      bueaTitle: 'Buea & Limbe (Southwest)',
      bueaStatus: 'ROLLOUT IN PROGRESS',
      bueaDesc: 'Silicon Mountain student shuttles around Molyko and weekend coastal trips to Down Beach.',
      bueaHubs: ['Molyko', 'Mile 17', 'UB Campus', 'Limbe Beach'],
      upcomingTitle: 'West & South Corridors',
      upcomingStatus: 'ROADMAP 2027',
      upcomingDesc: 'Inter-city express and urban clusters launching in Bafoussam, Kribi, and Bamenda.',
      upcomingHubs: ['Bafoussam', 'Kribi Port', 'Bamenda'],
    },
    fr: {
      eyebrow: 'COUVERTURE DU RÉSEAU AU CAMEROUN',
      title: 'Au Cœur des Grands Bassins Économiques',
      sub: 'Service actif avec forte densité à Douala et Yaoundé, extension en cours dans le Sud-Ouest et l’Ouest.',
      dlaTitle: 'Douala (Littoral)',
      dlaStatus: 'COUVERTURE COMPLÈTE ACTIVE',
      dlaDesc: 'Prise en charge moyenne en moins de 3,5 minutes. Couvre tous les axes vitaux d’Akwa à Bonamoussadi.',
      dlaHubs: ['Akwa', 'Bonanjo', 'Deido', 'Bonamoussadi', 'Ndokoti', 'Makepe', 'Bali', 'Aéroport DLA'],
      ydeTitle: 'Yaoundé (Centre)',
      ydeStatus: 'COUVERTURE COMPLÈTE ACTIVE',
      ydeDesc: 'Au service des 7 collines de la capitale. Motos agiles sur les montées et berlines confort à Bastos.',
      ydeHubs: ['Bastos', 'Poste Centrale', 'Omnisports', 'Biyem-Assi', 'Mendong', 'Nlongkak', 'Aéroport NSI'],
      bueaTitle: 'Buea & Limbé (Sud-Ouest)',
      bueaStatus: 'DÉPLOIEMENT EN COURS',
      bueaDesc: 'Navettes étudiantes dans la Silicon Mountain à Molyko et liaisons vers les plages de Limbé.',
      bueaHubs: ['Molyko', 'Mile 17', 'Campus UB', 'Plages de Limbé'],
      upcomingTitle: 'Axes Ouest et Littoral Sud',
      upcomingStatus: 'FEUILLE DE ROUTE 2027',
      upcomingDesc: 'Pôles urbains et liaisons express bientôt ouverts à Bafoussam, Kribi et Bamenda.',
      upcomingHubs: ['Bafoussam', 'Port de Kribi', 'Bamenda'],
    },
  }[lang];

  return (
    <section id="cities" className="py-16 lg:py-24 bg-white border-b border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-[#80a941]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#556960]">
            {t.sub}
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Douala */}
          <div className="bg-[#f7f8f3] rounded-3xl border-2 border-[#80a941] p-6 space-y-4 shadow-sm relative flex flex-col justify-between">
            <span className="absolute -top-3 right-6 px-2.5 py-0.5 bg-[#80a941] text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              {t.dlaStatus}
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0e302a]">
                <MapPin className="w-5 h-5 text-[#80a941]" />
                <h3 className="text-lg font-extrabold font-display">{t.dlaTitle}</h3>
              </div>
              <p className="text-xs text-[#556960] leading-relaxed">{t.dlaDesc}</p>
            </div>

            <div className="pt-3 border-t border-gray-200/80">
              <div className="text-[10px] font-bold text-[#6e8077] uppercase mb-2">Key Coverage Hubs:</div>
              <div className="flex flex-wrap gap-1.5">
                {t.dlaHubs.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[11px] font-semibold text-[#0e302a]">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Yaoundé */}
          <div className="bg-[#f7f8f3] rounded-3xl border-2 border-[#80a941] p-6 space-y-4 shadow-sm relative flex flex-col justify-between">
            <span className="absolute -top-3 right-6 px-2.5 py-0.5 bg-[#80a941] text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              {t.ydeStatus}
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0e302a]">
                <MapPin className="w-5 h-5 text-[#80a941]" />
                <h3 className="text-lg font-extrabold font-display">{t.ydeTitle}</h3>
              </div>
              <p className="text-xs text-[#556960] leading-relaxed">{t.ydeDesc}</p>
            </div>

            <div className="pt-3 border-t border-gray-200/80">
              <div className="text-[10px] font-bold text-[#6e8077] uppercase mb-2">Key Coverage Hubs:</div>
              <div className="flex flex-wrap gap-1.5">
                {t.ydeHubs.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[11px] font-semibold text-[#0e302a]">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Buea */}
          <div className="bg-[#f7f8f3] rounded-3xl border border-[#0e302a]/10 p-6 space-y-4 shadow-sm relative flex flex-col justify-between">
            <span className="absolute -top-3 right-6 px-2.5 py-0.5 bg-amber-500 text-white text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              {t.bueaStatus}
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0e302a]">
                <Clock className="w-5 h-5 text-amber-500" />
                <h3 className="text-lg font-extrabold font-display">{t.bueaTitle}</h3>
              </div>
              <p className="text-xs text-[#556960] leading-relaxed">{t.bueaDesc}</p>
            </div>

            <div className="pt-3 border-t border-gray-200/80">
              <div className="text-[10px] font-bold text-[#6e8077] uppercase mb-2">Target Zones:</div>
              <div className="flex flex-wrap gap-1.5">
                {t.bueaHubs.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[11px] font-semibold text-[#0e302a]">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* West & South Corridors */}
          <div className="bg-[#f7f8f3] rounded-3xl border border-[#0e302a]/10 p-6 space-y-4 shadow-sm relative flex flex-col justify-between">
            <span className="px-2.5 py-0.5 self-start bg-gray-200 text-gray-700 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
              {t.upcomingStatus}
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0e302a]">
                <Navigation className="w-5 h-5 text-[#6e8077]" />
                <h3 className="text-lg font-extrabold font-display">{t.upcomingTitle}</h3>
              </div>
              <p className="text-xs text-[#556960] leading-relaxed">{t.upcomingDesc}</p>
            </div>

            <div className="pt-3 border-t border-gray-200/80">
              <div className="text-[10px] font-bold text-[#6e8077] uppercase mb-2">Next Phase:</div>
              <div className="flex flex-wrap gap-1.5">
                {t.upcomingHubs.map((h, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-white border border-gray-200 text-[11px] font-semibold text-[#0e302a]">
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
