import { Route, Routes } from 'react-router-dom';
import RequireAuth from './auth/RequireAuth.jsx';
import Layout from './components/Layout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import RequestStatusPage from './pages/applicant/RequestStatusPage.jsx';
import SubmitRequestPage from './pages/applicant/SubmitRequestPage.jsx';
import ReviewPage from './pages/verifier/ReviewPage.jsx';

/** Public: login, register. Everything else needs a login. /submit and /requests are APPLICANT only, /review is VERIFIER only. */
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<RequireAuth><Layout /></RequireAuth>}>
        <Route index element={<DashboardPage />} />
        <Route path="submit" element={<RequireAuth roles={['APPLICANT']}><SubmitRequestPage /></RequireAuth>} />
        <Route path="requests/:id" element={<RequireAuth roles={['APPLICANT']}><RequestStatusPage /></RequireAuth>} />
        <Route path="review/:id" element={<RequireAuth roles={['VERIFIER']}><ReviewPage /></RequireAuth>} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
