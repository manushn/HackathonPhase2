import "./css/Dashboard.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// ─── Mascots ──────────────────────────────────────────────────────────────────

const MathsMascot = () => (
  <svg viewBox="0 0 90 90" className="mascot" xmlns="http://www.w3.org/2000/svg">
    <circle cx="45" cy="42" r="30" fill="#FDE68A" stroke="#FBBF24" strokeWidth="2.5"/>
    <text x="21" y="35" fontSize="13" fontWeight="900" fill="#1D4ED8">+</text>
    <text x="55" y="35" fontSize="13" fontWeight="900" fill="#DC2626">×</text>
    <text x="21" y="56" fontSize="13" fontWeight="900" fill="#7C3AED">÷</text>
    <text x="55" y="56" fontSize="13" fontWeight="900" fill="#065F46">−</text>
    <circle cx="36" cy="38" r="5.5" fill="white"/><circle cx="54" cy="38" r="5.5" fill="white"/>
    <circle cx="37" cy="39" r="3" fill="#1D2D3A"/><circle cx="55" cy="39" r="3" fill="#1D2D3A"/>
    <circle cx="38" cy="38" r="1" fill="white"/><circle cx="56" cy="38" r="1" fill="white"/>
    <path d="M34 54 Q45 64 56 54" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="30" cy="52" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.6"/>
    <ellipse cx="60" cy="52" rx="5" ry="3.5" fill="#FCA5A5" opacity="0.6"/>
    <rect x="38" y="12" width="14" height="10" rx="3" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5"/>
    <text x="41" y="21" fontSize="8" fontWeight="900" fill="#7C3AED">📐</text>
  </svg>
);

const ScienceMascot = () => (
  <svg viewBox="0 0 90 90" className="mascot" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="45" cy="48" rx="24" ry="28" fill="#A7F3D0" stroke="#10B981" strokeWidth="2.5"/>
    <rect x="38" y="14" width="14" height="20" rx="4" fill="#D1FAE5" stroke="#10B981" strokeWidth="2"/>
    <circle cx="50" cy="60" r="4" fill="#34D399" opacity="0.7"/>
    <circle cx="38" cy="55" r="3" fill="#6EE7B7" opacity="0.7"/>
    <circle cx="52" cy="70" r="2.5" fill="#10B981" opacity="0.6"/>
    <circle cx="36" cy="38" r="5.5" fill="white"/><circle cx="54" cy="38" r="5.5" fill="white"/>
    <circle cx="37" cy="39" r="3" fill="#065F46"/><circle cx="55" cy="39" r="3" fill="#065F46"/>
    <circle cx="38" cy="38" r="1" fill="white"/><circle cx="56" cy="38" r="1" fill="white"/>
    <path d="M36 52 Q45 62 54 52" stroke="#059669" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="30" cy="50" rx="5" ry="3.5" fill="#86EFAC" opacity="0.7"/>
    <ellipse cx="60" cy="50" rx="5" ry="3.5" fill="#86EFAC" opacity="0.7"/>
    <text x="27" y="28" fontSize="10">⚗️</text>
    <text x="55" y="30" fontSize="9">🔬</text>
  </svg>
);

const EnglishMascot = () => (
  <svg viewBox="0 0 90 90" className="mascot" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="45" cy="46" rx="28" ry="30" fill="#DDD6FE" stroke="#8B5CF6" strokeWidth="2.5"/>
    <rect x="30" y="56" width="30" height="18" rx="4" fill="#C4B5FD" stroke="#7C3AED" strokeWidth="1.5"/>
    <line x1="34" y1="62" x2="56" y2="62" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="34" y1="67" x2="50" y2="67" stroke="#7C3AED" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="36" cy="37" r="5.5" fill="white"/><circle cx="54" cy="37" r="5.5" fill="white"/>
    <circle cx="37" cy="38" r="3" fill="#4C1D95"/><circle cx="55" cy="38" r="3" fill="#4C1D95"/>
    <circle cx="38" cy="37" r="1" fill="white"/><circle cx="56" cy="37" r="1" fill="white"/>
    <path d="M35 51 Q45 61 55 51" stroke="#7C3AED" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="29" cy="49" rx="5" ry="3.5" fill="#F9A8D4" opacity="0.6"/>
    <ellipse cx="61" cy="49" rx="5" ry="3.5" fill="#F9A8D4" opacity="0.6"/>
    <text x="36" y="25" fontSize="13" fontWeight="900" fill="#7C3AED">A</text>
    <text x="47" y="27" fontSize="11" fontWeight="900" fill="#A78BFA">B</text>
    <text x="26" y="34" fontSize="9" fontWeight="900" fill="#C4B5FD">Z</text>
  </svg>
);

