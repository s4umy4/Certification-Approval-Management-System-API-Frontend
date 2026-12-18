import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import { RoleBadge } from './Badges.jsx';

/** One menu per role: a user only ever sees the links they are allowed to use. */
const NAV = {
  APPLICANT: [
    { to: '/', label: 'My dashboard' },
    { to: '/submit', label: 'Submit certification' },
  ],
  VERIFIER: [
    { to: '/', label: 'Review dashboard' },
  ],
};

export default function Layout() {
  const { user, logout } = useAuth();
  return (
    <div className="app">
      <header className="topbar">
        <Link to="/" className="brand">Certification Approval</Link>
        <nav>
          {NAV[user.role].map((item) => (
            <NavLink key={item.to} to={item.to} end className={({ isActive }) => (isActive ? 'active' : '')}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="who">
          <RoleBadge role={user.role} />
          <span>{user.name}</span>
          <button className="btn btn-ghost btn-small" onClick={logout}>Log out</button>
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
