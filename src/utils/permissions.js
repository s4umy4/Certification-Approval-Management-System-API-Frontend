/**
 * Frontend role rules. They only decide what is SHOWN. The backend enforces the same rules
 * on every call (403 for the wrong role, 409 for a request that was already decided).
 *
 *   APPLICANT: submit requests, see own requests and their status
 *   VERIFIER:  see all requests, verify or reject a PENDING request
 */
export function canDecide(request, user) {
  return user?.role === 'VERIFIER' && request?.status === 'PENDING';
}

export function isFinal(request) {
  return request?.status === 'VERIFIED' || request?.status === 'REJECTED';
}
