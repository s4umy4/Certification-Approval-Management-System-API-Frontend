import { titleCase } from '../utils/format.js';

export function StatusBadge({ status }) {
  return <span className={`badge status-${status?.toLowerCase()}`}>{titleCase(status)}</span>;
}

export function RoleBadge({ role }) {
  return <span className="role-chip">{titleCase(role)}</span>;
}
