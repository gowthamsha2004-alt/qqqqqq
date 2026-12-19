import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../AuthContext";

const MESSAGES = {
  "bad-code": "Wrong registration code.",
  taken: "That username is taken. Choose another one, or log in.",
  "no-user": "No account with that username. Register first.",
  "wrong-password": "Wrong username or password.",
  PERMISSION_DENIED: "The database refused this. Publish the Realtime Database rules from database.rules.json.",
};

export default function Register() {
  const { username: current, register, login } = useAuth();
  const [mode, setMode] = useState("register");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (current) return <Navigate to="/chat" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const name = username.trim().toLowerCase();
    if (!/^[a-z0-9_]{3,20}$/.test(name)) {
      setError("Username must be 3–20 characters: letters, numbers or underscore.");
      return;
    }
    if (password.length < 3) {
      setError("Password must be at least 3 characters.");
      return;
    }

    setBusy(true);
    try {
      if (mode === "register") await register(name, password, code);
      else await login(name, password);
      // Once signed in, the redirect to /chat happens above.
    } catch (err) {
      setError(MESSAGES[err.code] || "Something went wrong. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <Link to="/" className="back">
        ‹ Subjects
      </Link>

      <div className="auth-card">
        <div className="tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "register"}
            onClick={() => setMode("register")}
          >
            Register
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => setMode("login")}
          >
            Log in
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <label>
            Username
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              maxLength={20}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              required
            />
          </label>

          {mode === "register" && (
            <label>
              Registration code
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                inputMode="numeric"
                autoComplete="off"
                required
              />
            </label>
          )}

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          <button className="btn" disabled={busy}>
            {busy ? "Please wait…" : mode === "register" ? "Create account" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
