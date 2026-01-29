import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, MapPin, Building2, Mail, Github, Twitter,
  Layers, Code, Camera, Wrench, Bot, Hammer, CreditCard,
  Fingerprint, Coins, Search, Moon, Sun, Play, Pause,
  Zap, Globe, Cpu, Briefcase, Quote, Music, ExternalLink,
  ChevronRight, ArrowUpRight, Terminal, SkipBack, SkipForward
} from 'lucide-react';

// --- Custom Hooks & Utilities ---

// Custom Cursor Hook
const useCustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;

    const moveCursor = (e) => {
      if (cursor && cursorDot) {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return { cursorRef, cursorDotRef };
};

// --- Logos Component Map ---
// Instructions: Save your real images in the public folder with these names:
// base-logo.png, celo-logo.png, syscoin-logo.png
const Logos = {
  Base: () => (
    <img
      src="/base-logo.png"
      alt="Base"
      className="w-full h-full object-contain drop-shadow-lg"
      onError={(e) => {
        // Fallback SVG if image is missing
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'block';
      }}
    />
  ),
  BaseFallback: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full hidden">
      <circle cx="50" cy="50" r="50" fill="#0052FF" />
      <path d="M30 50 A 20 20 0 0 1 70 50" stroke="white" strokeWidth="8" fill="none" strokeLinecap="round" />
    </svg>
  ),
  Celo: () => (
    <img
      src="/celo-logo.png"
      alt="Celo"
      className="w-full h-full object-contain drop-shadow-lg"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'block';
      }}
    />
  ),
  CeloFallback: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full hidden">
      <circle cx="50" cy="35" r="25" fill="#FBCC5C" opacity="0.9" />
      <circle cx="35" cy="65" r="25" fill="#35D07F" opacity="0.9" />
      <circle cx="65" cy="65" r="25" fill="#5AADFF" opacity="0.9" />
    </svg>
  ),
  Syscoin: () => (
    <img
      src="/syscoin-logo.png"
      alt="Syscoin"
      className="w-full h-full object-contain drop-shadow-lg"
      onError={(e) => {
        e.target.style.display = 'none';
        e.target.nextSibling.style.display = 'block';
      }}
    />
  ),
  SyscoinFallback: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full hidden">
      <circle cx="50" cy="50" r="48" fill="#002D64" />
      <path d="M50 20 L80 35 L80 65 L50 80 L20 65 L20 35 Z" fill="#0088CC" transform="scale(0.6) translate(33, 33)" />
      <path d="M40 35 L60 35 L50 65" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Gemini: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4E87F6" />
          <stop offset="100%" stopColor="#E24462" />
        </linearGradient>
      </defs>
      <path d="M50 10 Q60 50 90 50 Q60 50 50 90 Q40 50 10 50 Q40 50 50 10" fill="url(#geminiGrad)" />
    </svg>
  ),
  Vite: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M50 90 L90 20 L60 20 L50 5 L40 20 L10 20 Z" fill="#BD34FE" stroke="#FFC019" strokeWidth="2" />
      <path d="M40 20 L50 90 L60 20" fill="#FFC019" />
    </svg>
  ),
  React: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full animate-[spin_10s_linear_infinite]">
      <circle cx="50" cy="50" r="8" fill="#61DAFB" />
      <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#61DAFB" strokeWidth="2" />
      <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(60 50 50)" />
      <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#61DAFB" strokeWidth="2" transform="rotate(120 50 50)" />
    </svg>
  ),
  Solidity: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M50 5 L80 25 L80 75 L50 95 L20 75 L20 25 Z" fill="#363636" stroke="#8C8C8C" strokeWidth="2" />
      <path d="M50 20 L50 80 M20 40 L80 40 M20 60 L80 60" stroke="#8C8C8C" strokeWidth="2" />
    </svg>
  ),
  Rust: () => (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="4" strokeDasharray="10 5" />
      <path d="M35 30 H60 Q75 30 75 50 Q75 70 60 70 H50 L65 90 H50 L35 70 V90 H25 V30" fill="white" />
    </svg>
  )
};

// --- Components ---

