import React, { useState, useEffect } from 'react';
import { Bike, CarFront, MapPin, LocateFixed, Users, Umbrella, Check, ShieldCheck, ArrowRight, Sparkles, AlertCircle, Clock, Info } from 'lucide-react';
import { api } from '../api';

const money = (num) => `${Math.round(Number(num || 0)).toLocaleString('fr-CM')} XAF`;

const PRESETS = {
  douala: [
    { label: 'Akwa → Bonamoussadi', pickup: 'Akwa (Boulevard de la Liberté)', dropoff: 'Bonamoussadi (Carrefour Market)', distance: 6.2 },
    { label: 'Deido → Ndokoti', pickup: 'Deido (Rond-Point)', dropoff: 'Ndokoti (Carrefour Marché)', distance: 4.8 },
    { label: 'Bonanjo → Makepe', pickup: 'Bonanjo (Palais de Justice)', dropoff: 'Makepe (Rond-Point)', distance: 9.1 },
    { label: 'Bali → Douala Grand Mall', pickup: 'Bali (Rue des Manguiers)', dropoff: 'Douala Grand Mall (Aéroport)', distance: 7.0 },
  ],
  yaounde: [
    { label: 'Bastos → Poste Centrale', pickup: 'Bastos (Ambassade des USA)', dropoff: 'Poste Centrale (Centre-Ville)', distance: 4.1 },
    { label: 'Omnisports → Biyem-Assi', pickup: 'Stade Omnisports (Mfandena)', dropoff: 'Biyem-Assi (Rond-Point Express)', distance: 7.5 },
    { label: 'Mendong → Nlongkak', pickup: 'Mendong (Montée des Sœurs)', dropoff: 'Nlongkak (Rond-Point)', distance: 6.0 },
    { label: 'Nsimalen Airport → Bastos', pickup: 'Aéroport Nsimalen (Dégagement)', dropoff: 'Bastos (Rond-Point)', distance: 22.0 },
  ],
};

