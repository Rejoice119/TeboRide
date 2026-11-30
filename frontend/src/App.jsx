import { useEffect, useRef, useState } from 'react';
import { Bike, CarFront, MapPin, Navigation, ShieldCheck, Camera, ArrowUpRight, ChevronDown, Clock3, Menu, X, LocateFixed, Check, AlertCircle, UserRound, Plus, Minus } from 'lucide-react';
import { api } from './api';

const money = (amount) => `${Number(amount || 0).toLocaleString('fr-CM')} XAF`;

function App() {
  const [mode, setMode] = useState('MOTORCYCLE');
  const [passengers, setPassengers] = useState(1);
  const [umbrella, setUmbrella] = useState(false);
  const [distance, setDistance] = useState('4.2');
  const [quote, setQuote] = useState(null);
  const [loadingQuote, setLoadingQuote] = useState(false);
  const [message, setMessage] = useState('');
  const [location, setLocation] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [identityDone, setIdentityDone] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+237');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [identityRole, setIdentityRole] = useState('RIDER');
  const [navOpen, setNavOpen] = useState(false);
  const [coords, setCoords] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => () => streamRef.current?.getTracks().forEach((track) => track.stop()), []);

  async function getLocation() {
    setMessage('');
    if (!navigator.geolocation) return setMessage('Geolocation is unavailable in this browser. Enter your pickup manually.');
    navigator.geolocation.getCurrentPosition((position) => {
      setCoords({ latitude: position.coords.latitude, longitude: position.coords.longitude });
      setLocation('Current location found');
    }, () => setMessage('Location permission was not granted. Enter your pickup manually.'), { enableHighAccuracy: true, timeout: 10000 });
  }

  async function requestQuote(event) {
    event.preventDefault(); setLoadingQuote(true); setMessage('');
    try {
      const result = await api.quoteMotorcycle({ distanceKm: Number(distance), passengerCount: passengers, umbrellaRequested: umbrella, engineSizeCc: 125 });
      setQuote(result);
    } catch (error) { setMessage(`${error.message}. Start the API and try again.`); }
    finally { setLoadingQuote(false); }
  }

  async function openCamera() {
    setCameraError(''); setIdentityDone(false); setCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      streamRef.current = stream; setCameraOpen(true);
      requestAnimationFrame(() => { if (videoRef.current) videoRef.current.srcObject = stream; });
    } catch { setCameraError('Allow camera access to continue with facial verification.'); }
  }

  async function verifyFace(event) {
    event.preventDefault();
    const video = videoRef.current;
    if (!video?.videoWidth) return setCameraError('Camera is still starting. Please try again.');
    const canvas = document.createElement('canvas'); canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
    try {
      await api.registerFace(identityRole, displayName, phoneNumber, licenseNumber, blob);
      setIdentityDone(true); setCameraError('');
    } catch (error) { setCameraError(error.message); }
  }

  function closeCamera() { streamRef.current?.getTracks().forEach((track) => track.stop()); streamRef.current = null; setCameraOpen(false); }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="TeboRide home"><span className="brand-mark"><Navigation size={20} fill="currentColor" /></span><span>Tebo<span className="brand-lime">Ride</span></span></a>
      <nav className={navOpen ? 'nav-links open' : 'nav-links'}><a href="#ride" onClick={() => setNavOpen(false)}>Book a ride</a><a href="#how" onClick={() => setNavOpen(false)}>How it works</a><a href="#safety" onClick={() => setNavOpen(false)}>Safety</a></nav>
      <div className="top-actions"><button className="text-button" onClick={openCamera}>Sign in</button><button className="nav-cta" onClick={openCamera}>Get started <ArrowUpRight size={15}/></button><button className="mobile-menu" aria-label="Toggle menu" onClick={() => setNavOpen(!navOpen)}>{navOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> BUILT FOR CAMEROON</div><h1>Your city,<br/>in <span>motion.</span></h1><p className="hero-sub">A better way to move. Verified people, upfront fares, and the right ride for every road.</p><div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><div className="stars">★★★★★ <b>4.9</b></div><small>Loved by riders across Douala & Yaoundé</small></div></div><a href="#ride" className="hero-link">Find your ride <span>↓</span></a></div>
        <div className="hero-art" aria-label="Cameroon city ride illustration"><div className="art-sun"/><div className="art-circle art-circle-one"/><div className="art-circle art-circle-two"/><div className="art-city"><span className="tower"/><span className="block block-a"/><span className="block block-b"/><span className="block block-c"/><span className="block block-d"/><span className="palm"><i/><b/></span></div><div className="road"><span className="road-mark"/><span className="road-mark second"/></div><div className="ride-illustration"><div className="person-head"/><div className="person-body"/><div className="bike-frame"/><div className="wheel wheel-a"/><div className="wheel wheel-b"/><div className="bike-seat"/><div className="bike-box"/></div><div className="float-card float-verified"><span className="float-icon"><ShieldCheck size={17}/></span><span><b>Verified, always</b><small>Every rider. Every driver.</small></span></div><div className="float-card float-price"><span className="float-icon lime-icon"><MapPin size={16}/></span><span><b>Fare locked in</b><small>No surprises on arrival.</small></span></div><div className="art-label"><span className="pulse"/> DOUALA, CAMEROON</div></div>
      </section>

      <section className="booking-section" id="ride"><div className="section-intro"><div className="eyebrow dark-eyebrow">THE RIDE THAT FITS</div><h2>Where to today?</h2><p>Choose your ride and we’ll take it from here.</p></div><div className="booking-card">
        <div className="ride-tabs"><button className={mode === 'MOTORCYCLE' ? 'ride-tab selected' : 'ride-tab'} onClick={() => {setMode('MOTORCYCLE');setQuote(null)}}><Bike size={19}/> Moto <span className="tab-badge">QUICK</span></button><button className={mode === 'CAR' ? 'ride-tab selected' : 'ride-tab'} onClick={() => {setMode('CAR');setQuote(null)}}><CarFront size={19}/> Car</button><div className="tab-spacer"/><span className="secure-label"><ShieldCheck size={14}/> Verified rides</span></div>
        <form className="ride-form" onSubmit={requestQuote}>
          <div className="route-inputs"><div className="route-rail"><span className="route-dot pickup-dot"/><span className="route-line"/><span className="route-dot drop-dot"/></div><label className="route-field"><span>Pickup</span><div className="field-inner"><input value={location || ''} onChange={(e) => setLocation(e.target.value)} placeholder="Your current location" required/><button type="button" className="locate-btn" aria-label="Use current location" onClick={getLocation}><LocateFixed size={17}/></button></div></label><label className="route-field destination-field"><span>Drop-off</span><div className="field-inner"><input placeholder="Where are you going?" required/><button type="button" className="locate-btn" aria-label="Choose on map"><MapPin size={17}/></button></div></label></div>
          {mode === 'MOTORCYCLE' ? <div className="options-row"><div className="option-group"><span className="option-label">PASSENGERS</span><div className="stepper"><button type="button" aria-label="Remove passenger" onClick={() => setPassengers(Math.max(1,passengers-1))}><Minus size={14}/></button><span>{passengers}</span><button type="button" aria-label="Add passenger" onClick={() => setPassengers(Math.min(2,passengers+1))}><Plus size={14}/></button></div><small>Max 2 per ride</small></div><div className="option-divider"/><label className="check-option"><input type="checkbox" checked={umbrella} onChange={(e) => setUmbrella(e.target.checked)}/><span className="custom-check"><Check size={12}/></span><span><b>Umbrella canopy</b><small>Rain-ready ride · +100 XAF</small></span></label></div> : <div className="options-row car-options"><label className="select-field"><span className="option-label">COMFORT</span><select><option>Basic</option><option>Comfort</option><option>Premium</option></select><ChevronDown size={15}/></label><label className="select-field"><span className="option-label">SEATS</span><select><option>Up to 4 seats</option><option>5–7 seats</option><option>8+ seats</option></select><ChevronDown size={15}/></label></div>}
          <div className="distance-row"><label><span className="option-label">ESTIMATED DISTANCE</span><div className="distance-input"><input type="number" min="0.1" step="0.1" value={distance} onChange={(e) => setDistance(e.target.value)} required/><span>km</span></div></label><div className="fare-preview">{quote ? <><span className="option-label">YOUR FARE</span><strong>{money(quote.amountXaf ?? quote.fareXaf ?? quote.amount)}</strong><small>Final fare may vary by route.</small></> : <><span className="option-label">UPFRONT PRICING</span><strong>Know before you go</strong><small>Clear fares, no haggling.</small></>}</div></div>
          {message && <div className="form-message"><AlertCircle size={16}/>{message}</div>}
          <button className="submit-ride" type="submit" disabled={loadingQuote || mode === 'CAR'}>{loadingQuote ? 'Calculating…' : mode === 'CAR' ? 'Car pricing coming soon' : 'Get fare estimate'} <ArrowUpRight size={17}/></button>
          <p className="form-footnote"><ShieldCheck size={13}/> Your fare is calculated transparently in XAF.</p>
        </form>
      </div></section>

      <section className="trust-section" id="safety"><div className="trust-heading"><div className="eyebrow dark-eyebrow">PEACE OF MIND, BUILT IN</div><h2>Good rides start<br/>with <span>good people.</span></h2><p>We’re building trust into every step, so getting there feels as good as arriving.</p></div><div className="trust-grid"><article className="trust-card"><div className="trust-icon"><ShieldCheck size={21}/></div><span className="card-kicker">01 / IDENTITY</span><h3>Real people.<br/>Verified faces.</h3><p>Every passenger and driver is facially verified. One person, one account. No recycled SIM loopholes.</p><button onClick={openCamera} className="card-link">How verification works <ArrowUpRight size={15}/></button></article><article className="trust-card"><div className="trust-icon coral-icon"><Clock3 size={21}/></div><span className="card-kicker">02 / ACCOUNTABILITY</span><h3>Your time<br/>matters.</h3><p>Fair cancellation policies keep rides reliable and respect the time drivers spend getting to you.</p><a href="#how" className="card-link">Our rider promise <ArrowUpRight size={15}/></a></article><article className="trust-card"><div className="trust-icon blue-icon"><MapPin size={21}/></div><span className="card-kicker">03 / EVERY JOURNEY</span><h3>Know the route.<br/>Know the fare.</h3><p>Upfront XAF pricing and a trip PIN protect every pickup, from start to safe arrival.</p><a href="#how" className="card-link">Explore ride safety <ArrowUpRight size={15}/></a></article></div></section>

      <section className="bottom-cta" id="how"><div><span className="cta-kicker"><span className="pulse"/> A BETTER RIDE IS CLOSER</span><h2>Ready when<br/>you are.</h2><p>Move around your city with a little more confidence.</p></div><button className="cta-button" onClick={openCamera}>Get started <ArrowUpRight size={17}/></button><div className="cta-orbit orbit-one"/><div className="cta-orbit orbit-two"/></section>
    </main>
    <footer><a className="brand footer-brand" href="#home"><span className="brand-mark"><Navigation size={17} fill="currentColor"/></span><span>Tebo<span className="brand-lime">Ride</span></span></a><span>Made for the way we move in Cameroon.</span><span>© 2026 TeboRide</span></footer>

    {cameraOpen && <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && closeCamera()}><section className="verify-modal" role="dialog" aria-modal="true" aria-labelledby="verify-title"><button className="modal-close" onClick={closeCamera} aria-label="Close"><X size={19}/></button><div className="modal-icon"><UserRound size={23}/></div><div className="eyebrow dark-eyebrow">ONE ACCOUNT. ONE PERSON.</div><h2 id="verify-title">Let’s verify it’s you.</h2><p>Facial verification helps keep duplicate accounts and bad actors off the platform.</p>{identityDone ? <div className="success-state"><span><Check size={18}/></span><div><b>Identity checked</b><small>Your face was submitted for secure verification.</small></div></div> : <><div className="identity-fields"><label>Full name<input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your legal name" required/></label><label>Phone number<input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="+237 6XX XXX XXX" required/></label><label>Register as<select value={identityRole} onChange={(e) => setIdentityRole(e.target.value)}><option value="RIDER">Passenger</option><option value="DRIVER">Driver</option></select></label>{identityRole === 'DRIVER' && <label>Driver license number<input value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} placeholder="License number" required/></label>}</div><div className="camera-frame">{cameraError ? <div className="camera-empty"><Camera size={27}/><span>{cameraError}</span></div> : <video ref={videoRef} autoPlay playsInline muted/>}</div>{cameraError && <button className="camera-start" onClick={openCamera}>Enable camera</button>}<div className="modal-actions"><button className="secondary-button" onClick={closeCamera}>Maybe later</button><button className="primary-button" onClick={verifyFace} disabled={!cameraOpen || !displayName || !phoneNumber}>Capture & verify <ArrowUpRight size={16}/></button></div></>}<small className="privacy-note"><ShieldCheck size={12}/> Your biometric data is processed securely.</small></section></div>}
  </div>;
}

export default App;
