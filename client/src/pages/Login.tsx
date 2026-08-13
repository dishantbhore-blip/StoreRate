import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, Store } from "lucide-react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { dashboardPath, useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../services/errorService";
import { login as loginRequest } from "../services/authService";

export default function Login() {
  const { isAuthenticated, login, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isAuthenticated && user) return <Navigate to={dashboardPath(user.role)} replace />;

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginRequest(email.trim(), password);
      login(data.token, data.user);
      showToast("Welcome back to StoreRate.");
      const destination = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname;
      navigate(destination || dashboardPath(data.user.role), { replace: true });
    } catch (requestError: unknown) {
      setError(getErrorMessage(requestError, "Unable to log in. Please try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel auth-panel--brand" aria-label="StoreRate introduction">
        <Link className="brand brand--light" to="/login"><Store aria-hidden="true" /> StoreRate</Link>
        <div className="auth-panel__copy">
          <p className="eyebrow eyebrow--light">Your trusted local guide</p>
          <h1>Find stores worth returning to.</h1>
          <p>Explore local businesses, share your experience, and make every choice a confident one.</p>
        </div>
        <p className="auth-panel__footnote">Thoughtful ratings. Better local choices.</p>
      </section>

      <section className="auth-form-wrap">
        <div className="auth-form">
          <Link className="brand brand--mobile" to="/login"><Store aria-hidden="true" /> StoreRate</Link>
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>Sign in to your account</h2>
            <p className="muted">Enter your details to continue to StoreRate.</p>
          </div>
          <form onSubmit={handleLogin} noValidate>
            <label className="field-label" htmlFor="email">Email address</label>
            <div className="input-wrap">
              <Mail aria-hidden="true" />
              <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" required />
            </div>
            <label className="field-label" htmlFor="password">Password</label>
            <div className="input-wrap">
              <LockKeyhole aria-hidden="true" />
              <input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" placeholder="Enter your password" required />
              <button className="icon-button" type="button" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button--primary button--wide" type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="auth-switch">New to StoreRate? <Link to="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}
