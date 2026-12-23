import React, { useEffect, useRef, useState } from 'react';
import { Camera, RotateCcw } from 'lucide-react';

export default function CameraCapture({ lang, mode, onCapture }) {
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const mountedRef = useRef(true);
  const isFace = mode === 'user';
  const stop = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setStreaming(false);
  };
  useEffect(() => { mountedRef.current = true; return () => { mountedRef.current = false; streamRef.current?.getTracks().forEach((track) => track.stop()); }; }, []);
  useEffect(() => { if (streaming && videoRef.current && streamRef.current) videoRef.current.srcObject = streamRef.current; }, [streaming]);

  async function start() {
    setError('');
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera requires HTTPS or localhost and a supported browser.');
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: isFace ? 'user' : 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false });
      if (!mountedRef.current) { media.getTracks().forEach((track) => track.stop()); return; }
      streamRef.current = media;
      setStreaming(true);
    } catch (e) { setError(lang === 'fr' ? `Accès caméra impossible : ${e.message}` : `Could not access camera: ${e.message}`); }
  }
  function capture() {
    const video = videoRef.current;
    if (!video?.videoWidth) return;
    const canvas = document.createElement('canvas'); canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    canvas.toBlob((blob) => { if (blob) { stop(); onCapture(new File([blob], isFace ? 'selfie.jpg' : 'id-card.jpg', { type: 'image/jpeg' })); } }, 'image/jpeg', 0.92);
  }
  return <div>
    {streaming ? <div className="relative overflow-hidden rounded-2xl bg-[#0F172A]">
      <video ref={videoRef} autoPlay playsInline muted className={`aspect-video w-full object-cover ${isFace ? '-scale-x-100' : ''}`}/>
      <div className="pointer-events-none absolute inset-0 grid place-items-center"><div className={isFace ? 'h-[72%] w-[48%] rounded-[50%] border-2 border-dashed border-[#F59E0B] shadow-[0_0_0_999px_rgba(15,23,42,.32)]' : 'aspect-[1.58/1] w-[82%] rounded-2xl border-2 border-dashed border-[#F59E0B] shadow-[0_0_0_999px_rgba(15,23,42,.32)]'}/><span className="absolute bottom-3 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white">{isFace ? (lang === 'fr' ? 'Centre ton visage dans l’ovale' : 'Center your face in the oval') : (lang === 'fr' ? 'Alignez le document dans le cadre' : 'Fit the document inside the frame')}</span></div>
      <button type="button" onClick={capture} className="absolute bottom-12 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-3 font-bold text-[#0F172A]"><Camera size={18}/>{lang === 'fr' ? 'Prendre la photo' : 'Capture photo'}</button>
    </div> : <button type="button" onClick={start} className="flex min-h-32 w-full flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center font-bold text-[#0F172A] hover:border-amber-400"><Camera className="text-amber-500"/>{lang === 'fr' ? (isFace ? 'Ouvrir la caméra avant' : 'Ouvrir la caméra arrière') : (isFace ? 'Open front camera' : 'Open rear camera')}</button>}
    {streaming && <button type="button" onClick={() => { stop(); }} className="mt-2 flex items-center gap-2 text-sm text-slate-600"><RotateCcw size={15}/>{lang === 'fr' ? 'Fermer la caméra' : 'Close camera'}</button>}
    {error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
  </div>;
}
