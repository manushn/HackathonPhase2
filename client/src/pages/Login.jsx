import { useState, useEffect } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./css/Login.css";

// SVG Cartoon Characters
const StarKid = () => (
  <svg viewBox="0 0 120 140" className="char star-kid" xmlns="http://www.w3.org/2000/svg">
    {/* Body */}
    <ellipse cx="60" cy="95" rx="28" ry="35" fill="#FFD93D" stroke="#E8A000" strokeWidth="2.5"/>
    {/* Head */}
    <circle cx="60" cy="52" r="30" fill="#FFE066" stroke="#E8A000" strokeWidth="2.5"/>
    {/* Star on belly */}
    <polygon points="60,80 63,90 73,90 65,96 68,106 60,100 52,106 55,96 47,90 57,90" fill="#FF6B6B" opacity="0.8"/>
    {/* Eyes */}
    <circle cx="50" cy="48" r="6" fill="white"/>
    <circle cx="70" cy="48" r="6" fill="white"/>
    <circle cx="52" cy="49" r="3.5" fill="#2D2D2D"/>
    <circle cx="72" cy="49" r="3.5" fill="#2D2D2D"/>
    <circle cx="53" cy="47" r="1.2" fill="white"/>
    <circle cx="73" cy="47" r="1.2" fill="white"/>
    {/* Smile */}
    <path d="M48 62 Q60 74 72 62" stroke="#E8A000" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="45" cy="60" rx="7" ry="5" fill="#FF9A9A" opacity="0.6"/>
    <ellipse cx="75" cy="60" rx="7" ry="5" fill="#FF9A9A" opacity="0.6"/>
    {/* Arms */}
    <ellipse cx="32" cy="100" rx="10" ry="18" fill="#FFD93D" stroke="#E8A000" strokeWidth="2" transform="rotate(-20 32 100)"/>
    <ellipse cx="88" cy="100" rx="10" ry="18" fill="#FFD93D" stroke="#E8A000" strokeWidth="2" transform="rotate(20 88 100)"/>
    {/* Antenna */}
    <line x1="60" y1="22" x2="60" y2="8" stroke="#E8A000" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="60" cy="6" r="5" fill="#FF6B6B" stroke="#E8A000" strokeWidth="2"/>
    {/* Legs */}
    <ellipse cx="48" cy="130" rx="9" ry="13" fill="#FFD93D" stroke="#E8A000" strokeWidth="2"/>
    <ellipse cx="72" cy="130" rx="9" ry="13" fill="#FFD93D" stroke="#E8A000" strokeWidth="2"/>
  </svg>
);

const RocketBuddy = () => (
  <svg viewBox="0 0 100 150" className="char rocket-buddy" xmlns="http://www.w3.org/2000/svg">
    {/* Rocket body */}
    <ellipse cx="50" cy="70" rx="22" ry="45" fill="#A78BFA" stroke="#7C3AED" strokeWidth="2.5"/>
    {/* Nose */}
    <ellipse cx="50" cy="28" rx="22" ry="18" fill="#60A5FA" stroke="#2563EB" strokeWidth="2.5"/>
    {/* Window */}
    <circle cx="50" cy="65" r="14" fill="#E0F2FE" stroke="#7C3AED" strokeWidth="2.5"/>
    {/* Face in window */}
    <circle cx="44" cy="62" r="4" fill="white"/>
    <circle cx="56" cy="62" r="4" fill="white"/>
    <circle cx="45" cy="63" r="2.5" fill="#1D1D1D"/>
    <circle cx="57" cy="63" r="2.5" fill="#1D1D1D"/>
    <circle cx="45.5" cy="62" r="1" fill="white"/>
    <circle cx="57.5" cy="62" r="1" fill="white"/>
    <path d="M44 70 Q50 76 56 70" stroke="#7C3AED" strokeWidth="2" fill="none" strokeLinecap="round"/>
    {/* Fins */}
    <polygon points="28,95 12,120 28,115" fill="#F472B6" stroke="#DB2777" strokeWidth="2"/>
    <polygon points="72,95 88,120 72,115" fill="#F472B6" stroke="#DB2777" strokeWidth="2"/>
    {/* Flame */}
    <ellipse cx="50" cy="118" rx="14" ry="22" fill="#FDE68A" opacity="0.9"/>
    <ellipse cx="50" cy="124" rx="9" ry="16" fill="#FCA5A5" opacity="0.8"/>
    <ellipse cx="50" cy="128" rx="5" ry="10" fill="#FBBF24"/>
    {/* Stars around */}
    <text x="10" y="40" fontSize="12" fill="#FBBF24">★</text>
    <text x="78" y="55" fontSize="10" fill="#34D399">★</text>
    <text x="5" y="80" fontSize="8" fill="#F9A8D4">★</text>
  </svg>
);

