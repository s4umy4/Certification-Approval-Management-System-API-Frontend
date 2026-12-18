import { useState } from 'react';
import { Link } from 'react-router-dom';
import { certifications } from '../../api/endpoints.js';
import { StatusBadge } from '../../components/Badges.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import Spinner from '../../components/Spinner.jsx';
import useApi from '../../hooks/useApi.js';
import { STATUSES, formatDateTime, titleCase } from '../../utils/format.js';

/** VERIFIER dashboard: every request from every applicant, filterable by status. */
export default function VerifierDashboard() {
  const [filter, setFilter] = useState('PENDING');
  const { data, error, loading, reload } = useApi(() => certifications.list(), []);

  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const count = (status) => data.filter((r) => r.status === status).length;
  const rows = filter ? data.filter((r) => r.status === filter) : data;

  return (
    <>
      <div className="row-between">
        <h1>Certification requests</h1>
        <button className="btn btn-ghost" onClick={reload} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh'}</button>
      </div>

      <div className="stats">
        <div className="stat"><span className="muted small">All</span><b>{data.length}</b></div>
        {STATUSES.map((s) => (
          <div className="stat" key={s}><span className="muted small">{titleCase(s)}</span><b>{count(s)}</b></div>
        ))}
      </div>

      <div className="card table-wrap">
        <div className="row-between">
          <label>Show:&nbsp;
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All requests</option>
              {STATUSES.map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}
            </select>
          </label>
          <span className="muted small">{rows.length} shown</span>
        </div>
        {rows.length === 0 ? (
          <p className="muted">No requests with this status.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Applicant</th><th>Certification</th><th>Organization</th><th>Submitted</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.applicantName}</td>
                  <td>{r.certificationName}</td>
                  <td>{r.issuingOrganization}</td>
                  <td>{formatDateTime(r.submittedAt)}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td><Link to={`/review/${r.id}`}>{r.status === 'PENDING' ? 'Review' : 'View'}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
