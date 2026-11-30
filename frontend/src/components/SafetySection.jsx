import React, { useState } from 'react';
import { ShieldCheck, UserCheck, FileCheck, Award, AlertTriangle, CheckCircle2, Lock, Camera, Sparkles } from 'lucide-react';

export default function SafetySection({ onOpenAuth, lang }) {
  const [activeTab, setActiveTab] = useState('biometrics');

  const t = {
    en: {
      eyebrow: 'SECURITY ARCHITECTURE',
      title: 'Safety Engineered at Every Layer',
      sub: 'How TeboRide brings trust, accountability, and biometric verification to Cameroon transportation.',
      tabBiometrics: 'AWS Facial Biometrics',
      tabVetting: '5-Point Driver Vetting',
      tabIntegrity: 'Passenger Trust Score',
      bioTitle: '95% AWS Rekognition Match Standard',
      bioDesc: 'Every driver and passenger verifies their identity with a live biometric facial scan. The face vector is indexed in an isolated AWS Rekognition collection at a 95% similarity threshold.',
      bioPoint1: 'Eliminates recycled SIM scams and burner phone fraud.',
      bioPoint2: 'Suspended or banned drivers cannot create new accounts with different phone numbers.',
      bioPoint3: 'Guarantees the driver picking you up matches the profile photo on your screen.',
      vetTitle: '5-Point Document Verification for All Drivers',
      vetDesc: 'Before any driver can accept a trip in Douala or Yaoundé, our operations team manually inspects 5 mandatory legal documents in the platform database:',
      vetDoc1: 'National ID Card (CNI): Proof of legal Cameroonian nationality or residency.',
      vetDoc2: 'Driver’s License (Permis de Conduire): Verified with transport authorities.',
      vetDoc3: 'Vehicle Registration (Carte Grise): Legal ownership verification.',
      vetDoc4: 'Roadworthiness Certificate (Contrôle Technique): Mandatory mechanical inspection.',
      vetDoc5: 'Commercial Passenger Insurance (Assurance Transport): Full passenger liability coverage.',
      intTitle: 'Dynamic 100-Point Passenger Integrity',
      intDesc: 'Accountability works both ways. Drivers spend real fuel and time battling traffic to reach your pickup location.',
      intPoint1: 'Every account starts with a 100/100 Integrity Score.',
      intPoint2: 'Abusive last-minute cancellations and no-shows trigger penalty strikes.',
      intPoint3: 'Repeat offenders face temporary suspension and a 2,500 XAF reactivation fine to protect driver livelihoods.',
      ctaVerify: 'Start Biometric Verification Now',
    },
    fr: {
      eyebrow: 'ARCHITECTURE DE SÉCURITÉ',
      title: 'La Sécurité au Cœur du Système',
      sub: 'Comment TeboRide instaure la confiance et la vérification biométrique dans les transports au Cameroun.',
      tabBiometrics: 'Biométrie Faciale AWS',
      tabVetting: 'Audit Conducteur en 5 Points',
      tabIntegrity: 'Score d’Intégrité Passager',
      bioTitle: 'Norme de Correspondance AWS Rekognition à 95%',
      bioDesc: 'Chaque conducteur et passager valide son identité par scan facial en direct. Le vecteur facial est indexé sur AWS Rekognition avec un seuil de similarité strict de 95%.',
      bioPoint1: 'Élimine les comptes éphémères et les arnaques aux cartes SIM jetables.',
      bioPoint2: 'Un chauffeur banni ne peut pas réapparaître avec un autre numéro de téléphone.',
      bioPoint3: 'Garantit que le conducteur venu vous chercher est exactement celui affiché sur l’écran.',
      vetTitle: 'Vérification Documentaire en 5 Étapes pour les Chauffeurs',
      vetDesc: 'Avant d’accepter la moindre course à Douala ou Yaoundé, chaque chauffeur soumet 5 pièces obligatoires vérifiées par nos équipes :',
      vetDoc1: 'Carte Nationale d’Identité (CNI) : Justificatif officiel de nationalité ou résidence.',
      vetDoc2: 'Permis de Conduire : Valide et conforme à la catégorie du véhicule.',
      vetDoc3: 'Carte Grise : Attestation de propriété ou mandat légal du véhicule.',
      vetDoc4: 'Contrôle Technique (Visite) : Conformité mécanique et freinage à jour.',
      vetDoc5: 'Assurance Transport : Couverture intégrale de responsabilité civile passagers.',
      intTitle: 'Score d’Intégrité Passager sur 100 Points',
      intDesc: 'Le respect est mutuel. Les chauffeurs consomment du carburant et bravent les embouteillages pour arriver à votre point de rendez-vous.',
      intPoint1: 'Chaque utilisateur débute avec un score d’intégrité maximal de 100/100.',
      intPoint2: 'Les annulations abusives à répétition et les faux départs entraînent des pénalités.',
      intPoint3: 'Les comportements récidivistes sont suspendus avec frais de réactivation de 2 500 XAF pour protéger les chauffeurs.',
      ctaVerify: 'Vérifier Mon Profil Biométrique',
    },
  }[lang];

  return (
    <section id="safety" className="py-16 lg:py-24 bg-[#f7f8f3] border-b border-[#0e302a]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#556960]">
            {t.sub}
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 bg-white border border-[#0e302a]/10 rounded-2xl shadow-sm gap-1">
            <button
              onClick={() => setActiveTab('biometrics')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'biometrics'
                  ? 'bg-[#0e302a] text-[#c5f36b] shadow-sm'
                  : 'text-[#6e8077] hover:text-[#0e302a]'
              }`}
            >
              {t.tabBiometrics}
            </button>
            <button
              onClick={() => setActiveTab('vetting')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'vetting'
                  ? 'bg-[#0e302a] text-[#c5f36b] shadow-sm'
                  : 'text-[#6e8077] hover:text-[#0e302a]'
              }`}
            >
              {t.tabVetting}
            </button>
            <button
              onClick={() => setActiveTab('integrity')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'integrity'
                  ? 'bg-[#0e302a] text-[#c5f36b] shadow-sm'
                  : 'text-[#6e8077] hover:text-[#0e302a]'
              }`}
            >
              {t.tabIntegrity}
            </button>
          </div>
        </div>

        {/* Tab Contents Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#0e302a]/10 p-6 sm:p-10 shadow-lg">
          
          {/* TAB 1: AWS BIOMETRICS */}
          {activeTab === 'biometrics' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5f36b]/30 text-[#0e302a] text-xs font-extrabold">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>AWS REKOGNITION 95% THRESHOLD</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-[#0e302a]">
                  {t.bioTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#556960] leading-relaxed">
                  {t.bioDesc}
                </p>
                <div className="space-y-2.5 pt-2 text-xs sm:text-sm font-medium text-[#18473e]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#80a941] shrink-0 mt-0.5" />
                    <span>{t.bioPoint1}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#80a941] shrink-0 mt-0.5" />
                    <span>{t.bioPoint2}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#80a941] shrink-0 mt-0.5" />
                    <span>{t.bioPoint3}</span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => onOpenAuth('RIDER')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0e302a] text-white hover:bg-[#18473e] rounded-xl text-xs font-bold transition-all shadow-sm"
                  >
                    <Camera className="w-4 h-4 text-[#c5f36b]" />
                    <span>{t.ctaVerify}</span>
                  </button>
                </div>
              </div>

              {/* Visual Scanner Mockup */}
              <div className="md:col-span-5 bg-[#0e302a] text-white p-6 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[260px]">
                <div className="w-32 h-40 border-2 border-dashed border-[#c5f36b] rounded-[40px] flex items-center justify-center relative">
                  <div className="w-24 h-32 rounded-[32px] bg-white/10 flex items-center justify-center">
                    <UserCheck className="w-12 h-12 text-[#c5f36b]" />
                  </div>
                  <div className="absolute left-0 right-0 h-0.5 bg-[#c5f36b] shadow-[0_0_12px_#c5f36b] animate-scan"></div>
                </div>
                <div className="mt-4 text-center">
                  <div className="text-xs font-extrabold text-[#c5f36b] tracking-wider uppercase">Facial Vector Confidence</div>
                  <div className="text-lg font-black font-display text-white">99.4% Match Verified</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DRIVER 5-POINT VETTING */}
          {activeTab === 'vetting' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5f36b]/30 text-[#0e302a] text-xs font-extrabold">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>CAMEROON TRANSPORT COMPLIANCE</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-[#0e302a]">
                  {t.vetTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#556960]">
                  {t.vetDesc}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                {[
                  { title: '1. National ID (CNI)', desc: t.vetDoc1 },
                  { title: '2. Driver’s License', desc: t.vetDoc2 },
                  { title: '3. Carte Grise', desc: t.vetDoc3 },
                  { title: '4. Contrôle Technique', desc: t.vetDoc4 },
                  { title: '5. Assurance Transport', desc: t.vetDoc5 },
                  { title: '6. Gear & Helmets', desc: 'Compliant passenger helmet and high-visibility vest inspect before active dispatch.' },
                ].map((doc, idx) => (
                  <div key={idx} className="bg-[#f7f8f3] p-4 rounded-2xl border border-gray-200/80 space-y-1.5">
                    <div className="text-xs font-extrabold text-[#0e302a] flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-[#80a941]" />
                      <span>{doc.title}</span>
                    </div>
                    <p className="text-[11px] text-[#6e8077] leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PASSENGER INTEGRITY */}
          {activeTab === 'integrity' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5f36b]/30 text-[#0e302a] text-xs font-extrabold">
                  <Award className="w-3.5 h-3.5" />
                  <span>FAIR PLAY FOR RIDERS & DRIVERS</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-[#0e302a]">
                  {t.intTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#556960] leading-relaxed">
                  {t.intDesc}
                </p>
                <div className="space-y-2.5 pt-2 text-xs sm:text-sm font-medium text-[#18473e]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#80a941] shrink-0 mt-0.5" />
                    <span>{t.intPoint1}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{t.intPoint2}</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Lock className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{t.intPoint3}</span>
                  </div>
                </div>
              </div>

              {/* Trust Score Gauge Visual */}
              <div className="md:col-span-5 bg-[#0e302a] text-white p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-3">
                <div className="relative w-32 h-32 rounded-full border-8 border-white/10 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-8 border-[#c5f36b] border-t-transparent animate-spin-slow"></div>
                  <div>
                    <div className="text-3xl font-black font-display text-white">100</div>
                    <div className="text-[10px] text-[#c5f36b] font-bold">TRUST SCORE</div>
                  </div>
                </div>
                <div className="text-xs text-[#a3b8b0]">
                  Status: <span className="text-[#c5f36b] font-bold">ACTIVE · VIP COMMUTER</span>
                </div>
                <p className="text-[10px] text-gray-400">
                  Priority dispatch & zero cancellation penalties.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