const TamilMascot = () => (
  <svg viewBox="0 0 90 90" className="mascot" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="45" cy="46" rx="28" ry="30" fill="#FED7AA" stroke="#F97316" strokeWidth="2.5"/>
    <ellipse cx="45" cy="30" rx="16" ry="10" fill="#FDBA74" stroke="#F97316" strokeWidth="1.5"/>
    <text x="34" y="34" fontSize="11" fontWeight="900" fill="#C2410C">அ</text>
    <text x="47" y="34" fontSize="9" fill="#9A3412">ஆ</text>
    <circle cx="36" cy="42" r="5.5" fill="white"/><circle cx="54" cy="42" r="5.5" fill="white"/>
    <circle cx="37" cy="43" r="3" fill="#7C2D12"/><circle cx="55" cy="43" r="3" fill="#7C2D12"/>
    <circle cx="38" cy="42" r="1" fill="white"/><circle cx="56" cy="42" r="1" fill="white"/>
    <path d="M35 57 Q45 67 55 57" stroke="#EA580C" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="29" cy="55" rx="5" ry="3.5" fill="#FBBF24" opacity="0.7"/>
    <ellipse cx="61" cy="55" rx="5" ry="3.5" fill="#FBBF24" opacity="0.7"/>
    <text x="24" y="74" fontSize="9" fill="#9A3412">க</text>
    <text x="56" y="72" fontSize="9" fill="#C2410C">ம</text>
  </svg>
);

const mascots = {
  maths: MathsMascot,
  science: ScienceMascot,
  english: EnglishMascot,
  tamil: TamilMascot,
};

// ─── Courses Data ─────────────────────────────────────────────────────────────

