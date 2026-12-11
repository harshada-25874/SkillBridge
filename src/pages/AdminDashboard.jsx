import React, { useEffect, useState } from "react";
import "../App.css";
import { questionBanks } from "../data/questionBanks";
import "./AdminDashboard.css";

const STORAGE_KEYS = {
  students: "skillbridge_admin_students",
  companies: "skillbridge_admin_companies",
  jobs: "skillbridge_admin_jobs",
  applications: "skillbridge_admin_applications",
  disabledAssessments: "skillbridge_disabled_assessments",
  customQuestions: "skillbridge_custom_questions",
};

const initialStudents = [
  {
    id: 1,
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    college: "SKN College of Engineering",
    skills: ["Java", "React", "SQL"],
  },
  {
    id: 2,
    name: "Priya Patil",
    email: "priya@gmail.com",
    college: "Pune University",
    skills: ["Python", "SQL"],
  },
  {
    id: 3,
    name: "Rahul Deshmukh",
    email: "rahul@gmail.com",
    college: "Modern College",
    skills: ["JavaScript", "React"],
  },
  {
    id: 4,
    name: "Sneha Kulkarni",
    email: "sneha@gmail.com",
    college: "DY Patil College",
    skills: ["Java", "MongoDB"],
  },
];

const initialCompanies = [
  {
    id: 1,
    name: "TechNova Solutions",
    email: "hr@technova.com",
    status: "Pending",
  },
  {
    id: 2,
    name: "GlobalSoft Technologies",
    email: "hr@globalsoft.com",
    status: "Approved",
  },
  {
    id: 3,
    name: "InnovateX Labs",
    email: "hr@innovatex.com",
    status: "Pending",
  },
  {
    id: 4,
    name: "CodeCraft Systems",
    email: "hr@codecraft.com",
    status: "Approved",
  },
];

const initialJobs = [
  {
    id: 1,
    title: "Java Developer",
    company: "TechNova Solutions",
    location: "Pune",
    workMode: "Hybrid",
    package: "5-7 LPA",
    applications: 45,
  },
  {
    id: 2,
    title: "Frontend Developer",
    company: "GlobalSoft Technologies",
    location: "Bangalore",
    workMode: "Remote",
    package: "7-10 LPA",
    applications: 32,
  },
  {
    id: 3,
    title: "React Developer",
    company: "CodeCraft Systems",
    location: "Mumbai",
    workMode: "On-site",
    package: "5-7 LPA",
    applications: 28,
  },
  {
    id: 4,
    title: "Python Developer",
    company: "InnovateX Labs",
    location: "Pune",
    workMode: "Hybrid",
    package: "7-10 LPA",
    applications: 36,
  },
];



const sampleInternships = [
  {
    id: 1,
    title: "React Developer Intern",
    company: "TechNova Solutions",
    location: "Pune",
    workMode: "Hybrid",
    stipend: "₹15,000/month",
    applications: 42
  },
  {
    id: 2,
    title: "Java Developer Intern",
    company: "Infosys",
    location: "Bangalore",
    workMode: "On-site",
    stipend: "₹12,000/month",
    applications: 35
  },
  {
    id: 3,
    title: "Python Developer Intern",
    company: "TCS",
    location: "Mumbai",
    workMode: "Remote",
    stipend: "₹18,000/month",
    applications: 51
  }
];

const initialApplications = [
  {
    id: 1,
    student: "Aarav Sharma",
    email: "aarav@gmail.com",
    job: "Java Developer",
    company: "TechNova Solutions",
    status: "Shortlisted",
  },
  {
    id: 2,
    student: "Priya Patil",
    email: "priya@gmail.com",
    job: "Frontend Developer",
    company: "GlobalSoft Technologies",
    status: "Applied",
  },
  {
    id: 3,
    student: "Rahul Deshmukh",
    email: "rahul@gmail.com",
    job: "React Developer",
    company: "CodeCraft Systems",
    status: "Selected",
  },
  {
    id: 4,
    student: "Sneha Kulkarni",
    email: "sneha@gmail.com",
    job: "Python Developer",
    company: "InnovateX Labs",
    status: "Rejected",
  },
];

const getStoredData = (key, defaultValue) => {
  const stored = localStorage.getItem(key);

  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return defaultValue;
  }
};

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

 const [students, setStudents] = useState([]);
const [studentsLoading, setStudentsLoading] = useState(true);


const fetchStudents = async () => {
  try {
    setStudentsLoading(true);

    const token = localStorage.getItem("token");

    if (!token) {
      console.error("Admin token not found.");
      setStudents([]);
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/admin/students",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error(
        "Failed to fetch students:",
        data.message
      );
      setStudents([]);
      return;
    }

    setStudents(data.students || []);
  } catch (error) {
    console.error("Fetch students error:", error);
    setStudents([]);
  } finally {
    setStudentsLoading(false);
  }
};

useEffect(() => {
  if (activeSection === "students") {
    fetchStudents();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "companies") {
    fetchCompanies();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "jobs") {
    fetchJobs();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "internships") {
    fetchInternships();
  }
}, [activeSection]);

useEffect(() => {
  if (activeSection === "applications") {
    fetchApplications();
  }
}, [activeSection]);

