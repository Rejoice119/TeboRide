import React,{useEffect,useState} from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FleetShowcase from './components/FleetShowcase';
import SafetySection from './components/SafetySection';
import HowItWorks from './components/HowItWorks';
import DriverRanks from './components/DriverRanks';
import Footer from './components/Footer';
import BiometricModal from './components/BiometricModal';
import LoginPortal from './components/LoginPortal';

const registrationRole=(path)=>path==='/register/driver'?'DRIVER':'RIDER';
export default function App(){
 const [lang,setLang]=useState('en');
 const [path,setPath]=useState(()=>window.location.pathname);
 const [authModalOpen,setAuthModalOpen]=useState(()=>window.location.pathname.startsWith('/register/'));
 const [authModalRole,setAuthModalRole]=useState(()=>registrationRole(window.location.pathname));
 const navigate=(next)=>{
  if(window.location.pathname!==next) window.history.pushState({},'',next);
  setPath(next);
  const isRegistration=next==='/register/driver'||next==='/register/passenger';
  setAuthModalOpen(isRegistration);
  if(isRegistration)setAuthModalRole(registrationRole(next));
  window.scrollTo({top:0,behavior:'smooth'});
 };
 useEffect(()=>{const onPop=()=>{const next=window.location.pathname;setPath(next);setAuthModalOpen(next.startsWith('/register/'));setAuthModalRole(registrationRole(next));};window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop)},[]);
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 if(path==='/login')return <><div className="fixed right-4 top-4 z-10 flex gap-1 rounded-lg border border-slate-200 bg-white p-1">{['en','fr'].map(code=><button key={code} onClick={()=>setLang(code)} className={`rounded px-2 py-1 text-xs font-bold uppercase ${lang===code?'bg-slate-900 text-white':'text-slate-500'}`}>{code}</button>)}</div><LoginPortal lang={lang} navigate={navigate}/></>;
 return <div className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-amber-200">
  <Navbar lang={lang} setLang={setLang} navigate={navigate}/>
  <main><HeroSection lang={lang} navigate={navigate}/><FleetShowcase lang={lang}/><SafetySection lang={lang}/><HowItWorks lang={lang}/><DriverRanks lang={lang} navigate={navigate}/></main>
  <Footer lang={lang} navigate={navigate}/>
  {authModalOpen&&<BiometricModal initialRole={authModalRole} onClose={()=>navigate('/')} lang={lang}/>}
 </div>
}