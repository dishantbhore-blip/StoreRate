import { useState, type FormEvent } from "react";
import { LockKeyhole, Mail, MapPin, Store, UserRound } from "lucide-react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { dashboardPath, useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { register } from "../services/authService";
import { getErrorMessage } from "../services/errorService";

export default function Register() {
  const { isAuthenticated, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated && user) return <Navigate to={dashboardPath(user.role)} replace />;

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register({ ...form, name: form.name.trim(), email: form.email.trim(), address: form.address.trim() });
      showToast("Your account has been created. Please sign in.");
      navigate("/login", { replace: true });
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError, "Unable to create your account. Please try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel auth-panel--brand" aria-label="StoreRate introduction">
        <Link className="brand brand--light" to="/login"><Store aria-hidden="true" /> StoreRate</Link>
        <div className="auth-panel__copy">
          <p className="eyebrow eyebrow--light">Join the community</p>
          <h1>Make local choices easier for everyone.</h1>
          <p>Create a customer account to discover and rate businesses you know.</p>
        </div>
        <p className="auth-panel__footnote">Public sign-up creates a standard user account.</p>
      </section>
      <section className="auth-form-wrap">
        <div className="auth-form">
          <Link className="brand brand--mobile" to="/login"><Store aria-hidden="true" /> StoreRate</Link>
          <div>
            <p className="eyebrow">Create your account</p>
            <h2>Start rating with confidence</h2>
            <p className="muted">All fields are required to keep StoreRate useful and trustworthy.</p>
          </div>
          <form onSubmit={handleRegister} noValidate>
            <label className="field-label" htmlFor="name">Full name</label>
            <div className="input-wrap"><UserRound aria-hidden="true" /><input id="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} minLength={20} maxLength={60} autoComplete="name" placeholder="20–60 characters" required /></div>
            <label className="field-label" htmlFor="register-email">Email address</label>
            <div className="input-wrap"><Mail aria-hidden="true" /><input id="register-email" type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} autoComplete="email" placeholder="you@example.com" required /></div>
            <label className="field-label" htmlFor="address">Address</label>
            <div className="input-wrap"><MapPin aria-hidden="true" /><input id="address" value={form.address} onChange={(event) => updateField("address", event.target.value)} maxLength={400} autoComplete="street-address" placeholder="Your address" required /></div>
            <label className="field-label" htmlFor="register-password">Password</label>
            <div className="input-wrap"><LockKeyhole aria-hidden="true" /><input id="register-password" type="password" value={form.password} onChange={(event) => updateField("password", event.target.value)} minLength={8} maxLength={16} autoComplete="new-password" placeholder="8–16 characters" required /></div>
            <p className="field-help">Use at least one uppercase letter and one special character.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button--primary button--wide" type="submit" disabled={loading}>{loading ? "Creating account…" : "Create account"}</button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}