useEffect(() => {
  if (
    activeSection === "assessments" ||
    activeSection === "questions"
  ) {
    initializeAssessmentQuestions();
  }
}, [activeSection]);


  const [companies, setCompanies] = useState(() =>
    getStoredData(STORAGE_KEYS.companies, initialCompanies)
  );

  const fetchCompanies = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/admin/companies",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Failed to fetch companies:", data.message);
      return;
    }

    setCompanies(data.companies || []);
  } catch (error) {
    console.error("Fetch companies error:", error);
  }
};

  const [jobs, setJobs] = useState(() =>
    getStoredData(STORAGE_KEYS.jobs, initialJobs)
  );

  const fetchJobs = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/admin/jobs",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Failed to fetch jobs:", data.message);
      return;
    }

    setJobs(data.jobs || []);
  } catch (error) {
    console.error("Fetch jobs error:", error);
  }
};

  const [applications, setApplications] = useState(() =>
    getStoredData(STORAGE_KEYS.applications, initialApplications)
  );

  const fetchApplications = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
     "http://localhost:5000/api/internship-applications/admin",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error(
        "Failed to fetch applications:",
        data.message
      );
      return;
    }

  const formattedApplications = (data.applications || []).map(
  (application) => ({
    id: application._id,
    student:
      application.studentId?.name || "Unknown Student",
    email:
      application.studentId?.email || "N/A",
    job:
      application.internshipId?.title || "Unknown Internship",
    company:
      application.internshipId?.company || "Unknown Company",
    status: application.status,
  })
);

setApplications(formattedApplications);
  } catch (error) {
    console.error("Fetch applications error:", error);
  }
};

  const [disabledAssessments, setDisabledAssessments] = useState(() =>
    getStoredData(STORAGE_KEYS.disabledAssessments, [])
  );

  const [customQuestions, setCustomQuestions] = useState({});


  const syncQuestionBanksToMongoDB = async () => {
  try {
    const token = localStorage.getItem("token");

    const questions = Object.entries(questionBanks).flatMap(
      ([skill, skillQuestions]) =>
        skillQuestions.map((q, index) => ({
          skill,
          sourceId: q.id
            ? String(q.id)
            : `${skill.toLowerCase().replace(/\s+/g, "-")}-${index + 1}`,
          question: q.question,
          options: q.options,
          answer: q.answer,
          active: true,
        }))
    );

    const response = await fetch(
      "http://localhost:5000/api/assessments/admin/sync",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ questions }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(data.message || "Failed to sync questions.");
      return;
    }

    alert(
      `Questions synced successfully. Inserted: ${data.insertedCount || 0}`
    );

    await initializeAssessmentQuestions();
  } catch (error) {
    console.error("Question sync error:", error);
    alert("Server error while syncing questions.");
  }
};

const initializeAssessmentQuestions = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("Admin token not found.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/assessments/admin/questions",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error(
        "Failed to fetch assessment questions:",
        data.message
      );
      return;
    }

    const groupedQuestions = {};
    const disabledSkills = [];

    (data.questions || []).forEach((question) => {
      const skill = question.skill;

      if (!groupedQuestions[skill]) {
        groupedQuestions[skill] = [];
      }

      groupedQuestions[skill].push({
        id: String(question._id),
        sourceId: String(question.sourceId || ""),
        skill: question.skill,
        question: question.question,
        options: question.options,
        answer: question.answer,
        active: question.active !== false,
      });
    });

    /*
      If every question of a skill is inactive,
      consider that assessment disabled.
    */
    Object.entries(groupedQuestions).forEach(
      ([skill, questions]) => {
        if (
          questions.length > 0 &&
          questions.every(
            (question) => question.active === false
          )
        ) {
          disabledSkills.push(skill);
        }
      }
    );

    setCustomQuestions(groupedQuestions);
    setDisabledAssessments(disabledSkills);

    console.log(
      "Assessment questions loaded from MongoDB:",
      data.questions?.length || 0
    );
  } catch (error) {
    console.error(
      "Initialize assessment questions error:",
      error
    );
  }
};

  const [studentSearch, setStudentSearch] = useState("");
  const [companySearch, setCompanySearch] = useState("");
  const [jobSearch, setJobSearch] = useState("");
  const [internshipSearch, setInternshipSearch] = useState("");
  const [applicationFilter, setApplicationFilter] = useState("All");

  const [selectedStudent, setSelectedStudent] = useState(null);
const [selectedCompany, setSelectedCompany] = useState(null);
const [selectedJob, setSelectedJob] = useState(null);
const [selectedInternship, setSelectedInternship] = useState(null);

const [internships, setInternships] = useState(() => {
  const saved = localStorage.getItem("skillbridgeAdminInternships");

  return saved
    ? JSON.parse(saved)
    : sampleInternships;
});


const fetchInternships = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      "http://localhost:5000/api/admin/internships",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error(
        "Failed to fetch internships:",
        data.message
      );
      return;
    }

    setInternships(data.internships || []);
  } catch (error) {
    console.error("Fetch internships error:", error);
  }
};

const [selectedSkill, setSelectedSkill] = useState("JavaScript");

const [assessmentSearch, setAssessmentSearch] = useState("");

const [questionPage, setQuestionPage] = useState(1);

const questionsPerPage = 20;