const courses = [
  { id: "maths",   name: "Maths",   icon: "📘", color: "blue"   },
  { id: "science", name: "Science", icon: "🔬", color: "green"  },
  { id: "english", name: "English", icon: "📖", color: "purple" },
  { id: "tamil",   name: "Tamil",   icon: "📝", color: "orange" },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

// 🔥 Level is based on SCORE (not completed count)
const getLevel = (score = 0) => {
  if (score < 100)  return { label: "Beginner",     emoji: "🌱", color: "#22C55E" };
  if (score < 200)  return { label: "Intermediate", emoji: "⚡", color: "#FBBF24" };
  return              { label: "Expert",        emoji: "🏆", color: "#EF4444" };
};

const getProgressPercent = (completed = 0) =>
  Math.min((completed / 30) * 100, 100);

// ─── Course Card ──────────────────────────────────────────────────────────────

const CourseCard = ({ course, index }) => {
  const navigate = useNavigate();

  const level    = getLevel(course.score);          // score-based level ✅
  const progress = getProgressPercent(course.completed);
  const MascotComponent = mascots[course.id];

  return (
    <div
      className={`course-card card-${course.color}`}
      onClick={() => navigate(`/quiz/${course.id}`)}
      style={{ animationDelay: `${index * 0.12}s` }}
    >
      {/* Sparkle decorations */}
      <span className="card-sparkle sp1">✦</span>
      <span className="card-sparkle sp2">✦</span>
      <span className="card-sparkle sp3">✦</span>

      {/* Mascot */}
      <div className="mascot-wrap">
        <MascotComponent />
      </div>

      {/* Subject name */}
      <div className="card-subject">
        <span className="card-icon">{course.icon}</span>
        <h3 className="card-name">{course.name}</h3>
      </div>

      {/* Level badge — driven by score */}
      <div className="level-badge" style={{ background: level.color }}>
        {level.emoji} {level.label}
      </div>

      {/* Score display */}
      <div className="score-display">
        ⭐ {course.score || 0} pts
      </div>

      {/* Progress bar — driven by completed count */}
      <div className="progress-wrap">
        <div className="progress-label">
          <span>Progress</span>
          <span>{course.completed || 0} / 30 done</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
          <div className="progress-star" style={{ left: `calc(${progress}% - 8px)` }}>
            ⭐
          </div>
        </div>
      </div>

      {/* Play button */}
      <div className="play-btn">
        <span>Play Now</span>
        <span className="play-arrow">→</span>
      </div>
    </div>
  );
};

// ─── Dashboard ────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const [courseProgress, setCourseProgress] = useState({});
  const [scores, setScores]                 = useState({});  // score per subject
  const [userName, setUserName]             = useState("Explorer");
  const [photoUrl, setPhotoUrl]             = useState("");
  const [totalStars, setTotalStars]         = useState(0);

  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/");
  }, [navigate]);

  // Fetch progress + scores
  useEffect(() => {
    const fetchProgress = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/userprogress`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data.success) {
          const { courseProgress, scores, name, photoUrl } = response.data.user;
          setCourseProgress(courseProgress || {});
          setScores(scores || {});
          setUserName(name || "Explorer");
          setPhotoUrl(photoUrl || "");
          const total = Object.values(scores || {}).reduce((a, b) => a + (b || 0), 0);
          setTotalStars(total);
        }
      } catch (error) {
        console.error("Error fetching progress:", error);
      }
    };
    fetchProgress();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="dashboard-page">

      {/* Animated background blobs */}
      <div className="bg-blob b1" />
      <div className="bg-blob b2" />
      <div className="bg-blob b3" />
      <div className="bg-blob b4" />

      {/* Floating emoji strip */}
      <div className="floaties">
        {["⭐","🌈","💫","🎈","🍭","✨","🎉","⚡","🌟","🎊"].map((e, i) => (
          <span
            key={i}
            className="floaty"
            style={{ animationDelay: `${i * 0.7}s`, left: `${i * 10 + 2}%` }}
          >
            {e}
          </span>
        ))}
      </div>

      {/* ── TOP BAR ── */}
      <header className="topbar">
        <div className="topbar-logo">
          <span className="logo-icon-spin">🎯</span>
          <span className="logo-text">
            Fun<span className="logo-hi">Quize</span>
          </span>
        </div>

        <div className="topbar-right">
          <div className="stars-counter">
            <span>⭐</span>
            <span className="stars-num">{totalStars}</span>
            <span className="stars-label">Stars</span>
          </div>

          <div className="profile-pill">
            {photoUrl && (
              <img
                src={photoUrl}
                alt="avatar"
                className="avatar"
                onError={(e) => {
                  e.target.src =
                    "https://img.freepik.com/premium-vector/cute-penguin-cartoon-icon-illustration_1062857-656.jpg";
                }}
              />
            )}
            <div className="profile-info">
              <span className="profile-greeting">Hi there!</span>
              <span className="profile-name">{userName}</span>
            </div>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            👋 Bye!
          </button>
        </div>
      </header>

      {/* ── HERO GREETING ── */}
      <section className="hero-section">
        <div className="hero-text">
          <h1 className="hero-title">
            Ready to <span className="hero-accent">Learn</span> &amp;{" "}
            <span className="hero-accent2">Win</span>? 🚀
          </h1>
          <p className="hero-sub">Pick a subject and start your quiz adventure!</p>
        </div>
        <div className="hero-mascots">
          <span className="hero-emoji e1">🦁</span>
          <span className="hero-emoji e2">🐸</span>
          <span className="hero-emoji e3">🦊</span>
        </div>
      </section>

      {/* ── SECTION TITLE ── */}
      <div className="section-header">
        <h2 className="section-title">Choose Your Subject 📚</h2>
        <div className="section-line" />
      </div>

      {/* ── COURSE GRID ── */}
      <div className="course-grid">
        {courses.map((course, index) => (
          <CourseCard
            key={course.id}
            index={index}
            course={{
              ...course,
              completed: courseProgress[course.id] || 0,
              score:     scores[course.id]          || 0,  // 🔥 score passed down
            }}
          />
        ))}
      </div>

      {/* ── BOTTOM STRIP ── */}
      <div className="bottom-strip">
        {["🌻","⭐","🍄","🌈","🎈","🌻","💫","🍄","⭐","🌈"].map((e, i) => (
          <span
            key={i}
            className="strip-item"
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            {e}
          </span>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;