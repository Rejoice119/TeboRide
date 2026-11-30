const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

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
