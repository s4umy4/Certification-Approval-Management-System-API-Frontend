import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { certifications } from '../../api/endpoints.js';
import Field from '../../components/Field.jsx';
import { useToast } from '../../components/Toast.jsx';

const today = () => new Date().toISOString().slice(0, 10);

/** APPLICANT: submit a certification request. The server always creates it as PENDING. */
export default function SubmitRequestPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [form, setForm] = useState({
    certificationName: '', issuingOrganization: '', credentialId: '',
    issueDate: '', expiryDate: '', description: '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Same rules as CreateRequestDto; the server checks them again.
  function validate() {
    const next = {};
    if (!form.certificationName.trim()) next.certificationName = 'Certification name is required';
    if (!form.issuingOrganization.trim()) next.issuingOrganization = 'Issuing organization is required';
    if (!form.issueDate) next.issueDate = 'Issue date is required';
    else if (form.issueDate > today()) next.issueDate = 'Issue date cannot be in the future';
    if (form.expiryDate && form.issueDate && form.expiryDate < form.issueDate) {
      next.expiryDate = 'Expiry date cannot be before the issue date';
    }
    return next;
  }

  async function submit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setFormError('');
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const res = await certifications.create({
        certificationName: form.certificationName.trim(),
        issuingOrganization: form.issuingOrganization.trim(),
        credentialId: form.credentialId.trim() || null,
        issueDate: form.issueDate,
        expiryDate: form.expiryDate || null,
        description: form.description.trim() || null,
      });
      toast.show(res.message);
      navigate(`/requests/${res.data.id}`);
    } catch (err) {
      setErrors(err.errors || {});     // field messages from the server's 400
      setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="card">
      <h1>Submit a certification request</h1>
      {formError && <div className="form-error">{formError}</div>}
      <form onSubmit={submit} noValidate>
        <div className="grid2">
          <Field label="Certification name *" error={errors.certificationName}>
            <input name="certificationName" value={form.certificationName} onChange={change} />
          </Field>
          <Field label="Issuing organization *" error={errors.issuingOrganization}>
            <input name="issuingOrganization" value={form.issuingOrganization} onChange={change} />
          </Field>
          <Field label="Credential ID" error={errors.credentialId}>
            <input name="credentialId" value={form.credentialId} onChange={change} />
          </Field>
          <span />
          <Field label="Issue date *" error={errors.issueDate}>
            <input name="issueDate" type="date" max={today()} value={form.issueDate} onChange={change} />
          </Field>
          <Field label="Expiry date" error={errors.expiryDate}>
            <input name="expiryDate" type="date" value={form.expiryDate} onChange={change} />
          </Field>
        </div>
        <Field label="Description" error={errors.description}>
          <textarea name="description" rows={4} value={form.description} onChange={change} />
        </Field>
        <div className="actions">
          <button className="btn" disabled={busy}>{busy ? 'Submitting…' : 'Submit for verification'}</button>
          <Link className="btn btn-ghost" to="/">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
