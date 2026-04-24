import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { updateProfile, updatePassword } from "../../services/auth-api";

export default function ProfileView() {
  const { user, setUser, logout } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [profileMessage, setProfileMessage] = useState<string | null>(null);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);

  const [profileError, setProfileError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);


  async function handleProfileUpdate() {
    setProfileError(null);
    setProfileMessage(null);

    try {
      const res = await updateProfile(name);

      if (user) {
        setUser({
            ...user,
            name: name,
        });
      }

      setProfileMessage(res.message);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setProfileError(err.message);
      }
    }
  }

  async function handlePasswordUpdate() {
    setPasswordError(null);
    setPasswordMessage(null);

    try {
      const res = await updatePassword(
        currentPassword,
        newPassword
      );

      setPasswordMessage(res.message);
      setCurrentPassword("");
      setNewPassword("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setPasswordError(err.message);
      }
    }
  }

  if (!user) return null;

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          {/* PROFILE */}
          <div 
	    className="card shadow-sm mb-4"
	    style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
	  >
            <div className="card-body">
              <h4 
	        className="mb-4" 
		style={{ color: "var(--text-primary)" }}
	      >
		Profile information
	      </h4>

              {profileMessage && (
                <div className="alert alert-success">
                  {profileMessage}
                </div>
              )}

              {profileError && (
                <div className="alert alert-danger">
                  {profileError}
                </div>
              )}

              {/* Name */}
              <div className="mb-3">
                <label
                  className="form-label"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Name
                </label>
                <input
                  className="form-control mb-3"
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                />
	      </div>

              {/* Email (readonly) */}
              <div className="mb-4">
                <label
                  className="form-label"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  value={user.email}
                  disabled
                />
              </div>

              <button
                className="btn btn-primary"
                onClick={handleProfileUpdate}
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* PASSWORD */}
          <div 
	    className="card shadow-sm"
	    style={{
              backgroundColor: "var(--bg-surface)",
              border: "1px solid var(--border-subtle)",
            }}
	  >
            <div className="card-body">
              <h4 className="mb-4" style={{ color: "var(--text-primary)" }}>Security</h4>

              {passwordMessage && (
                <div className="alert alert-success">
                  {passwordMessage}
                </div>
              )}

              {passwordError && (
                <div className="alert alert-danger">
                    {passwordError}
                </div>
              )}
              
              <div className="mb-3">
                <label
                  className="form-label"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="Current password"
                  className="form-control mb-3"
                  value={currentPassword}
                  onChange={(e) =>
                    setCurrentPassword(e.target.value)
                  }
                />
	      </div>

	      <div className="mb-4">
	      <label
                className="form-label"
                style={{ color: "var(--text-secondary)" }}
              >
                New Password
              </label> 
              <input
                type="password"
                placeholder="New password"
                className="form-control mb-3"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(e.target.value)
                }
              />
	      </div>

              <button
                className="btn btn-primary"
                onClick={handlePasswordUpdate}
              >
                Update Password
              </button>

              <hr
                className="my-4"
                style={{ borderColor: "var(--border-subtle)" }}
              />

              <button
                onClick={logout}
                className="btn"
                style={{
                  backgroundColor: "var(--danger)",
                  color: "#fff",
                }}
              >
                Logout
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