const CloudPal = () => (
  <svg viewBox="0 0 130 100" className="char cloud-pal" xmlns="http://www.w3.org/2000/svg">
    {/* Cloud body */}
    <circle cx="50" cy="55" r="28" fill="white" stroke="#C4B5FD" strokeWidth="2"/>
    <circle cx="75" cy="48" r="22" fill="white" stroke="#C4B5FD" strokeWidth="2"/>
    <circle cx="95" cy="58" r="20" fill="white" stroke="#C4B5FD" strokeWidth="2"/>
    <circle cx="30" cy="62" r="18" fill="white" stroke="#C4B5FD" strokeWidth="2"/>
    <rect x="28" y="58" width="74" height="30" fill="white"/>
    {/* Face */}
    <circle cx="58" cy="52" r="5" fill="white" stroke="#C4B5FD" strokeWidth="1.5"/>
    <circle cx="78" cy="48" r="5" fill="white" stroke="#C4B5FD" strokeWidth="1.5"/>
    <circle cx="59" cy="53" r="3" fill="#7C3AED"/>
    <circle cx="79" cy="49" r="3" fill="#7C3AED"/>
    <circle cx="60" cy="52" r="1" fill="white"/>
    <circle cx="80" cy="48" r="1" fill="white"/>
    <path d="M55 64 Q68 74 80 64" stroke="#A78BFA" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* Cheeks */}
    <ellipse cx="50" cy="63" rx="6" ry="4" fill="#FCA5A5" opacity="0.5"/>
    <ellipse cx="86" cy="58" rx="6" ry="4" fill="#FCA5A5" opacity="0.5"/>
    {/* Little arms */}
    <ellipse cx="20" cy="65" rx="8" ry="5" fill="white" stroke="#C4B5FD" strokeWidth="2" transform="rotate(-30 20 65)"/>
    <ellipse cx="112" cy="62" rx="8" ry="5" fill="white" stroke="#C4B5FD" strokeWidth="2" transform="rotate(30 112 62)"/>
    {/* Rain drops */}
    <ellipse cx="38" cy="85" rx="3" ry="5" fill="#93C5FD" opacity="0.7"/>
    <ellipse cx="55" cy="88" rx="3" ry="5" fill="#93C5FD" opacity="0.7"/>
    <ellipse cx="72" cy="86" rx="3" ry="5" fill="#93C5FD" opacity="0.7"/>
    <ellipse cx="88" cy="84" rx="3" ry="5" fill="#93C5FD" opacity="0.7"/>
  </svg>
);

