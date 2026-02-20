import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./css/Quiz.css";

// ─── Subject themes ────────────────────────────────────────────────────────────
const SUBJECT_THEMES = {
  maths:   { emoji: "📘", color: "blue",   mascot: "🤓", bg: "#DBEAFE", accent: "#2563EB", shadow: "#1D4ED8" },
  science: { emoji: "🔬", color: "green",  mascot: "🧪", bg: "#DCFCE7", accent: "#16A34A", shadow: "#15803D" },
  english: { emoji: "📖", color: "purple", mascot: "📚", bg: "#EDE9FE", accent: "#7C3AED", shadow: "#6D28D9" },
  tamil:   { emoji: "📝", color: "orange", mascot: "✍️",  bg: "#FEF3C7", accent: "#D97706", shadow: "#B45309" },
};

// ─── Option labels ─────────────────────────────────────────────────────────────
const OPTION_LABELS = ["A", "B", "C", "D"];

// ─── Loading screen messages ──────────────────────────────────────────────────
const LOADING_STEPS = [
  { icon: "🧠", text: "Thinking of cool questions…" },
  { icon: "✏️", text: "Sharpening the pencils…" },
  { icon: "📚", text: "Picking the trickiest ones…" },
  { icon: "🎯", text: "Almost ready for you!" },
];

// ─── Confetti particle ────────────────────────────────────────────────────────
const CONFETTI_EMOJIS = ["🎉","⭐","🌟","🎈","🏆","✨","🎊","💫","🥳","🌈"];

const ConfettiPiece = ({ style, emoji }) => (
  <span className="confetti-piece" style={style}>{emoji}</span>
);

// ─── Loading Screen ───────────────────────────────────────────────────────────
const LoadingScreen = ({ courseId }) => {
  const [step, setStep] = useState(0);
  const theme = SUBJECT_THEMES[courseId] || SUBJECT_THEMES.maths;

  useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => (prev + 1) % LOADING_STEPS.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="full-screen loading-screen" style={{ "--accent": theme.accent, "--bg": theme.bg }}>
      <div className="loading-card">
        <div className="loading-robot">
          <svg viewBox="0 0 120 140" width="120" height="140">
            {/* Robot body */}
            <rect x="25" y="65" width="70" height="60" rx="14" fill={theme.bg} stroke={theme.accent} strokeWidth="3"/>
            {/* Robot head */}
            <rect x="30" y="20" width="60" height="50" rx="12" fill={theme.bg} stroke={theme.accent} strokeWidth="3"/>
            {/* Antenna */}
            <line x1="60" y1="20" x2="60" y2="6" stroke={theme.accent} strokeWidth="3" strokeLinecap="round"/>
            <circle cx="60" cy="4" r="5" fill={theme.accent}/>
            {/* Eyes */}
            <circle cx="46" cy="40" r="9" fill="white" stroke={theme.accent} strokeWidth="2"/>
            <circle cx="74" cy="40" r="9" fill="white" stroke={theme.accent} strokeWidth="2"/>
            <circle cx="48" cy="41" r="5" fill={theme.accent} className="robot-eye"/>
            <circle cx="76" cy="41" r="5" fill={theme.accent} className="robot-eye"/>
            <circle cx="50" cy="39" r="2" fill="white"/>
            <circle cx="78" cy="39" r="2" fill="white"/>
            {/* Mouth */}
            <path d="M44 56 Q60 66 76 56" stroke={theme.accent} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            {/* Chest panel */}
            <rect x="35" y="75" width="50" height="30" rx="8" fill="white" stroke={theme.accent} strokeWidth="2" opacity="0.7"/>
            {/* Chest lights */}
            <circle cx="48" cy="87" r="5" fill={theme.accent} className="chest-light l1"/>
            <circle cx="60" cy="87" r="5" fill={theme.accent} className="chest-light l2"/>
            <circle cx="72" cy="87" r="5" fill={theme.accent} className="chest-light l3"/>
            {/* Arms */}
            <rect x="5" y="68" width="20" height="40" rx="10" fill={theme.bg} stroke={theme.accent} strokeWidth="2.5"/>
            <rect x="95" y="68" width="20" height="40" rx="10" fill={theme.bg} stroke={theme.accent} strokeWidth="2.5"/>
            {/* Legs */}
            <rect x="33" y="120" width="20" height="18" rx="8" fill={theme.bg} stroke={theme.accent} strokeWidth="2.5"/>
            <rect x="67" y="120" width="20" height="18" rx="8" fill={theme.bg} stroke={theme.accent} strokeWidth="2.5"/>
          </svg>
        </div>

        <div className="loading-badge">{theme.emoji} {courseId?.toUpperCase()}</div>

        <h2 className="loading-title">Creating Quiz<span className="dot-bounce">...</span></h2>

        <div className="loading-step-row">
          {LOADING_STEPS.map((s, i) => (
            <div key={i} className={`loading-step ${i === step ? "active" : i < step ? "done" : ""}`}>
              <span className="step-icon">{s.icon}</span>
            </div>
          ))}
        </div>

        <p className="loading-msg">{LOADING_STEPS[step].text}</p>

        <div className="loading-bar-track">
          <div className="loading-bar-fill" style={{ width: `${((step + 1) / LOADING_STEPS.length) * 100}%`, background: theme.accent }} />
        </div>
      </div>

      {/* Floating subject emoji */}
      {[...Array(6)].map((_, i) => (
        <span key={i} className="float-emoji" style={{ left: `${10 + i * 15}%`, animationDelay: `${i * 0.6}s` }}>
          {theme.emoji}
        </span>
      ))}
    </div>
  );
};

