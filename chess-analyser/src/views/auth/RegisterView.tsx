import { useState } from "react";
import { registerUser } from "../../services/auth-api";
import { useNavigate } from "react-router-dom";

export default function RegisterView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  async function handleRegister() {
    setError(null);

    try {
      await registerUser(name, email, password);

      // Na registratie → naar login
      navigate("/login");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    }
  }

  return (
    <>
      <div className="position-relative mb-5">
        <div className="position-relative">
            <div className="container py-4">
                <h1 className="fw-bold" style={{ color: "var(--text-primary)" }}>
                    Register
                </h1>
            </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow-sm" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="card-body">
                <h5 className="card-title mb-4" style={{ color: "var(--text-primary)" }}>Create an account</h5>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label" style={{ color: "var(--text-secondary)" }}>Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label" style={{ color: "var(--text-secondary)" }}>Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label" style={{ color: "var(--text-secondary)" }}>Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {error && (
                <div className="alert alert-danger">{error}</div>
                )}

                <div className="d-grid">
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ width: "100%", color: "#fff" }}
                    onClick={handleRegister}
                  >
                    Create account
                  </button>
                </div>

                <div className="text-center mt-3" style={{ color: "var(--text-secondary)" }}>
                  Already have an account? {" "}
                  <a href="/login">Login</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
