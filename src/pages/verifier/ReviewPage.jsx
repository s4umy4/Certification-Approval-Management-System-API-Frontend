import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { certifications } from '../../api/endpoints.js';
import { useAuth } from '../../auth/AuthContext.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import Field from '../../components/Field.jsx';
import RequestDetails from '../../components/RequestDetails.jsx';
import Spinner from '../../components/Spinner.jsx';
import { useToast } from '../../components/Toast.jsx';
import useApi from '../../hooks/useApi.js';
import { canDecide } from '../../utils/permissions.js';

/**
 * VERIFIER: review one request and verify or reject it.
 * The buttons exist only while the request is PENDING. If the server answers 409 (someone else decided
 * first, or this page was stale) the page reloads and shows the final state from the database.
 */
export default function ReviewPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const { data, error, loading, reload, setData } = useApi(() => certifications.get(id), [id]);
  const [remarks, setRemarks] = useState('');
  const [remarksError, setRemarksError] = useState('');
  const [busy, setBusy] = useState(false);

  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  async function decide(kind) {
    if (kind === 'reject' && !remarks.trim()) {
      setRemarksError('Remarks are required when rejecting');
      return;
    }
    setRemarksError('');
    const verb = kind === 'verify' ? 'verify' : 'reject';
    if (!window.confirm(`Are you sure you want to ${verb} this request? This action is final and cannot be undone.`)) return;

    setBusy(true);                               // blocks double clicks
    try {
      const res = kind === 'verify'
        ? await certifications.verify(id, remarks.trim())
        : await certifications.reject(id, remarks.trim());
      setData(res.data);                         // show the saved state returned by the server
      toast.show(res.message);
    } catch (err) {
      toast.show(err.message, 'error');
      if (err.status === 409) reload();          // already processed: show what the database says
      else if (err.errors?.remarks) setRemarksError(err.errors.remarks);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="row-between">
        <Link to="/">← Back to all requests</Link>
      </div>
      <RequestDetails request={data} showApplicant />

      {canDecide(data, user) ? (
        <div className="card">
          <h3>Decision</h3>
          <Field label="Remarks" error={remarksError} hint="Optional when verifying, required when rejecting">
            <textarea rows={3} maxLength={500} value={remarks} onChange={(e) => setRemarks(e.target.value)} />
          </Field>
          <div className="actions">
            <button className="btn btn-green" disabled={busy} onClick={() => decide('verify')}>Verify</button>
            <button className="btn btn-red" disabled={busy} onClick={() => decide('reject')}>Reject</button>
          </div>
        </div>
      ) : (
        <p className="notice">
          This request has already been <b>{data.status.toLowerCase()}</b>. No further action is allowed.
        </p>
      )}
    </>
  );
}
