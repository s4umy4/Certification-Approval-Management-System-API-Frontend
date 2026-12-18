import { useAuth } from '../auth/AuthContext.jsx';
import ApplicantDashboard from './applicant/ApplicantDashboard.jsx';
import VerifierDashboard from './verifier/VerifierDashboard.jsx';

/** Role-based dashboard: each role gets its own screen at "/". */
export default function DashboardPage() {
  const { user } = useAuth();
  return user.role === 'VERIFIER' ? <VerifierDashboard /> : <ApplicantDashboard />;
}
