import React, { useState, useRef, useEffect } from 'react';
import { Camera, X, ShieldCheck, Check, AlertCircle, UserRound, ArrowRight, RefreshCw, Upload } from 'lucide-react';
import { api } from '../api';
import imageCompression from 'browser-image-compression';

export default function BiometricModal({ initialRole = 'RIDER', onClose, lang }) {
  const [role, setRole] = useState(initialRole);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+237 6');
  const [licenseNumber, setLicenseNumber] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedBlob, setCapturedBlob] = useState(null);
  const [capturedPreview, setCapturedPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successResult, setSuccessResult] = useState(null);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  // Initialize camera stream
  const startCamera = async () => {
    setError('');
    setCapturedBlob(null);
    setCapturedPreview(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      setError(
        lang === 'fr'
          ? 'AccÃ¨s camÃ©ra refusÃ©. Vous pouvez autoriser la camÃ©ra ou tÃ©lÃ©verser un fichier photo ci-dessous.'
          : 'Camera access denied. Please allow camera permissions or upload a selfie file below.'
      );
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  // Capture frame from video stream to blob
  const handleSnapPhoto = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError(lang === 'fr' ? 'La camÃ©ra sâ€™initialise...' : 'Camera is still loading...');
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          setCapturedBlob(blob);
          setCapturedPreview(URL.createObjectURL(blob));
          stopCamera();
        }
      },
      'image/jpeg',
      0.9
    );
  };

  // File upload fallback
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setCapturedBlob(file);
      setCapturedPreview(URL.createObjectURL(file));
      stopCamera();
      setError('');
    }
  };

  // Submit to AWS Rekognition via API
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!capturedBlob) {
      setError(lang === 'fr' ? 'Veuillez prendre une photo ou tÃ©lÃ©verser un selfie.' : 'Please take a photo or upload a selfie.');
      return;
    }
    if (role === 'DRIVER' && !licenseNumber.trim()) {
      setError(lang === 'fr' ? 'Le numÃ©ro de permis de conduire est requis pour les chauffeurs.' : 'Driver license number is required.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      // Format phone without spaces for E.164 regex \\+[1-9][0-9]{7,14}
      const formattedPhone = phone.replace(/\s+/g, '');
      const compressedSelfie = await imageCompression(capturedBlob, { maxSizeMB: 0.48, maxWidthOrHeight: 1280, useWebWorker: true });
      const result = await api.registerFace(role, fullName.trim(), formattedPhone, licenseNumber.trim(), compressedSelfie);
      setSuccessResult(result);
    } catch (err) {
      setError(err.message || 'Biometric verification failed. Please check network/API status.');
    } finally {
      setLoading(false);
    }
  };

  const t = {
    en: {
      modalTitle: 'Biometric Face Verification',
      modalEyebrow: 'AWS REKOGNITION Â· ONE PERSON, ONE ACCOUNT',
      modalDesc: 'Protecting everyone on the road. We verify your face to eliminate duplicate accounts and burner SIMs.',
      roleLabel: 'REGISTERING AS',
      riderRole: 'Passenger (Rider)',
      driverRole: 'Driver (Moto or Car)',
      nameLabel: 'FULL LEGAL NAME (CNI)',
      namePlaceholder: 'e.g. Samuel Etoâ€™o',
      phoneLabel: 'CAMEROON PHONE NUMBER',
      phonePlaceholder: '+237 6XX XXX XXX',
      licenseLabel: 'DRIVER LICENSE NUMBER',
      licensePlaceholder: 'e.g. LT-2024-88912',
      snapBtn: 'Take Verification Photo',
      retakeBtn: 'Retake Photo',
      uploadBtn: 'Or upload image file',
      submitBtn: 'Submit Biometric Verification',
      submitting: 'Indexing face on AWS Rekognition...',
      successTitle: 'Biometric Profile Registered!',
      successDesc: 'Your face has been verified and indexed securely. Welcome to TeboRide.',
      privacyNote: 'Biometric vectors are encrypted and retained strictly per platform safety terms.',
    },
    fr: {
      modalTitle: 'VÃ©rification BiomÃ©trique Faciale',
      modalEyebrow: 'AWS REKOGNITION Â· UNE PERSONNE, UN COMPTE',
      modalDesc: 'Pour la sÃ©curitÃ© de tous. Nous vÃ©rifions votre visage pour Ã©liminer les faux profils et cartes SIM jetables.',
      roleLabel: 'VOUS ÃŠTES',
      riderRole: 'Passager (Client)',
      driverRole: 'Conducteur (Moto ou Voiture)',
      nameLabel: 'NOM ET PRÃ‰NOM (CONFORME CNI)',
      namePlaceholder: 'ex. Samuel Etoâ€™o',
      phoneLabel: 'NUMÃ‰RO DE TÃ‰LÃ‰PHONE DU CAMEROUN',
      phonePlaceholder: '+237 6XX XXX XXX',
      licenseLabel: 'NUMÃ‰RO DU PERMIS DE CONDUIRE',
      licensePlaceholder: 'ex. LT-2024-88912',
      snapBtn: 'Prendre la Photo de VÃ©rification',
      retakeBtn: 'Reprendre la Photo',
      uploadBtn: 'Ou importer une image',
      submitBtn: 'Valider Mon Inscription BiomÃ©trique',
      submitting: 'Indexation faciale AWS Rekognition...',
      successTitle: 'Profil BiomÃ©trique EnregistrÃ© !',
      successDesc: 'Votre visage a Ã©tÃ© vÃ©rifiÃ© et indexÃ© avec succÃ¨s. Bienvenue sur TeboRide.',
      privacyNote: 'DonnÃ©es biomÃ©triques chiffrÃ©es selon les normes lÃ©gales en vigueur.',
    },
  }[lang];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0e302a]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl space-y-5 animate-in fade-in zoom-in-95 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-[#0e302a] hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1.5 pr-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0e302a]/5 text-[#0e302a] text-[10px] font-extrabold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
            <span>{t.modalEyebrow}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold font-display text-[#0e302a]">
            {t.modalTitle}
          </h3>
          <p className="text-xs text-[#556960] leading-relaxed">
            {t.modalDesc}
          </p>
        </div>

        {/* Success View */}
        {successResult ? (
          <div className="p-6 bg-[#f0f6e8] border border-[#c5f36b] rounded-2xl text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#c5f36b] text-[#0e302a] flex items-center justify-center mx-auto shadow-md">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-bold font-display text-[#0e302a]">{t.successTitle}</h4>
              <p className="text-xs text-[#4a5f57]">{t.successDesc}</p>
            </div>
            <div className="text-[11px] font-mono bg-white p-2.5 rounded-xl border border-gray-200 text-[#0e302a]">
              User ID: {successResult.userId || 'VERIFIED-01'} Â· Status: {successResult.verificationStatus || 'ACTIVE'}
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 bg-[#0e302a] text-white rounded-xl text-xs font-bold shadow hover:bg-[#18473e] transition-all"
            >
              Continue to TeboRide
            </button>
          </div>
        ) : (
          /* Form & Camera View */
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Role Switcher */}
            <div className="space-y-1">
              <label className="text-[10px] font-extrabold text-[#6e8077] uppercase tracking-wider">
                {t.roleLabel}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole('RIDER')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    role === 'RIDER'
                      ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                      : 'bg-[#f7f8f3] border-gray-200 text-[#4a5f57]'
                  }`}
                >
                  {t.riderRole}
                </button>
                <button
                  type="button"
                  onClick={() => setRole('DRIVER')}
                  className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                    role === 'DRIVER'
                      ? 'bg-[#0e302a] text-[#c5f36b] border-[#0e302a]'
                      : 'bg-[#f7f8f3] border-gray-200 text-[#4a5f57]'
                  }`}
                >
                  {t.driverRole}
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-[#6e8077] uppercase tracking-wider">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={t.namePlaceholder}
                  className="w-full px-3 py-2 bg-[#f7f8f3] border border-gray-200 rounded-xl text-xs font-semibold text-[#0e302a] focus:outline-none focus:border-[#0e302a]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-[#6e8077] uppercase tracking-wider">
                  {t.phoneLabel}
                </label>
                <input
                  type="text"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-3 py-2 bg-[#f7f8f3] border border-gray-200 rounded-xl text-xs font-semibold text-[#0e302a] focus:outline-none focus:border-[#0e302a]"
                />
              </div>
            </div>

            {/* Driver License Input */}
            {role === 'DRIVER' && (
              <div className="space-y-1">
                <label className="text-[10px] font-extrabold text-[#6e8077] uppercase tracking-wider">
                  {t.licenseLabel}
                </label>
                <input
                  type="text"
                  required
                  value={licenseNumber}
                  onChange={(e) => setLicenseNumber(e.target.value)}
                  placeholder={t.licensePlaceholder}
                  className="w-full px-3 py-2 bg-[#f7f8f3] border border-gray-200 rounded-xl text-xs font-semibold text-[#0e302a] focus:outline-none focus:border-[#0e302a]"
                />
              </div>
            )}

            {/* Camera Viewfinder & Preview */}
            <div className="space-y-2">
              <div className="text-[10px] font-extrabold text-[#6e8077] uppercase tracking-wider">
                Facial Selfie Biometrics
              </div>

              <div className="relative w-full h-48 bg-[#0e302a] rounded-2xl overflow-hidden flex items-center justify-center border border-gray-200 shadow-inner">
                {capturedPreview ? (
                  <img
                    src={capturedPreview}
                    alt="Captured selfie preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover -scale-x-100"
                    />
                    {/* Face oval guideline overlay */}
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                      <div className="w-28 h-36 border-2 border-dashed border-[#c5f36b] rounded-[50px] shadow-[0_0_15px_rgba(197,243,107,0.3)]"></div>
                      <div className="absolute bottom-2 text-[10px] font-bold text-white bg-black/60 px-2 py-0.5 rounded-full">
                        Center face in oval
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Camera Actions */}
              <div className="flex items-center gap-2">
                {capturedPreview ? (
                  <button
                    type="button"
                    onClick={startCamera}
                    className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-[#0e302a] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{t.retakeBtn}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSnapPhoto}
                    disabled={!cameraActive}
                    className="flex-1 py-2.5 bg-[#0e302a] hover:bg-[#18473e] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm disabled:opacity-50"
                  >
                    <Camera className="w-4 h-4 text-[#c5f36b]" />
                    <span>{t.snapBtn}</span>
                  </button>
                )}

                {/* Upload File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg,image/png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-2 bg-white border border-gray-200 hover:bg-gray-50 text-[#0e302a] rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
                  title={t.uploadBtn}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t.uploadBtn}</span>
                </button>
              </div>
            </div>

            {/* Error Notice */}
            {error && (
              <div className="p-3 bg-red-50 text-red-700 rounded-xl text-xs flex items-center gap-2 border border-red-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !capturedBlob || !fullName || !phone}
                className="w-full py-3.5 bg-[#c5f36b] hover:bg-[#b5e855] text-[#0e302a] font-display font-extrabold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span>{t.submitting}</span>
                ) : (
                  <>
                    <span>{t.submitBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            <p className="text-[10px] text-gray-400 text-center flex items-center justify-center gap-1 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#80a941]" />
              <span>{t.privacyNote}</span>
            </p>
          </form>
        )}

      </div>
    </div>
  );
}

