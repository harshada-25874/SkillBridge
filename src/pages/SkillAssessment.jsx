import React, { useEffect, useState } from "react";
import "./SkillAssessment.css";

const SkillAssessment = () => {
  const [selectedSkill, setSelectedSkill] = useState("");
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] =
    useState([]);
  const [timeLeft, setTimeLeft] = useState(600);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  // =========================
  // START ASSESSMENT
  // =========================
  const startTest = async () => {
    if (!selectedSkill) {
      alert("Please select a skill first.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const response = await fetch(
        `http://localhost:5000/api/assessments/questions/${encodeURIComponent(
          selectedSkill
        )}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

if (response.status === 403 && data.disabled) {
  alert(
    data.message ||
      "This assessment is currently disabled by the admin."
  );
  return;
}

if (!response.ok || !data.success) {
  alert(
    data.message ||
      "Unable to load assessment questions."
  );
  return;
}

if (!data.questions || data.questions.length === 0) {
        alert(
          "Questions are not available for this skill."
        );
        return;
      }

      const shuffledQuestions = shuffleArray(
        data.questions
      )
        .slice(0, 10)
        .map((question) => ({
          ...question,
          options: shuffleArray(question.options),
        }));

      const endTime = Date.now() + 600 * 1000;

      localStorage.setItem(
        "activeAssessment",
        JSON.stringify({
          skill: selectedSkill,
          questions: shuffledQuestions,
          answers: {},
          endTime,
        })
      );

      setQuestions(shuffledQuestions);
      setAnswers({});
      setScore(0);
      setIncorrectQuestions([]);
      setTimeLeft(600);
      setStarted(true);
      setSubmitted(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error(
        "Start assessment error:",
        error
      );

      alert(
        "Server error while loading assessment."
      );
    }
  };

  // =========================
  // HANDLE ANSWER
  // =========================
  const handleAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // =========================
  // SUBMIT ASSESSMENT
  // =========================
  const submitTest = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const submittedAnswers = questions.map(
        (question) => ({
          questionId: question.id,
          answer: answers[question.id] || "",
        })
      );

      const response = await fetch(
        "http://localhost:5000/api/assessments/submit",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            skill: selectedSkill,
            answers: submittedAnswers,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        alert(
          data.message ||
            "Failed to submit assessment."
        );
        return;
      }

      setScore(data.score);

      setIncorrectQuestions(
        data.incorrectQuestions || []
      );

      localStorage.removeItem("activeAssessment");

      setSubmitted(true);
      setStarted(false);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error(
        "Submit assessment error:",
        error
      );

      alert(
        "Server error while submitting assessment."
      );
    }
  };

  // =========================
  // TAKE ANOTHER TEST
  // =========================
  const takeAnotherTest = () => {
    setSelectedSkill("");
    setQuestions([]);
    setAnswers({});
    setScore(0);
    setIncorrectQuestions([]);
    setStarted(false);
    setSubmitted(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // RESTORE ACTIVE TEST
  // =========================
  useEffect(() => {
    const savedSession =
      localStorage.getItem("activeAssessment");

    if (!savedSession) return;

    try {
      const session = JSON.parse(savedSession);

      const remainingTime = Math.ceil(
        (session.endTime - Date.now()) / 1000
      );

      if (remainingTime <= 0) {
        localStorage.removeItem(
          "activeAssessment"
        );
        return;
      }

      setSelectedSkill(session.skill);
      setQuestions(session.questions || []);
      setAnswers(session.answers || {});
      setTimeLeft(remainingTime);
      setStarted(true);
      setSubmitted(false);
    } catch (error) {
      console.error(
        "Assessment restore error:",
        error
      );

      localStorage.removeItem(
        "activeAssessment"
      );
    }
  }, []);

  // =========================
  // TIMER
  // =========================
  useEffect(() => {
    if (!started || submitted) return;

    if (timeLeft <= 0) {
      submitTest();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  const skillIcons = {
    JavaScript:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",

    Java:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",

    Python:
      "https://cdn.simpleicons.org/python",

    HTML:
      "https://cdn.simpleicons.org/html5",

    CSS:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",

    React:
      "https://cdn.simpleicons.org/react",

    SQL:
      "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",

    MongoDB:
      "https://cdn.simpleicons.org/mongodb",

    "C++":
      "https://cdn.simpleicons.org/cplusplus",

    "Data Structures": "🌳",
  };

  return (
    <div className="skill-assessment-page">

      {/* =========================
          SELECTION PAGE
      ========================= */}

      {!started && !submitted && (
        <div className="assessment-layout">

          {/* LEFT SIDE */}

          <div className="assessment-main">

            {/* HERO */}

            <div className="assessment-hero">

              <div className="assessment-hero-image">

                <div className="laptop-icon">
                  &lt;/&gt;
                </div>

                <div className="hero-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>

              <div className="assessment-hero-content">

                <h1>Skill Assessment</h1>

                <p>
                  Test your knowledge, improve your skills and
                  <br />
                  build a stronger future.
                </p>

              </div>

            </div>

            {/* TECHNOLOGY SECTION */}

            <section className="choose-skill-section">

              <h2>Choose a Technology</h2>

              <p className="section-description">
                Select a skill from the list below to start your assessment.
                Each test contains multiple choice questions with a time limit.
              </p>

              <div className="skill-grid">

  {[
    "JavaScript",
    "Java",
    "Python",
    "HTML",
    "CSS",
    "React",
    "SQL",
    "MongoDB",
    "C++",
    "Data Structures",
  ].map((skill, index) => (

                    <div
                      key={skill}
                      className={`skill-card skill-card-${index} ${
                        selectedSkill === skill
                          ? "skill-card-selected"
                          : ""
                      }`}
                      onClick={() =>
                        setSelectedSkill(skill)
                      }
                    >

                      <div className="skill-icon">

                        {skillIcons[skill].startsWith(
                          "http"
                        ) ? (
                          <img
                            src={skillIcons[skill]}
                            alt={skill}
                            className="technology-icon"
                          />
                        ) : (
                          skillIcons[skill]
                        )}

                      </div>

                      <h3>{skill}</h3>

                      <p>10 Questions</p>

                      <button
                        className="skill-arrow"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSkill(skill);
                        }}
                      >
                        →
                      </button>

                    </div>

                  )
                )}

              </div>

              {selectedSkill && (
                <div className="selected-skill-box">

                  <div>
                    <span>
                      Selected Technology
                    </span>

                    <strong>
                      {selectedSkill}
                    </strong>
                  </div>

                  <button
                    className="start-assessment-btn"
                    onClick={startTest}
                  >
                    Start Assessment →
                  </button>

                </div>
              )}

            </section>

          </div>

          {/* RIGHT SIDEBAR */}

          <aside className="assessment-sidebar">

            {/* GOAL CARD */}

            <div className="goal-card">

              <div className="goal-icon">
                🎯
              </div>

              <h2>Your Goals Matter</h2>

              <p>
                Take assessments, track your progress
                and unlock new opportunities.
              </p>

              <button
                onClick={() => {
                  if (!selectedSkill) {
                    alert(
                      "Please select a technology first."
                    );
                    return;
                  }

                  startTest();
                }}
              >
                Start Assessment →
              </button>

            </div>

            {/* WHY CARD */}

            <div className="why-card">

              <h2>
                Why Take Skill Assessment?
              </h2>

              <div className="benefit-item">

                <div className="benefit-icon green">
                  📊
                </div>

                <div>

                  <h3>
                    Measure Your Skills
                  </h3>

                  <p>
                    Check your current knowledge level
                    in different technologies.
                  </p>

                </div>

              </div>

              <div className="benefit-item">

                <div className="benefit-icon purple">
                  📈
                </div>

                <div>

                  <h3>
                    Track Progress
                  </h3>

                  <p>
                    See your improvement over time
                    with detailed results.
                  </p>

                </div>

              </div>

              <div className="benefit-item">

                <div className="benefit-icon blue">
                  🏆
                </div>

                <div>

                  <h3>
                    Get Certified
                  </h3>

                  <p>
                    Earn certificates and showcase
                    your skills to employers.
                  </p>

                </div>

              </div>

              <div className="benefit-item">

                <div className="benefit-icon pink">
                  💼
                </div>

                <div>

                  <h3>
                    Boost Your Career
                  </h3>

                  <p>
                    Stand out with verified skills and
                    increase your job opportunities.
                  </p>

                </div>

              </div>

            </div>

          </aside>

        </div>
      )}

      {/* =========================
          TEST PAGE
      ========================= */}

      {started && !submitted && (

        <div className="assessment-test-page">

          <div className="test-header">

            <div>

              <span className="test-label">
                SKILL ASSESSMENT
              </span>

              <h1>
                {selectedSkill}
              </h1>

              <p>
                Answer the following questions carefully.
              </p>

            </div>

            <div className="question-count">

              <div>
                {questions.length} Questions
              </div>

              <div className="assessment-timer">

                ⏱️{" "}

                {Math.floor(timeLeft / 60)
                  .toString()
                  .padStart(2, "0")}

                :

                {(timeLeft % 60)
                  .toString()
                  .padStart(2, "0")}

              </div>

            </div>

          </div>

          <div className="questions-container">

            {questions.map(
              (question, index) => (

                <div
                  className="question-card"
                  key={question.id}
                >

                  <div className="question-number">
                    Question {index + 1}
                  </div>

                  <h2>
                    {question.question}
                  </h2>

                  <div className="options-container">

                    {question.options.map(
                      (option, optionIndex) => (

                        <label
                          key={optionIndex}
                          className={`option-item ${
                            answers[
                              question.id
                            ] === option
                              ? "selected-option"
                              : ""
                          }`}
                        >

                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={option}
                            checked={
                              answers[
                                question.id
                              ] === option
                            }
                            onChange={() =>
                              handleAnswer(
                                question.id,
                                option
                              )
                            }
                          />

                          <span>
                            {option}
                          </span>

                        </label>

                      )
                    )}

                  </div>

                </div>

              )
            )}

          </div>

          <div className="submit-section">

            <button
              className="submit-assessment-btn"
              onClick={submitTest}
            >
              Submit Assessment →
            </button>

          </div>

        </div>
      )}

      {/* =========================
          RESULT PAGE
      ========================= */}

      {submitted && (

        <div className="assessment-result-page">

          <div className="result-card">

            <div className="result-icon">
              🏆
            </div>

            <h1>
              Assessment Completed!
            </h1>

            <p className="result-skill">
              {selectedSkill}
            </p>

            <div className="score-circle">

              <strong>
                {score}
              </strong>

              <span>
                / {questions.length}
              </span>

            </div>

            <p className="result-message">
              Great job! Your assessment has been completed.
            </p>

            <br />

            <button
              className="take-again-btn"
              onClick={takeAnotherTest}
            >
              Take Another Test
            </button>

            <br />
            <br />

            <hr />

            {incorrectQuestions.length > 0 && (

              <div className="incorrect-answers-section">

                <h2 className="incorrect-title">
                  Incorrect Questions
                </h2>

                {incorrectQuestions.map(
                  (question, index) => (

                    <div
                      className="incorrect-question-card"
                      key={question.questionId}
                    >

                      <p className="incorrect-question">

                        <strong>
                          {index + 1}.{" "}
                          {question.question}
                        </strong>

                      </p>

                      <p className="your-answer">
                        Your Answer:{" "}
                        {question.yourAnswer ||
                          "Not Answered"}
                      </p>

                      <p className="correct-answer">
                        Correct Answer:{" "}
                        {question.correctAnswer}
                      </p>

                    </div>

                  )
                )}

              </div>

            )}

          </div>

        </div>
      )}

    </div>
  );
};

export default SkillAssessment;