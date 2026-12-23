const { useState, useEffect, useRef } = React;

// --- Inline Crisp SVG Icons (zero external icon-font flakiness) ---
const Icon = ({ name, className = "w-5 h-5" }) => {
  const icons = {
    download: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
    github: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    nav: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
    music: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
    activity: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    shield: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </svg>
    ),
    watch: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="6" width="12" height="12" rx="3" />
        <path d="M9 6V3h6v3" />
        <path d="M9 18v3h6v-3" />
      </svg>
    ),
    cpu: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </svg>
    ),
    check: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    play: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    ),
    pause: (
      <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <rect x="6" y="4" width="4" height="16" />
        <rect x="14" y="4" width="4" height="16" />
      </svg>
    ),
    phone: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    bluetooth: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5" />
      </svg>
    ),
  };
  return icons[name] || null;
};

// --- Magnetic Glass Card Wrapper ---
const GlassCard = ({ children, className = "", onClick }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`liquid-glass rounded-2xl ${className}`}
    >
      {children}
    </div>
  );
};

// --- 8-LED Shift-Light Progress Divider ---
const ShiftLightDivider = () => {
  const leds = [
    { color: "#22C55E", delay: "0s" },
    { color: "#22C55E", delay: "0.12s" },
    { color: "#22C55E", delay: "0.24s" },
    { color: "#F59E0B", delay: "0.36s" },
    { color: "#F59E0B", delay: "0.48s" },
    { color: "#FF2A2A", delay: "0.60s" },
    { color: "#FF2A2A", delay: "0.72s" },
    { color: "#FF2A2A", delay: "0.84s" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-14 px-6 flex items-center gap-4">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-white/5" />
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10">
        {leds.map((led, idx) => (
          <span
            key={idx}
            className="w-2.5 h-2.5 rounded-full shift-led"
            style={{
              backgroundColor: led.color,
              boxShadow: `0 0 10px ${led.color}`,
              animationDelay: led.delay,
            }}
          />
        ))}
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-white/5" />
    </div>
  );
};

// --- RedLine OS Emblem ---
const RedLineEmblem = ({ size = 64 }) => (
  <div
    style={{ width: size, height: size }}
    className="rounded-2xl overflow-hidden bg-white/95 p-1 border border-white/25 shadow-[0_0_28px_rgba(255,42,42,0.5)] shrink-0 flex items-center justify-center"
  >
    <img
      src="./assets/logo.png"
      alt="RedLine OS Logo"
      className="w-full h-full object-contain"
    />
  </div>
);

// --- Main Application ---
function App() {
  // Live GitHub Release State
  const [release, setRelease] = useState({
    tag: "v2.4.0-rc",
    date: "Latest Build",
    size: "28.4 MB",
    apkUrl: "https://github.com/theRedDragonEmperor/Red-Line-OS/releases/latest/download/app-release.apk",
    loading: true,
  });

  useEffect(() => {
    fetch("https://api.github.com/repos/theRedDragonEmperor/Red-Line-OS/releases/latest")
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API unavailable");
        return res.json();
      })
      .then((data) => {
        const apkAsset = (data.assets || []).find((a) => a.name && a.name.endsWith(".apk"));
        const sizeMB = apkAsset ? `${(apkAsset.size / (1024 * 1024)).toFixed(1)} MB` : "28.4 MB";
        const dateStr = data.published_at
          ? new Date(data.published_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })
          : "Latest Build";
        setRelease({
          tag: data.tag_name || "latest",
          date: dateStr,
          size: sizeMB,
          apkUrl: apkAsset?.browser_download_url || "https://github.com/theRedDragonEmperor/Red-Line-OS/releases/tag/latest",
          loading: false,
        });
      })
      .catch(() => {
        setRelease((prev) => ({ ...prev, loading: false }));
      });
  }, []);

  // 3D Phone Mockup Interactive State
  const [tilt, setTilt] = useState({ x: 4, y: -8 });
  const [cockpitTheme, setCockpitTheme] = useState("RedLine Dark");
  const [brandAccent, setBrandAccent] = useState({ name: "Red", hex: "#FF2A2A" });
  const [mapStyle, setMapStyle] = useState("Stealth");
  const [isPlaying, setIsPlaying] = useState(true);
  const [routeProfile, setRouteProfile] = useState("Twisty");
  const [mediaSource, setMediaSource] = useState("MOCHY");
  const [leanAngle, setLeanAngle] = useState(-4);
  const [volume, setVolume] = useState(75);
  const [trackIndex, setTrackIndex] = useState(0);
  const [trackSeconds, setTrackSeconds] = useState(25);
  const [activeDockTab, setActiveDockTab] = useState("Nav");
  const [cockpitSpeed, setCockpitSpeed] = useState(0);
  const [flashlightOn, setFlashlightOn] = useState(false);

  const tracks = [
    { title: "Training Season", artist: "Dua Lipa", duration: 209, durationLabel: "3:29" },
    { title: "Nightcall (Synthwave)", artist: "Kavinsky", duration: 258, durationLabel: "4:18" },
    { title: "Blinding Lights", artist: "The Weeknd", duration: 200, durationLabel: "3:20" },
  ];
  const currentTrack = tracks[trackIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTrackSeconds((s) => (s + 1 >= currentTrack.duration ? 0 : s + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, currentTrack.duration]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const phoneContainerRef = useRef(null);
  const handlePhoneMouseMove = (e) => {
    if (!phoneContainerRef.current) return;
    const rect = phoneContainerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 14, y: nx * 18 });
  };
  const handlePhoneMouseLeave = () => setTilt({ x: 4, y: -8 });

  // Bento Grid Interactive Demo Tabs
  const [activeBentoTab, setActiveBentoTab] = useState("all");

  // Hardware & OBD-II Interactive Simulation
  const [obdRpm, setObdRpm] = useState(7400);
  const [obdGear, setObdGear] = useState(4);
  const [obdCoolant, setObdCoolant] = useState(86);

  const themes = ["RedLine Dark", "Sun Daylight", "OLED Minimal"];
  const accents = [
    { name: "Red", hex: "#FF2A2A" },
    { name: "KTM Orange", hex: "#FF6B00" },
    { name: "Kawa Green", hex: "#22C55E" },
    { name: "Yamaha Blue", hex: "#38BDF8" },
  ];
  const mapStyles = ["Stealth", "Terrain", "Satellite"];

  // Derived cockpit colors
  const isDaylight = cockpitTheme === "Sun Daylight";
  const isOled = cockpitTheme === "OLED Minimal";
  const screenBg = isDaylight
    ? "bg-slate-100 text-slate-900"
    : isOled
    ? "bg-black text-white"
    : "bg-[#090B10] text-slate-100";

  const mapBgStyle =
    mapStyle === "Terrain"
      ? "linear-gradient(135deg, #13221a 0%, #0d1712 100%)"
      : mapStyle === "Satellite"
      ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
      : isDaylight
      ? "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)"
      : "linear-gradient(135deg, #0b0e14 0%, #111827 100%)";

  const bentoCards = [
    {
      id: "nav",
      category: "Navigation",
      icon: "nav",
      accent: "#38BDF8",
      title: "Navigation & Touring",
      subtitle: "MapLibre Native + Keyless OSRM",
      points: [
        "Turn-by-turn routing: Twisty, Fastest, and Gravel profiles",
        "Open-Meteo live weather radar & storm alerts",
        "Speed Camera & Toll proximity warnings ahead",
      ],
      badge: "OSRM • 60 FPS",
    },
    {
      id: "media",
      category: "Media",
      icon: "music",
      accent: "#FF2A2A",
      title: "Media, Lyrics & Calls",
      subtitle: "Auto-Detects Mochy / Spotify / YT Music",
      points: [
        "Live synced Lyrics & ±15s glove-friendly podcast skip",
        "Call Bridge & non-intrusive Notification Ticker",
        "<240ms low-latency motorsport chimes",
      ],
      badge: "<240ms AUDIO",
    },
    {
      id: "telemetry",
      category: "Telemetry",
      icon: "activity",
      accent: "#22C55E",
      title: "Telemetry & Garage",
      subtitle: "50 Hz Phone-IMU Lean Angle",
      points: [
        "50 Hz IMU lean angle tracking with 0° instant calibrate",
        "Room-backed ride & fuel economy logs",
        "WhatsApp & IG Shareable Ride Summary PNG export",
      ],
      badge: "50 Hz IMU",
    },
    {
      id: "safety",
      category: "Safety",
      icon: "shield",
      accent: "#F59E0B",
      title: "Safety & OTA",
      subtitle: ">4.5G Radial 15s Crash SOS",
      points: [
        "Automatic >4.5G impact detection + Medical ICE Card",
        "Sidebar-tabbed Settings built for thick riding gloves",
        "In-App GitHub Auto-Update via secure FileProvider",
      ],
      badge: "ICE + OTA",
    },
  ];

  const visibleBento =
    activeBentoTab === "all"
      ? bentoCards
      : bentoCards.filter((c) => c.id === activeBentoTab);

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-100">
      {/* Background Layers */}
      <div className="fixed inset-0 hud-grid-bg pointer-events-none z-0" />
      <div className="fixed inset-0 crt-scanlines pointer-events-none z-50" />

      {/* Ambient Glows */}
      <div className="fixed -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-[#FF2A2A]/12 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="fixed top-1/2 -right-40 w-[520px] h-[520px] bg-[#38BDF8]/8 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050508]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <RedLineEmblem size={36} />
            <span className="font-orbitron font-bold tracking-wider text-sm sm:text-base text-white">
              REDLINE <span className="text-[#FF2A2A]">OS</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm text-slate-300">
            <a href="#cockpit" className="hover:text-white transition-colors">Cockpit</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#hardware" className="hover:text-white transition-colors">Hardware</a>
            <a href="#install" className="hover:text-white transition-colors">Install</a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22C55E]/10 border border-[#22C55E]/30 text-[#22C55E] text-xs font-mono-tabular">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              SYSTEM: READY
            </span>
            <a
              href={release.apkUrl}
              download
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF2A2A] hover:bg-[#e02424] text-white text-xs sm:text-sm font-semibold shadow-[0_0_20px_rgba(255,42,42,0.4)] transition-all"
            >
              <Icon name="download" className="w-4 h-4" />
              <span>APK</span>
            </a>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* 1. HERO SECTION + DIRECT APK DOWNLOAD */}
        <section className="pt-16 pb-10 sm:pt-24 sm:pb-16 px-4 sm:px-6 max-w-6xl mx-auto text-center animate-fade-up">
          <div className="inline-flex flex-col items-center">
            <RedLineEmblem size={76} />

            {/* Live GitHub Release Badge */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono-tabular text-slate-300">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span className="text-white font-semibold">{release.tag}</span>
              <span className="text-white/25">•</span>
              <span>{release.date}</span>
              <span className="text-white/25">•</span>
              <span className="text-[#38BDF8]">{release.size}</span>
            </div>
          </div>

          <h1 className="mt-7 font-orbitron font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
            REDLINE <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2A2A] via-red-400 to-[#38BDF8]">OS</span>
          </h1>

          <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed">
            A distraction-free, glove-friendly Android motorcycling cockpit OS.
            Built for 60fps landscape clarity, 50 Hz IMU lean telemetry, and instant Crash SOS.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={release.apkUrl}
              download
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[#FF2A2A] hover:bg-[#e02424] text-white font-semibold text-base shadow-[0_0_32px_rgba(255,42,42,0.45)] hover:shadow-[0_0_42px_rgba(255,42,42,0.65)] transition-all"
            >
              <Icon name="download" className="w-5 h-5" />
              <span>Download Latest APK</span>
            </a>

            <a
              href="https://github.com/theRedDragonEmperor/Red-Line-OS"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl liquid-glass text-slate-100 font-semibold text-base hover:text-white"
            >
              <Icon name="github" className="w-5 h-5" />
              <span>View on GitHub</span>
            </a>
          </div>
        </section>

        <ShiftLightDivider />

        {/* 2. INTERACTIVE 3D PHONE MOCKUP PREVIEW */}
        <section id="cockpit" className="px-4 sm:px-6 max-w-6xl mx-auto py-8">
          <div className="text-center mb-10">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              Interactive Cockpit Preview
            </span>
            <h2 className="mt-2 font-orbitron font-bold text-2xl sm:text-4xl text-white">
              60/40 Split-Screen. Glove-Ready.
            </h2>
          </div>

          {/* 3D Landscape Smartphone Chassis */}
          <div
            ref={phoneContainerRef}
            onMouseMove={handlePhoneMouseMove}
            onMouseLeave={handlePhoneMouseLeave}
            className="perspective-[1400px] flex justify-center"
          >
            <div
              className="w-full max-w-4xl rounded-[2.2rem] p-3 sm:p-4 liquid-glass border border-white/20 shadow-[0_35px_90px_rgba(0,0,0,0.85)] transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Inner Phone Screen — Exact RedLine OS Cockpit Layout */}
              <div className={`rounded-[1.6rem] overflow-hidden border border-white/10 ${screenBg} transition-colors duration-300`}>
                {/* 60% Map + 40% Media Deck */}
                <div className="grid grid-cols-1 md:grid-cols-5 min-h-[300px]">
                  {/* 60% Map (3 cols) */}
                  <div
                    className="md:col-span-3 p-3 relative flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10 overflow-hidden"
                    style={{ background: mapBgStyle }}
                  >
                    {/* Map Street / Terrain / Satellite Visual */}
                    <svg
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      viewBox="0 0 420 260"
                      preserveAspectRatio="none"
                    >
                      {mapStyle === "Satellite" && (
                        <g opacity="0.35">
                          <rect x="10" y="15" width="75" height="50" rx="4" fill="#334155" />
                          <rect x="100" y="20" width="90" height="40" rx="4" fill="#1e293b" />
                          <rect x="210" y="10" width="110" height="55" rx="4" fill="#3f6212" />
                          <rect x="330" y="20" width="80" height="60" rx="4" fill="#334155" />
                          <rect x="20" y="150" width="95" height="65" rx="4" fill="#365314" />
                          <rect x="270" y="160" width="120" height="75" rx="4" fill="#1e293b" />
                        </g>
                      )}
                      {mapStyle === "Terrain" && (
                        <g fill="none" stroke="#22C55E" strokeWidth="1" opacity="0.25">
                          <path d="M -20 60 Q 90 20 200 70 T 440 40" />
                          <path d="M -20 100 Q 110 60 220 110 T 440 80" />
                          <path d="M -20 140 Q 130 100 240 150 T 440 120" />
                          <path d="M -20 180 Q 150 140 260 190 T 440 160" />
                        </g>
                      )}
                      {/* Road Network */}
                      <g
                        fill="none"
                        stroke={isDaylight ? "rgba(15,23,42,0.22)" : "rgba(255,255,255,0.14)"}
                        strokeLinecap="round"
                      >
                        <path d="M 0 120 L 420 95" strokeWidth="3" />
                        <path d="M 90 0 L 135 260" strokeWidth="2.5" />
                        <path d="M 275 0 L 245 260" strokeWidth="2.5" />
                        <path d="M 0 210 Q 160 180 420 220" strokeWidth="2" />
                      </g>
                      {/* Active Route Path */}
                      <path
                        d="M 45 235 Q 130 190 175 130 T 305 85 T 395 30"
                        fill="none"
                        stroke={brandAccent.hex}
                        strokeWidth="5"
                        strokeLinecap="round"
                        opacity="0.9"
                      />
                    </svg>

                    {/* Top Row: Free Ride Card + Route/GPX & Speed Limit 80 */}
                    <div className="relative z-10 flex items-start justify-between gap-2">
                      <div className="px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 flex items-center gap-2.5 text-white">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: brandAccent.hex }}
                        >
                          <Icon name="nav" className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm leading-tight">Free Ride</div>
                          <div className="text-[10px] text-slate-400">Tap Route / GPX to navigate</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setRouteProfile((p) => (p === "Twisty" ? "Fastest" : p === "Fastest" ? "Gravel" : "Twisty"))}
                          className="px-2.5 py-1.5 rounded-lg bg-black/75 border border-white/15 text-[10px] font-mono-tabular text-slate-200 hover:bg-black/90"
                        >
                          🔍 Route / {routeProfile}
                        </button>
                        <div className="w-8 h-8 rounded-full bg-white border-[3px] border-[#FF2A2A] flex items-center justify-center text-black font-bold text-xs font-mono-tabular shadow">
                          80
                        </div>
                        <div className="w-8 h-8 rounded-full bg-black/80 border border-[#FF2A2A]/70 flex flex-col items-center justify-center text-[7px] font-mono-tabular text-white">
                          <span className="w-2 h-2 rounded-full bg-[#FF2A2A] mb-0.5" />
                          AUTO
                        </div>
                      </div>
                    </div>

                    {/* Center Rider Marker */}
                    <div className="relative z-10 my-8 flex items-center justify-center">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center border"
                        style={{
                          backgroundColor: `${brandAccent.hex}28`,
                          borderColor: `${brandAccent.hex}80`,
                        }}
                      >
                        <div className="w-5 h-7 rounded-full bg-white border-2 border-black flex items-center justify-center shadow-lg">
                          <div className="w-2.5 h-3.5 rounded-full" style={{ backgroundColor: brandAccent.hex }} />
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row: Hazard/Mic/Fuel/Traffic + Satellite/Recenter */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="px-2.5 py-1.5 rounded-xl bg-black/75 border border-white/15 flex items-center gap-2.5 text-xs">
                        <span className="text-amber-400">▲</span>
                        <span className="text-[#38BDF8]">🎙</span>
                        <span className="text-slate-300">⛽</span>
                        <span className="text-[#22C55E]">🚦</span>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-xl bg-black/75 border border-white/15 flex items-center gap-2.5 text-[10px] font-mono-tabular text-slate-200">
                        <button
                          type="button"
                          onClick={() => setMapStyle((m) => (m === "Stealth" ? "Terrain" : m === "Terrain" ? "Satellite" : "Stealth"))}
                          className="hover:text-white"
                        >
                          {mapStyle}
                        </button>
                        <span>🔊</span>
                        <button
                          type="button"
                          onClick={() => setLeanAngle(0)}
                          className="hover:text-[#38BDF8]"
                        >
                          ◎ Recenter
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 40% Media Deck (2 cols) */}
                  <div
                    className="md:col-span-2 p-3.5 flex flex-col justify-between border-t md:border-t-0"
                    style={{
                      background: isDaylight
                        ? "linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%)"
                        : `linear-gradient(160deg, ${brandAccent.hex}22 0%, #090608 65%)`,
                    }}
                  >
                    {/* Top Row: AUTO • MOCHY + Mini Controls */}
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaSource((s) => (s === "MOCHY" ? "SPOTIFY" : s === "SPOTIFY" ? "YT MUSIC" : "MOCHY"))}
                        className="px-2.5 py-1 rounded-lg bg-black/60 border border-white/15 text-[10px] font-mono-tabular text-white flex items-center gap-1.5"
                      >
                        <span className="w-2 h-2 rounded-sm bg-[#22C55E]" />
                        <span>AUTO • {mediaSource}</span>
                      </button>
                      <div className="px-2 py-1 rounded-lg bg-black/50 border border-white/10 flex items-center gap-2 text-[10px] text-slate-300">
                        <span>▤</span>
                        <span>⇄</span>
                        <span>↻</span>
                        <span>≡</span>
                      </div>
                    </div>

                    {/* Middle Row: Album Art + Track Info + Volume */}
                    <div className="my-3 flex items-center gap-3">
                      <img
                        src="./assets/logo.png"
                        alt="Album Art"
                        className="w-20 h-20 rounded-xl object-cover bg-white/95 p-1 border shrink-0"
                        style={{ borderColor: `${brandAccent.hex}66` }}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono-tabular tracking-widest uppercase" style={{ color: brandAccent.hex }}>
                            LIVE TELEMETRY
                          </span>
                          <span className="flex items-end gap-0.5 h-3">
                            <span className="w-0.5 h-1.5 rounded-full" style={{ backgroundColor: brandAccent.hex }} />
                            <span className="w-0.5 h-3 rounded-full" style={{ backgroundColor: brandAccent.hex }} />
                            <span className="w-0.5 h-2 rounded-full" style={{ backgroundColor: brandAccent.hex }} />
                            <span className="w-0.5 h-2.5 rounded-full" style={{ backgroundColor: brandAccent.hex }} />
                          </span>
                        </div>
                        <div className="font-bold text-sm sm:text-base truncate mt-0.5">{currentTrack.title}</div>
                        <div className="text-xs opacity-70 truncate">{currentTrack.artist}</div>

                        {/* Volume Bar */}
                        <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-mono-tabular">
                          <button
                            type="button"
                            onClick={() => setVolume((v) => Math.max(0, v - 10))}
                            className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20"
                          >
                            −
                          </button>
                          <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden">
                            <div className="h-full rounded-full transition-all" style={{ width: `${volume}%`, backgroundColor: brandAccent.hex }} />
                          </div>
                          <span>{volume}%</span>
                          <button
                            type="button"
                            onClick={() => setVolume((v) => Math.min(100, v + 10))}
                            className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-white/20"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-2 text-[10px] font-mono-tabular opacity-80 mb-2.5">
                      <span>{formatTime(trackSeconds)}</span>
                      <div className="flex-1 h-1 rounded-full bg-white/15 relative overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, (trackSeconds / currentTrack.duration) * 100)}%`,
                            backgroundColor: brandAccent.hex,
                          }}
                        />
                      </div>
                      <span>{currentTrack.durationLabel}</span>
                    </div>

                    {/* Glove-Friendly Transport Controls */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
                          setTrackSeconds(0);
                        }}
                        className="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold active:scale-95 transition-transform"
                      >
                        ⏮
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="py-2.5 rounded-xl text-white font-bold text-xs flex items-center justify-center transition-transform active:scale-95"
                        style={{ backgroundColor: brandAccent.hex }}
                      >
                        <Icon name={isPlaying ? "pause" : "play"} className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTrackIndex((i) => (i + 1) % tracks.length);
                          setTrackSeconds(0);
                        }}
                        className="py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold active:scale-95 transition-transform"
                      >
                        ⏭
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom 2-Layer OS Taskbar */}
                <div className="border-t border-white/10 bg-[#0A0C10] text-slate-200 px-3 py-2 space-y-2">
                  {/* Layer 1: Telemetry Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-tabular">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCockpitSpeed((s) => (s === 0 ? 84 : s === 84 ? 118 : 0))}
                        className="px-2 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10"
                      >
                        SPD <strong className="text-white">{cockpitSpeed} km/h</strong>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLeanAngle((a) => (a === 0 ? -4 : a === -4 ? 18 : 0))}
                        className="px-2 py-1 rounded bg-white/5 border border-white/10 hover:bg-white/10"
                      >
                        LEAN <strong className="text-white">{leanAngle}°</strong>
                      </button>
                      <span className="px-2 py-1 rounded bg-white/5 border border-white/10">COV <strong className="text-white">0.0 km</strong></span>
                      <span className="hidden sm:inline px-2 py-1 rounded bg-white/5 border border-white/10">ALT <strong className="text-white">412 m</strong></span>
                      <span className="hidden sm:inline px-2 py-1 rounded bg-white/5 border border-white/10">WTH <strong className="text-[#38BDF8]">28°C • Cloudy</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[#22C55E]">● GPS</span>
                      <span>40%</span>
                    </div>
                  </div>

                  {/* Layer 2: Glove-Friendly Dock */}
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium">
                    <div className="flex items-center gap-1.5 overflow-x-auto">
                      <div className="px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-1.5">
                        <span className="text-amber-400">☀</span>
                        <div className="w-10 h-1 rounded-full bg-amber-400/70" />
                      </div>
                      {["Nav", "Library", "Rides"].map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setActiveDockTab(tab)}
                          className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 transition-all ${
                            activeDockTab === tab
                              ? "text-white"
                              : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
                          }`}
                          style={activeDockTab === tab ? { backgroundColor: brandAccent.hex } : undefined}
                        >
                          {tab === "Nav" ? "▲ Nav" : tab}
                        </button>
                      ))}
                      <span className="px-2.5 py-1.5 rounded-lg bg-[#FF2A2A]/15 border border-[#FF2A2A]/30 text-[#FF2A2A] font-mono-tabular">
                        42°C
                      </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-1.5">
                      <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">📷</span>
                      <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">📞</span>
                      <button
                        type="button"
                        onClick={() => setFlashlightOn((f) => !f)}
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${
                          flashlightOn ? "bg-amber-400/25 border-amber-400 text-amber-300" : "bg-white/5 border-white/10"
                        }`}
                      >
                        🔦
                      </button>
                      <span className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">⚙</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Quick-Toggles */}
          <div className="mt-8 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Theme Toggle */}
            <GlassCard className="p-4">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-slate-400 mb-2.5">
                Cockpit Theme
              </div>
              <div className="flex flex-wrap gap-1.5">
                {themes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCockpitTheme(t)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      cockpitTheme === t
                        ? "bg-white text-black font-semibold"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* Brand Accent Toggle */}
            <GlassCard className="p-4">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-slate-400 mb-2.5">
                Brand Accent
              </div>
              <div className="flex flex-wrap gap-1.5">
                {accents.map((a) => (
                  <button
                    key={a.name}
                    type="button"
                    onClick={() => setBrandAccent(a)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all ${
                      brandAccent.name === a.name
                        ? "bg-white/15 text-white border border-white/30"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: a.hex }} />
                    <span>{a.name}</span>
                  </button>
                ))}
              </div>
            </GlassCard>

            {/* Map Style Toggle */}
            <GlassCard className="p-4">
              <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-slate-400 mb-2.5">
                Map Style
              </div>
              <div className="flex flex-wrap gap-1.5">
                {mapStyles.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMapStyle(m)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      mapStyle === m
                        ? "bg-[#38BDF8] text-black font-semibold"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        <ShiftLightDivider />

        {/* 3. LIVE FEATURE BENTO GRID */}
        <section id="features" className="px-4 sm:px-6 max-w-6xl mx-auto py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#FF2A2A]">
                Core Architecture
              </span>
              <h2 className="mt-2 font-orbitron font-bold text-2xl sm:text-4xl text-white">
                Built for the Tarmac.
              </h2>
            </div>

            {/* Interactive Demo Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Systems" },
                { id: "nav", label: "Navigation" },
                { id: "media", label: "Media & Calls" },
                { id: "telemetry", label: "Telemetry" },
                { id: "safety", label: "Safety & OTA" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveBentoTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono-tabular transition-all ${
                    activeBentoTab === tab.id
                      ? "bg-[#FF2A2A] text-white shadow-[0_0_16px_rgba(255,42,42,0.4)]"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleBento.map((card) => (
              <GlassCard key={card.id} className="p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10"
                      style={{ backgroundColor: `${card.accent}18`, color: card.accent }}
                    >
                      <Icon name={card.icon} className="w-5 h-5" />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono-tabular border"
                      style={{
                        color: card.accent,
                        borderColor: `${card.accent}40`,
                        backgroundColor: `${card.accent}12`,
                      }}
                    >
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-orbitron font-bold text-xl text-white">{card.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{card.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                    {card.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: card.accent }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        <ShiftLightDivider />

        {/* 4. HARDWARE & COMPANION SHOWCASE */}
        <section id="hardware" className="px-4 sm:px-6 max-w-6xl mx-auto py-8">
          <div className="text-center mb-10">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#22C55E]">
              Hardware & Companions
            </span>
            <h2 className="mt-2 font-orbitron font-bold text-2xl sm:text-4xl text-white">
              Wrist Haptics & Bike ECU Sync
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WearOS + Apple Watch BLE GATT */}
            <GlassCard className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#38BDF8]/15 text-[#38BDF8] flex items-center justify-center border border-[#38BDF8]/30">
                    <Icon name="watch" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg text-white">WearOS + Apple Watch</h3>
                    <p className="text-xs font-mono-tabular text-slate-400">BLE GATT Companion</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#22C55E]/15 text-[#22C55E] text-xs font-mono-tabular flex items-center gap-1.5">
                  <Icon name="bluetooth" className="w-3.5 h-3.5" />
                  PAIRED
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Keep your eyes on the apex. Receive distinct wrist haptic pulses for upcoming turns,
                overspeed warnings, and instant SOS trigger confirmation over low-energy BLE GATT.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center font-mono-tabular text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#38BDF8] font-bold">2x PULSE</div>
                  <div className="text-slate-400 mt-1">Turn Alert</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#FF2A2A] font-bold">3x RAPID</div>
                  <div className="text-slate-400 mt-1">Overspeed</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-[#22C55E] font-bold">LONG</div>
                  <div className="text-slate-400 mt-1">SOS Armed</div>
                </div>
              </div>
            </GlassCard>

            {/* Optional OBD-II ELM327/BLE Bike Sync */}
            <GlassCard className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FF2A2A]/15 text-[#FF2A2A] flex items-center justify-center border border-[#FF2A2A]/30">
                    <Icon name="cpu" className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-orbitron font-bold text-lg text-white">OBD-II ELM327 / BLE</h3>
                    <p className="text-xs font-mono-tabular text-slate-400">Optional Bike ECU Sync</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setObdRpm((r) => (r >= 11500 ? 4200 : r + 1400));
                    setObdGear((g) => (g >= 6 ? 2 : g + 1));
                    setObdCoolant((c) => (c >= 96 ? 82 : c + 3));
                  }}
                  className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-mono-tabular text-white transition-colors"
                >
                  Rev Test
                </button>
              </div>

              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Plug in any standard ELM327 Bluetooth/BLE adapter to stream live ECU telemetry
                directly into your cockpit HUD.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2.5 text-center font-mono-tabular">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-slate-400">GEAR</div>
                  <div className="text-2xl font-bold text-white mt-0.5">{obdGear}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-slate-400">RPM</div>
                  <div className="text-2xl font-bold text-[#FF2A2A] mt-0.5">{obdRpm}</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-slate-400">COOLANT</div>
                  <div className="text-2xl font-bold text-[#38BDF8] mt-0.5">{obdCoolant}°C</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        <ShiftLightDivider />

        {/* 5. SYSTEM REQUIREMENTS & INSTALLATION GUIDE */}
        <section id="install" className="px-4 sm:px-6 max-w-4xl mx-auto py-8 pb-24">
          <GlassCard className="p-7 sm:p-10">
            <div className="text-center mb-8">
              <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
                System Requirements & Setup
              </span>
              <h2 className="mt-2 font-orbitron font-bold text-2xl sm:text-3xl text-white">
                Ready in 4 Steps
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  step: "01",
                  title: "Android 8.0+ (minSdk 26)",
                  desc: "Install the signed APK from GitHub Releases on any modern Android handset.",
                },
                {
                  step: "02",
                  title: "Landscape Handlebar Mount",
                  desc: "RedLine OS locks to landscape orientation for optimal 60/40 cockpit ergonomics.",
                },
                {
                  step: "03",
                  title: "Notification Access",
                  desc: "Grant Notification Access to enable the Media Bridge, synced lyrics, and Call Ticker.",
                },
                {
                  step: "04",
                  title: "Battery Unrestricted",
                  desc: "Set Battery optimization to Unrestricted so 50 Hz IMU & Crash SOS never sleep.",
                },
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex gap-3.5">
                  <div className="font-mono-tabular text-sm font-bold text-[#FF2A2A] shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm flex items-center gap-1.5">
                      <span>{item.title}</span>
                      <Icon name="check" className="w-4 h-4 text-[#22C55E]" />
                    </div>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 text-center text-xs text-slate-400 font-mono-tabular">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>REDLINE OS • DISTRACTION-FREE MOTORCYCLING COCKPIT</span>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/theRedDragonEmperor/Red-Line-OS"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub Repo
            </a>
            <a
              href={release.apkUrl}
              download
              className="text-[#FF2A2A] hover:underline"
            >
              Latest APK
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
