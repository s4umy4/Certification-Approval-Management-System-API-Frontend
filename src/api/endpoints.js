import api from './client.js';

/** Every backend call in one place. Each returns { success, message, data }: use .data for the payload. */
export const auth = {
  register: (body) => api.post('/auth/register', body),               // { name, email, password, role }
  login: (email, password) => api.post('/auth/login', { email, password }),
  me: () => api.get('/auth/me'),
};

export const certifications = {
  create: (body) => api.post('/certifications', body),                // APPLICANT
  mine: () => api.get('/certifications/my'),                          // APPLICANT
  list: (status) => api.get('/certifications', { params: status ? { status } : {} }), // VERIFIER
  get: (id) => api.get(`/certifications/${id}`),                      // owner or VERIFIER
  verify: (id, remarks) => api.patch(`/certifications/${id}/verify`, { remarks: remarks || null }),
  reject: (id, remarks) => api.patch(`/certifications/${id}/reject`, { remarks }),
};
