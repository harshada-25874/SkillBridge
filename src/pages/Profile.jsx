import { useEffect, useState } from "react";
import "./Profile.css";

const API = "http://localhost:5000";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [isAutoSaving, setIsAutoSaving] = useState(false);

  const [profile, setProfile] = useState({
    name: "Student Name",
    email: "student@email.com",
    phone: "+91 XXXXX XXXXX",
    college: "Smt. Kashibai Navale College of Engineering",
    degree: "BE",
    branch: "Computer Engineering",
    graduationYear: "2028",
    cgpa: "8.41",
    about:
      "Computer Engineering student passionate about software development, problem solving and learning new technologies.",
    preferredRole: "Java Full Stack Developer",
    preferredLocation: "Pune",
    workMode: "Hybrid",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
  });

  const [formData, setFormData] = useState(profile);

  const [profilePhoto, setProfilePhoto] = useState(null);
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);

  const [skills, setSkills] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [newSkill, setNewSkill] = useState("");
  const [newLanguage, setNewLanguage] = useState("");

  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [achievements, setAchievements] = useState([]);

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    technologies: "",
    github: "",
    screenshot: null,
  });

  const [newCertification, setNewCertification] = useState({
    name: "",
    organization: "",
    certificate: null,
  });

  const [newAchievement, setNewAchievement] = useState({
    title: "",
    year: "",
    proof: null,
  });

  const [resume, setResume] = useState(null);

  /* =====================================================
     FILE URL
  ===================================================== */

  const getFileUrl = (file) => {
    if (!file) return "";

    if (file instanceof File) {
      return URL.createObjectURL(file);
    }

    if (typeof file === "string") {
      if (file.startsWith("http")) return file;
      if (file.startsWith("blob:")) return file;

      return `${API}${file}`;
    }

    return "";
  };

  /* =====================================================
     FORMAT PROJECTS
  ===================================================== */

  const formatProjects = (items) => {
    if (!Array.isArray(items)) return [];

    return items.map((project, index) => ({
      ...project,
      id: project.id || project._id || index,
      technologies: Array.isArray(project.technologies)
        ? project.technologies
        : [],
      github: project.github || "",
      screenshot: project.screenshot || "",
    }));
  };

  /* =====================================================
     FORMAT CERTIFICATIONS
  ===================================================== */

  const formatCertifications = (items) => {
    if (!Array.isArray(items)) return [];

    return items.map((item, index) => ({
      ...item,
      id: item.id || item._id || index,
      certificate: item.certificate || "",
    }));
  };

  /* =====================================================
     FORMAT ACHIEVEMENTS
  ===================================================== */

  const formatAchievements = (items) => {
    if (!Array.isArray(items)) return [];

    return items.map((item, index) => ({
      ...item,
      id: item.id || item._id || index,
      proof: item.proof || "",
    }));
  };

  /* =====================================================
     FETCH PROFILE FROM DATABASE
  ===================================================== */

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        const response = await fetch(
          `${API}/api/student/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!data.success || !data.profile) {
          return;
        }

        const p = data.profile;

        setProfile((prev) => ({
          ...prev,
          ...p,
        }));

        setFormData((prev) => ({
          ...prev,
          ...p,
        }));

        setSkills(
          Array.isArray(p.skills)
            ? p.skills
            : []
        );

        setLanguages(
          Array.isArray(p.languages)
            ? p.languages
            : []
        );

        setProjects(
          formatProjects(p.projects)
        );

        setCertifications(
          formatCertifications(
            p.certifications
          )
        );

        setAchievements(
          formatAchievements(
            p.achievements
          )
        );

        if (p.photo) {
          setProfilePhoto(p.photo);
        }

        if (p.resume) {
  setResume(p.resume);

  setProfile((prev) => ({
    ...prev,
    resume: p.resume,
  }));

  setFormData((prev) => ({
    ...prev,
    resume: p.resume,
  }));
}
      } catch (error) {
        console.error(
          "Profile fetch error:",
          error
        );
      }
    };

    fetchProfile();
  }, []);

  /* =====================================================
     PROFILE FORM
  ===================================================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  /* =====================================================
     COMMON AUTO SAVE
     PROJECT / CERTIFICATE / ACHIEVEMENT
  ===================================================== */

  const saveProfileData = async ({
  updatedProjects = projects,
  updatedCertifications = certifications,
  updatedAchievements = achievements,
}) => {
  try {
    setIsAutoSaving(true);

    const formDataToSend = new FormData();

    formDataToSend.append("projects", JSON.stringify(
      updatedProjects.map((project) => {
        const item = {
          title: project.title || "",
          description: project.description || "",
          technologies: Array.isArray(project.technologies)
            ? project.technologies
            : [],
          github: project.github || "",
          screenshot:
            typeof project.screenshot === "string" &&
            !project.screenshot.startsWith("blob:")
              ? project.screenshot
              : "",
        };

        if (
          project.id !== undefined &&
          project.id !== null &&
          Number.isFinite(Number(project.id))
        ) {
          item.id = Number(project.id);
        }

        if (
          project._id &&
          /^[a-fA-F0-9]{24}$/.test(String(project._id))
        ) {
          item._id = String(project._id);
        }

        return item;
      })
    ));

    formDataToSend.append("certifications", JSON.stringify(
      updatedCertifications.map((item) => {
        const certification = {
          name: item.name || "",
          organization: item.organization || "",
          certificate:
            typeof item.certificate === "string" &&
            !item.certificate.startsWith("blob:")
              ? item.certificate
              : "",
        };

        if (
          item.id !== undefined &&
          item.id !== null &&
          Number.isFinite(Number(item.id))
        ) {
          certification.id = Number(item.id);
        }

        if (
          item._id &&
          /^[a-fA-F0-9]{24}$/.test(String(item._id))
        ) {
          certification._id = String(item._id);
        }

        return certification;
      })
    ));

    formDataToSend.append("achievements", JSON.stringify(
      updatedAchievements.map((item) => {
        const achievement = {
          title: item.title || "",
          year: item.year || "",
          proof:
            typeof item.proof === "string" &&
            !item.proof.startsWith("blob:")
              ? item.proof
              : "",
        };

        if (
          item.id !== undefined &&
          item.id !== null &&
          Number.isFinite(Number(item.id))
        ) {
          achievement.id = Number(item.id);
        }

        if (
          item._id &&
          /^[a-fA-F0-9]{24}$/.test(String(item._id))
        ) {
          achievement._id = String(item._id);
        }

        return achievement;
      })
    ));

    const projectScreenshotMap = [];

    updatedProjects.forEach((project) => {
      if (project.screenshotFile instanceof File) {
        const fileIndex = projectScreenshotMap.length;

        formDataToSend.append(
          "projectScreenshots",
          project.screenshotFile
        );

        projectScreenshotMap.push({
          ...(project.id !== undefined &&
          project.id !== null &&
          Number.isFinite(Number(project.id))
            ? { id: Number(project.id) }
            : {}),
          ...(project._id &&
          /^[a-fA-F0-9]{24}$/.test(String(project._id))
            ? { mongoId: String(project._id) }
            : {}),
          fileIndex,
        });
      }
    });

    formDataToSend.append(
      "projectScreenshotMap",
      JSON.stringify(projectScreenshotMap)
    );

    const certificateFileMap = [];

    updatedCertifications.forEach((item) => {
      if (item.certificateFile instanceof File) {
        const fileIndex = certificateFileMap.length;

        formDataToSend.append(
          "certificateFiles",
          item.certificateFile
        );

        certificateFileMap.push({
          ...(item.id !== undefined &&
          item.id !== null &&
          Number.isFinite(Number(item.id))
            ? { id: Number(item.id) }
            : {}),
          ...(item._id &&
          /^[a-fA-F0-9]{24}$/.test(String(item._id))
            ? { mongoId: String(item._id) }
            : {}),
          fileIndex,
        });
      }
    });

    formDataToSend.append(
      "certificateFileMap",
      JSON.stringify(certificateFileMap)
    );

    const achievementProofMap = [];

    updatedAchievements.forEach((item) => {
      if (item.proofFile instanceof File) {
        const fileIndex = achievementProofMap.length;

        formDataToSend.append(
          "achievementProofs",
          item.proofFile
        );

        achievementProofMap.push({
          ...(item.id !== undefined &&
          item.id !== null &&
          Number.isFinite(Number(item.id))
            ? { id: Number(item.id) }
            : {}),
          ...(item._id &&
          /^[a-fA-F0-9]{24}$/.test(String(item._id))
            ? { mongoId: String(item._id) }
            : {}),
          fileIndex,
        });
      }
    });

    formDataToSend.append(
      "achievementProofMap",
      JSON.stringify(achievementProofMap)
    );

    const token = localStorage.getItem("token");

    const response = await fetch(`${API}/api/student/profile`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formDataToSend,
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || data.message || "Profile save failed"
      );
    }

    if (data.profile) {
      setProjects(formatProjects(data.profile.projects));
      setCertifications(
        formatCertifications(data.profile.certifications)
      );
      setAchievements(
        formatAchievements(data.profile.achievements)
      );
    }

    return data.profile;
  } catch (error) {
    console.error("Auto save error:", error);
    alert(`Unable to save changes: ${error.message}`);
    return null;
  } finally {
    setIsAutoSaving(false);
  }
};
  /* =====================================================
     SAVE FULL PROFILE
  ===================================================== */

  const handleSave = async (e) => {
    if (e) {
      e.preventDefault();
    }

    try {
      const token =
        localStorage.getItem("token");

      const formDataToSend =
        new FormData();

      formDataToSend.append(
        "name",
        formData.name || ""
      );

      formDataToSend.append(
        "email",
        formData.email || ""
      );

      formDataToSend.append(
        "phone",
        formData.phone || ""
      );

      formDataToSend.append(
        "college",
        formData.college || ""
      );

      formDataToSend.append(
        "degree",
        formData.degree || ""
      );

      formDataToSend.append(
        "branch",
        formData.branch || ""
      );

      formDataToSend.append(
        "graduationYear",
        formData.graduationYear || ""
      );

      formDataToSend.append(
        "cgpa",
        formData.cgpa || ""
      );
      formDataToSend.append("about", formData.about || "");

      formDataToSend.append(
        "skills",
        JSON.stringify(skills)
      );

      formDataToSend.append(
        "languages",
        JSON.stringify(languages)
      );

      formDataToSend.append(
        "github",
        formData.github || ""
      );

      formDataToSend.append(
        "linkedin",
        formData.linkedin || ""
      );

      /* -----------------------------------------------
         PROJECTS
      ------------------------------------------------ */

     const projectsForBackend = projects.map((project) => {
  const item = {
    title: project.title || "",
    description: project.description || "",
    technologies: project.technologies || [],
    github: project.github || "",
    screenshot:
      typeof project.screenshot === "string" &&
      !project.screenshot.startsWith("blob:")
        ? project.screenshot
        : "",
  };

  if (
    project.id !== undefined &&
    project.id !== null &&
    Number.isFinite(Number(project.id))
  ) {
    item.id = Number(project.id);
  }

  if (
    project._id &&
    /^[a-fA-F0-9]{24}$/.test(String(project._id))
  ) {
    item._id = String(project._id);
  }

  return item;
});

      formDataToSend.append(
        "projects",
        JSON.stringify(
          projectsForBackend
        )
      );

      const projectScreenshotMap =
        [];

      projects.forEach((project) => {
        if (
          project.screenshotFile instanceof
          File
        ) {
          const fileIndex =
            projectScreenshotMap.length;

          formDataToSend.append(
            "projectScreenshots",
            project.screenshotFile
          );

          projectScreenshotMap.push({
            id: project.id,
            mongoId: project._id || "",
            fileIndex,
          });
        }
      });

      formDataToSend.append(
        "projectScreenshotMap",
        JSON.stringify(
          projectScreenshotMap
        )
      );

      /* -----------------------------------------------
         CERTIFICATIONS
      ------------------------------------------------ */

    const certificationsForBackend = certifications.map((item) => {
  const certification = {
    name: item.name || "",
    organization: item.organization || "",
    certificate:
      typeof item.certificate === "string" &&
      !item.certificate.startsWith("blob:")
        ? item.certificate
        : "",
  };

  if (
    item.id !== undefined &&
    item.id !== null &&
    Number.isFinite(Number(item.id))
  ) {
    certification.id = Number(item.id);
  }

  if (
    item._id &&
    /^[a-fA-F0-9]{24}$/.test(String(item._id))
  ) {
    certification._id = String(item._id);
  }

  return certification;
});

      formDataToSend.append(
        "certifications",
        JSON.stringify(
          certificationsForBackend
        )
      );

      const certificateFileMap = [];

      certifications.forEach((item) => {
        if (
          item.certificateFile instanceof
          File
        ) {
          const fileIndex =
            certificateFileMap.length;

          formDataToSend.append(
            "certificateFiles",
            item.certificateFile
          );

          certificateFileMap.push({
            id: item.id,
            mongoId: item._id || "",
            fileIndex,
          });
        }
      });

      formDataToSend.append(
        "certificateFileMap",
        JSON.stringify(
          certificateFileMap
        )
      );

      /* -----------------------------------------------
         ACHIEVEMENTS
      ------------------------------------------------ */

     const achievementsForBackend = achievements.map((item) => {
  const achievement = {
    title: item.title || "",
    year: item.year || "",
    proof:
      typeof item.proof === "string" &&
      !item.proof.startsWith("blob:")
        ? item.proof
        : "",
  };

  if (
    item.id !== undefined &&
    item.id !== null &&
    Number.isFinite(Number(item.id))
  ) {
    achievement.id = Number(item.id);
  }

  if (
    item._id &&
    /^[a-fA-F0-9]{24}$/.test(String(item._id))
  ) {
    achievement._id = String(item._id);
  }

  return achievement;
});

      formDataToSend.append(
        "achievements",
        JSON.stringify(
          achievementsForBackend
        )
      );

      const achievementProofMap = [];

      achievements.forEach(
        (item) => {
          if (
            item.proofFile instanceof File
          ) {
            const fileIndex =
              achievementProofMap.length;

            formDataToSend.append(
              "achievementProofs",
              item.proofFile
            );

            achievementProofMap.push({
              id: item.id,
              mongoId: item._id || "",
              fileIndex,
            });
          }
        }
      );

      formDataToSend.append(
        "achievementProofMap",
        JSON.stringify(
          achievementProofMap
        )
      );

      /* -----------------------------------------------
         PHOTO
      ------------------------------------------------ */

      if (
        profilePhotoFile instanceof File
      ) {
        formDataToSend.append(
          "profilePhoto",
          profilePhotoFile
        );
      }

      /* -----------------------------------------------
         RESUME
      ------------------------------------------------ */

      if (resume instanceof File) {
        formDataToSend.append(
          "resume",
          resume
        );
      }

      /* -----------------------------------------------
         REQUEST
      ------------------------------------------------ */

      const response = await fetch(
        `${API}/api/student/profile`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formDataToSend,
        }
      );

      const data =
        await response.json();

      if (!data.success) {
        alert(
          data.message ||
            "Failed to update profile"
        );
        return;
      }

      const p = data.profile;

      setProfile(p);
      setFormData(p);

      setSkills(
        Array.isArray(p.skills)
          ? p.skills
          : []
      );

      setLanguages(
        Array.isArray(p.languages)
          ? p.languages
          : []
      );

      setProjects(
        formatProjects(p.projects)
      );

      setCertifications(
        formatCertifications(
          p.certifications
        )
      );

      setAchievements(
        formatAchievements(
          p.achievements
        )
      );

      if (p.photo) {
        setProfilePhoto(p.photo);
      }

      if (p.resume) {
        setResume(p.resume);
      }

      setProfilePhotoFile(null);

      setIsEditing(false);

      alert(
        "Profile updated successfully!"
      );
    } catch (error) {
      console.error(
        "Save profile error:",
        error
      );

      alert(
        "Server error while saving profile"
      );
    }
  };

  /* =====================================================
     PROFILE PHOTO
  ===================================================== */

  const handlePhotoChange = (e) => {
    const file =
      e.target.files[0];

    if (!file) return;

    setProfilePhotoFile(file);

    setProfilePhoto(
      URL.createObjectURL(file)
    );
  };

  /* =====================================================
     SKILLS
  ===================================================== */
{/*
  const addSkill = () => {
    const value =
      newSkill.trim();

    if (
      value &&
      !skills.includes(value)
    ) {
      setSkills([
        ...skills,
        value,
      ]);

      setNewSkill("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(
      skills.filter(
        (item) => item !== skill
      )
    );
  };*/}

  const addSkill = async () => {
  const value = newSkill.trim();

  if (!value || skills.includes(value)) return;

  const updatedSkills = [...skills, value];

  setSkills(updatedSkills);
  setNewSkill("");

  try {
    const token = localStorage.getItem("token");

    const formDataToSend = new FormData();

    formDataToSend.append(
      "skills",
      JSON.stringify(updatedSkills)
    );

    formDataToSend.append(
      "languages",
      JSON.stringify(languages)
    );

    const response = await fetch(
      `${API}/api/student/profile`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to save skill"
      );
    }

    // IMPORTANT: update profile with MongoDB response
    if (data.profile) {
      setProfile(data.profile);
      setFormData(data.profile);

      setSkills(
        Array.isArray(data.profile.skills)
          ? data.profile.skills
          : []
      );

      setLanguages(
        Array.isArray(data.profile.languages)
          ? data.profile.languages
          : []
      );
    }

  } catch (error) {
    console.error("Skill save error:", error);
  }
};

const removeSkill = async (skill) => {
  const updatedSkills = skills.filter(
    (item) => item !== skill
  );

  setSkills(updatedSkills);

  try {
    const token = localStorage.getItem("token");

    const formDataToSend = new FormData();

    formDataToSend.append(
      "skills",
      JSON.stringify(updatedSkills)
    );

    formDataToSend.append(
      "languages",
      JSON.stringify(languages)
    );

    const response = await fetch(
      `${API}/api/student/profile`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to remove skill"
      );
    }

    if (data.profile) {
      setProfile(data.profile);
      setFormData(data.profile);

      setSkills(
        Array.isArray(data.profile.skills)
          ? data.profile.skills
          : []
      );

      setLanguages(
        Array.isArray(data.profile.languages)
          ? data.profile.languages
          : []
      );
    }

  } catch (error) {
    console.error("Skill remove error:", error);
  }
};

  /* =====================================================
     LANGUAGES
  ===================================================== */
{/*
  const addLanguage = () => {
    const value =
      newLanguage.trim();

    if (
      value &&
      !languages.includes(value)
    ) {
      setLanguages([
        ...languages,
        value,
      ]);

      setNewLanguage("");
    }
  };

  const removeLanguage = (
    language
  ) => {
    setLanguages(
      languages.filter(
        (item) =>
          item !== language
      )
    );
  };
  */}
const addLanguage = async () => {
  const value = newLanguage.trim();

  if (!value || languages.includes(value)) return;

  const updatedLanguages = [...languages, value];

  setLanguages(updatedLanguages);
  setNewLanguage("");

  try {
    const token = localStorage.getItem("token");

    const formDataToSend = new FormData();

    formDataToSend.append(
      "skills",
      JSON.stringify(skills)
    );

    formDataToSend.append(
      "languages",
      JSON.stringify(updatedLanguages)
    );

    const response = await fetch(
      `${API}/api/student/profile`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to save language"
      );
    }

    if (data.profile) {
      setProfile(data.profile);
      setFormData(data.profile);

      setSkills(
        Array.isArray(data.profile.skills)
          ? data.profile.skills
          : []
      );

      setLanguages(
        Array.isArray(data.profile.languages)
          ? data.profile.languages
          : []
      );
    }

  } catch (error) {
    console.error("Language save error:", error);
  }
};

const removeLanguage = async (language) => {
  const updatedLanguages = languages.filter(
    (item) => item !== language
  );

  setLanguages(updatedLanguages);

  try {
    const token = localStorage.getItem("token");

    const formDataToSend = new FormData();

    formDataToSend.append(
      "skills",
      JSON.stringify(skills)
    );

    formDataToSend.append(
      "languages",
      JSON.stringify(updatedLanguages)
    );

    const response = await fetch(
      `${API}/api/student/profile`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formDataToSend,
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to remove language"
      );
    }

    if (data.profile) {
      setProfile(data.profile);
      setFormData(data.profile);

      setSkills(
        Array.isArray(data.profile.skills)
          ? data.profile.skills
          : []
      );

      setLanguages(
        Array.isArray(data.profile.languages)
          ? data.profile.languages
          : []
      );
    }

  } catch (error) {
    console.error("Language remove error:", error);
  }
};
  /* =====================================================
     ADD PROJECT
  ===================================================== */

  const addProject = async () => {
    if (
      newProject.title.trim() === ""
    ) {
      alert(
        "Please enter project title."
      );
      return;
    }

    const project = {
      id: Date.now(),
      title:
        newProject.title.trim(),
      description:
        newProject.description.trim(),
      technologies:
        newProject.technologies
          .split(",")
          .map((item) =>
            item.trim()
          )
          .filter(
            (item) =>
              item !== ""
          ),
      github:
        newProject.github || "",
      screenshot:
        newProject.screenshot
          ? URL.createObjectURL(
              newProject.screenshot
            )
          : "",
      screenshotFile:
        newProject.screenshot ||
        null,
    };

    const updatedProjects = [
      ...projects,
      project,
    ];

    setProjects(
      updatedProjects
    );

    setNewProject({
      title: "",
      description: "",
      technologies: "",
      github: "",
      screenshot: null,
    });

    await saveProfileData({
      updatedProjects,
      updatedCertifications:
        certifications,
      updatedAchievements:
        achievements,
    });
  };

  /* =====================================================
     DELETE PROJECT
  ===================================================== */

  const removeProject = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this project?"
      );

    if (!confirmed) return;

    const updatedProjects =
      projects.filter(
        (project) =>
          project.id !== id &&
          project._id !== id
      );

    setProjects(
      updatedProjects
    );

    await saveProfileData({
      updatedProjects,
      updatedCertifications:
        certifications,
      updatedAchievements:
        achievements,
    });
  };

  /* =====================================================
     ADD CERTIFICATION
  ===================================================== */

  const addCertification = async () => {
    if (
      newCertification.name.trim() ===
      ""
    ) {
      alert(
        "Please enter certificate name."
      );
      return;
    }

    const certification = {
      id: Date.now(),
      name:
        newCertification.name.trim(),
      organization:
        newCertification.organization.trim(),
      certificate:
        newCertification.certificate
          ? URL.createObjectURL(
              newCertification.certificate
            )
          : "",
      certificateFile:
        newCertification.certificate ||
        null,
    };

    const updatedCertifications =
      [
        ...certifications,
        certification,
      ];

    setCertifications(
      updatedCertifications
    );

    setNewCertification({
      name: "",
      organization: "",
      certificate: null,
    });

    await saveProfileData({
      updatedProjects: projects,
      updatedCertifications,
      updatedAchievements:
        achievements,
    });
  };

  /* =====================================================
     DELETE CERTIFICATION
  ===================================================== */

  const removeCertification = async (
    id
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this certificate?"
      );

    if (!confirmed) return;

    const updatedCertifications =
      certifications.filter(
        (item) =>
          item.id !== id &&
          item._id !== id
      );

    setCertifications(
      updatedCertifications
    );

    await saveProfileData({
      updatedProjects: projects,
      updatedCertifications,
      updatedAchievements:
        achievements,
    });
  };

  /* =====================================================
     ADD ACHIEVEMENT
  ===================================================== */

  const addAchievement = async () => {
    if (
      newAchievement.title.trim() ===
      ""
    ) {
      alert(
        "Please enter achievement."
      );
      return;
    }

    const achievement = {
      id: Date.now(),
      title:
        newAchievement.title.trim(),
      year:
        newAchievement.year.trim(),
      proof:
        newAchievement.proof
          ? URL.createObjectURL(
              newAchievement.proof
            )
          : "",
      proofFile:
        newAchievement.proof ||
        null,
    };

    const updatedAchievements =
      [
        ...achievements,
        achievement,
      ];

    setAchievements(
      updatedAchievements
    );

    setNewAchievement({
      title: "",
      year: "",
      proof: null,
    });

    await saveProfileData({
      updatedProjects: projects,
      updatedCertifications:
        certifications,
      updatedAchievements,
    });
  };

  /* =====================================================
     DELETE ACHIEVEMENT
  ===================================================== */

  const removeAchievement = async (
    id
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this achievement?"
      );

    if (!confirmed) return;

    const updatedAchievements =
      achievements.filter(
        (item) =>
          item.id !== id &&
          item._id !== id
      );

    setAchievements(
      updatedAchievements
    );

    await saveProfileData({
      updatedProjects: projects,
      updatedCertifications:
        certifications,
      updatedAchievements,
    });
  };

  /* =====================================================
     RESUME
  ===================================================== */
const handleResumeChange = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  try {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("resume", file);

    const response = await fetch(
      `${API}/api/student/profile`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );

    const data = await response.json();

    console.log("Resume upload response:", data);

    if (!response.ok || !data.success) {
      alert(data.message || "Resume upload failed");
      return;
    }

    if (data.profile?.resume) {
      setResume(data.profile.resume);

      setProfile((prev) => ({
        ...prev,
        resume: data.profile.resume,
      }));

      setFormData((prev) => ({
        ...prev,
        resume: data.profile.resume,
      }));
    }

    alert("Resume uploaded successfully!");
  } catch (error) {
    console.error("Resume upload error:", error);
    alert("Unable to upload resume");
  }
};
  /* =====================================================
     PROFILE COMPLETION
  ===================================================== */

  const calculateCompletion = () => {
    let completed = 0;

    const total = 12;

    if (profilePhoto) completed++;
    if (profile.name) completed++;
    if (profile.email) completed++;
    if (profile.phone) completed++;
    if (profile.college) completed++;
    if (profile.degree) completed++;
    if (profile.branch) completed++;
    if (profile.graduationYear)
      completed++;
    if (profile.cgpa) completed++;
    if (skills.length > 0)
      completed++;
    if (projects.length > 0)
      completed++;
    if (resume) completed++;

    return Math.round(
      (completed / total) * 100
    );
  };

  const completion =
    calculateCompletion();

  return (
    <div className="student-profile-page">

      {/* =================================================
          PROFILE HEADER
      ================================================= */}

      <section className="student-profile-header">

        <div className="profile-main-info">

          <div className="profile-photo-container">

            {profilePhoto ? (
              <img
                src={getFileUrl(
                  profilePhoto
                )}
                alt="Profile"
                className="profile-photo"
              />
            ) : (
              <div className="profile-photo-placeholder">
                {profile.name
                  ? profile.name.charAt(
                      0
                    )
                  : "S"}
              </div>
            )}

            <label
              htmlFor="profilePhoto"
              className="photo-upload-button"
            >
              📷
            </label>

            <input
              id="profilePhoto"
              type="file"
              accept="image/*"
              onChange={
                handlePhotoChange
              }
              hidden
            />

          </div>

          <div className="profile-title">

            <h1>
              {profile.name}
            </h1>

            <p>
              {profile.degree}{" "}
              {profile.branch} Student
            </p>

            <p>
              📍{" "}
              {
                profile.preferredLocation
              }
            </p>

            <div className="profile-links">

              <a
                href={
                  profile.github
                }
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              <a
                href={
                  profile.linkedin
                }
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

            </div>

          </div>

        </div>

        <button
          className="edit-profile-button"
          onClick={handleEdit}
        >
          ✏️ Edit Profile
        </button>

      </section>

      {/* =================================================
          PROFILE STATS
      ================================================= */}

      <section className="profile-stat-grid">

        <div className="profile-stat-card">
          <strong>
            {skills.length}
          </strong>
          <span>Skills</span>
        </div>

        <div className="profile-stat-card">
          <strong>
            {projects.length}
          </strong>
          <span>Projects</span>
        </div>

        <div className="profile-stat-card">
          <strong>
            {certifications.length}
          </strong>
          <span>
            Certificates
          </span>
        </div>

        <div className="profile-stat-card">
          <strong>
            {achievements.length}
          </strong>
          <span>
            Achievements
          </span>
        </div>

      </section>

      {/* =================================================
          AUTO SAVE STATUS
      ================================================= */}

      {isAutoSaving && (
        <div
          style={{
            textAlign: "center",
            margin: "10px 0",
            color: "#2563eb",
            fontWeight: "600",
          }}
        >
          Saving changes...
        </div>
      )}

      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <div className="profile-layout">

        <main>

          {/* ABOUT */}

          <section className="profile-section">

            <h2>
              About Me
            </h2>

            <p>
              {profile.about}
            </p>

          </section>

          {/* PERSONAL INFORMATION */}

          <section className="profile-section">

            <h2>
              Personal Information
            </h2>

            <div className="personal-info-grid">

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Full Name
                </span>
                <strong>
                  {profile.name}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Email Address
                </span>
                <strong>
                  {profile.email}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Phone Number
                </span>
                <strong>
                  {profile.phone}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  College
                </span>
                <strong>
                  {profile.college}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Degree
                </span>
                <strong>
                  {profile.degree}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Branch
                </span>
                <strong>
                  {profile.branch}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  Graduation Year
                </span>
                <strong>
                  {profile.graduationYear}
                </strong>
              </div>

              <div className="personal-info-card">
                <span className="personal-info-label">
                  CGPA
                </span>
                <strong>
                  {profile.cgpa}
                </strong>
              </div>

            </div>

          </section>

          {/* EDUCATION */}

          <section className="profile-section">

            <h2>
              Education
            </h2>

            <div className="education-card">

              <div className="education-icon">
                🎓
              </div>

              <div>

                <h3>
                  {profile.degree}{" "}
                  {profile.branch}
                </h3>

                <p>
                  {profile.college}
                </p>

                <div className="education-details">

                  <span>
                    Graduation:{" "}
                    {
                      profile.graduationYear
                    }
                  </span>

                  <span>
                    CGPA:{" "}
                    {profile.cgpa}
                  </span>

                </div>

              </div>

            </div>

          </section>

          {/* SKILLS */}

          <section className="profile-section">

            <div className="section-heading">

              <h2>
                Skills
              </h2>

              <span>
                {skills.length} Skills
              </span>

            </div>

            <div className="profile-tags">

              {skills.map(
                (skill) => (
                  <div
                    className="profile-tag"
                    key={skill}
                  >
                    {skill}

                    <button
                      type="button"
                      onClick={() =>
                        removeSkill(
                          skill
                        )
                      }
                    >
                      ×
                    </button>
                  </div>
                )
              )}

            </div>

            <div className="add-item-box">

              <input
                type="text"
                placeholder="Add a skill"
                value={newSkill}
                onChange={(e) =>
                  setNewSkill(
                    e.target.value
                  )
                }
              />

              <button
  type="button"
  className="resume-upload-button"
  onClick={addSkill}
>
  + Add Skill
</button>

            </div>

          </section>

          {/* LANGUAGES */}

          <section className="profile-section">

            <h2>
              Programming Languages
            </h2>

            <div className="profile-tags">

              {languages.map(
                (language) => (
                  <div
                    className="profile-tag language-tag"
                    key={language}
                  >
                    {language}

                    <button
                      type="button"
                      onClick={() =>
                        removeLanguage(
                          language
                        )
                      }
                    >
                      ×
                    </button>
                  </div>
                )
              )}

            </div>

            <div className="add-item-box">

              <input
                type="text"
                placeholder="Add programming language"
                value={
                  newLanguage
                }
                onChange={(e) =>
                  setNewLanguage(
                    e.target.value
                  )
                }
              />
<button
  type="button"
  className="resume-upload-button"
  onClick={addLanguage}
>
  + Add
</button>

            </div>

          </section>

          {/* =================================================
              PROJECTS
          ================================================= */}

          <section className="profile-section">

            <div className="section-heading">

              <h2>
                Projects
              </h2>

              <span>
                {projects.length} Projects
              </span>

            </div>

            {projects.map(
              (project) => (
                <div
                  className="project-card"
                  key={
                    project._id ||
                    project.id
                  }
                >

                  <div className="project-header">

                    <div>

                      <h3>
                        {project.title}
                      </h3>

                    </div>

                    <button
                      type="button"
                      className="delete-item"
                      onClick={() =>
                        removeProject(
                          project.id ||
                            project._id
                        )
                      }
                    >
                      🗑
                    </button>

                  </div>

                  <p>
                    {
                      project.description
                    }
                  </p>

                  <div className="profile-tags">

                    {(
                      project.technologies ||
                      []
                    ).map(
                      (technology) => (
                        <span
                          className="profile-tag"
                          key={
                            technology
                          }
                        >
                          {technology}
                        </span>
                      )
                    )}

                  </div>

       <div className="project-links">

  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="project-link-card github-link"
    >
      <div className="project-link-icon">
        🔗
      </div>

      <div className="project-link-content">
        <h4>GitHub Project</h4>
        <span>{project.github}</span>
      </div>

      <span className="project-link-arrow">
        ↗
      </span>
    </a>
  )}

  {project.screenshot && (
    <a
      href={getFileUrl(project.screenshot)}
      target="_blank"
      rel="noreferrer"
      className="project-link-card screenshot-link"
    >
      <div className="project-link-icon">
        📸
      </div>

      <div className="project-link-content">
        <h4>View Project Screenshot</h4>

        <span>
          {getFileUrl(project.screenshot)}
        </span>
      </div>

      <span className="project-link-arrow">
        ↗
      </span>
    </a>
  )}

</div>         </div>
              )
            )}

            <div className="add-form">

              <h3>
                Add New Project
              </h3>

              <input
                type="text"
                placeholder="Project title"
                value={
                  newProject.title
                }
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    title:
                      e.target.value,
                  })
                }
              />

              <textarea
                placeholder="Project description"
                value={
                  newProject.description
                }
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    description:
                      e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Technologies (Java, React, MongoDB)"
                value={
                  newProject.technologies
                }
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    technologies:
                      e.target.value,
                  })
                }
              />

              <input
                type="url"
                placeholder="GitHub Project URL"
                value={
                  newProject.github
                }
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    github:
                      e.target.value,
                  })
                }
              />

              <label>
                Project Screenshot
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg,.png"
                onChange={(e) =>
                  setNewProject({
                    ...newProject,
                    screenshot:
                      e.target.files[0] ||
                      null,
                  })
                }
              />

             <button
  type="button"
  className="resume-upload-button"
  onClick={addProject}
>
  + Add Project
</button>
            </div>

          </section>

          {/* =================================================
              CERTIFICATIONS
          ================================================= */}

          <section className="profile-section">

            <div className="section-heading">

              <h2>
                Certifications
              </h2>

              <span>
                {certifications.length}
              </span>

            </div>
{certifications.map((certificate) => (
  <div
    className="certificate-card"
    key={certificate._id || certificate.id}
  >
    <div className="certificate-header">
      <div>
        <h3>{certificate.name}</h3>
        <p>{certificate.organization}</p>
      </div>

      <button
        type="button"
        className="delete-item"
        onClick={() =>
          removeCertification(
            certificate.id || certificate._id
          )
        }
      >
        🗑
      </button>
    </div>

    {certificate.certificate && (
      <a
        href={getFileUrl(certificate.certificate)}
        target="_blank"
        rel="noreferrer"
        className="document-link-card"
      >
        <div className="document-link-icon">
          📄
        </div>

        <div className="document-link-content">
          <h4>View Certificate</h4>

          <span>
            {getFileUrl(certificate.certificate)}
          </span>
        </div>

        <span className="document-link-arrow">
          ↗
        </span>
      </a>
    )}
  </div>
))}

            <div className="add-form">

              <h3>
                Add Certification
              </h3>

              <input
                type="text"
                placeholder="Certificate name"
                value={
                  newCertification.name
                }
                onChange={(e) =>
                  setNewCertification({
                    ...newCertification,
                    name:
                      e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Issuing organization"
                value={
                  newCertification.organization
                }
                onChange={(e) =>
                  setNewCertification({
                    ...newCertification,
                    organization:
                      e.target.value,
                  })
                }
              />

              <label>
                Certificate File
              </label>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setNewCertification({
                    ...newCertification,
                    certificate:
                      e.target.files[0] ||
                      null,
                  })
                }
              />

              <button
  type="button"
  className="resume-upload-button"
  onClick={addCertification}
>
  + Add Certification
</button>

            </div>

          </section>

          {/* =================================================
              ACHIEVEMENTS
          ================================================= */}

          <section className="profile-section">

            <div className="section-heading">

              <h2>
                Achievements
              </h2>

              <span>
                {achievements.length}
              </span>

            </div>

          {achievements.map((achievement) => (
  <div
    className="achievement-card"
    key={achievement._id || achievement.id}
  >
    <div className="achievement-header">
      <div>
        <h3>{achievement.title}</h3>
        <p>{achievement.year}</p>
      </div>

      <button
        type="button"
        className="delete-item"
        onClick={() =>
          removeAchievement(
            achievement.id || achievement._id
          )
        }
      >
        🗑
      </button>
    </div>

    {achievement.proof && (
      <a
        href={getFileUrl(achievement.proof)}
        target="_blank"
        rel="noreferrer"
        className="document-link-card"
      >
        <div className="document-link-icon">
          📄
        </div>

        <div className="document-link-content">
          <h4>View Achievement Proof</h4>

          <span>
            {getFileUrl(achievement.proof)}
          </span>
        </div>

        <span className="document-link-arrow">
          ↗
        </span>
      </a>
    )}
  </div>
))}

            <div className="add-form">

              <h3>
                Add Achievement
              </h3>

              <input
                type="text"
                placeholder="Achievement"
                value={
                  newAchievement.title
                }
                onChange={(e) =>
                  setNewAchievement({
                    ...newAchievement,
                    title:
                      e.target.value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Year"
                value={
                  newAchievement.year
                }
                onChange={(e) =>
                  setNewAchievement({
                    ...newAchievement,
                    year:
                      e.target.value,
                  })
                }
              />

              <label>
                Achievement Proof
              </label>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) =>
                  setNewAchievement({
                    ...newAchievement,
                    proof:
                      e.target.files[0] ||
                      null,
                  })
                }
              />

              <button
  type="button"
  className="resume-upload-button"
  onClick={addAchievement}
>
  + Add Achievement
</button>

            </div>

          </section>

          {/* =================================================
              RESUME
          ================================================= */}

<section className="profile-section">
  <h2>Resume</h2>

  <div className="resume-box">
    <div className="resume-icon">
      📄
    </div>

    <div>
      <h3>
        {resume
          ? typeof resume === "string"
            ? "Resume uploaded"
            : resume.name
          : "No resume uploaded"}
      </h3>

      <p>
        Upload your latest resume for job applications.
      </p>

      {resume && (
  <a
  href={getFileUrl(resume)}
  target="_blank"
  rel="noreferrer"
>
  📄 View Resume
</a>
      )}
    </div>

    <label
      htmlFor="resumeUpload"
      className="resume-upload-button"
    >
      {resume ? "Replace Resume" : "Upload Resume"}
    </label>

    <input
      id="resumeUpload"
      type="file"
      accept=".pdf,.doc,.docx"
      onChange={handleResumeChange}
      hidden
    />
  </div>
</section>

        </main>
</div>

        

      {/* =================================================
          EDIT PROFILE MODAL
      ================================================= */}

      {isEditing && (
        <div className="profile-modal-overlay">

          <div className="edit-profile-modal">

            <button
              type="button"
              className="close-profile-modal"
              onClick={
                handleCancel
              }
            >
              ×
            </button>

            <h2>
              Edit Profile
            </h2>

            <p>
              Update your personal
              information.
            </p>

            <form
              onSubmit={handleSave}
            >

              <div className="edit-form-grid">

                <div>
                  <label>
                    Name
                  </label>

                  <input
                    name="name"
                    value={
                      formData.name
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={
                      formData.email
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Phone
                  </label>

                  <input
                    name="phone"
                    value={
                      formData.phone
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    College
                  </label>

                  <input
                    name="college"
                    value={
                      formData.college
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Degree
                  </label>

                  <input
                    name="degree"
                    value={
                      formData.degree
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Branch
                  </label>

                  <input
                    name="branch"
                    value={
                      formData.branch
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Graduation Year
                  </label>

                  <input
                    name="graduationYear"
                    value={
                      formData.graduationYear
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    CGPA
                  </label>

                  <input
                    name="cgpa"
                    value={
                      formData.cgpa
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className="full-edit-field">

                  <label>
                    About Me
                  </label>

                  <textarea
                    name="about"
                    value={
                      formData.about
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>
{/*
                <div>
                  <label>
                    Preferred Job Role
                  </label>

                  <input
                    name="preferredRole"
                    value={
                      formData.preferredRole
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>
                  <label>
                    Preferred Location
                  </label>

                  <input
                    name="preferredLocation"
                    value={
                      formData.preferredLocation
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div>

                  <label>
                    Work Mode
                  </label>

                  <select
                    name="workMode"
                    value={
                      formData.workMode
                    }
                    onChange={
                      handleChange
                    }
                  >

                    <option>
                      Remote
                    </option>

                    <option>
                      Hybrid
                    </option>

                    <option>
                      On-site
                    </option>

                  </select>

                </div>

                <div>

                  <label>
                    GitHub
                  </label>

                  <input
                    name="github"
                    value={
                      formData.github
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

                <div>

                  <label>
                    LinkedIn
                  </label>

                  <input
                    name="linkedin"
                    value={
                      formData.linkedin
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

              </div>
*/}
              <div
  className="edit-modal-buttons"
  style={{
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: "12px",
    width: "100%",
  }}
>
  <button
    type="button"
    className="cancel-edit-button"
    onClick={handleCancel}
  >
    Cancel
  </button>

  <button
    type="submit"
    className="save-profile-button"
  >
    Save Changes
  </button>
</div>
                   </div>
        </form>
      </div>
    </div>
  )}

    </div>
  );
}

export default Profile;