// Premium Reveal Component with Stagger
const Reveal = ({ children, delay = 0, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-1000 cubic-bezier(0.17, 0.55, 0.55, 1) ${isVisible ? 'opacity-100 translate-y-0 filter-none' : 'opacity-0 translate-y-24 blur-sm'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Glassy Music Player (Updated)
const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  const audioUrl = "https://image2url.com/r2/default/audio/1769646697678-64c5699a-82a5-41d5-a888-d8b6a168f95a.mp3";

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const togglePlay = (e) => {
    e.stopPropagation();
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setPlaying(!playing);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation(); // Prevent minimizing when clicking slider
  };

  const handleRangeChange = (e) => {
    const time = parseFloat(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${minimized ? 'w-14 h-14 rounded-full' : 'w-80 rounded-2xl'} backdrop-blur-xl bg-white/5 border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] overflow-hidden group cursor-pointer`}
      onClick={() => setMinimized(!minimized)}
    >
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />

      {/* Minimized View */}
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${minimized ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className={`relative ${playing ? 'animate-spin-slow' : ''}`}>
          <Music size={20} className="text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
        </div>
      </div>

      {/* Expanded View */}
      <div className={`p-5 flex flex-col gap-4 h-full transition-opacity duration-300 ${!minimized ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>

        <div className="flex items-center gap-4">
          {/* Art */}
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0052FF]/40 to-cyan-500/40 border border-white/10 flex items-center justify-center flex-shrink-0 shadow-lg relative overflow-hidden backdrop-blur-md">
            {playing && (
              <div className="absolute inset-0 flex items-end justify-center gap-1 p-1 pb-2">
                <div className="w-1 bg-white animate-music-wave-1 shadow-[0_0_10px_white]"></div>
                <div className="w-1 bg-white animate-music-wave-2 shadow-[0_0_10px_white]"></div>
                <div className="w-1 bg-white animate-music-wave-3 shadow-[0_0_10px_white]"></div>
              </div>
            )}
            <Music size={20} className="text-white/80 relative z-10" />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-white text-sm truncate drop-shadow-md">Web3 Vibes</h4>
            <p className="text-white/60 text-[10px] truncate">Creo.eth.base</p>
          </div>
        </div>

        {/* Progress & Time */}
        <div className="w-full space-y-1" onClick={handleSeek}>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleRangeChange}
            className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#0052FF]"
          />
          <div className="flex justify-between text-[10px] text-white/50 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-center items-center gap-6">
          <button onClick={(e) => e.stopPropagation()} className="text-white/70 hover:text-white transition-colors">
            <SkipBack size={20} />
          </button>

          <button
            onClick={togglePlay}
            className="w-10 h-10 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white hover:scale-105 hover:bg-white/20 transition-all shadow-lg active:scale-95 backdrop-blur-md"
          >
            {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-1" />}
          </button>

          <button onClick={(e) => e.stopPropagation()} className="text-white/70 hover:text-white transition-colors">
            <SkipForward size={20} />
          </button>
        </div>

      </div>
    </div>
  );
};

// Tech Stack Ticker (Stock Market Style)
const TechTicker = () => {
  const items = [
    "SOLIDITY", "NEXT.JS", "BASE L2", "CELO", "TYPESCRIPT", "TAILWIND", "ETHERS.JS", "HARDHAT", "FOUNDRY", "IPFS"
  ];

  return (
    <div className="w-full bg-[#0052FF] py-3 overflow-hidden flex items-center relative z-20">
      <div className="animate-marquee whitespace-nowrap flex gap-8 items-center">
        {[...items, ...items, ...items, ...items].map((item, idx) => (
          <div key={idx} className="text-white font-mono text-sm font-bold flex items-center gap-2">
            <Zap size={12} className="text-black fill-black" /> {item}
          </div>
        ))}
      </div>
    </div>
  );
};

// Bento Grid Box
const BentoBox = ({ children, className = "", title }) => (
  <div className={`bg-white/5 dark:bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 hover:border-[#0052FF]/50 transition-colors duration-500 group overflow-hidden relative ${className}`}>
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <ArrowUpRight className="text-[#0052FF]" size={20} />
    </div>
    {children}
  </div>
);

// --- Main App ---

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark for "pro" vibe
  const { cursorRef, cursorDotRef } = useCustomCursor();

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const projects = [
    {
      title: "FixLens",
      role: "Hackathon Winner",
      description: "AI-driven video diagnostics tool built for the Gemini Hackathon. Breaks down mechanical failures in seconds.",
      tags: ["Gemini AI", "React", "Video Analysis"],
      link: "#",
      Logo: Logos.Gemini
    },
    {
      title: "Base AI Forge",
      role: "Ecosystem Tool",
      description: "No-code dApp generator for Base. Promoting adoption by allowing users to prompt-to-deploy smart contracts.",
      tags: ["Base", "OpenAI", "Solidity"],
      link: "#",
      Logo: () => (
        <>
          <Logos.Base />
          <Logos.BaseFallback />
        </>
      )
    },
    {
      title: "Unified ID",
      role: "Infrastructure",
      description: "Decentralized identity system using NFC & Celo for Nigerian government agencies (FRSC).",
      tags: ["Celo", "NFC", "Identity"],
      link: "#",
      Logo: () => (
        <>
          <Logos.Celo />
          <Logos.CeloFallback />
        </>
      )
    },
    {
      title: "Superscout",
      role: "Automation",
      description: "Autonomous bounty agent that distributes $SUPR tokens based on community engagement metrics.",
      tags: ["Syscoin", "DeFi", "Automation"],
      link: "#",
      Logo: () => (
        <>
          <Logos.Syscoin />
          <Logos.SyscoinFallback />
        </>
      )
    }
  ];

  return (
    <div className={`${isDarkMode ? 'dark' : ''} bg-[#050505] min-h-screen cursor-none`}>
      {/* Custom Cursor */}
      <div ref={cursorRef} className="fixed w-8 h-8 border border-[#0052FF] rounded-full pointer-events-none z-[100] -ml-4 -mt-4 transition-transform duration-100 ease-out hidden md:block mix-blend-difference" />
      <div ref={cursorDotRef} className="fixed w-2 h-2 bg-[#0052FF] rounded-full pointer-events-none z-[100] -ml-1 -mt-1 hidden md:block" />

      {/* Global Styles for Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4 { font-family: 'Space Grotesk', sans-serif; }

        .bg-grid-pattern {
          background-size: 40px 40px;
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                          linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        }
        
        .glass-dock {
          background: rgba(20, 20, 20, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .animate-marquee { animation: marquee 30s linear infinite; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

        .animate-progress { animation: progress 2s ease-in-out infinite alternate; }
        @keyframes progress { 0% { width: 20%; } 100% { width: 80%; } }

        .text-glow { text-shadow: 0 0 20px rgba(0, 82, 255, 0.5); }
        
        /* Custom Scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #0052FF; }
      `}</style>

      {/* Background Mesh */}
      <div className="fixed inset-0 z-0 bg-[#050505]">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.4]"></div>
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#0052FF] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-screen filter blur-[150px] opacity-10"></div>
      </div>

      <div className="relative z-10 text-white selection:bg-[#0052FF] selection:text-white">

        {/* Floating Dock Navigation - CHANGED TO ABSOLUTE TO STOP SCROLLING WITH USER */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50">
          <nav className="glass-dock rounded-full px-6 py-3 flex items-center gap-8 shadow-2xl">
            <a href="#" className="font-bold text-lg tracking-tighter">CREO<span className="text-[#0052FF]">.</span></a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#projects" className="hover:text-white transition-colors">Work</a>
              <a href="#stack" className="hover:text-white transition-colors">Stack</a>
            </div>
            <a href="mailto:chidexandrew36@gmail.com" className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-[#0052FF] hover:text-white transition-all">
              Hire Me
            </a>
          </nav>
        </div>

        <MusicPlayer />

        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-20 relative overflow-hidden">
          <Reveal className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0052FF]/30 bg-[#0052FF]/10 text-[#0052FF] text-xs font-bold tracking-widest uppercase mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0052FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0052FF]"></span>
              </span>
              Based in Nigeria • Building Global
            </div>

            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter leading-[0.9] mb-6">
              BASE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">BUILDER</span>
            </h1>

            <p className="max-w-xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed mb-10">
              Co-founder @IMTBlockChain. Architecting the future of decentralized systems with <span className="text-white font-bold">Next.js</span>, <span className="text-white font-bold">Solidity</span>, and <span className="text-white font-bold">AI</span>.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <a href="#projects" className="px-8 py-4 bg-[#0052FF] text-white rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all flex items-center gap-2">
                View Projects <ArrowUpRight size={20} />
              </a>
              <div className="flex gap-4">
                <a href="https://x.com/chidex_andrew" target="_blank" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Twitter size={20} />
                </a>
                <a href="#" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Hero Image / Avatar */}
          <Reveal delay={200} className="mt-16 relative group">
            <div className="absolute inset-0 bg-[#0052FF] rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-b from-white/20 to-transparent relative z-10">
              <div className="w-full h-full rounded-full overflow-hidden bg-black">
                <img src="/Gemini_Generated_Image_aknxw8aknxw8aknx.jpg.png" alt="Creo" className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 bg-[#1a1a1a] px-4 py-2 rounded-xl border border-white/10 shadow-xl hidden md:block animate-bounce">
              <span className="text-xs font-mono text-[#0052FF]">Code();</span>
            </div>
          </Reveal>
        </section>

        <TechTicker />

        {/* Bento Grid About Section */}
        <section id="about" className="py-32 px-4 max-w-7xl mx-auto">
          <Reveal className="mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">The <span className="text-[#0052FF]">Architect</span></h2>
            <p className="text-gray-400 text-xl max-w-2xl">Bridging the gap between complex blockchain infrastructure and everyday utility.</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {/* Bio Card - Large */}
            <BentoBox className="md:col-span-2 row-span-1 flex flex-col justify-center">
              <Quote size={32} className="text-[#0052FF] mb-4 opacity-50" />
              <p className="text-2xl font-light leading-snug">
                "I don't just write smart contracts; I build ecosystems. My mission is to drive crypto adoption in Nigeria through intuitive, AI-powered interfaces."
              </p>
            </BentoBox>

            {/* Stats Card */}
            <BentoBox className="flex flex-col justify-between bg-gradient-to-br from-[#0052FF] to-blue-900 !border-none">
              <div>
                <div className="text-5xl font-bold mb-1">10+</div>
                <div className="text-white/70 text-sm uppercase tracking-wider">Deployments</div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold mb-1">3yr</div>
                <div className="text-white/70 text-sm uppercase tracking-wider">Building</div>
              </div>
            </BentoBox>

            {/* UPDATED Tech Stack Visual */}
            <BentoBox className="flex flex-col items-center justify-center gap-4 group">
              <div className="grid grid-cols-2 gap-4">
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl p-2 border border-white/10 hover:border-[#BD34FE] transition-colors hover:-translate-y-1 duration-300">
                  <Logos.Vite />
                </div>
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl p-2 border border-white/10 hover:border-[#61DAFB] transition-colors hover:-translate-y-1 duration-300">
                  <Logos.React />
                </div>
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl p-2 border border-white/10 hover:border-gray-500 transition-colors hover:-translate-y-1 duration-300">
                  <Logos.Solidity />
                </div>
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl p-2 border border-white/10 hover:border-orange-500 transition-colors hover:-translate-y-1 duration-300">
                  <Logos.Rust />
                </div>
              </div>
              <div className="font-mono text-xs text-gray-500 mt-2">// STACK_INIT</div>
            </BentoBox>

            {/* Experience Card */}
            <BentoBox className="md:col-span-2 flex items-center justify-between">
              <div className="flex flex-col gap-4 w-full">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <div>
                    <h4 className="font-bold text-lg">IMTBlockChain</h4>
                    <span className="text-xs text-gray-400">Co-Founder</span>
                  </div>
                  <span className="text-xs px-2 py-1 bg-white/10 rounded">2024 - Present</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-lg">Freelance</h4>
                    <span className="text-xs text-gray-400">Smart Contract Auditor</span>
                  </div>
                  <span className="text-xs px-2 py-1 bg-white/10 rounded">2022 - 2024</span>
                </div>
              </div>
            </BentoBox>
          </div>
        </section>

        {/* Projects Showcase */}
        <section id="projects" className="py-32 px-4 max-w-7xl mx-auto relative">
          <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-[#0052FF] rounded-full mix-blend-screen filter blur-[150px] opacity-10 pointer-events-none"></div>

          <Reveal className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold">Selected <span className="text-[#0052FF]">Works</span></h2>
              <p className="text-gray-400 mt-2">Building on the bleeding edge.</p>
            </div>
            <div className="hidden md:block">
              <span className="text-xs font-mono text-gray-500">// SCROLL_DOWN</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <Reveal key={idx} delay={idx * 100}>
                <div className="group relative bg-[#0a0a0a] rounded-3xl border border-white/5 hover:border-[#0052FF]/50 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#0052FF]/10 h-[400px] flex flex-col justify-between p-8">

                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0052FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <span className="text-[#0052FF] font-mono text-xs mb-2 block">{project.role}</span>
                      <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                    </div>
                    {/* BLOCKCHAIN LOGO DISPLAY */}
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center p-2 group-hover:bg-white/10 transition-colors border border-white/10">
                      {project.Logo && <project.Logo />}
                    </div>
                  </div>

                  <div className="relative z-10">
                    <p className="text-gray-400 mb-6 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="px-3 py-1 bg-white/5 rounded-full text-xs border border-white/5 text-gray-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Footer / Contact */}
        <section className="py-32 px-4 border-t border-white/5 bg-[#080808] relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-[0.2]"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <Reveal>
              <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8">
                LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0052FF] to-cyan-400 text-glow">BUILD</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12">
                Have an idea? Let's turn it into a deployable smart contract.
              </p>
              <a href="mailto:chidexandrew36@gmail.com" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-[#0052FF] hover:text-white transition-all transform hover:scale-105">
                <Mail size={20} /> Start a Project
              </a>
            </Reveal>

            <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
              <p>© 2026 Creo.eth.base</p>
              <div className="flex gap-8 mt-4 md:mt-0 font-mono">
                <a href="#" className="hover:text-[#0052FF] transition-colors">TWITTER</a>
                <a href="#" className="hover:text-[#0052FF] transition-colors">GITHUB</a>
                <a href="#" className="hover:text-[#0052FF] transition-colors">LINKEDIN</a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default App;