const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);

  const [questionForm, setQuestionForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    answer: "",
  });

  /* =========================
     SAVE DATA
     ========================= */

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.students,
      JSON.stringify(students)
    );
  }, [students]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.companies,
      JSON.stringify(companies)
    );
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.jobs,
      JSON.stringify(jobs)
    );
  }, [jobs]);


  useEffect(() => {
  localStorage.setItem(
    "skillbridgeAdminInternships",
    JSON.stringify(internships)
  );
}, [internships]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.applications,
      JSON.stringify(applications)
    );
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.disabledAssessments,
      JSON.stringify(disabledAssessments)
    );
  }, [disabledAssessments]);



  /* =========================
     MENU
     ========================= */

  const menuItems = [
    {
      id: "dashboard",
      icon: "📊",
      name: "Dashboard",
    },
    {
      id: "students",
      icon: "👨‍🎓",
      name: "Students",
    },
    {
      id: "companies",
      icon: "🏢",
      name: "Companies",
    },
    {
      id: "jobs",
      icon: "💼",
      name: "Jobs",
    },

    {
      id: "internships",
       icon: "🎓",
      name: "Internships",
     
},
    {
      id: "applications",
      icon: "📝",
      name: "Applications",
    },
    {
      id: "assessments",
      icon: "🧠",
      name: "Assessments",
    },
    {
      id: "questions",
      icon: "❓",
      name: "Questions",
    },
    {
      id: "statistics",
      icon: "📈",
      name: "Statistics",
    },
  ];

  /* =========================
     COMPANY FUNCTIONS
     ========================= */

  const updateCompanyStatus = async (id, status) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/admin/companies/${id}/status`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(
        data.message ||
        "Failed to update company status."
      );
      return;
    }

    setCompanies((previous) =>
      previous.map((company) =>
        (company._id || company.id) === id
          ? {
              ...company,
              companyStatus: data.company.companyStatus
            }
          : company
      )
    );

    alert("Company status updated successfully.");
  } catch (error) {
    console.error(
      "Update company status error:",
      error
    );

    alert(
      "Server error while updating company status."
    );
  }
};



const deleteStudent = async (student) => {
  const id = student._id || student.id;

  const confirmed = window.confirm(
    "Are you sure you want to delete this student?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/admin/users/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(data.message || "Failed to delete student.");
      return;
    }

    setStudents((previous) =>
      previous.filter(
        (currentStudent) =>
          currentStudent._id !== id &&
          currentStudent.id !== id
      )
    );

    alert("Student deleted successfully.");

  } catch (error) {
    console.error("Delete student error:", error);
    alert("Server error while deleting student.");
  }
};


const deleteCompany = async (company) => {
  const id = company._id || company.id;

  const confirmed = window.confirm(
    "Are you sure you want to delete this company?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/admin/users/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(data.message || "Failed to delete company.");
      return;
    }

    setCompanies((previous) =>
      previous.filter(
        (currentCompany) =>
          currentCompany._id !== id &&
          currentCompany.id !== id
      )
    );

    setSelectedCompany(null);

    alert("Company deleted successfully.");

  } catch (error) {
    console.error("Delete company error:", error);
    alert("Server error while deleting company.");
  }
};
  /* =========================
     JOB FUNCTIONS
     ========================= */

  const removeJob = async (job) => {
  const id = job._id || job.id;

  const confirmed = window.confirm(
    "Are you sure you want to remove this job?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/admin/jobs/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error("Failed to remove job:", data.message);
      alert(data.message || "Failed to remove job.");
      return;
    }

    setJobs((previous) =>
      previous.filter(
        (currentJob) =>
          currentJob._id !== id &&
          currentJob.id !== id
      )
    );

    setSelectedJob(null);

  } catch (error) {
    console.error("Remove job error:", error);
    alert("Server error while removing job.");
  }
};



  /* =========================
     Intership FUNCTIONS
     ========================= */

const removeInternship = async (internship) => {
  const id = internship._id || internship.id;

  const confirmed = window.confirm(
    "Are you sure you want to remove this internship?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    const response = await fetch(
      `http://localhost:5000/api/admin/internships/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      console.error(
        "Failed to remove internship:",
        data.message
      );
      alert(data.message || "Failed to remove internship.");
      return;
    }

    setInternships((previous) =>
      previous.filter(
        (currentInternship) =>
          currentInternship._id !== id &&
          currentInternship.id !== id
      )
    );

    setSelectedInternship(null);

  } catch (error) {
    console.error("Remove internship error:", error);
    alert("Server error while removing internship.");
  }
};
  

  /* =========================
     APPLICATION FUNCTIONS
     ========================= */

  const updateApplicationStatus = async (id, status) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/internship-applications/admin/${id}/status`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(
        data.message ||
        "Failed to update application status."
      );
      return;
    }

    setApplications((previous) =>
      previous.map((application) =>
        application.id === id
          ? {
              ...application,
              status: data.application.status,
            }
          : application
      )
    );

    alert("Application status updated successfully.");

  } catch (error) {
    console.error(
      "Update application status error:",
      error
    );

    alert(
      "Server error while updating application status."
    );
  }
};

  /* =========================
     ASSESSMENT FUNCTIONS
     ========================= */

 const toggleAssessment = async (skill) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const currentlyDisabled =
      disabledAssessments.includes(skill);

    const newActiveStatus = currentlyDisabled;

    const response = await fetch(
      `http://localhost:5000/api/assessments/admin/status/${encodeURIComponent(
        skill
      )}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          active: newActiveStatus,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(
        data.message ||
          "Failed to update assessment status."
      );
      return;
    }

    setDisabledAssessments((previous) => {
      if (newActiveStatus) {
        return previous.filter(
          (item) => item !== skill
        );
      }

      return [...previous, skill];
    });

    /*
      Reload questions so the UI always matches MongoDB.
    */
    await initializeAssessmentQuestions();

    alert(
      newActiveStatus
        ? `${skill} assessment enabled successfully.`
        : `${skill} assessment disabled successfully.`
    );
  } catch (error) {
    console.error(
      "Toggle assessment error:",
      error
    );

    alert(
      "Server error while updating assessment status."
    );
  }
};

  /* =========================
     QUESTION FUNCTIONS
     ========================= */

  const getQuestionsForSkill = () => {
  return customQuestions[selectedSkill] || [];
};
  const openAddQuestion = () => {
    setEditingQuestion(null);

    setQuestionForm({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      answer: "",
    });

    setShowQuestionForm(true);
  };

  const openEditQuestion = (question) => {
    setEditingQuestion(question);

    setQuestionForm({
      question: question.question,
      option1: question.options[0] || "",
      option2: question.options[1] || "",
      option3: question.options[2] || "",
      option4: question.options[3] || "",
      answer: question.answer,
    });

    setShowQuestionForm(true);
  };

 const saveQuestion = async () => {
  if (
    !questionForm.question.trim() ||
    !questionForm.option1.trim() ||
    !questionForm.option2.trim() ||
    !questionForm.option3.trim() ||
    !questionForm.option4.trim() ||
    !questionForm.answer.trim()
  ) {
    alert("Please fill all question fields.");
    return;
  }

  const options = [
    questionForm.option1.trim(),
    questionForm.option2.trim(),
    questionForm.option3.trim(),
    questionForm.option4.trim(),
  ];

  if (!options.includes(questionForm.answer.trim())) {
    alert(
      "Correct answer must match one of the options."
    );
    return;
  }

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    const questionData = {
      skill: selectedSkill,
      sourceId: editingQuestion
        ? String(
            editingQuestion.sourceId ||
              editingQuestion.id
          )
        : `admin-${Date.now()}`,
      question: questionForm.question.trim(),
      options,
      answer: questionForm.answer.trim(),
    };

    let response;

    if (editingQuestion) {
      response = await fetch(
        `http://localhost:5000/api/assessments/admin/questions/${editingQuestion.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(questionData),
        }
      );
    } else {
      response = await fetch(
        "http://localhost:5000/api/assessments/admin/questions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(questionData),
        }
      );
    }

    const data = await response.json();

    if (!response.ok || !data.success) {
      alert(
        data.message ||
          "Failed to save assessment question."
      );
      return;
    }

    /*
      MongoDB is the source of truth.
      Reload the questions after add/edit.
    */
    await initializeAssessmentQuestions();

    setShowQuestionForm(false);
    setEditingQuestion(null);

    setQuestionForm({
      question: "",
      option1: "",
      option2: "",
      option3: "",
      option4: "",
      answer: "",
    });

    alert(
      editingQuestion
        ? "Question updated successfully."
        : "Question added successfully."
    );
 } catch (error) {
  console.error(
    "Save assessment question error:",
    error
  );

  alert(
    error.message ||
      "Server error while saving question."
  );
}
};

    
const deleteQuestion = async (question) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this question?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Admin login required.");
      return;
    }

    if (!question || !question.id) {
      alert("Question ID is missing.");
      return;
    }

    console.log("Deleting question ID:", question.id);

    const response = await fetch(
      `http://localhost:5000/api/assessments/admin/questions/${question.id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    console.log("Delete response:", data);

    if (!response.ok || !data.success) {
      alert(
        data.message ||
          "Failed to delete question."
      );
      return;
    }

    // Refresh questions from MongoDB
    await initializeAssessmentQuestions();

    alert("Question deleted successfully.");
  } catch (error) {
    console.error(
      "Delete assessment question error:",
      error
    );

    alert(
      "Server error while deleting question."
    );
  }
};
  /* =========================
     FILTERED DATA
     ========================= */

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.college}`
      .toLowerCase()
      .includes(studentSearch.toLowerCase())
  );

  const filteredCompanies = companies.filter((company) =>
    `${company.name} ${company.email}`
      .toLowerCase()
      .includes(companySearch.toLowerCase())
  );

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(jobSearch.toLowerCase())
  );



  const filteredInternships = internships.filter((internship) => {
  const search = internshipSearch.toLowerCase();

  return (
    internship.title.toLowerCase().includes(search) ||
    internship.company.toLowerCase().includes(search) ||
    internship.location.toLowerCase().includes(search)
  );
});




  const filteredApplications =
    applicationFilter === "All"
      ? applications
      : applications.filter(
          (application) =>
            application.status === applicationFilter
        );

const skills = Array.from(
  new Set([
    ...Object.keys(questionBanks),
    ...Object.keys(customQuestions),
  ])
);

const totalQuestions = skills.reduce(
  (total, skill) =>
    total + (customQuestions[skill]?.length || 0),
  0
);

  const selectedCount = applications.filter(
    (application) => application.status === "Selected"
  ).length;

  /* =========================
     PAGE TITLE
     ========================= */

  const currentTitle =
    menuItems.find(
      (item) => item.id === activeSection
    )?.name || "Dashboard";

  return (
    <div className="admin-dashboard-page">

      {/* ================= SIDEBAR ================= */}

      <aside
        className={`admin-sidebar ${
          sidebarOpen ? "open" : "closed"
        }`}
      >
        <div className="admin-sidebar-header">

          {sidebarOpen && (
            <h2>SkillBridge</h2>
          )}

          <button
            className="admin-menu-btn"
            onClick={() =>
              setSidebarOpen(!sidebarOpen)
            }
          >
            ☰
          </button>

        </div>

        <div className="admin-menu">

          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`admin-menu-item ${
                activeSection === item.id
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                setActiveSection(item.id)
              }
            >
              <span>{item.icon}</span>

              {sidebarOpen && (
                <span>{item.name}</span>
              )}
            </button>
          ))}

        </div>
      </aside>

      {/* ================= MAIN ================= */}

      <main className="admin-main">

        <div className="admin-topbar">

          <div>
            <h1>{currentTitle}</h1>
            <p>
              Manage and monitor the SkillBridge
              platform
            </p>
          </div>

          <div className="admin-profile">
            👨‍💼
            <span>Admin</span>
          </div>

        </div>

        {/* =================================================
            DASHBOARD
        ================================================= */}

        {activeSection === "dashboard" && (
          <>
            <div className="admin-stat-grid">

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  👨‍🎓
                </div>
                <div>
                  <h3>{students.length}</h3>
<p>Registered Students</p>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  🏢
                </div>
                <div>
                  <h3>{companies.length}</h3>
                  <p>Total Companies</p>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  💼
                </div>
                <div>
                  <h3>{jobs.length}</h3>
                  <p>Total Jobs</p>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  📝
                </div>
                <div>
                 <h3>{applications.length}</h3>
<p>Applications</p>
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-icon">
                  🎯
                </div>
                <div>
                  <h3>{selectedCount}</h3>
                  <p>Selected Students</p>
                </div>
              </div>

            </div>

            <div className="admin-dashboard-grid">

              <div className="admin-panel">

                <h2>Recent Applications</h2>

                {applications.slice(0, 5).map(
                  (application) => (
                    <div
                      className="admin-recent-item"
                      key={application.id}
                    >
                      <div>
                        <strong>
                          {application.student}
                        </strong>

                        <p>
                          {application.job} •{" "}
                          {application.company}
                        </p>
                      </div>

                      <span className="admin-status">
                        {application.status}
                      </span>
                    </div>
                  )
                )}

              </div>

              <div className="admin-panel">

                <h2>Quick Actions</h2>

                <button
                  className="admin-action-btn"
                  onClick={() =>
                    setActiveSection("students")
                  }
                >
                  👨‍🎓 Manage Students
                </button>

                <button
                  className="admin-action-btn"
                  onClick={() =>
                    setActiveSection("companies")
                  }
                >
                  🏢 Approve Companies
                </button>

                <button
                  className="admin-action-btn"
                  onClick={() =>
                    setActiveSection("jobs")
                  }
                >
                  💼 Manage Jobs
                </button>

                <button
                  className="admin-action-btn"
                  onClick={() =>
                    setActiveSection("questions")
                  }
                >
                  ❓ Manage Questions
                </button>

              </div>

            </div>
          </>
        )}

        {/* =================================================
            STUDENTS
        ================================================= */}

       {/* =================================================
    STUDENTS
================================================= */}

