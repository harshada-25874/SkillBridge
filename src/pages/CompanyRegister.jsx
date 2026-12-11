import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CompanyRegister.css";

function CompanyRegister() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!companyName || !email || !password || !confirmPassword) {
      setError("Please fill all fields.");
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

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    alert("Company account created successfully!");

    navigate("/company-login");
  };

  return (
    <div className="company-auth-page">
      <div className="company-auth-card">

        <div className="company-auth-header">
          <span>SKILLBRIDGE</span>
          <h1>Create Company Account</h1>
          <p>Join SkillBridge and find talented students.</p>
        </div>

        {error && (
          <div className="company-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="company-form-group">
            <label>Company Name</label>
            <input
              type="text"
              placeholder="Enter company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          <div className="company-form-group">
            <label>Company Email</label>
            <input
              type="email"
              placeholder="Enter company email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="company-form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="company-form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="company-main-btn">
            Create Company Account
          </button>

        </form>

        <p className="company-bottom-text">
          Already have an account?{" "}
          <Link to="/company-login">
            Login
          </Link>
        </p>

        <Link to="/" className="company-back-home">
          ← Back to Home
        </Link>

      </div>
    </div>
  );
}

export default CompanyRegister;