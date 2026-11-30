import React from 'react';
import { Navigation, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenAuth, lang }) {
  const t = {
    en: {
      tagline: 'Cameroon’s premier verified ride-hailing platform for Douala & Yaoundé.',
      builtFor: 'Made with precision for the way we move in Cameroon.',
      colRiders: 'For Riders',
      linkCalculator: 'Fare Calculator',
      linkSafety: 'Biometric Safety',
      linkHandshake: 'PIN Handshake',
      linkMomo: 'MTN & Orange Money',
      colDrivers: 'For Drivers',
      linkDrive: 'Become a Verified Driver',
      linkEarnings: 'Daily Payouts',
      linkDocuments: 'Driver Document Checklist',
      linkGear: 'Helmets & Canopies',
      colTech: 'Architecture & Tech',
      linkSpring: 'Spring Boot 3 REST API',
      linkRekognition: 'AWS Rekognition (95% Match)',
      linkMysql: 'MySQL 8 & Flyway Migrations',
      linkReact: 'React 18 & Vite',
      legalTitle: 'Compliance & Biometric Notice',
      legalDesc: 'Facial recognition vectors are processed securely via AWS Rekognition for fraud prevention, driver safety, and trip integrity. Fares are calculated in Central African CFA Francs (XAF).',
      rights: '© 2026 TeboRide. All rights reserved. Operating in Douala and Yaoundé, Cameroon.',
    },
    fr: {
      tagline: 'La première plateforme certifiée de VTC et moto-taxis à Douala & Yaoundé.',
      builtFor: 'Conçu avec rigueur pour le quotidien des Camerounais.',
      colRiders: 'Passagers',
      linkCalculator: 'Calculateur de Tarif',
      linkSafety: 'Sécurité Biométrique',
      linkHandshake: 'Code PIN Handshake',
      linkMomo: 'MTN & Orange Money',
      colDrivers: 'Chauffeurs',
      linkDrive: 'Devenir Chauffeur Partenaire',
      linkEarnings: 'Paiements Quotidiens',
      linkDocuments: 'Pièces Justificatives',
      linkGear: 'Casques & Canopées',
      colTech: 'Architecture & Stack',
      linkSpring: 'API REST Spring Boot 3',
      linkRekognition: 'AWS Rekognition (95% Similarité)',
      linkMysql: 'MySQL 8 & Migrations Flyway',
      linkReact: 'React 18 & Vite',
      legalTitle: 'Conformité & Données Biométriques',
      legalDesc: 'Les vecteurs faciaux sont traités de manière chiffrée via AWS Rekognition pour prévenir la fraude et garantir la sécurité des courses. Les tarifs sont calculés en Francs CFA (XAF).',
      rights: '© 2026 TeboRide. Tous droits réservés. En service à Douala et Yaoundé, Cameroun.',
    },
  }[lang];

  return (
    <footer className="bg-[#071b17] text-white pt-16 pb-12 border-t border-[#0e302a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#home" className="flex items-center gap-2.5 text-white font-display font-extrabold text-2xl tracking-tight">
              <span className="w-9 h-9 rounded-xl bg-[#0e302a] border border-[#c5f36b]/30 flex items-center justify-center text-[#c5f36b]">
                <Navigation className="w-4 h-4 fill-current" />
              </span>
              <span>
                Tebo<span className="text-[#c5f36b]">Ride</span>
              </span>
            </a>

            <p className="text-xs sm:text-sm text-[#92a89f] leading-relaxed max-w-sm">
              {t.tagline}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#c5f36b] font-semibold pt-1">
              <span>🇨🇲</span>
              <span>{t.builtFor}</span>
            </div>
          </div>

          {/* Riders Column */}
          <div className="space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#c5f36b]">
              {t.colRiders}
            </div>
            <ul className="space-y-2 text-xs text-[#92a89f]">
              <li><a href="#fares" className="hover:text-white transition-colors">{t.linkCalculator}</a></li>
              <li><a href="#safety" className="hover:text-white transition-colors">{t.linkSafety}</a></li>
              <li><a href="#handshake" className="hover:text-white transition-colors">{t.linkHandshake}</a></li>
              <li><a href="#payments" className="hover:text-white transition-colors">{t.linkMomo}</a></li>
            </ul>
          </div>

          {/* Drivers Column */}
          <div className="space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#c5f36b]">
              {t.colDrivers}
            </div>
            <ul className="space-y-2 text-xs text-[#92a89f]">
              <li>
                <button onClick={() => onOpenAuth('DRIVER')} className="hover:text-white transition-colors text-left">
                  {t.linkDrive}
                </button>
              </li>
              <li><a href="#drivers" className="hover:text-white transition-colors">{t.linkEarnings}</a></li>
              <li><a href="#safety" className="hover:text-white transition-colors">{t.linkDocuments}</a></li>
              <li><a href="#fares" className="hover:text-white transition-colors">{t.linkGear}</a></li>
            </ul>
          </div>

          {/* Technology & Blueprint Column */}
          <div className="space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#c5f36b]">
              {t.colTech}
            </div>
            <ul className="space-y-2 text-xs text-[#92a89f]">
              <li className="flex items-center gap-1.5">
                <span>{t.linkSpring}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>{t.linkRekognition}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>{t.linkMysql}</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span>{t.linkReact}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Biometric & Regulatory Disclosure Notice */}
        <div className="bg-[#0e302a] p-5 rounded-2xl border border-white/5 space-y-1.5">
          <div className="text-[11px] font-bold text-[#c5f36b] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{t.legalTitle}</span>
          </div>
          <p className="text-[11px] text-[#92a89f] leading-relaxed">
            {t.legalDesc}
          </p>
        </div>

        {/* Bottom Rights Bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6e857b]">
          <div>{t.rights}</div>
          <div className="flex items-center gap-4">
            <a href="#home" className="hover:text-white transition-colors">Privacy</a>
            <span>•</span>
            <a href="#home" className="hover:text-white transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#home" className="hover:text-white transition-colors">Security Audit</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