export default function FareCalculator({ onOpenAuth, lang }) {
  const [city, setCity] = useState('douala');
  const [mode, setMode] = useState('MOTORCYCLE');
  const [pickup, setPickup] = useState('Akwa (Boulevard de la Liberté)');
  const [dropoff, setDropoff] = useState('Bonamoussadi (Carrefour Market)');
  const [distance, setDistance] = useState('6.2');
  const [passengers, setPassengers] = useState(1);
  const [umbrella, setUmbrella] = useState(false);
  const [engineCc, setEngineCc] = useState(125);

  // Car states
  const [comfortTier, setComfortTier] = useState('COMFORT');
  const [carSeats, setCarSeats] = useState(4);

  // API calculation state
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isCalculatedLocally, setIsCalculatedLocally] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Fallback local calculation matching blueprint architecture
  const calculateLocalMotoFare = (dist, pass, umbr) => {
    const base = 200;
    const perKm = 150;
    let distCost = Number(dist) * perKm;
    if (pass === 2) {
      distCost = distCost * 1.4; // 40% surcharge on distance for second passenger
    }
    const umbrellaCost = umbr ? 100 : 0;
    return Math.round(base + distCost + umbrellaCost);
  };

  // Run calculation when parameters change
  const computeQuote = async () => {
    if (mode === 'CAR') return;
    setLoading(true);
    setErrorMsg('');
    try {
      const result = await api.quoteMotorcycle({
        distanceKm: Number(distance) || 1,
        passengerCount: passengers,
        umbrellaRequested: umbrella,
        engineSizeCc: engineCc,
      });
      setQuote(result);
      setIsCalculatedLocally(false);
    } catch (err) {
      // Backend not running or in preview mode: compute locally with exact blueprint formula
      const localFare = calculateLocalMotoFare(distance, passengers, umbrella);
      setQuote({
        amountXaf: localFare,
        currency: 'XAF',
        passengerCount: passengers,
        umbrellaRequested: umbrella,
        distanceKm: Number(distance),
      });
      setIsCalculatedLocally(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    computeQuote();
  }, [distance, passengers, umbrella, engineCc, mode]);

  const handleSelectPreset = (p) => {
    setPickup(p.pickup);
    setDropoff(p.dropoff);
    setDistance(String(p.distance));
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPickup(`GPS (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`);
      },
      () => {
        setErrorMsg('Could not retrieve current location.');
      },
      { timeout: 8000 }
    );
  };

  // Translations
  const t = {
    en: {
      eyebrow: 'TRANSPARENT XAF PRICING · NO HAGGLING',
      title: 'Where to today?',
      sub: 'Choose your ride, inspect the exact fare breakdown, and book with verified peace of mind.',
      motoTab: 'TeboMoto Express',
      carTab: 'TeboCar Fleet',
      quick: 'FASTEST',
      cityDouala: 'Douala (Littoral)',
      cityYaounde: 'Yaoundé (Centre)',
      pickupLabel: 'PICKUP POINT',
      pickupPlaceholder: 'Enter pickup or select preset',
      dropoffLabel: 'DESTINATION',
      dropoffPlaceholder: 'Where are you heading?',
      popularRoutes: 'Popular City Routes:',
      distanceLabel: 'DISTANCE',
      passengersLabel: 'PASSENGERS',
      maxTwo: 'Max 2 on moto (40% 2nd rider surcharge)',
      umbrellaLabel: 'Rain-Ready Umbrella Canopy',
      umbrellaSub: 'Equatorial rain canopy shield · +100 XAF',
      fareSummaryTitle: 'UPFRONT FARE BREAKDOWN',
      baseFareLabel: 'Base departure fare:',
      distChargeLabel: 'Distance charge (150 XAF/km):',
      secondPassengerLabel: '2nd passenger surcharge (+40% dist):',
      umbrellaAdditionLabel: 'Weather canopy addition:',
      totalLabel: 'Guaranteed Fare:',
      bookBtn: 'Book Verified Ride',
      localBadge: 'Offline blueprint preview',
      carNoticeTitle: 'Car Dispatch Rolling Out',
      carNoticeDesc: 'Operator car fare matrices are being configured. You can inspect vehicle comfort tiers below and pre-register for car dispatch in Douala & Yaoundé.',
      carTierLabel: 'COMFORT TIER',
      carSeatsLabel: 'SEAT CAPACITY',
    },
    fr: {
      eyebrow: 'TARIFICATION XAF TRANSPARENTE · SANS PALABRES',
      title: 'Où allez-vous aujourd’hui ?',
      sub: 'Choisissez votre trajet, consultez le détail du calcul et réservez l’esprit serein avec un conducteur vérifié.',
      motoTab: 'TeboMoto Express',
      carTab: 'Flotte TeboCar',
      quick: 'PLUS RAPIDE',
      cityDouala: 'Douala (Littoral)',
      cityYaounde: 'Yaoundé (Centre)',
      pickupLabel: 'POINT DE DÉPART',
      pickupPlaceholder: 'Lieu de prise en charge ou trajet rapide',
      dropoffLabel: 'DESTINATION',
      dropoffPlaceholder: 'Où souhaitez-vous aller ?',
      popularRoutes: 'Itinéraires Populaires :',
      distanceLabel: 'DISTANCE',
      passengersLabel: 'PASSAGERS',
      maxTwo: 'Max 2 passagers (+40% sur distance pour le 2e)',
      umbrellaLabel: 'Parapluie Anti-Pluie Équipé',
      umbrellaSub: 'Protection étanche contre l’averse · +100 XAF',
      fareSummaryTitle: 'DÉCOMPTE DU TARIF FIXE',
      baseFareLabel: 'Prise en charge de base :',
      distChargeLabel: 'Frais kilométriques (150 XAF/km) :',
      secondPassengerLabel: 'Majoration 2e passager (+40% dist) :',
      umbrellaAdditionLabel: 'Option parapluie anti-pluie :',
      totalLabel: 'Tarif Garanti :',
      bookBtn: 'Commander Mon Trajet',
      localBadge: 'Aperçu formule blueprint',
      carNoticeTitle: 'Déploiement des Voitures en Cours',
      carNoticeDesc: 'La grille tarifaire automobile est en cours de validation par les opérateurs. Vous pouvez prévisualiser les classes de confort ci-dessous.',
      carTierLabel: 'CLASSE DE CONFORT',
      carSeatsLabel: 'NOMBRE DE PLACES',
    },
  }[lang];

  // Mathematical details
  const distNum = Number(distance) || 1;
  const basePrice = 200;
  const standardDistPrice = Math.round(distNum * 150);
  const secondPassengerFee = passengers === 2 ? Math.round(distNum * 150 * 0.4) : 0;
  const umbrellaFee = umbrella ? 100 : 0;
  const totalMotoEstimate = basePrice + standardDistPrice + secondPassengerFee + umbrellaFee;

  return (
    <section id="fares" className="py-16 lg:py-24 bg-white border-y border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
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

        {/* Main Booking Interface Container */}
        <div className="max-w-4xl mx-auto bg-[#f7f8f3] border border-[#0e302a]/15 rounded-3xl shadow-xl overflow-hidden">
          
          {/* Header Tabs: Motorcycle vs Car */}
          <div className="flex border-b border-[#0e302a]/10 bg-white">
            <button
              onClick={() => setMode('MOTORCYCLE')}
              className={`flex-1 py-4 sm:py-5 px-6 flex items-center justify-center gap-3 font-display font-bold text-sm sm:text-base transition-all ${
                mode === 'MOTORCYCLE'
                  ? 'border-b-2 border-[#0e302a] text-[#0e302a] bg-[#f7f8f3]'
                  : 'text-[#6e8077] hover:text-[#0e302a]'
              }`}
            >
              <Bike className="w-5 h-5 text-[#80a941]" />
              <span>{t.motoTab}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#c5f36b] text-[#0e302a]">
                {t.quick}
              </span>
            </button>

            <button
              onClick={() => setMode('CAR')}
              className={`flex-1 py-4 sm:py-5 px-6 flex items-center justify-center gap-3 font-display font-bold text-sm sm:text-base transition-all ${
                mode === 'CAR'
                  ? 'border-b-2 border-[#0e302a] text-[#0e302a] bg-[#f7f8f3]'
                  : 'text-[#6e8077] hover:text-[#0e302a]'
              }`}
            >
              <CarFront className="w-5 h-5 text-[#4a5f57]" />
              <span>{t.carTab}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-gray-200 text-[#4a5f57]">
                FLEET
              </span>
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">

            {/* City Selection Pill Switcher */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6e8077]">
                Operating Hub:
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCity('douala')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    city === 'douala'
                      ? 'bg-[#0e302a] text-[#c5f36b] shadow-sm'
                      : 'bg-white border border-gray-200 text-[#4a5f57] hover:bg-gray-50'
                  }`}
                >
                  {t.cityDouala}
                </button>
                <button
                  type="button"
                  onClick={() => setCity('yaounde')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    city === 'yaounde'
                      ? 'bg-[#0e302a] text-[#c5f36b] shadow-sm'
                      : 'bg-white border border-gray-200 text-[#4a5f57] hover:bg-gray-50'
                  }`}
                >
                  {t.cityYaounde}
                </button>
              </div>
            </div>

            {/* Popular Route Presets */}
            <div className="space-y-2">
              <div className="text-[11px] font-bold text-[#6e8077] uppercase tracking-wider">
                {t.popularRoutes}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {PRESETS[city].map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPreset(p)}
                    className="whitespace-nowrap px-3 py-1.5 bg-white border border-[#0e302a]/10 hover:border-[#80a941] hover:text-[#0e302a] rounded-lg text-xs font-medium text-[#4a5f57] transition-all shadow-2xs"
                  >
                    {p.label} <span className="text-xs font-bold text-[#80a941]">({p.distance} km)</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Route Inputs (Pickup & Dropoff) */}
            <div className="bg-white p-5 rounded-2xl border border-[#0e302a]/10 space-y-4 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Pickup Field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#6e8077] flex items-center justify-between">
                    <span>{t.pickupLabel}</span>
                    <button
                      type="button"
                      onClick={handleLocateMe}
                      className="text-[#80a941] hover:text-[#0e302a] flex items-center gap-1 text-[11px] font-bold"
                    >
                      <LocateFixed className="w-3.5 h-3.5" />
                      <span>GPS</span>
                    </button>
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#10b981]">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      placeholder={t.pickupPlaceholder}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#f7f8f3] border border-gray-200 rounded-xl text-xs font-semibold text-[#0e302a] focus:outline-none focus:border-[#0e302a]"
                    />
                  </div>
                </div>

                {/* Dropoff Field */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#6e8077]">
                    {t.dropoffLabel}
                  </label>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-[#e76f51]">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={dropoff}
                      onChange={(e) => setDropoff(e.target.value)}
                      placeholder={t.dropoffPlaceholder}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#f7f8f3] border border-gray-200 rounded-xl text-xs font-semibold text-[#0e302a] focus:outline-none focus:border-[#0e302a]"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Mode-Specific Customizations */}
            {mode === 'MOTORCYCLE' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Distance Slider & Input */}
                <div className="bg-white p-4 rounded-2xl border border-[#0e302a]/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#6e8077]">
                    <span>{t.distanceLabel}</span>
                    <span className="text-sm font-black font-display text-[#0e302a]">{distance} km</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="35"
                    step="0.1"
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    className="w-full accent-[#0e302a] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 font-semibold">
                    <span>0.5 km</span>
                    <span>15 km</span>
                    <span>35 km</span>
                  </div>
                </div>

                {/* Passengers Counter (1 or 2 with 40% rule) */}
                <div className="bg-white p-4 rounded-2xl border border-[#0e302a]/10 space-y-2">
                  <div className="text-xs font-bold text-[#6e8077] flex items-center justify-between">
                    <span>{t.passengersLabel}</span>
                    <span className="text-xs font-bold text-[#0e302a]">{passengers} {passengers === 1 ? 'Rider' : 'Riders'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPassengers(1)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                        passengers === 1
                          ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                          : 'bg-white border-gray-200 text-[#4a5f57]'
                      }`}
                    >
                      1 Rider (Solo)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPassengers(2)}
                      className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                        passengers === 2
                          ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                          : 'bg-white border-gray-200 text-[#4a5f57]'
                      }`}
                    >
                      2 Riders (+40%)
                    </button>
                  </div>
                  <div className="text-[10px] text-[#6e8077] leading-tight">
                    {t.maxTwo}
                  </div>
                </div>

                {/* Umbrella Canopy Toggle */}
                <label className="bg-white p-4 rounded-2xl border border-[#0e302a]/10 flex items-start gap-3 cursor-pointer hover:border-[#80a941] transition-all">
                  <input
                    type="checkbox"
                    checked={umbrella}
                    onChange={(e) => setUmbrella(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#0e302a] focus:ring-0 accent-[#0e302a]"
                  />
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#0e302a] flex items-center gap-1.5">
                      <Umbrella className="w-3.5 h-3.5 text-[#80a941]" />
                      <span>{t.umbrellaLabel}</span>
                    </div>
                    <div className="text-[11px] text-[#6e8077]">
                      {t.umbrellaSub}
                    </div>
                  </div>
                </label>

              </div>
            ) : (
              /* Car Fleet Customizers */
              <div className="space-y-4">
                <div className="bg-[#fff9ea] border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
                  <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs space-y-1 text-amber-900">
                    <div className="font-bold">{t.carNoticeTitle}</div>
                    <p>{t.carNoticeDesc}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-[#0e302a]/10 space-y-2">
                    <label className="text-xs font-bold text-[#6e8077] uppercase">{t.carTierLabel}</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['BASIC', 'COMFORT', 'PREMIUM'].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setComfortTier(tier)}
                          className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                            comfortTier === tier
                              ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                              : 'bg-white border-gray-200 text-[#4a5f57]'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-[#0e302a]/10 space-y-2">
                    <label className="text-xs font-bold text-[#6e8077] uppercase">{t.carSeatsLabel}</label>
                    <div className="flex items-center gap-2">
                      {[4, 6, 8, 12].map((seats) => (
                        <button
                          key={seats}
                          type="button"
                          onClick={() => setCarSeats(seats)}
                          className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${
                            carSeats === seats
                              ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                              : 'bg-white border-gray-200 text-[#4a5f57]'
                          }`}
                        >
                          {seats} Seats
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error or Alert Notice */}
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2 border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Fare Breakdown Card */}
            <div className="bg-[#0e302a] text-white p-6 rounded-2xl space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold tracking-wider uppercase text-[#c5f36b] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.fareSummaryTitle}</span>
                </span>
                {isCalculatedLocally && (
                  <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-[#c5f36b]/80">
                    {t.localBadge}
                  </span>
                )}
              </div>

              {mode === 'MOTORCYCLE' ? (
                <div className="space-y-2 text-xs text-[#d1dbd6]">
                  <div className="flex justify-between items-center">
                    <span>{t.baseFareLabel}</span>
                    <span className="font-semibold">{money(basePrice)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{t.distChargeLabel} ({distance} km)</span>
                    <span className="font-semibold">{money(standardDistPrice)}</span>
                  </div>
                  {passengers === 2 && (
                    <div className="flex justify-between items-center text-[#c5f36b]">
                      <span>{t.secondPassengerLabel}</span>
                      <span className="font-semibold">+{money(secondPassengerFee)}</span>
                    </div>
                  )}
                  {umbrella && (
                    <div className="flex justify-between items-center text-[#c5f36b]">
                      <span>{t.umbrellaAdditionLabel}</span>
                      <span className="font-semibold">+{money(umbrellaFee)}</span>
                    </div>
                  )}

                  <div className="border-t border-white/10 pt-3 flex justify-between items-baseline">
                    <span className="text-sm font-bold text-white uppercase tracking-wider">{t.totalLabel}</span>
                    <div className="text-right">
                      <div className="text-2xl sm:text-3xl font-black font-display text-[#c5f36b]">
                        {money(quote?.amountXaf ?? totalMotoEstimate)}
                      </div>
                      <div className="text-[10px] text-[#80a941]">Fixed upfront · No driver haggling</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-xs text-[#d1dbd6]">
                  <div className="flex justify-between">
                    <span>Selected Tier:</span>
                    <span className="font-semibold text-white">{comfortTier} · {carSeats} seats</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Range:</span>
                    <span className="font-semibold text-[#c5f36b]">
                      {comfortTier === 'BASIC' ? '1,500 - 2,500 XAF' : comfortTier === 'COMFORT' ? '3,000 - 5,000 XAF' : '7,000 - 12,000 XAF'}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#c5f36b]/80 pt-2 border-t border-white/10">
                    Car dispatch operates via pre-scheduled fleet booking.
                  </div>
                </div>
              )}

              {/* Booking CTA Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (mode === 'CAR') {
                      onOpenAuth('RIDER');
                    } else {
                      setBookingSuccess(true);
                      setTimeout(() => setBookingSuccess(false), 4000);
                      onOpenAuth('RIDER');
                    }
                  }}
                  className="w-full py-4 bg-[#c5f36b] hover:bg-[#b5e855] text-[#0e302a] font-display font-extrabold text-sm sm:text-base rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <span>{t.bookBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
