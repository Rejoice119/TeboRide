import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Sparkles } from 'lucide-react';

export default function FaqSection({ lang }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = {
    en: [
      {
        q: 'Why does TeboRide require a webcam selfie during registration?',
        a: 'We use AWS Rekognition facial biometrics at a 95% similarity threshold to index each user. This ensures "one person, one account", stopping burner accounts, recycled SIM card scams, and preventing banned drivers from rejoining with fake credentials.',
      },
      {
        q: 'How does the 4-digit PIN trip handshake protect me?',
        a: 'When your ride is dispatched, our API generates an encrypted 4-digit PIN displayed on your app. When you meet your driver, you confirm their identity and share the PIN. The driver inputs it into their terminal, and only with a match does the trip status transition to IN_PROGRESS. This prevents anyone else from taking your ride in crowded areas.',
      },
      {
        q: 'How is the motorcycle fare calculated?',
        a: 'Our transparent blueprint formula uses a 200 XAF base departure fare plus 150 XAF per kilometer. If two passengers ride together, a 40% surcharge is applied to the distance portion. The optional rain-ready umbrella canopy adds a modest 100 XAF.',
      },
      {
        q: 'How does the rain umbrella canopy option work?',
        a: 'Cameroon experiences intense equatorial rainstorms. TeboMoto drivers equipped with certified steel-reinforced umbrella canopies shield you from head to toe, allowing you to commute comfortably without getting soaked.',
      },
      {
        q: 'How do payments work with MTN Mobile Money and Orange Money?',
        a: 'When you select mobile money, an automated USSD prompt (*126# or #150#) appears on your phone screen upon booking completion. Enter your secret PIN to authorize the exact XAF amount without roadside change headaches.',
      },
      {
        q: 'How can I register as a driver or fleet partner?',
        a: 'Click "Drive with Us", select the Driver role, submit your legal name, Cameroon phone (+237), driver license number, and a live verification photo. Our operations team reviews your National ID, Carte Grise, and Insurance before activating your vehicle.',
      },
    ],
    fr: [
      {
        q: 'Pourquoi TeboRide demande-t-il un selfie à l’inscription ?',
        a: 'Nous utilisons la biométrie faciale AWS Rekognition avec un seuil de similarité de 95%. Cela garantit « une personne, un compte », empêchant les comptes fantômes, les arnaques aux cartes SIM jetables et la réinscription de chauffeurs suspendus.',
      },
      {
        q: 'Comment le code PIN à 4 chiffres me protège-t-il ?',
        a: 'Dès que le chauffeur est en route, l’API génère un code secret à 4 chiffres visible sur votre écran. À son arrivée, vous vérifiez son profil et lui communiquez le code. Le chauffeur doit le saisir pour démarrer la course (IN_PROGRESS). Personne ne peut ainsi usurper votre départ.',
      },
      {
        q: 'Comment le tarif moto est-il calculé ?',
        a: 'Notre formule officielle applique un tarif de base de 200 XAF, puis 150 XAF par kilomètre. Pour deux passagers, une majoration de 40% s’applique sur la distance. L’option parapluie étanche ajoute seulement 100 XAF.',
      },
      {
        q: 'Comment fonctionne l’option moto avec parapluie en saison des pluies ?',
        a: 'Le climat équatorial de Douala et Yaoundé subit de fortes averses soudaines. Nos motos équipées de canopées étanches et rigides vous protègent de la tête aux pieds pour arriver impeccable à votre rendez-vous.',
      },
      {
        q: 'Comment s’effectuent les paiements par MTN MoMo et Orange Money ?',
        a: 'En choisissant le paiement mobile, un push USSD automatique (*126# ou #150#) s’affiche sur votre smartphone. Vous confirmez avec votre code secret : le montant exact en XAF est débité sans souci de petite monnaie.',
      },
      {
        q: 'Comment s’inscrire comme chauffeur ou partenaire flotte ?',
        a: 'Cliquez sur « Devenir Chauffeur », choisissez le rôle Chauffeur, saisissez votre nom, votre numéro (+237), votre numéro de permis et prenez un selfie en direct. Nos équipes valident ensuite votre CNI, carte grise et assurance.',
      },
    ],
  }[lang];

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white border-b border-[#0e302a]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-[#80a941]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-[#0e302a] tracking-tight">
            Clear Answers for Your Peace of Mind
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-[#f7f8f3] rounded-2xl border border-gray-200/80 overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#0e302a]"
                >
                  <span>{faq.q}</span>
                  <span className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-[#6e8077]">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#556960] leading-relaxed border-t border-gray-100">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
