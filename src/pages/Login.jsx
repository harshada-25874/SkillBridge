import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [userType, setUserType] = useState("student");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState("");

  // ==============================
  // REGISTER
  // ==============================
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");

    if (!name || !email || !password) {
      setError("Please enter name, email and password.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            role: userType,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.message || "Registration failed.");
        return;
      }

      alert("Account created successfully! Please login.");

      setIsRegistering(false);
      setName("");
      setEmail("");
      setPassword("");
      setError("");
    } catch (error) {
      console.error("Registration error:", error);
      setError("Unable to connect to SkillBridge server.");
    }
  };

  // ==============================
  // LOGIN
  // ==============================
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      if (!data.user || !data.token) {
        setError("Invalid response from SkillBridge server.");
        return;
      }

      if (data.user.role !== userType) {
        setError(
          `This account is registered as ${data.user.role}. Please select ${data.user.role}.`
        );
        return;
      }

      // ==============================
      // SAVE LOGIN DATA
      // ==============================

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userType", data.user.role);
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user._id);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userEmail", data.user.email);

      // ==============================
      // STUDENT
      // ==============================

      if (data.user.role === "student") {
        navigate(
          location.state?.from?.pathname || "/student-dashboard"
        );
        return;
      }

      // ==============================
      // COMPANY
      // ==============================

      if (data.user.role === "company") {
        navigate("/company-dashboard");
        return;
      }

      // ==============================
      // ADMIN
      // ==============================

      if (data.user.role === "admin") {
        navigate("/admin-dashboard");
        return;
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Unable to connect to SkillBridge server.");
    }
  };

  // ==============================
  // GOOGLE LOGIN
  // ==============================

  const handleGoogleLogin = () => {
    alert("Google Login will be connected with Firebase later.");
  };

  // ==============================
  // FORGOT PASSWORD
  // ==============================

  const handleForgotPassword = () => {
    alert("Forgot password feature will be added later.");
  };

  // ==============================
  // CLEAR FORM
  // ==============================

const switchAuthMode = () => {
  setIsRegistering(!isRegistering);
  setError("");
  setName("");
  setEmail("");
  setPassword("");
};

  return (
    <div className="login-page">

      <div className="login-card">

        {/* HEADER */}

        <div className="login-header">

          <h1>Login</h1>

          <p>
            Welcome back to SkillBridge
          </p>

        </div>

        {/* USER TYPE */}

        <div className="user-type-buttons">

          <button
            type="button"
            className={
              userType === "student"
                ? "user-type active"
                : "user-type"
            }
            onClick={() => {
              setUserType("student");
              setError("");
            }}
          >
            Student
          </button>

          <button
            type="button"
            className={
              userType === "company"
                ? "user-type active"
                : "user-type"
            }
            onClick={() => {
              setUserType("company");
              setError("");
            }}
          >
            Company
          </button>
<button
  type="button"
  className={
    userType === "admin"
      ? "user-type active"
      : "user-type"
  }
  onClick={() => {
    setUserType("admin");
    setIsRegistering(false);
    setName("");
    setError("");
  }}
>
  Admin
</button>

        </div>

        {/* LOGIN / REGISTER FORM */}

        <form
          onSubmit={
            isRegistering
              ? handleRegister
              : handleLogin
          }
        >

          {/* FULL NAME - REGISTER ONLY */}

          {isRegistering && (
            <div className="form-group">

              <label htmlFor="name">
                Full Name
              </label>

              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />

            </div>
          )}

          {/* EMAIL */}

          <div className="form-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          {/* PASSWORD */}

          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <div className="password-box">

              <input
                id="password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
              >

                {showPassword ? (

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M2.06 12.35a1 1 0 0 1 0-.7A10.94 10.94 0 0 1 12 5c5 0 8.73 3.11 9.94 6.65a1 1 0 0 1 0 .7A10.94 10.94 0 0 1 12 19c-5 0-8.73-3.11-9.94-6.65Z" />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                    />
                  </svg>

                ) : (

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 3l18 18" />

                    <path d="M10.58 10.58a2 2 0 0 0 2.83 2.83" />

                    <path d="M9.88 4.24A10.94 10.94 0 0 1 12 4c5 0 8.73 3.11 9.94 6.65a1 1 0 0 1 0 .7 10.94 10.94 0 0 1 0 .7 10.94 10.94 0 0 1-4.17 5.06" />

                    <path d="M6.61 6.61A10.94 10.94 0 0 0 2.06 11.65a1 1 0 0 0 0 .7A10.94 10.94 0 0 0 12 19a10.94 10.94 0 0 0 3.12-.45" />
                  </svg>

                )}

              </button>

            </div>

          </div>

          {/* FORGOT PASSWORD */}

          {userType !== "admin" && (
            <div className="forgot-container">

              <button
                type="button"
                className="forgot-password"
                onClick={handleForgotPassword}
              >
                Forgot Password?
              </button>

            </div>
          )}

          {/* ERROR */}

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          {/* LOGIN / REGISTER BUTTON */}

          <button
            type="submit"
            className="login-submit"
          >
            {isRegistering
              ? "Create Account"
              : "Login"}
          </button>

          {/* ACCOUNT SWITCH - BOTTOM ONLY */}

         {/* ACCOUNT SWITCH - BOTTOM ONLY */}

<div
  style={{
    textAlign: "center",
    marginTop: "20px",
  }}
>

  <span>
    {isRegistering
      ? "Already have an account? "
      : "Don't have an account? "}
  </span>

  <button
    type="button"
    onClick={switchAuthMode}
    style={{
      border: "none",
      background: "none",
      color: "#2563eb",
      fontWeight: "700",
      cursor: "pointer",
    }}
  >
    {isRegistering
      ? "Login"
      : "Create Account"}
  </button>

</div>

        </form>

        {/* DIVIDER */}

        <div className="login-divider">

          <span>OR</span>

        </div>

        {/* GOOGLE LOGIN */}

        <button
          type="button"
          className="google-login"
          onClick={handleGoogleLogin}
        >

          <span className="google-icon">
            G
          </span>

          <span>
            Login with Google
          </span>

        </button>

      </div>

    </div>
  );
};

export default Login;