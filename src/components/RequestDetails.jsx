import { formatDate, formatDateTime } from '../utils/format.js';
import { StatusBadge } from './Badges.jsx';

/** Read-only view of one certification request, shared by the applicant and verifier pages. */
export default function RequestDetails({ request: r, showApplicant = false }) {
  return (
    <div className="card">
      <div className="row-between">
        <h2>{r.certificationName}</h2>
        <StatusBadge status={r.status} />
      </div>
      <dl className="details">
        {showApplicant && (<><dt>Applicant</dt><dd>{r.applicantName}</dd></>)}
        <dt>Issuing organization</dt><dd>{r.issuingOrganization}</dd>
        <dt>Credential ID</dt><dd>{r.credentialId || '—'}</dd>
        <dt>Issue date</dt><dd>{formatDate(r.issueDate)}</dd>
        <dt>Expiry date</dt><dd>{formatDate(r.expiryDate)}</dd>
        <dt>Description</dt><dd>{r.description || '—'}</dd>
        <dt>Submitted</dt><dd>{formatDateTime(r.submittedAt)}</dd>
        {r.status !== 'PENDING' && (
          <>
            <dt>Decided by</dt><dd>{r.verifiedByName}</dd>
            <dt>Decided at</dt><dd>{formatDateTime(r.decidedAt)}</dd>
            <dt>Remarks</dt><dd>{r.remarks || '—'}</dd>
          </>
        )}
      </dl>
    </div>
  );
}