{activeSection === "students" && (
  <div className="admin-panel">

    <div className="admin-section-header">

      <div>
        <h2>👨‍🎓 Student Management</h2>
        <p>
          View registered student information.
        </p>
      </div>

      <input
        className="admin-search"
        placeholder="Search students..."
        value={studentSearch}
        onChange={(e) =>
          setStudentSearch(e.target.value)
        }
      />

    </div>

    <div className="admin-table-wrapper">

      <table className="admin-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>College</th>
            <th>Skills</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredStudents.map((student) => (

            <tr key={student._id || student.id}>

              <td>
                {student.name}
              </td>

              <td>
                {student.email}
              </td>

              <td>
                {student.college || "Not provided"}
              </td>

              <td>
                {Array.isArray(student.skills) &&
                student.skills.length > 0
                  ? student.skills.join(", ")
                  : student.skills || "Not provided"}
              </td>

              <td>
  <button
    className="admin-view-btn"
    onClick={() => setSelectedStudent(student)}
  >
    View
  </button>

  <button
    className="reject-btn"
    onClick={() => deleteStudent(student)}
  >
    Delete
  </button>
</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}


{/* =================================================
    COMPANIES
================================================= */}

{activeSection === "companies" && (
  <div className="admin-panel">

    <div className="admin-section-header">

      <div>
        <h2>🏢 Company Management</h2>
        <p>
          Review and manage registered companies.
        </p>
      </div>

      <input
        className="admin-search"
        placeholder="Search companies..."
        value={companySearch}
        onChange={(e) =>
          setCompanySearch(e.target.value)
        }
      />

    </div>

    <div className="admin-table-wrapper">

      <table className="admin-table">

        <thead>
          <tr>
            <th>Company</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredCompanies.map((company) => (

            <tr key={company._id || company.id}>

              <td>
                {company.name}
              </td>

              <td>
                {company.email}
              </td>

              <td>
                <span
                  className={`company-status ${
                    (
                      company.companyStatus ||
                      "Pending"
                    ).toLowerCase()
                  }`}
                >
                  {company.companyStatus || "Pending"}
                </span>
              </td>

             <td>
  <button
    className="admin-view-btn"
    onClick={() => setSelectedCompany(company)}
  >
    View
  </button>

  {(company.companyStatus || "Pending") === "Pending" && (
    <>
      <button
        className="approve-btn"
        onClick={() =>
          updateCompanyStatus(
            company._id || company.id,
            "Approved"
          )
        }
      >
        Approve
      </button>

      <button
        className="reject-btn"
        onClick={() =>
          updateCompanyStatus(
            company._id || company.id,
            "Rejected"
          )
        }
      >
        Reject
      </button>
    </>
  )}

  <button
    className="reject-btn"
    onClick={() => deleteCompany(company)}
  >
    Delete
  </button>
</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>
)}
               
        {/* =================================================
            JOBS
        ================================================= */}

        {activeSection === "jobs" && (
          <div className="admin-panel">

            <div className="admin-section-header">

              <div>
                <h2>💼 Job Management</h2>
                <p>
                  Monitor and remove inappropriate
                  jobs.
                </p>
              </div>

              <input
                className="admin-search"
                placeholder="Search jobs..."
                value={jobSearch}
                onChange={(e) =>
                  setJobSearch(e.target.value)
                }
              />

            </div>

            <div className="admin-table-wrapper">

            <table className="admin-table">

  <thead>
    <tr>
      <th>Job</th>
      <th>Company</th>
      <th>Location</th>
      <th>Work Mode</th>
      <th>Salary</th>
      <th>Applications</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>

    {filteredJobs.map((job) => (

      <tr key={job._id || job.id}>

        <td>
          {job.title}
        </td>

        <td>
          {job.company}
        </td>

        <td>
          {job.location}
        </td>

        <td>
          {job.workMode}
        </td>

        <td>
          {job.salary || "Not disclosed"}
        </td>

        <td>
          {job.applicationCount ?? 0}
        </td>

        <td>

          <button
            className="admin-view-btn"
            onClick={() =>
              setSelectedJob(job)
            }
          >
            View
          </button>

          <button
            className="remove-job-btn"
            onClick={() =>
              removeJob(job)
            }
          >
            Remove
          </button>

        </td>

      </tr>

    ))}

  </tbody>

</table>

            </div>

          </div>
        )}





        {/* =================================================
    INTERNSHIPS
================================================= */}

{activeSection === "internships" && (
  <div className="admin-panel">

    <div className="admin-section-header">

      <div>
        <h2>🎓 Internship Management</h2>
        <p>
          Monitor and remove inappropriate internships.
        </p>
      </div>

      <input
        className="admin-search"
        placeholder="Search internships..."
        value={internshipSearch}
        onChange={(e) =>
          setInternshipSearch(e.target.value)
        }
      />

    </div>

    <div className="admin-table-wrapper">

      <table className="admin-table">

        <thead>
          <tr>
            <th>Internship</th>
            <th>Company</th>
            <th>Location</th>
            <th>Work Mode</th>
            <th>Stipend</th>
            <th>Applications</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {filteredInternships.map((internship) => (
            <tr key={internship._id || internship.id}>

              <td>{internship.title}</td>

              <td>{internship.company}</td>

              <td>{internship.location}</td>

              <td>{internship.workMode}</td>

              <td>{internship.stipend}</td>

              <td>{internship.applicationCount ?? 0}</td>

              <td>

                 <button
    className="admin-view-btn"
    onClick={() => setSelectedInternship(internship)}
  >
    View
  </button>
                <button
                  className="remove-job-btn"
                 onClick={() =>
  removeInternship(internship)
}>
                  Remove
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>

  </div>
)}





        {/* =================================================
            APPLICATIONS
        ================================================= */}

        {activeSection === "applications" && (
          <div className="admin-panel">

            <div className="admin-section-header">

              <div>
                <h2>📝 Applications</h2>
                <p>
                  Monitor student job applications.
                </p>
              </div>

              <select
                className="admin-search"
                value={applicationFilter}
                onChange={(e) =>
                  setApplicationFilter(
                    e.target.value
                  )
                }
              >
                <option value="All">All Status</option>
                <option value="Applied">
                  Applied
                </option>
                <option value="Shortlisted">
                  Shortlisted
                </option>
                <option value="Under Review">
  Under Review
</option>
                <option value="Selected">
                  Selected
                </option>
                <option value="Rejected">
                  Rejected
                </option>
              </select>

            </div>

            <div className="admin-table-wrapper">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Job</th>
                    <th>Company</th>
                    <th>Status</th>
                    <th>Change Status</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredApplications.map(
                    (application) => (
                      <tr key={application.id}>

                        <td>
                          {application.student}
                        </td>

                        <td>
                          {application.email}
                        </td>

                        <td>
                          {application.job}
                        </td>

                        <td>
                          {application.company}
                        </td>

                        <td>
                          <span className="admin-status">
                            {application.status}
                          </span>
                        </td>

                        <td>

                          <select
                            value={
                              application.status
                            }
                            onChange={(e) =>
                              updateApplicationStatus(
                                application.id,
                                e.target.value
                              )
                            }
                            className="admin-status-select"
                          >
                            <option value="Applied">
                              Applied
                            </option>

                            <option value="Shortlisted">
                              Shortlisted
                            </option>

                            <option value="Under Review">
  Under Review
</option>
                            <option value="Selected">
                              Selected
                            </option>

                            <option value="Rejected">
                              Rejected
                            </option>
                          </select>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>

          </div>
        )}

        {/* =================================================
            ASSESSMENTS
        ================================================= */}





        {activeSection === "assessments" && (
  <div className="admin-panel">

    {/* HEADER */}
    <div className="admin-section-header">
      <div>
        <h2>🧠 Assessment Management</h2>
        <p>Manage all SkillBridge skill assessments.</p>
      </div>

      <input
        className="admin-search"
        type="text"
        placeholder="🔎 Search skill..."
        value={assessmentSearch}
        onChange={(e) => setAssessmentSearch(e.target.value)}
      />
    </div>

    {/* ASSESSMENT CARDS */}
    <div className="interactive-assessment-grid">

      {skills
        .filter((skill) =>
          skill
            .toLowerCase()
            .includes(assessmentSearch.toLowerCase())
        )
        .map((skill) => {

         const totalCount =
  customQuestions[skill]?.length || 0;

          const disabled =
            disabledAssessments.includes(skill);

          const percentage = Math.min(
            (totalCount / 60) * 100,
            100
          );

          return (
            <div
              className={`interactive-assessment-card ${
                disabled
                  ? "assessment-card-disabled"
                  : ""
              }`}
              key={skill}
            >

              {/* SKILL */}
              <div className="assessment-card-top">

                
                <div>
                  <h3>{skill}</h3>

                  <span
                    className={
                      disabled
                        ? "assessment-badge disabled"
                        : "assessment-badge active"
                    }
                  >
                    {disabled ? "Disabled" : "Active"}
                  </span>
                </div>

              </div>

              {/* QUESTION COUNT */}
              <div className="assessment-question-count">
                <strong>{totalCount}</strong>
                <span>Questions</span>
              </div>

              {/* PROGRESS */}
              <div className="assessment-progress-section">

                <div className="assessment-progress-text">
                  <span>Question Bank</span>

                  <span>
                    {totalCount}/60
                  </span>
                </div>

                <div className="assessment-progress">

                  <div
                    className="assessment-progress-fill"
                    style={{
                      width: `${percentage}%`,
                    }}
                  ></div>

                </div>

              </div>

              {/* ACTIONS */}
              <div className="interactive-assessment-actions">

                {/* VIEW QUESTIONS */}
                <button
                  className="manage-assessment-btn"
                  onClick={() => {
                    setSelectedSkill(skill);
                    setQuestionPage(1);
                    setActiveSection("questions");
                  }}
                >
                   View Questions
                </button>

                {/* ADD QUESTION */}
                <button
                  className="add-assessment-question-btn"
                  onClick={() => {

                    setSelectedSkill(skill);
                    setQuestionPage(1);
                    setActiveSection("questions");

                    setEditingQuestion(null);

                    setQuestionForm({
                      question: "",
                      option1: "",
                      option2: "",
                      option3: "",
                      option4: "",
                      answer: "",
                    });

                    setShowQuestionForm(true);
                  }}
                >
                  ➕ Add Question
                </button>

                {/* ENABLE / DISABLE */}
                <button
                  className={
                    disabled
                      ? "enable-assessment-btn"
                      : "disable-assessment-btn"
                  }
                  onClick={() =>
                    toggleAssessment(skill)
                  }
                >
                  {disabled
                    ? "🟢 Enable Assessment"
                    : "🔴 Disable Assessment"}
                </button>

              </div>

            </div>
          );
        })}

    </div>

    {/* NO SEARCH RESULT */}
    {skills.filter((skill) =>
      skill
        .toLowerCase()
        .includes(assessmentSearch.toLowerCase())
    ).length === 0 && (

      <div className="assessment-no-result">

        <div>🔍</div>

        <h3>No Assessment Found</h3>

        <p>
          Try searching for another skill.
        </p>

      </div>
    )}

  </div>
)}




        

        {/* =================================================
            QUESTIONS
        ================================================= */}

        {activeSection === "questions" && (
  <div className="admin-panel">

    {/* HEADER */}
    <div className="admin-section-header">

      <div>
        <h2>❓ Question Management</h2>

        <p>
          Add, edit and delete assessment questions.
        </p>
      </div>

     <button
  className="add-question-btn"
  onClick={syncQuestionBanksToMongoDB}
>
  🔄 Sync Questions
</button>

<button
  className="add-question-btn"
  onClick={openAddQuestion}
>
  + Add Question
</button>

    </div>

    {/* QUESTION TOOLBAR */}
    <div className="admin-question-toolbar">

      <label>Select Skill</label>

      <select
        value={selectedSkill}
        onChange={(e) => {
          setSelectedSkill(e.target.value);
          setQuestionPage(1);
        }}
      >

        {skills.map((skill) => (
          <option
            value={skill}
            key={skill}
          >
            {skill}
          </option>
        ))}

      </select>

      <strong>
        {getQuestionsForSkill().length} Questions
      </strong>

    </div>

    {/* QUESTIONS */}
    <div className="admin-question-list">

      {getQuestionsForSkill()
        .slice(
          (questionPage - 1) * questionsPerPage,
          questionPage * questionsPerPage
        )
        .map((question, index) => (

          <div
            className="admin-question-card"
            key={question.id}
          >

            {/* QUESTION NUMBER */}
            <div className="question-number">

              Q
              {((questionPage - 1) *
                questionsPerPage) +
                index +
                1}

            </div>

            {/* QUESTION DETAILS */}
            <div className="question-details">

              <h3>
                {question.question}
              </h3>

              {/* OPTIONS */}
              <div className="question-options">

                {question.options.map(
                  (option, optionIndex) => (

                    <span
                      key={optionIndex}
                      className={
                        option === question.answer
                          ? "correct-option"
                          : ""
                      }
                    >

                      {String.fromCharCode(
                        65 + optionIndex
                      )}
                      .{" "}
                      {option}

                    </span>

                  )
                )}

              </div>

              {/* ANSWER */}
              <p>

                <strong>
                  Correct Answer:
                </strong>{" "}

                <span className="correct-answer-text">
                  {question.answer}
                </span>

              </p>

            </div>

            {/* ACTIONS */}
            <div className="question-actions">

              <button
                className="edit-question-btn"
                onClick={() =>
                  openEditQuestion(question)
                }
              >
                ✏️ Edit
              </button>

              <button
                className="delete-question-btn"
                onClick={() =>
                  deleteQuestion(question)
                }
              >
                🗑️ Delete
              </button>

            </div>

          </div>

        ))}

    </div>

    {/* PAGINATION */}
    {getQuestionsForSkill().length >
      questionsPerPage && (

      <div className="question-pagination">

        {/* PREVIOUS */}
        <button
          onClick={() =>
            setQuestionPage((page) =>
              Math.max(page - 1, 1)
            )
          }
          disabled={questionPage === 1}
        >
          ← Previous
        </button>

        {/* PAGE NUMBER */}
        <span>

          Page{" "}
          <strong>
            {questionPage}
          </strong>{" "}
          of{" "}
          <strong>
            {Math.ceil(
              getQuestionsForSkill().length /
                questionsPerPage
            )}
          </strong>

        </span>

        {/* NEXT */}
        <button
          onClick={() =>
            setQuestionPage((page) =>
              Math.min(
                page + 1,
                Math.ceil(
                  getQuestionsForSkill().length /
                    questionsPerPage
                )
              )
            )
          }
          disabled={
            questionPage ===
            Math.ceil(
              getQuestionsForSkill().length /
                questionsPerPage
            )
          }
        >
          Next →
        </button>

      </div>
    )}

    {/* QUESTION RANGE */}
    {getQuestionsForSkill().length > 0 && (

      <p className="question-range">

        Showing{" "}
        <strong>
          {(questionPage - 1) *
            questionsPerPage +
            1}
        </strong>{" "}

        to{" "}

        <strong>
          {Math.min(
            questionPage *
              questionsPerPage,
            getQuestionsForSkill().length
          )}
        </strong>{" "}

        of{" "}

        <strong>
          {getQuestionsForSkill().length}
        </strong>{" "}

        questions

      </p>

    )}

  </div>
)}

       
        {/* =================================================
            STATISTICS
        ================================================= */}

        {activeSection === "statistics" && (
          <div className="admin-panel">

            <h2>📈 Platform Statistics</h2>

            <div className="statistics-grid">

              <div className="statistics-box">
               <h3>{students.length}</h3>
<p>Registered Students</p>
              </div>

              <div className="statistics-box">
                <h3>{companies.length}</h3>
                <p>Companies</p>
              </div>

              <div className="statistics-box">
                <h3>{jobs.length}</h3>
                <p>Active Jobs</p>
              </div>

              <div className="statistics-box">
               <h3>{applications.length}</h3>
<p>Total Applications</p>
              </div>

              <div className="statistics-box">
               <h3>
  {applications.filter(
    (application) => application.status === "Selected"
  ).length}
</h3>
<p>Selected Students</p>
              </div>

              <div className="statistics-box">
                <h3>{Object.keys(questionBanks).length}</h3>
<p>Total Assessments</p>
              </div>

              <div className="statistics-box">
                <h3>{totalQuestions}</h3>
                <p>Total Questions</p>
              </div>

              <div className="statistics-box"> 
  <h3> 
    { 
      companies.filter(
  (company) =>
    (company.companyStatus || "Pending") === "Pending"
).length
    } 
  </h3> 
  <p>Pending Companies</p> 
</div>

              <div className="statistics-box">
                <h3>
                  {
                    applications.filter(
                      (application) =>
                        application.status ===
                        "Shortlisted"
                    ).length
                  }
                </h3>
                <p>Shortlisted Students</p>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* =================================================
          STUDENT MODAL
      ================================================= */}

      {selectedStudent && (
        <div className="admin-modal-overlay">

          <div className="admin-modal">

            <button
              className="admin-modal-close"
              onClick={() =>
                setSelectedStudent(null)
              }
            >
              ×
            </button>

            <h2>👨‍🎓 Student Profile</h2>

            <div className="admin-modal-info">

              <p>
                <strong>Name:</strong>{" "}
                {selectedStudent.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {selectedStudent.email}
              </p>

              <p>
                <strong>College:</strong>{" "}
                {selectedStudent.college}
              </p>

              <p>
                <strong>Skills:</strong>{" "}
                {selectedStudent.skills.join(", ")}
              </p>

            </div>

          </div>

        </div>
      )}

      {/* =================================================
          COMPANY MODAL
      ================================================= */}

      {selectedCompany && (
        <div className="admin-modal-overlay">

          <div className="admin-modal">

            <button
              className="admin-modal-close"
              onClick={() =>
                setSelectedCompany(null)
              }
            >
              ×
            </button>

            <h2>🏢 Company Details</h2>

            <div className="admin-modal-info">

              <p>
                <strong>Company:</strong>{" "}
                {selectedCompany.name}
              </p>

              <p>
                <strong>Email:</strong>{" "}
                {selectedCompany.email}
              </p>

              <p> 
  <strong>Status:</strong>{" "} 
  {selectedCompany.companyStatus || "Pending"} 
</p>

            </div>

          </div>

        </div>
      )}

      {/* =================================================
          JOB MODAL
      ================================================= */}

      
    {selectedJob && (
  <div className="admin-modal-overlay">
    <div className="admin-modal job-details-modal">

      <button
        className="admin-modal-close"
        onClick={() => setSelectedJob(null)}
      >
        ×
      </button>

      <h2>💼 Job Details</h2>

      <div className="job-details-list">

        <div>
          <strong>Job Title:</strong>
          <span>{selectedJob.title}</span>
        </div>

        <div>
          <strong>Company:</strong>
          <span>{selectedJob.company}</span>
        </div>

        <div>
          <strong>Location:</strong>
          <span>{selectedJob.location}</span>
        </div>

        <div>
          <strong>Work Mode:</strong>
          <span>{selectedJob.workMode}</span>
        </div>

        <div>
          <strong>Experience:</strong>
          <span>{selectedJob.experience}</span>
        </div>

        <div>
          <strong>Applications:</strong>
          <span>{selectedJob.applicationCount ?? 0}</span>
        </div>

      </div>

    </div>
  </div>
)}









{selectedInternship && (
  <div className="admin-modal-overlay">
    <div className="admin-modal internship-details-modal">

      <button
        className="admin-modal-close"
        onClick={() => setSelectedInternship(null)}
      >
        ×
      </button>

      <h2>🎓 Internship Details</h2>

      <div className="internship-details-list">

        <div>
          <strong>Internship:</strong>
          <span>{selectedInternship.title}</span>
        </div>

        <div>
          <strong>Company:</strong>
          <span>{selectedInternship.company}</span>
        </div>

        <div>
          <strong>Location:</strong>
          <span>{selectedInternship.location}</span>
        </div>

        <div>
          <strong>Work Mode:</strong>
          <span>{selectedInternship.workMode}</span>
        </div>

        <div>
          <strong>Stipend:</strong>
          <span>{selectedInternship.stipend}</span>
        </div>

        <div>
          <strong>Applications:</strong>
          <span>{selectedInternship.applicationCount ?? 0}</span>
        </div>

      </div>

    </div>
  </div>
)}


      



      {/* =================================================
          ADD / EDIT QUESTION MODAL
      ================================================= */}

      {showQuestionForm && (
        <div className="admin-modal-overlay">

          <div className="admin-question-modal">

            <button
              className="admin-modal-close"
              onClick={() =>
                setShowQuestionForm(false)
              }
            >
              ×
            </button>

            <h2>
              {editingQuestion
                ? "✏️ Edit Question"
                : "➕ Add Question"}
            </h2>

            <label>Question</label>

            <textarea
              value={questionForm.question}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  question: e.target.value,
                })
              }
              placeholder="Enter question"
            />

            <label>Option A</label>

            <input
              value={questionForm.option1}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  option1: e.target.value,
                })
              }
            />

            <label>Option B</label>

            <input
              value={questionForm.option2}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  option2: e.target.value,
                })
              }
            />

            <label>Option C</label>

            <input
              value={questionForm.option3}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  option3: e.target.value,
                })
              }
            />

            <label>Option D</label>

            <input
              value={questionForm.option4}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  option4: e.target.value,
                })
              }
            />

            <label>Correct Answer</label>

            <select
              value={questionForm.answer}
              onChange={(e) =>
                setQuestionForm({
                  ...questionForm,
                  answer: e.target.value,
                })
              }
            >
              <option value="">
                Select correct answer
              </option>

              <option value={questionForm.option1}>
                {questionForm.option1 ||
                  "Option A"}
              </option>

              <option value={questionForm.option2}>
                {questionForm.option2 ||
                  "Option B"}
              </option>

              <option value={questionForm.option3}>
                {questionForm.option3 ||
                  "Option C"}
              </option>

              <option value={questionForm.option4}>
                {questionForm.option4 ||
                  "Option D"}
              </option>
            </select>

            <button
              className="save-question-btn"
              onClick={saveQuestion}
            >
              {editingQuestion
                ? "Update Question"
                : "Add Question"}
            </button>

          </div>

        </div>
      )}

    </div>
  );
};

export default AdminDashboard;