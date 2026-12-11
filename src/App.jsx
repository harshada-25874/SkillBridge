import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Internships from "./pages/Internships";
import Profile from "./pages/Profile";
import StudentDashboard from "./pages/StudentDashboard";

import CompanyPostJob from "./pages/CompanyPostJob";
import CompanyPostInternship from "./pages/CompanyPostInternship";
import CompanyDashboard from "./pages/CompanyDashboard";

import AdminDashboard from "./pages/AdminDashboard";

import SkillAssessment from "./pages/SkillAssessment";
import Notifications from "./pages/Notifications";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main className="site-content">
        <Routes>

          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />

          {/* PROTECTED ROUTES */}
          <Route element={<ProtectedRoute />}>

            <Route path="/jobs" element={<Jobs />} />

            <Route
              path="/internships"
              element={<Internships />}
            />

            <Route
  path="/profile"
  element={<Profile key={window.location.pathname} />}
/>

            <Route
              path="/student-dashboard"
              element={<StudentDashboard />}
            />

            <Route
              path="/skill-assessment"
              element={<SkillAssessment />}
            />

            <Route
              path="/notifications"
              element={<Notifications />}
            />

            {/* COMPANY DASHBOARD */}


   <Route
  path="/company-dashboard"
  element={
    <div
      style={{
        paddingTop: "10px",
        boxSizing: "border-box",
        width: "100%",
      }}
    >
      <CompanyDashboard />
    </div>
  }
/>      

            <Route
              path="/company-post-job"
              element={<CompanyPostJob />}
            />

            <Route
              path="/company-post-internship"
              element={<CompanyPostInternship />}
            />

            {/* ADMIN DASHBOARD */}
            <Route
              path="/admin-dashboard"
              element={<AdminDashboard />}
            />

          </Route>

        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;