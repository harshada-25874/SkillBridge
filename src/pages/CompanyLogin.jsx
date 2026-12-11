import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CompanyLogin.css";

function CompanyLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      navigate("/company-dashboard");
    }, 1000);
  };

  return (
    <div className="company-login-page">

      <div className="company-login-container">

        <div className="company-login-left">

          <div>
            <h1>SkillBridge</h1>
            <p>Connect With<br />Future Talent.</p>
          </div>

          <div className="company-login-content">
            <h2>Find the right talent for your company.</h2>

            <p>
              Post jobs and internships, discover skilled students,
              and build your future team with SkillBridge.
            </p>

            <div className="company-points">
              <div>
                <span>✓</span>
                <p>Post jobs and internships</p>
              </div>

              <div>
                <span>✓</span>
                <p>Find skilled students</p>
              </div>

              <div>
                <span>✓</span>
                <p>Manage applications easily</p>
              </div>
            </div>
          </div>

        </div>

        <div className="company-login-right">

          <Link to="/" className="company-back-home">
            ← Back to Home
          </Link>

          <div className="company-login-header">
            <h1>Company Login</h1>
            <p>Login to manage your company and opportunities.</p>
          </div>

          {error && (
            <div className="company-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="company-form-group">
              <label>Company Email</label>

              <input
                type="email"
                placeholder="Enter company email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
              />
            </div>

            <div className="company-form-group">
              <label>Password</label>

              <div className="company-password-box">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>
            </div>

            <div className="company-login-options">

              <button
                type="button"
                className="company-forgot-btn"
              >
                Forgot password?
              </button>

            </div>

            <button
              type="submit"
              className="company-login-btn"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="company-register-link">
            <p>
              Don't have a company account?{" "}
              <Link to="/company-register">
                Create Account
              </Link>
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default CompanyLogin;