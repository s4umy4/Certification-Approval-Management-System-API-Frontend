import { Link } from 'react-router-dom';
import { certifications } from '../../api/endpoints.js';
import { StatusBadge } from '../../components/Badges.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import Spinner from '../../components/Spinner.jsx';
import useApi from '../../hooks/useApi.js';
import { STATUSES, formatDateTime, titleCase } from '../../utils/format.js';

/** APPLICANT dashboard: my requests with their live status from the database. */
export default function ApplicantDashboard() {
  const { data, error, loading, reload } = useApi(() => certifications.mine(), []);

  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const count = (status) => data.filter((r) => r.status === status).length;

  return (
    <>
      <div className="row-between">
        <h1>My certification requests</h1>
        <div className="actions">
          <button className="btn btn-ghost" onClick={reload} disabled={loading}>{loading ? 'Refreshing…' : 'Refresh status'}</button>
          <Link className="btn" to="/submit">Submit certification</Link>
        </div>
      </div>

      <div className="stats">
        <div className="stat"><span className="muted small">Total</span><b>{data.length}</b></div>
        {STATUSES.map((s) => (
          <div className="stat" key={s}><span className="muted small">{titleCase(s)}</span><b>{count(s)}</b></div>
        ))}
      </div>

      <div className="card table-wrap">
        {data.length === 0 ? (
          <p className="muted">You have not submitted any request yet. <Link to="/submit">Submit your first one.</Link></p>
        ) : (
          <table>
            <thead>
              <tr><th>Certification</th><th>Organization</th><th>Submitted</th><th>Status</th><th /></tr>
            </thead>
            <tbody>
              {data.map((r) => (
                <tr key={r.id}>
                  <td>{r.certificationName}</td>
                  <td>{r.issuingOrganization}</td>
                  <td>{formatDateTime(r.submittedAt)}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td><Link to={`/requests/${r.id}`}>View</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
