import React, { useState } from 'react';
import { Navigation, Menu, X, ArrowUpRight, ShieldCheck, UserCheck, Bike } from 'lucide-react';

export default function Navbar({ onOpenAuth, lang, setLang }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = {
    en: {
      services: 'Services & Fares',
      safety: 'Safety & Trust',
      handshake: 'PIN Handshake',
      payments: 'MoMo & Payments',
      drivers: 'For Drivers',
      cities: 'Cities',
      faq: 'FAQ',
      driveCta: 'Drive with Us',
      verifyCta: 'Get Verified',
      activeBadge: 'Live in Douala & Yaoundé',
    },
    fr: {
      services: 'Services & Tarifs',
      safety: 'Sécurité & Confiance',
      handshake: 'Handshake PIN',
      payments: 'MoMo & Paiements',
      drivers: 'Pour Chauffeurs',
      cities: 'Villes',
      faq: 'FAQ',
      driveCta: 'Devenir Chauffeur',
      verifyCta: 'Vérifier Mon Compte',
      activeBadge: 'En service à Douala & Yaoundé',
    },
  }[lang];

  return (
    <header className="sticky top-0 z-40 bg-[#fbfcf9]/90 backdrop-blur-md border-b border-[#0e302a]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <a href="#home" className="flex items-center gap-2.5 text-[#0e302a] font-display font-extrabold text-2xl tracking-tight">
            <span className="w-10 h-10 rounded-xl bg-[#0e302a] flex items-center justify-center text-[#c5f36b] shadow-sm">
              <Navigation className="w-5 h-5 fill-current" />
            </span>
            <span>
              Tebo<span className="text-[#80a941]">Ride</span>
            </span>
          </a>

          {/* City Status Pill */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 border border-[#0e302a]/10 text-xs font-semibold text-[#0e302a]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>{t.activeBadge}</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#4a5f57]">
          <a href="#fares" className="hover:text-[#0e302a] transition-colors">{t.services}</a>
          <a href="#safety" className="hover:text-[#0e302a] transition-colors">{t.safety}</a>
          <a href="#handshake" className="hover:text-[#0e302a] transition-colors">{t.handshake}</a>
          <a href="#payments" className="hover:text-[#0e302a] transition-colors">{t.payments}</a>
          <a href="#drivers" className="hover:text-[#0e302a] transition-colors">{t.drivers}</a>
          <a href="#cities" className="hover:text-[#0e302a] transition-colors">{t.cities}</a>
          <a href="#faq" className="hover:text-[#0e302a] transition-colors">{t.faq}</a>
        </nav>

        {/* Action CTAs & Language Switcher */}
        <div className="flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[#0e302a]/15 text-[#0e302a] hover:bg-[#0e302a]/5 transition-colors"
            title="Switch Language / Changer de langue"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>

          <button
            onClick={() => onOpenAuth('DRIVER')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0e302a] hover:text-[#18473e] hover:bg-[#0e302a]/5 rounded-lg transition-colors"
          >
            <Bike className="w-4 h-4 text-[#80a941]" />
            <span>{t.driveCta}</span>
          </button>

          <button
            onClick={() => onOpenAuth('RIDER')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0e302a] text-white hover:bg-[#18473e] rounded-xl text-xs font-bold shadow-sm transition-all hover:shadow"
          >
            <ShieldCheck className="w-4 h-4 text-[#c5f36b]" />
            <span>{t.verifyCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#c5f36b]" />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#0e302a] hover:bg-[#0e302a]/5 rounded-lg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#0e302a]/10 px-6 py-5 shadow-lg space-y-4 animate-in slide-in-from-top-2">
          <div className="flex items-center gap-2 py-1 text-xs font-semibold text-[#0e302a]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
            <span>{t.activeBadge}</span>
          </div>
          <div className="flex flex-col gap-3 font-semibold text-sm text-[#4a5f57]">
            <a href="#fares" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.services}</a>
            <a href="#safety" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.safety}</a>
            <a href="#handshake" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.handshake}</a>
            <a href="#payments" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.payments}</a>
            <a href="#drivers" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.drivers}</a>
            <a href="#cities" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.cities}</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#0e302a] py-1">{t.faq}</a>
          </div>
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('DRIVER'); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 border border-[#0e302a]/20 rounded-xl text-xs font-bold text-[#0e302a]"
            >
              <Bike className="w-4 h-4 text-[#80a941]" />
              <span>{t.driveCta}</span>
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('RIDER'); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#0e302a] text-white rounded-xl text-xs font-bold shadow"
            >
              <ShieldCheck className="w-4 h-4 text-[#c5f36b]" />
              <span>{t.verifyCta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