// ─── Confetti / Summary Screen ────────────────────────────────────────────────
const SummaryScreen = ({ score, total, courseId, onBack }) => {
  const theme = SUBJECT_THEMES[courseId] || SUBJECT_THEMES.maths;
  const percent = Math.round((score / total) * 100);
  const confettiPieces = [...Array(30)].map((_, i) => ({
    emoji: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
    style: {
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${2 + Math.random() * 2}s`,
      fontSize: `${16 + Math.random() * 18}px`,
    },
  }));

  const getMessage = () => {
    if (percent === 100) return { text: "PERFECT! You're a genius! 🧠", sub: "Absolutely flawless!" };
    if (percent >= 70) return { text: "Amazing job! 🌟", sub: "You really know your stuff!" };
    if (percent >= 40) return { text: "Good effort! 💪", sub: "Keep practising, you're getting there!" };
    return { text: "Keep going! 🚀", sub: "Every expert was once a beginner!" };
  };

  const msg = getMessage();

  // Stars earned
  const stars = percent === 100 ? 3 : percent >= 70 ? 3 : percent >= 40 ? 2 : 1;

  return (
    <div className="full-screen summary-screen" style={{ "--accent": theme.accent, "--bg": theme.bg }}>
      {/* Confetti rain */}
      <div className="confetti-container">
        {confettiPieces.map((p, i) => <ConfettiPiece key={i} {...p} />)}
      </div>

      <div className="summary-card">
        {/* Trophy */}
        <div className="trophy-wrap">
          <span className="trophy-emoji">🏆</span>
          <div className="trophy-glow" style={{ background: theme.accent }} />
        </div>

        <div className="summary-badge">{theme.emoji} {courseId?.toUpperCase()}</div>

        <h1 className="summary-title">{msg.text}</h1>
        <p className="summary-sub">{msg.sub}</p>

        {/* Stars */}
        <div className="stars-row">
          {[1, 2, 3].map(s => (
            <span key={s} className={`summary-star ${s <= stars ? "lit" : "dim"}`}
              style={{ animationDelay: `${s * 0.2}s` }}>⭐</span>
          ))}
        </div>

        {/* Score circle */}
        <div className="score-circle" style={{ borderColor: theme.accent, boxShadow: `0 0 0 6px ${theme.bg}` }}>
          <span className="score-num" style={{ color: theme.accent }}>{score}</span>
          <span className="score-denom">/ {total}</span>
          <span className="score-label">correct</span>
        </div>

        {/* Percent bar */}
        <div className="percent-track">
          <div className="percent-fill" style={{ width: `${percent}%`, background: theme.accent }} />
          <span className="percent-label">{percent}%</span>
        </div>

        {/* Buttons */}
        <div className="summary-btns">
          <button className="summary-home-btn" style={{ background: theme.accent, boxShadow: `0 5px 0 ${theme.shadow}` }}
            onClick={onBack}>
            🏠 Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Timer Ring ───────────────────────────────────────────────────────────────
const TimerRing = ({ timer, total = 30, accent }) => {
  const r = 24;
  const circ = 2 * Math.PI * r;
  const progress = (timer / total) * circ;
  const isUrgent = timer <= 10;

  return (
    <div className={`timer-ring-wrap ${isUrgent ? "urgent" : ""}`}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r={r} fill="white" stroke="#E5E7EB" strokeWidth="5"/>
        <circle cx="32" cy="32" r={r} fill="none"
          stroke={isUrgent ? "#EF4444" : accent}
          strokeWidth="5"
          strokeDasharray={`${progress} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 32 32)"
          style={{ transition: "stroke-dasharray 1s linear" }}
        />
      </svg>
      <span className="timer-num" style={{ color: isUrgent ? "#EF4444" : accent }}>{timer}</span>
    </div>
  );
};

// ─── Main Quiz Component ──────────────────────────────────────────────────────
const Quiz = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const theme = SUBJECT_THEMES[courseId] || SUBJECT_THEMES.maths;

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [timer, setTimer] = useState(30);
  const [score, setScore] = useState(0);
  const [quizNumber, setQuizNumber] = useState(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [cardShake, setCardShake] = useState(false);
  const [showCorrectPop, setShowCorrectPop] = useState(false);
  const scoreRef = useRef(0);

  // Fetch quiz
  useEffect(() => {
    const fetchQuiz = async () => {
      setLoading(true);
      const token = localStorage.getItem("token");
      // Minimum loading display time so kids see the animation
      const [res] = await Promise.all([
        axios.get(`${import.meta.env.VITE_API_URL}/get-next-quiz/${courseId}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        new Promise(r => setTimeout(r, 3000)),
      ]);
      setQuestions(res.data.questions);
      setQuizNumber(res.data.quizNumber);
      setLoading(false);
    };
    fetchQuiz();
  }, [courseId]);

  // Timer
  useEffect(() => {
    if (!questions.length || quizCompleted || loading) return;
    if (timer === 0) { moveToNext(); return; }
    const interval = setInterval(() => setTimer(p => p - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, questions, quizCompleted, loading]);

  const handleAnswer = (index) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    const isCorrect = index === questions[currentIndex].correctAnswer;
    if (isCorrect) {
      scoreRef.current += 1;
      setScore(scoreRef.current);
      setShowCorrectPop(true);
      setTimeout(() => setShowCorrectPop(false), 700);
    } else {
      setCardShake(true);
      setTimeout(() => setCardShake(false), 500);
    }
    setTimeout(moveToNext, 900);
  };

  const moveToNext = async () => {
    setSelectedOption(null);
    setTimer(30);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(p => p + 1);
    } else {
      await completeQuiz();
    }
  };

  const completeQuiz = async () => {
    const token = localStorage.getItem("token");
    await axios.post(
      `${import.meta.env.VITE_API_URL}/complete-quiz/${courseId}`,
      { score: scoreRef.current },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setQuizCompleted(true);
  };

  // ── Render states ─────────────────────────────────────────────────────────
  if (loading) return <LoadingScreen courseId={courseId} />;

  if (quizCompleted) {
    return (
      <SummaryScreen
        score={score}
        total={questions.length}
        courseId={courseId}
        onBack={() => navigate("/home")}
      />
    );
  }

  if (!questions.length) return <LoadingScreen courseId={courseId} />;

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex) / questions.length) * 100;

  return (
    <div className="quiz-page" style={{ "--accent": theme.accent, "--bg": theme.bg, "--shadow": theme.shadow }}>
      {/* Background blobs */}
      <div className="qz-blob b1" /><div className="qz-blob b2" />

      {/* ── Header ── */}
      <header className="qz-header">
        <div className="qz-logo">
          <span>{theme.emoji}</span>
          <span className="qz-subject">{courseId?.toUpperCase()}</span>
          <span className="qz-num">Quiz {quizNumber}</span>
        </div>
        <div className="qz-score-pill">
          ⭐ {score} pts
        </div>
      </header>

      {/* ── Progress Bar ── */}
      <div className="qz-progress-row">
        <span className="qz-progress-label">Q{currentIndex + 1} / {questions.length}</span>
        <div className="qz-progress-track">
          <div className="qz-progress-fill" style={{ width: `${progressPercent}%` }} />
          {[...Array(questions.length)].map((_, i) => (
            <div key={i} className={`qz-dot ${i < currentIndex ? "done" : i === currentIndex ? "current" : ""}`}
              style={{ left: `${(i / questions.length) * 100}%` }} />
          ))}
        </div>
      </div>

      {/* ── Question Card ── */}
      <div className={`qz-card ${cardShake ? "shake" : ""}`} key={currentIndex}>
        {/* Correct pop overlay */}
        {showCorrectPop && (
          <div className="correct-pop">✅ Correct!</div>
        )}

        <div className="qz-card-top">
          <div className="qz-question-num">Question {currentIndex + 1}</div>
          <TimerRing timer={timer} accent={theme.accent} />
        </div>

        <p className="qz-question-text">{currentQuestion.question}</p>
      </div>

      {/* ── Options ── */}
      <div className="qz-options">
        {currentQuestion.options.map((option, index) => {
          let state = "";
          if (selectedOption !== null) {
            if (index === currentQuestion.correctAnswer) state = "correct";
            else if (index === selectedOption) state = "wrong";
          }

          return (
            <button
              key={index}
              className={`qz-option ${state}`}
              onClick={() => handleAnswer(index)}
              disabled={selectedOption !== null}
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <span className="opt-label">{OPTION_LABELS[index]}</span>
              <span className="opt-text">{option}</span>
              {state === "correct" && <span className="opt-icon">✅</span>}
              {state === "wrong"   && <span className="opt-icon">❌</span>}
            </button>
          );
        })}
      </div>

      {/* Bottom mascot strip */}
      <div className="qz-mascot-strip">
        <span className="qz-strip-emoji" style={{ animationDelay: "0s" }}>🌟</span>
        <span className="qz-strip-emoji" style={{ animationDelay: "0.3s" }}>🎯</span>
        <span className="qz-strip-emoji" style={{ animationDelay: "0.6s" }}>💡</span>
        <span className="qz-strip-emoji" style={{ animationDelay: "0.9s" }}>🎉</span>
        <span className="qz-strip-emoji" style={{ animationDelay: "1.2s" }}>⭐</span>
      </div>
    </div>
  );
};

export default Quiz;