const FloatingStars = () => (
  <svg viewBox="0 0 400 400" className="bg-stars" xmlns="http://www.w3.org/2000/svg">
    {[
      { x: 30, y: 30, s: 16, c: "#FFD93D", delay: 0 },
      { x: 350, y: 50, s: 12, c: "#FF6B6B", delay: 0.5 },
      { x: 10, y: 200, s: 20, c: "#A78BFA", delay: 1 },
      { x: 370, y: 180, s: 14, c: "#34D399", delay: 1.5 },
      { x: 180, y: 20, s: 10, c: "#F472B6", delay: 0.3 },
      { x: 320, y: 300, s: 18, c: "#60A5FA", delay: 0.8 },
      { x: 60, y: 340, s: 14, c: "#FBBF24", delay: 1.2 },
      { x: 280, y: 380, s: 11, c: "#FF6B6B", delay: 0.6 },
    ].map((star, i) => (
      <text key={i} x={star.x} y={star.y} fontSize={star.s} fill={star.c} className={`star-float delay-${i}`}>★</text>
    ))}
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [wobble, setWobble] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_API_URL}/login`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data.success) {
        localStorage.setItem("userName", response.data.user.name);
        localStorage.setItem("userEmail", response.data.user.email);
        localStorage.setItem("userPhoto", response.data.user.profileUrl);
        navigate("/home");
      }
        else localStorage.removeItem("token");
      } catch (error) {
        localStorage.removeItem("token");
      }
    };
    checkAuth();
  }, [navigate]);

  const handleLogin = async () => {
    setWobble(true);
    setTimeout(() => setWobble(false), 600);
    try {
      setLoading(true);
      const result = await signInWithPopup(auth, provider);
      const token = await result.user.getIdToken();
      localStorage.setItem("token", token);
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/login`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success){
        localStorage.setItem("userName", result.user.name);
        localStorage.setItem("userEmail", result.user.email);
        localStorage.setItem("userPhoto", result.user.photoURL);
        navigate("/home");
      }
      else alert("Login failed. Please try again.");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Animated background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="blob blob-4" />

      {/* Floating stars SVG */}
      <div className="stars-layer"><FloatingStars /></div>

      {/* Top bar */}
      <header className="top-bar">
        <div className="logo-wrap">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">Fun<span className="logo-accent">Quize</span></span>
        </div>
        <div className="top-badges">
          <span className="badge">🏆 Learn</span>
          <span className="badge">🎮 Play</span>
          <span className="badge">⭐ Win</span>
        </div>
      </header>

      {/* Main content */}
      <main className="main-content">
        {/* Left character */}
        <div className="char-left">
          <StarKid />
          <div className="speech-bubble left-bubble">
            <span>Let's Quiz!</span>
          </div>
        </div>

        {/* Center card */}
        <div className={`login-card ${wobble ? "wobble" : ""}`}>
          <div className="card-deco-top">
            <span>🌈</span><span>✨</span><span>🎉</span>
          </div>

          <div className="card-avatar">
            <div className="avatar-ring">
              <span className="avatar-emoji">🦁</span>
            </div>
          </div>

          <h1 className="card-title">Welcome, Explorer!</h1>
          <p className="card-sub">Sign in to start your quiz adventure 🚀</p>

          <div className="score-previews">
            <div className="score-pill">🎯 500+ Quizzes</div>
            <div className="score-pill">🏅 Earn Badges</div>
          </div>

          <button
            className={`google-btn ${loading ? "loading" : ""}`}
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                <span>Hold tight! 🚀</span>
              </>
            ) : (
              <>
                <div className="google-logo">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                </div>
                <span>Login with Google</span>
                <span className="btn-emoji">→</span>
              </>
            )}
          </button>

          <p className="card-note">🔒 Safe & secure for kids!</p>

          <div className="card-deco-bottom">
            <span>⭐</span><span>🎈</span><span>⭐</span>
          </div>
        </div>

        {/* Right character */}
        <div className="char-right">
          <div className="speech-bubble right-bubble">
            <span>You got this! 🌟</span>
          </div>
          <RocketBuddy />
        </div>
      </main>

      {/* Cloud bottom */}
      <div className="cloud-row">
        <CloudPal />
        <CloudPal />
        <CloudPal />
      </div>

      {/* Ground strip */}
      <div className="ground-strip">
        <span className="ground-item">🌻</span>
        <span className="ground-item">🍄</span>
        <span className="ground-item">🌈</span>
        <span className="ground-item">🌻</span>
        <span className="ground-item">⭐</span>
        <span className="ground-item">🍄</span>
        <span className="ground-item">🌻</span>
      </div>
    </div>
  );
};

export default Login;