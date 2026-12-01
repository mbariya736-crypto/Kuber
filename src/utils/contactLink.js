/**
 * Builds a /contact route path with optional pre-filled service and inquiry message.
 * Accepts either a service name string or an object { service, message }.
 */
export function buildContactPath(payload) {
  const params = new URLSearchParams();

  if (typeof payload === 'string' && payload.trim()) {
    params.set('service', payload.trim());
  } else if (payload && typeof payload === 'object') {
    if (payload.service && String(payload.service).trim()) {
      params.set('service', String(payload.service).trim());
    }
    if (payload.message && String(payload.message).trim()) {
      params.set('message', String(payload.message).trim());
    }
  }

  const query = params.toString();
  return query ? `/contact?${query}` : '/contact';
}
