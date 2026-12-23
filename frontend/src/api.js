const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

async function apiError(response, fallback) {
  const body = await response.json().catch(() => ({}));
  const validation = Array.isArray(body.errors) ? body.errors.map((item) => item.defaultMessage || item.message).filter(Boolean).join(' ') : '';
  if (body.detail && typeof body.detail === 'object' && Array.isArray(body.detail)) {
    const details = body.detail.map((item) => item.msg).filter(Boolean).join(' ');
    if (details) return details;
  }
  const message = body.message || body.detail || body.error_description || validation;
  if (message) return String(message);
  const messages = {
    400: 'Some information is missing or invalid. Check the form and try again.',
    401: 'The server is asking for authentication on registration. Restart Spring Boot and try again.',
    403: 'This action is not allowed. Please contact support if the problem continues.',
    404: 'The registration service endpoint was not found. Restart the backend and try again.',
    409: 'An account already exists with this phone number, document, or face.',
    413: 'The uploaded image is too large. Retake it or choose a smaller image.',
    415: 'Use a JPEG or PNG image for your ID and selfie.',
    422: 'We could not verify the images or document details. Check the photos and try again.',
    500: 'The server could not complete registration. Please try again later.',
    502: 'The face verification service returned an invalid response. Please retry.',
    503: 'A required verification service is unavailable. Check that DeepFace and OCR are running.',
  };
  return messages[response.status] || `${fallback} (HTTP ${response.status})`;
}

async function postMultipart(url, form, fallback) {
  let response;
  try { response = await fetch(url, { method: 'POST', body: form }); }
  catch { throw new Error('Could not connect to TeboRide. Check that the website and Spring Boot are running, then retry.'); }
  if (!response.ok) throw new Error(await apiError(response, fallback));
  return response.json().catch(() => { throw new Error('The server returned an unreadable response. Please retry.'); });
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.message || body.detail || `Request failed (${response.status})`);
  return body;
}

export const api = {
  verifyBiometrics: async (idCard, selfie, fullName, documentNumber) => {
    const form = new FormData();
    form.append('id_card', idCard, 'id-card.jpg');
    form.append('selfie', selfie, 'selfie.jpg');
    form.append('full_name', fullName);
    form.append('document_number', documentNumber || '');
    return postMultipart(`${API_BASE}/auth/verify-biometrics`, form, 'Biometric verification failed.');
  },
  registerVerified: async (data) => {
    const form = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value == null) continue;
      if (value instanceof Blob) {
        if (value.size === 0) throw new Error(key === 'id_card' ? 'The selected ID image is empty. Choose or capture it again.' : 'The selfie image is empty. Capture it again.');
        const fallbackName = key === 'id_card' ? 'id-card.jpg' : 'selfie.jpg';
        const filename = value instanceof File && value.name ? value.name : fallbackName;
        form.append(key, value, filename);
      } else {
        form.append(key, String(value));
      }
    }
    if (!form.has('id_card')) throw new Error('ID image is missing. Upload or capture your ID document again.');
    if (!form.has('selfie')) throw new Error('Selfie image is missing. Capture your selfie again.');
    return postMultipart(`${API_BASE}/auth/register`, form, 'Registration failed.');
  },
  quoteMotorcycle: (data) => request('/fares/motorcycle', { method: 'POST', body: JSON.stringify(data) }),
  quoteCar: (data) => request('/fares/car', { method: 'POST', body: JSON.stringify(data) }),
  registerFace: async (role, name, phone, licenseNumber, image) => {
    const form = new FormData();
    form.append('role', role);
    form.append('fullName', name);
    form.append('phoneNumber', phone);
    if (licenseNumber) form.append('licenseNumber', licenseNumber);
    form.append('image', image, 'selfie.jpg');
    const response = await fetch(`${API_BASE}/identity/register`, { method: 'POST', body: form });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.message || body.detail || 'Identity check failed');
    return body;
  },
};
