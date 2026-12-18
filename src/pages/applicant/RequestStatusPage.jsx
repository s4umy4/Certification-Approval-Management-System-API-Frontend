import { Link, useParams } from 'react-router-dom';
import { certifications } from '../../api/endpoints.js';
import ErrorState from '../../components/ErrorState.jsx';
import RequestDetails from '../../components/RequestDetails.jsx';
import Spinner from '../../components/Spinner.jsx';
import useApi from '../../hooks/useApi.js';

/** APPLICANT: one of my requests. The status is read from the database on every visit and refresh. */
export default function RequestStatusPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useApi(() => certifications.get(id), [id]);

  if (loading && !data) return <Spinner />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  return (
    <>
      <div className="row-between">
        <Link to="/">← Back to my requests</Link>
        <button className="btn btn-ghost btn-small" onClick={reload} disabled={loading}>Refresh status</button>
      </div>
      <RequestDetails request={data} />
      {data.status === 'PENDING' && <p className="notice">Waiting for a verifier. You will see the decision here once it is made.</p>}
    </>
  );
}
