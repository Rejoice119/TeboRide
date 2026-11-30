import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export default function Testimonials({ lang }) {
  const reviews = {
    en: [
      {
        name: 'Marcelle Eyenga',
        role: 'Commuter · Douala (Akwa)',
        rating: 5,
        text: 'The umbrella canopy moto is a true lifesaver during Douala torrential rains. Plus, knowing the exact XAF price beforehand means zero shouting or haggling with drivers at the carrefour.',
      },
      {
        name: 'Boris Tchinda',
        role: 'Verified Moto Driver · Yaoundé',
        rating: 5,
        text: 'With TeboRide, my money lands on my MTN MoMo every single evening. And because every passenger is facially verified, I feel completely safe picking up rides at night in Mendong.',
      },
      {
        name: 'Christophe Mbida',
        role: 'Fleet Manager & Rider · Bonamoussadi',
        rating: 5,
        text: 'The 4-digit PIN verification handshake is brilliant. At busy junctions like Ndokoti where 50 bikes gather, you are 100% sure you get on your driver’s bike and nobody else can hijack your trip.',
      },
    ],
    fr: [
      {
        name: 'Marcelle Eyenga',
        role: 'Usagère Quotidienne · Douala (Akwa)',
        rating: 5,
        text: 'L’option moto avec parapluie m’a sauvé la mise plus d’une fois pendant les pluies torrentielles d’Akwa. Et surtout, le prix XAF est fixé d’avance : fini les palabres au carrefour.',
      },
      {
        name: 'Boris Tchinda',
        role: 'Conducteur Certifié · Yaoundé',
        rating: 5,
        text: 'Avec TeboRide, mes revenus tombent sur mon compte MTN MoMo chaque soir sans faute. Et comme chaque client a son visage vérifié par caméra, je roule serein la nuit à Mendong.',
      },
      {
        name: 'Christophe Mbida',
        role: 'Gestionnaire & Passager · Bonamoussadi',
        rating: 5,
        text: 'Le code PIN à 4 chiffres est une trouvaille géniale. Aux carrefours comme Ndokoti où des dizaines de motos attendent, on est certain de monter sur la bonne moto sans qu’un autre ne vous la prenne.',
      },
    ],
  }[lang];

  return (
    <section className="py-16 lg:py-24 bg-[#f7f8f3] border-b border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
            <span>COMMUNITY VOICES · 4.9 ★ RATING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            Loved by Riders & Drivers Alike
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white rounded-3xl border border-[#0e302a]/10 p-7 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-all">
              <div className="space-y-3">
                <div className="flex items-center gap-1">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#4a5f57] leading-relaxed italic">
                  "{r.text}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#0e302a] text-sm">{r.name}</div>
                  <div className="text-[11px] text-[#6e8077]">{r.role}</div>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#0e302a]/5 text-[#80a941] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
