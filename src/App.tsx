/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent, MouseEvent, FormEvent, CSSProperties } from "react";
import { 
  Heart, 
  Sparkles, 
  Clock, 
  Gift, 
  BookOpen, 
  Camera, 
  CheckCircle, 
  Play, 
  Pause, 
  Award, 
  HelpCircle, 
  Calendar, 
  Upload, 
  Trash2, 
  ChevronLeft, 
  ChevronRight, 
  HeartCrack,
  Smile,
  Instagram,
  RefreshCw,
  Plus,
  Compass,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MEMORIES_DATA, LOVELY_QUOTES, LOVE_QUIZ_QUESTIONS, MILESTONES_DATA, DEFAULT_PHOTOS } from "./utils/data";
import { storePhoto, getPhoto, getAllPhotos, clearAllPhotos, openDB } from "./utils/db";
import { LoveMemory, LoveQuote, QuoteCategory, QuizQuestion, LoveMilestone } from "./types";

// Class-based Web Audio soundscape to bypass external volume loads and play serene, tape-loop organic chords
class LoveSoundscape {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private intervalId: any = null;
  private activeNodes: { osc: OscillatorNode; gain: GainNode }[] = [];

  constructor() {}

  start() {
    if (this.isPlaying) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.isPlaying = true;

      // Romantic loop chord progression (Fmaj9 -> Cmaj9 -> Am9 -> G6/11) in cozy frequencies
      const progression = [
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9 (F3, A3, C4, E4, G4)
        [130.81, 196.00, 246.94, 293.66, 329.63], // Cmaj9 (C3, G3, B3, D4, E4)
        [110.00, 164.81, 220.00, 261.63, 329.63], // Am9 (A2, E3, A3, C4, E4)
        [146.83, 196.00, 220.00, 293.66, 329.63]  // G6/9 (G2, G3, A3, D4, E4)
      ];

      let chordIdx = 0;
      const playChord = () => {
        if (!this.ctx || !this.isPlaying) return;
        
        const now = this.ctx.currentTime;
        // Exponential fade-out for overlapping active chords
        this.activeNodes.forEach(node => {
          try {
            node.gain.gain.setValueAtTime(node.gain.gain.value, now);
            node.gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
            setTimeout(() => {
              try { node.osc.stop(); } catch(e){}
            }, 2000);
          } catch(e){}
        });
        this.activeNodes = [];

        const freqs = progression[chordIdx];
        freqs.forEach((freq, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();

          // Smooth warm triangle wave on root, sweet sine waves on top harmonies
          osc.type = idx === 0 ? "triangle" : "sine";
          osc.frequency.setValueAtTime(freq, now);

          // Attack/release ramp to keep it incredibly soft and background-friendly
          gain.gain.setValueAtTime(0, now);
          const baseVolume = idx === 0 ? 0.04 : 0.02;
          gain.gain.linearRampToValueAtTime(baseVolume, now + 1.5);

          osc.connect(gain);
          gain.connect(this.ctx.destination);

          osc.start(now);
          this.activeNodes.push({ osc, gain });
        });

        chordIdx = (chordIdx + 1) % progression.length;
      };

      playChord();
      this.intervalId = setInterval(playChord, 5200);
    } catch (e) {
      console.error("Audio Synthesis Sandbox failure: ", e);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    const stopTime = this.ctx ? this.ctx.currentTime : 0;
    this.activeNodes.forEach(node => {
      try {
        node.gain.gain.setValueAtTime(node.gain.gain.value, stopTime);
        node.gain.gain.exponentialRampToValueAtTime(0.0001, stopTime + 0.6);
        setTimeout(() => {
          try { node.osc.stop(); } catch(e){}
        }, 800);
      } catch(e){}
    });
    this.activeNodes = [];
    if (this.ctx) {
      this.ctx.close().then(() => {
        this.ctx = null;
      });
    }
  }
}

const synthPlayer = new LoveSoundscape();

export default function App() {
  // Navigation & State Management
  const [activeTab, setActiveTab] = useState<"album" | "quotes" | "quiz" | "milestones">("album");
  const [timePassed, setTimePassed] = useState({
    years: 2,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  // Photo library uploader store
  const [uploadedPhotos, setUploadedPhotos] = useState<Record<string, string>>({});
  const [activeMemoryDetail, setActiveMemoryDetail] = useState<LoveMemory | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; delay: number; left: number; scale: number; speed: number }[]>([]);

  // Fortune quotes generator
  const [currentFortune, setCurrentFortune] = useState<LoveQuote | null>(null);
  const [isFortuneSpinning, setIsFortuneSpinning] = useState(false);
  const [selectedQuoteTab, setSelectedQuoteTab] = useState<string>("all");

  // Love Quiz state
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<string | null>(null);
  const [quizSuccessMessage, setQuizSuccessMessage] = useState<string | null>(null);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showCertificateLetter, setShowCertificateLetter] = useState(false);
  const [quizShowHint, setQuizShowHint] = useState(false);

  // Milestones future state additions
  const [milestones, setMilestones] = useState<LoveMilestone[]>(MILESTONES_DATA);
  const [newPromiseTitle, setNewPromiseTitle] = useState("");
  const [newPromiseDesc, setNewPromiseDesc] = useState("");
  const [showAddPromiseModal, setShowAddPromiseModal] = useState(false);

  // Bulk Import Helper banner — hidden by default since the 20 photos are now bundled with the site.
  const [showBulkBanner, setShowBulkBanner] = useState(false);

  // Initialize love countdown since June 13, 2024 at 10:00 AM
  useEffect(() => {
    const startDate = new Date("2024-06-13T10:00:00");
    
    const calculateTime = () => {
      const now = new Date();
      let diffMs = now.getTime() - startDate.getTime();
      
      if (diffMs < 0) diffMs = 0;
      
      const secondsTotal = Math.floor(diffMs / 1000);
      const minutesTotal = Math.floor(secondsTotal / 60);
      const hoursTotal = Math.floor(minutesTotal / 60);
      const daysTotal = Math.floor(hoursTotal / 24);
      
      // Breakdown estimate
      const years = Math.floor(daysTotal / 365);
      const remainingDaysAfterYears = daysTotal % 365;
      const months = Math.floor(remainingDaysAfterYears / 30);
      const days = remainingDaysAfterYears % 30;
      
      const hours = hoursTotal % 24;
      const minutes = minutesTotal % 60;
      const seconds = secondsTotal % 60;

      setTimePassed({ years, months, days, hours, minutes, seconds });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Hydrate photographs from local IndexedDB
  useEffect(() => {
    const loadImages = async () => {
      try {
        const stored = await getAllPhotos();
        setUploadedPhotos(stored);
      } catch (err) {
        console.error("Failed to load local image cache", err);
      }
    };
    loadImages();

    // Spawn 18 drifting love heart bubbles dynamically
    const hearts = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 12,
      left: Math.random() * 95,
      scale: 0.5 + Math.random() * 0.8,
      speed: 15 + Math.random() * 10,
    }));
    setFloatingHearts(hearts);

    // Load custom promises from local storage
    const custom = localStorage.getItem("TwoYearsCustomPromises");
    if (custom) {
      try {
        const parsed = JSON.parse(custom) as LoveMilestone[];
        setMilestones([...MILESTONES_DATA, ...parsed]);
      } catch (e) {
        console.error("Local storage claims are empty: ", e);
      }
    }
  }, []);

  // Auto-play toggle synthesizer
  const toggleSoundscape = () => {
    if (isMusicPlaying) {
      synthPlayer.stop();
      setIsMusicPlaying(false);
    } else {
      synthPlayer.start();
      setIsMusicPlaying(true);
    }
  };

  // Custom single file uploader
  const handlePhotoUpload = async (sceneId: string, event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files[0]) {
      try {
        const file = files[0];
        const base64 = await storePhoto(sceneId, file);
        setUploadedPhotos(prev => ({
          ...prev,
          [sceneId]: base64
        }));
      } catch (err) {
        alert("Ops, there was an issue storing this photo. Try a smaller file format.");
      }
    }
  };

  // Bulk files importer
  const handleBulkUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const sortedFiles = Array.from(files).sort((a, b) => (a as File).name.localeCompare((b as File).name));
      const updatedMap: Record<string, string> = { ...uploadedPhotos };
      
      let uploadCount = 0;
      for (let i = 0; i < sortedFiles.length; i++) {
        const file = sortedFiles[i] as File;
        const sceneId = `scene-${i + 1}`;
        if (i < 20) {
          try {
            const base64 = await storePhoto(sceneId, file);
            updatedMap[sceneId] = base64;
            uploadCount++;
          } catch (err) {
            console.error(`Error saving file index ${i}: `, err);
          }
        }
      }
      setUploadedPhotos(updatedMap);
      alert(`Success! Successfully matched and stored ${uploadCount} lovely photos sequentially into your Love Archive corkboard! 🌹`);
      setShowBulkBanner(false);
    }
  };

  // Remove single photo
  const handleRemovePhoto = async (sceneId: string, event: MouseEvent) => {
    event.stopPropagation();
    if (confirm("Are you sure you want to remove your photo from this memory slot?")) {
      const updated = { ...uploadedPhotos };
      delete updated[sceneId];
      setUploadedPhotos(updated);
      
      // Update IndexedDB
      try {
        const db = await openDB();
        const tx = db.transaction("photos", "readwrite");
        tx.objectStore("photos").delete(sceneId);
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Clear all memories safely
  const handleResetArchive = async () => {
    if (confirm("🚨 This will remove any photos you uploaded as overrides and restore all the original bundled photos. Do you wish to continue?")) {
      try {
        await clearAllPhotos();
        setUploadedPhotos({});
        alert("Done! Your gallery now shows the original 20 photos again. 🌹");
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Random quotes spinner
  const spinFortuneScroll = () => {
    setIsFortuneSpinning(true);
    setCurrentFortune(null);
    setTimeout(() => {
      const categories = LOVELY_QUOTES;
      const random = categories[Math.floor(Math.random() * categories.length)];
      setCurrentFortune(random);
      setIsFortuneSpinning(false);
    }, 900);
  };

  // Check quiz option answers
  const handleQuizAnswer = (option: string) => {
    if (quizAnswered) return;
    setQuizSelectedOption(option);
    setQuizAnswered(true);
    
    const currentQ = LOVE_QUIZ_QUESTIONS[currentQuizIndex];
    if (option === currentQ.correctAnswer) {
      setQuizScore(prev => prev + 1);
      setQuizSuccessMessage(currentQ.successMessage);
    } else {
      setQuizSuccessMessage(null);
    }
  };

  // Navigate love quiz
  const handleNextQuiz = () => {
    setQuizAnswered(false);
    setQuizSelectedOption(null);
    setQuizSuccessMessage(null);
    setQuizShowHint(false);

    if (currentQuizIndex + 1 < LOVE_QUIZ_QUESTIONS.length) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizCompleted(false);
    setCurrentQuizIndex(0);
    setQuizScore(0);
    setQuizAnswered(false);
    setQuizSelectedOption(null);
    setQuizSuccessMessage(null);
    setShowCertificateLetter(false);
    setQuizShowHint(false);
  };

  // Add custom romantic promise
  const handleAddPromise = (e: FormEvent) => {
    e.preventDefault();
    if (!newPromiseTitle.trim()) return;

    const newPromise: LoveMilestone = {
      id: `custom-${Date.now()}`,
      title: newPromiseTitle,
      dateString: "Future & Beyond",
      description: newPromiseDesc || "A precious promise we will cherish side by side.",
      isCompleted: false,
      category: "promise"
    };

    const updatedMilestones = [...milestones, newPromise];
    setMilestones(updatedMilestones);

    // Save customized promises locally
    const customOnly = updatedMilestones.filter(m => m.id.startsWith("custom-"));
    localStorage.setItem("TwoYearsCustomPromises", JSON.stringify(customOnly));

    setNewPromiseTitle("");
    setNewPromiseDesc("");
    setShowAddPromiseModal(false);
  };

  // Remove a custom promise
  const handleRemoveCustomPromise = (id: string) => {
    const updated = milestones.filter(m => m.id !== id);
    setMilestones(updated);
    const customOnly = updated.filter(m => m.id.startsWith("custom-"));
    localStorage.setItem("TwoYearsCustomPromises", JSON.stringify(customOnly));
  };

  // Effective photo for a slot: a user-uploaded override (IndexedDB) wins, else the bundled default photo.
  const photoFor = (sceneId: string): string | undefined => uploadedPhotos[sceneId] || DEFAULT_PHOTOS[sceneId];

  // Number of slots currently showing a photo (bundled defaults + any uploads)
  const loadedCount = MEMORIES_DATA.filter(m => !!photoFor(m.id)).length;

  // Categories helper filter
  const filteredMemories = selectedCategory === "all"
    ? MEMORIES_DATA
    : MEMORIES_DATA.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen relative font-sans text-sleek-text bg-sleek-bg select-none pb-24 overflow-hidden">
      
      {/* Background drifting parallax heart bubbles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute bottom-0 text-sleek-accent/15 animate-float-heart"
            style={{
              left: `${heart.left}%`,
              "--float-delay": `${heart.delay}s`,
              "--float-duration": `${heart.speed}s`,
              "--float-offset": `${(heart.id % 2 === 0 ? 1 : -1) * (50 + heart.id * 8)}px`,
              transform: `scale(${heart.scale})`,
            } as CSSProperties}
          >
            <Heart size={28} className="fill-current" />
          </div>
        ))}
      </div>

      {/* Floating Header Navigation */}
      <nav id="love-header" className="sticky top-4 left-0 right-0 z-40 mx-auto w-full max-w-4xl px-4">
        <div className="bg-white/90 backdrop-blur-md border border-sleek-border rounded-full py-2.5 px-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <Heart size={20} className="text-sleek-accent fill-sleek-secondary animate-pulse" />
            <span className="font-serif font-bold text-lg text-sleek-primary tracking-tight">Two Years of Us</span>
          </div>

          <div className="flex items-center gap-1.5 md:gap-4 text-xs md:text-sm font-medium">
            <button 
              id="btn-album"
              onClick={() => setActiveTab("album")}
              className={`px-3 py-1.5 rounded-full transition ${activeTab === "album" ? "bg-sleek-primary text-white" : "hover:bg-sleek-box text-sleek-muted"}`}
            >
              Timeline
            </button>
            <button 
              id="btn-quotes"
              onClick={() => setActiveTab("quotes")}
              className={`px-3 py-1.5 rounded-full transition ${activeTab === "quotes" ? "bg-sleek-primary text-white" : "hover:bg-sleek-box text-sleek-muted"}`}
            >
              Quotes File
            </button>
            <button 
              id="btn-quiz"
              onClick={() => setActiveTab("quiz")}
              className={`px-3 py-1.5 rounded-full transition ${activeTab === "quiz" ? "bg-sleek-primary text-white" : "hover:bg-sleek-box text-sleek-muted"}`}
            >
              Love Quiz
            </button>
            <button 
              id="btn-milestones"
              onClick={() => setActiveTab("milestones")}
              className={`px-3 py-1.5 rounded-full transition ${activeTab === "milestones" ? "bg-sleek-primary text-white" : "hover:bg-sleek-box text-sleek-muted"}`}
            >
              Promises
            </button>
          </div>

          <button 
            id="btn-synth-audio"
            onClick={toggleSoundscape}
            className={`p-2 rounded-full border transition flex items-center justify-center ${isMusicPlaying ? "bg-sleek-box border-sleek-accent text-sleek-primary animate-bounce" : "bg-white border-sleek-border text-sleek-muted hover:bg-sleek-box"}`}
            title="Ambient Music soundscape"
          >
            {isMusicPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-12 relative z-10">
        
        {/* HERO ANNOUNCEMENT SECTION */}
        <section id="hero-announcement" className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1 border border-sleek-border rounded-full bg-sleek-box text-sleek-primary text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles size={12} className="fill-current animate-pulse text-sleek-accent" /> June 13, 2024 to June 13, 2026
          </div>
          
          <span className="text-[10px] uppercase tracking-[0.3em] text-sleek-muted font-semibold mb-2 block">Two Year Anniversary</span>
          <h1 className="font-serif font-light italic tracking-tight text-5xl sm:text-6xl md:text-7xl text-sleek-primary leading-tight">
            Our Beautiful <br/>
            <span className="font-sans font-black uppercase tracking-widest text-sleek-accent text-3xl sm:text-4xl md:text-5xl block mt-2">Love Story</span>
          </h1>
          
          <p className="mt-4 text-base sm:text-lg text-sleek-text/90 font-light tracking-wide max-w-xl mx-auto leading-relaxed italic">
            Welcome to our secret digital sanctuary, my angel. Today marks exactly <span className="font-semibold text-sleek-primary border-b border-sleek-accent">730 days</span> since we set out on this golden voyage. Here is our map of smiles, silliness, and forever promises.
          </p>

          {/* REALTIME TICKING countdown clock */}
          <div className="mt-8 bg-white/50 border border-sleek-border/80 rounded-2xl p-6 shadow-sm max-w-2xl mx-auto">
            <div className="text-xs font-mono tracking-widest uppercase text-sleek-muted flex items-center justify-center gap-1.5 mb-4 font-semibold">
              <Clock size={13} className="text-sleek-accent" /> Time elapsed in our love journey:
            </div>
            
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 select-all">
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-light text-sleek-primary">{timePassed.years}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Years</span>
              </div>
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-light text-sleek-primary">{timePassed.months}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Months</span>
              </div>
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-light text-sleek-primary">{timePassed.days}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Days</span>
              </div>
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-light text-sleek-primary">{timePassed.hours}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Hours</span>
              </div>
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-light text-sleek-primary">{timePassed.minutes}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Minutes</span>
              </div>
              <div className="bg-white border border-sleek-border rounded-xl p-3 shadow-xs">
                <span className="block text-2xl sm:text-3xl font-serif font-bold text-sleek-accent">{String(timePassed.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] font-semibold text-sleek-muted uppercase tracking-widest mt-1 block">Seconds</span>
              </div>
            </div>
          </div>
        </section>

        {/* BULK UPLOADER TOOL FOR BOYFRIEND */}
        {showBulkBanner && (
          <motion.section 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-4xl mx-auto mb-16 bg-sleek-primary rounded-3xl p-6 sm:p-8 text-white border border-sleek-border shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 transform translate-x-4 -translate-y-4 text-white opacity-10">
              <Camera size={260} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-xl text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-semibold tracking-widest text-[#E5D1D1] uppercase mb-2">
                  <Upload size={14} /> Quick Setup Center (For Boyfriend)
                </div>
                <h3 className="font-serif font-bold text-2xl sm:text-3xl text-white">Load All 20 Photos Instantly</h3>
                <p className="text-[#E5D1D1] text-sm mt-2 leading-relaxed">
                  Instead of uploading them one by one, you can select all your 16 to 20 files at once! We will automatically match them sequentially to our timeline slots, and they will persist securely on this browser's database.
                </p>
                <p className="text-xs text-[#E5D1D1] italic mt-3">
                  💡 Hint: Standard sort order matches the directory names (e.g. Photo1, Photo2, through Photo20).
                </p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <label className="bg-sleek-accent hover:bg-sleek-accent/90 active:scale-95 text-white py-3 px-6 rounded-full shadow-lg text-sm font-semibold cursor-pointer transition inline-flex items-center gap-2">
                  <Camera size={16} /> Choose & Import All Photos
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    onChange={handleBulkUpload} 
                    className="hidden" 
                  />
                </label>
                <button 
                  onClick={() => setShowBulkBanner(false)}
                  className="text-xs text-[#E5D1D1] hover:text-white underline cursor-pointer"
                >
                  I will do it manually on each card
                </button>
              </div>
            </div>
          </motion.section>
        )}

        {/* ==================== TAB 1: ALBUM TIMELINE ==================== */}
        {activeTab === "album" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12"
          >
                {/* Filter tags header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sleek-border pb-4">
              <div>
                <h2 className="font-serif font-bold text-2xl text-sleek-primary">Our 20 Memories Archive</h2>
                <p className="text-xs text-sleek-muted mt-1 font-medium">
                  Active Photo Slots: <span className="font-bold font-mono text-sleek-accent">{loadedCount} / 20 Loaded</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { id: "all", label: "All Stories 💫" },
                  { id: "rainy", label: "Rainy Days 🌧️" },
                  { id: "aesthetic", label: "Aesthetic 🎨" },
                  { id: "home", label: "Warm Indoors 🏡" },
                  { id: "playful", label: "Silly Laughs 🤪" },
                  { id: "special", label: "Milestones 💍" },
                  { id: "adventure", label: "Wild Hills ⛰️" }
                ].map(tag => (
                  <button
                    key={tag.id}
                    onClick={() => setSelectedCategory(tag.id)}
                    className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${selectedCategory === tag.id ? "bg-sleek-primary text-white shadow-xs" : "bg-white hover:bg-sleek-box border border-sleek-border text-sleek-muted"}`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Memories corkboard display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredMemories.map((scene, index) => {
                const imageSrc = photoFor(scene.id);
                const isUploaded = !!imageSrc;                      // slot shows a photo (bundled default or upload)
                const isUserUploaded = !!uploadedPhotos[scene.id];  // a user override exists for this slot

                return (
                  <motion.div
                    key={scene.id}
                    whileHover={{ y: -6, rotate: (index % 2 === 0 ? 1 : -1) * 1.5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={() => setActiveMemoryDetail(scene)}
                    className="bg-white rounded-2xl p-4 shadow-sm border border-sleek-border cursor-pointer flex flex-col justify-between group transition relative overflow-hidden"
                  >
                    {/* Scene Tag */}
                    <div className="absolute top-2.5 right-2.5 bg-sleek-box border border-sleek-border/40 gap-1 capitalize font-semibold text-[10px] text-sleek-primary px-2 py-0.5 rounded-full flex items-center z-20">
                      <span className="block w-1.5 h-1.5 rounded-full bg-sleek-accent"></span>
                      {scene.category}
                    </div>

                    {/* Polaroid Outer Image Box */}
                    <div className="bg-sleek-box rounded-xl aspect-square border border-sleek-border/40 overflow-hidden relative flex flex-col justify-center items-center">
                      <AnimatePresence mode="wait">
                        {isUploaded ? (
                           <motion.img 
                            key="real-image"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            src={imageSrc} 
                            alt={scene.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                          />
                        ) : (
                          <motion.div 
                            key="fallback-drawing"
                            className="p-6 text-center text-sleek-muted flex flex-col items-center gap-3 relative z-10 w-full h-full justify-center bg-radial from-white/10 to-white/40"
                          >
                            <div className="w-12 h-12 rounded-full bg-white text-sleek-accent flex items-center justify-center border border-sleek-border shadow-xs animate-pulse">
                              <Camera size={20} />
                            </div>
                            <div>
                              <span className="text-xs font-serif font-bold text-sleek-primary block mb-0.5">Photo Slot #{index + 1}</span>
                              <p className="text-[10px] font-light text-sleek-muted/90 leading-tight px-3">
                                {scene.visualDescription}
                              </p>
                            </div>
                            
                            {/* Standard file selector inside card */}
                            <label className="text-[10px] font-semibold tracking-wide bg-white hover:bg-sleek-bg active:scale-95 text-sleek-primary py-1.5 px-3 rounded-lg cursor-pointer transition border border-sleek-border mt-1" onClick={e => e.stopPropagation()}>
                              Upload Photo
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={(e) => handlePhotoUpload(scene.id, e)} 
                                className="hidden" 
                              />
                            </label>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Polaroid Footer Content */}
                    <div className="pt-4 pb-1">
                      <div className="flex items-center justify-between text-[11px] font-mono text-sleek-muted tracking-wider font-semibold uppercase">
                        <span>{scene.date}</span>
                        <span>#{index + 1}</span>
                      </div>
                      <h3 className="font-serif font-bold text-sleek-primary text-lg mt-1 group-hover:text-sleek-accent transition truncate">
                        {scene.title}
                      </h3>
                      
                      <div className="mt-2.5 flex items-center justify-between font-medium">
                        <span className="text-[11px] bg-sleek-box group-hover:bg-sleek-secondary transition rounded-full text-sleek-primary px-2.5 py-1">
                          View details ✨
                        </span>
                        
                        {isUserUploaded && (
                          <button
                            onClick={(e) => handleRemovePhoto(scene.id, e)}
                            className="p-1 rounded-md text-sleek-muted hover:text-sleek-primary hover:bg-sleek-box transition"
                            title="Revert to original photo"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Photo recovery / reset button */}
            {Object.keys(uploadedPhotos).length > 0 && (
              <div className="text-center pt-8 border-t border-sleek-border">
                <button
                  onClick={handleResetArchive}
                  className="px-6 py-2 border border-sleek-border hover:bg-sleek-box text-sleek-primary rounded-full font-medium text-xs tracking-wider uppercase transition inline-flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <RefreshCw size={12} /> Reset Gallery Archive
                </button>
              </div>
            )}
          </motion.div>
        )}

         {/* ==================== TAB 2: LOVE QUOTES SCROLLSFOLDER ==================== */}
        {activeTab === "quotes" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-16"
          >
            {/* Quote of the session generator */}
            <section className="bg-white border border-sleek-border rounded-3xl p-8 max-w-3xl mx-auto shadow-sm text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 text-sleek-secondary/10 opacity-20 transform -translate-x-6 -translate-y-6">
                <Heart size={200} className="fill-current" />
              </div>
              
              <div className="relative z-10 space-y-6">
                <div className="w-14 h-14 bg-sleek-primary rounded-full flex items-center justify-center text-white mx-auto shadow-md animate-pulse">
                  <Heart size={24} className="fill-current" />
                </div>
                
                <h2 className="font-serif font-light text-2xl sm:text-3xl text-sleek-primary italic">An Anniversary Quote for You</h2>
                <p className="text-sm font-light text-sleek-text leading-relaxed max-w-lg mx-auto">
                  Click below to break open our secret scroll and reveal a gorgeous randomized romantic, silly, or inspirational thought. Let these words remind you of our beautiful path.
                </p>

                <div className="min-h-[140px] flex items-center justify-center px-4 relative">
                  <AnimatePresence mode="wait">
                    {isFortuneSpinning ? (
                      <motion.div
                        key="spinning-scroll"
                        initial={{ scale: 0.8, opacity: 0, rotate: 0 }}
                        animate={{ scale: 1.1, opacity: 1, rotate: 360 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-sleek-muted"
                      >
                        <RefreshCw size={48} className="animate-spin" />
                      </motion.div>
                    ) : currentFortune ? (
                      <motion.div
                        key="fortune-shown"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3"
                      >
                        <span className="inline-block text-[10px] bg-sleek-box border border-sleek-border font-bold uppercase tracking-widest text-sleek-primary px-3 py-1 rounded-full">
                          💬 {currentFortune.category} message
                        </span>
                        <p className="font-serif italic text-lg sm:text-xl text-sleek-primary px-2 line-clamp-4 leading-relaxed font-semibold">
                          "{currentFortune.text}"
                        </p>
                        {currentFortune.author && (
                          <p className="text-xs font-mono font-medium text-sleek-muted tracking-wider">
                            — {currentFortune.author}
                          </p>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="fortune-empty"
                        className="text-sleek-muted italic text-sm font-light"
                      >
                        No scroll open yet. Crack the heart to generate!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  id="btn-spin-fortune"
                  onClick={spinFortuneScroll}
                  className="bg-sleek-primary hover:bg-sleek-primary/95 active:scale-95 text-white py-3 px-8 rounded-full text-sm font-bold tracking-wider shadow-md transition cursor-pointer"
                >
                  ✨ Crack Open A Love Scroll ✨
                </button>
              </div>
            </section>

            {/* Comprehensive Quotes Catalogue */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-sleek-border pb-4">
                <div>
                  <h3 className="font-serif font-bold text-xl text-sleek-primary">Our Archive and Playful Love Quotes</h3>
                  <p className="text-xs text-sleek-muted">Filter through different moods and reminders</p>
                </div>

                <div className="flex gap-2 text-xs">
                  {[
                    { id: "all", label: "All Moods 💖" },
                    { id: QuoteCategory.ROMANTIC, label: "Tender Romance 🌹" },
                    { id: QuoteCategory.FUNNY, label: "Silly Partners 🍿" },
                    { id: QuoteCategory.INSPIRATIONAL, label: "Beautiful Reminders 🌱" }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedQuoteTab(tab.id)}
                      className={`px-3 py-1.5 rounded-full font-medium transition cursor-pointer ${selectedQuoteTab === tab.id ? "bg-sleek-primary text-white" : "bg-white hover:bg-sleek-box border border-sleek-border text-sleek-muted"}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {LOVELY_QUOTES.filter(q => selectedQuoteTab === "all" || q.category === selectedQuoteTab).map((quote, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white border border-sleek-border hover:shadow-md transition p-6 rounded-2xl flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-sleek-muted font-bold">
                        <span>Mood Selection</span>
                        <span>{quote.category}</span>
                      </div>
                      <p className="font-serif italic text-base text-sleek-primary font-normal leading-relaxed">
                        "{quote.text}"
                      </p>
                    </div>
                    {quote.author && (
                      <p className="text-right text-xs font-mono font-medium text-sleek-accent mt-4 tracking-wider">
                        — {quote.author}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

        {/* ==================== TAB 3: INTERACTIVE LOVE QUIZ ==================== */}
        {activeTab === "quiz" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-2xl mx-auto"
          >
            <AnimatePresence mode="wait">
              {!quizCompleted ? (
                <motion.div 
                   key="quiz-active"
                  className="bg-white border border-sleek-border rounded-3xl p-6 sm:p-8 shadow-sm"
                >
                  {/* Progress Header */}
                  <div className="flex items-center justify-between border-b border-sleek-border pb-4 mb-6">
                    <div className="flex items-center gap-1.5 text-sleek-primary text-xs font-bold uppercase tracking-widest">
                      <HelpCircle size={14} className="text-sleek-accent" /> Love Quiz Question
                    </div>
                    <span className="text-xs font-mono font-bold bg-sleek-box text-sleek-primary border border-sleek-border/60 px-3 py-1 rounded-full">
                      {currentQuizIndex + 1} / {LOVE_QUIZ_QUESTIONS.length} Checked
                    </span>
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-sleek-primary leading-snug">
                      {LOVE_QUIZ_QUESTIONS[currentQuizIndex].question}
                    </h3>

                    {/* Options list */}
                    <div className="grid grid-cols-1 gap-3.5">
                      {LOVE_QUIZ_QUESTIONS[currentQuizIndex].options.map((option) => {
                        const isSelected = quizSelectedOption === option;
                        const isCorrect = option === LOVE_QUIZ_QUESTIONS[currentQuizIndex].correctAnswer;
                        let optionClass = "bg-white hover:bg-sleek-box border-sleek-border text-sleek-text";
                        
                        if (quizAnswered) {
                          if (isSelected) {
                            optionClass = isCorrect 
                              ? "bg-green-50 border-green-300 text-green-900" 
                              : "bg-red-50 border-red-300 text-red-900";
                          } else if (isCorrect) {
                            optionClass = "bg-green-50 border-green-300 text-green-900";
                          } else {
                            optionClass = "bg-white/40 border-sleek-border/60 text-sleek-muted/60";
                          }
                        }

                        return (
                          <button
                            key={option}
                            onClick={() => handleQuizAnswer(option)}
                            disabled={quizAnswered}
                            className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition cursor-pointer select-element ${optionClass}`}
                          >
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Hint center */}
                    {!quizAnswered && (
                      <div className="pt-2 text-center">
                        {quizShowHint ? (
                          <p className="text-xs text-sleek-primary italic bg-sleek-box border border-sleek-border border-dashed py-2.5 px-4 rounded-xl">
                            💡 Hint: {LOVE_QUIZ_QUESTIONS[currentQuizIndex].hint}
                          </p>
                        ) : (
                          <button
                            onClick={() => setQuizShowHint(true)}
                            className="text-xs font-semibold text-sleek-accent hover:text-sleek-primary cursor-pointer transition"
                          >
                            Need a little hint? 😉 Click here
                          </button>
                        )}
                      </div>
                    )}

                    {/* Explanatory feedback */}
                    {quizAnswered && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 border rounded-2xl bg-sleek-box/50 border-sleek-border"
                      >
                        {quizSuccessMessage ? (
                          <div className="text-sm font-medium text-sleek-text">
                            <span className="block text-green-700 font-bold mb-1 font-sans text-xs uppercase tracking-wide">
                              🎉 Bravo, My Love!
                            </span>
                            {quizSuccessMessage}
                          </div>
                        ) : (
                          <div className="text-sm text-sleek-text/90">
                            <span className="block text-sleek-accent font-bold mb-1 font-sans text-xs uppercase tracking-wide">
                              🥺 Not Quite, But Close!
                            </span>
                            The correct answer is: <strong className="text-sleek-primary">{LOVE_QUIZ_QUESTIONS[currentQuizIndex].correctAnswer}</strong>. It's okay, I love you more anyway!
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* Next Button */}
                    {quizAnswered && (
                      <div className="pt-4 text-center">
                        <button
                          onClick={handleNextQuiz}
                          className="bg-sleek-primary hover:bg-sleek-primary/95 text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wider transition cursor-pointer shadow-sm"
                        >
                          {currentQuizIndex + 1 === LOVE_QUIZ_QUESTIONS.length ? "Finish Quiz & Check Result 💖" : "Continue to Next Question ➔"}
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="quiz-completed"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white border border-sleek-border rounded-3xl p-6 sm:p-10 shadow-md text-center space-y-8"
                >
                  <div className="w-16 h-16 bg-sleek-primary rounded-full flex items-center justify-center text-white mx-auto shadow-sm">
                    <Award size={36} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-3xl text-sleek-primary">Grand Love Quiz Results</h3>
                    <p className="text-sm text-sleek-muted font-light px-3">
                      You successfully scored <span className="font-bold font-mono text-sleek-primary bg-sleek-box border border-sleek-border px-3 py-1 rounded-full text-base">{quizScore} / {LOVE_QUIZ_QUESTIONS.length}</span> correct answers!
                    </p>
                  </div>

                  <div className="bg-sleek-box border border-sleek-border p-5 rounded-2xl">
                    {quizScore === LOVE_QUIZ_QUESTIONS.length ? (
                      <p className="text-sm font-medium text-sleek-primary leading-relaxed">
                        🥇 PERFECT SCORE! You know our beautiful 2-year voyage details like the back of your hand. You are absolutely my soulmate. I am forever incredibly lucky to have you. 💖
                      </p>
                    ) : quizScore >= 3 ? (
                      <p className="text-sm text-sleek-text leading-relaxed font-medium">
                        🎉 Splendid Job, Sweetheart! You have a wonderful memory of our dates, matching boots, hilltop winds, and pink bow silliest jokes. I love you to pieces!
                      </p>
                    ) : (
                      <p className="text-sm text-sleek-muted leading-relaxed">
                        ❤️ You did your best! Even if we have dynamic, busy lives, every single memory is safe inside my heart, and I will keep reminding you of them forever.
                      </p>
                    )}
                  </div>

                  {/* UNLOCKED ROMANTIC CERTIFICATE / LETTER SEALS */}
                  <div className="space-y-4">
                    <p className="text-xs font-bold uppercase tracking-widest text-sleek-muted">
                      🎁 Your Quiz Reward
                    </p>

                    <AnimatePresence mode="wait">
                      {!showCertificateLetter ? (
                        <motion.button
                          key="letter-btn"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setShowCertificateLetter(true)}
                          className="bg-sleek-primary hover:bg-sleek-primary/95 active:scale-95 text-white py-4 px-6 rounded-2xl w-full text-sm font-bold tracking-wider shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                        >
                          💌 Click Here to Open Your Unlocked Love Scroll & Letter
                        </motion.button>
                      ) : (
                        <motion.div 
                          key="love-letter"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-left bg-sleek-box/50 border border-sleek-border p-6 sm:p-8 rounded-3xl space-y-5 shadow-inner"
                        >
                          <div className="text-center border-b border-sleek-border pb-4">
                            <span className="font-cursive text-sleek-accent text-3xl font-normal lowercase block">My Soulmate, My Always</span>
                            <span className="text-[10px] font-mono text-sleek-muted font-bold uppercase tracking-widest mt-1 block">A Letter Written By Your Boyfriend</span>
                          </div>

                          <div className="font-serif italic text-sleek-primary text-sm sm:text-base leading-relaxed space-y-4 font-light select-text">
                            <p>
                              My dearest angel,
                            </p>
                            <p>
                              Happy 2-Year Anniversary. Staring at these 20 photographs and writing down these memories reminded me of just how lucky I am. From the first moment we said hello, down to our freezing, wind-swept hilltop escapes where your eyes crinkled in laughter behind those giant black sunglasses, you have been my favorite person on earth.
                            </p>
                            <p>
                              Thank you for letting me hold your hand. Thank you for sharing your silliest filters with me, for flaunting your elegant henna ring, and for being the peace that calms my wildest days inside our cozy bookshelf corners. 
                            </p>
                            <p>
                              As we step officially into our third year together, my commitment to you is deeper and stronger than ever. I promise to support you, to laugh with you, and to always hold you tight under every rainy or sunny sky. You are my home, my partner-in-crime, and my forever sanctuary.
                            </p>
                            <p className="text-right font-cursive text-2xl text-sleek-accent">
                              Your Boyfriend, Forever Yours ❤️
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={handleRestartQuiz}
                      className="text-xs text-sleek-muted font-semibold hover:text-sleek-primary transition"
                    >
                      🔁 Restart Love Quiz
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ==================== TAB 4: MILESTONES & FUTURE PROMISES ==================== */}
        {activeTab === "milestones" && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12 max-w-4xl mx-auto"
          >
            {/* Header intro */}
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-sleek-primary">Our Timeline Milestones & Future Safe</h2>
              <p className="text-xs text-sleek-muted font-light">
                Marking our accomplishments and registering future promises. You can add new private promises to our archive bank below!
              </p>
            </div>

            {/* Vertical timeline representation */}
            <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-sleek-border before:z-0">
              
              {milestones.map((milestone, idx) => {
                const isCustom = milestone.id.startsWith("custom-");
                return (
                  <motion.div
                    key={milestone.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`flex flex-col sm:flex-row relative z-10 ${idx % 2 === 0 ? "sm:flex-row-reverse" : ""}`}
                  >
                    {/* Circle icon marker */}
                    <div className="absolute left-4 sm:left-1/2 transform -translate-x-1.5 sm:-translate-x-3 w-3 sm:w-6 h-3 sm:h-6 rounded-full border-4 border-white bg-sleek-accent flex items-center justify-center z-10 shadow-xs" />

                    {/* Timeline card */}
                    <div className="pl-10 sm:pl-0 w-full sm:w-1/2 px-0 sm:px-8">
                      <div className="bg-white border select-all hover:shadow-md transition border-sleek-border rounded-2xl p-5 shadow-xs relative">
                        <span className="inline-block text-[9px] font-mono font-bold tracking-widest text-sleek-muted uppercase">
                          {milestone.dateString}
                        </span>
                        
                        <div className="flex items-center gap-1.5 mt-1">
                          <h4 className="font-serif font-bold text-base sm:text-lg text-sleek-primary">
                            {milestone.title}
                          </h4>
                          {milestone.isCompleted ? (
                            <CheckCircle size={14} className="text-green-600" />
                          ) : (
                            <Sparkles size={14} className="text-sleek-accent animate-spin" style={{ animationDuration: "6s" }} />
                          )}
                        </div>

                        <p className="text-xs text-sleek-text font-light mt-2 leading-relaxed">
                          {milestone.description}
                        </p>

                        <div className="mt-3 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider">
                          <span className="text-sleek-muted">
                            {milestone.category}
                          </span>

                          {isCustom && (
                            <button
                              onClick={() => handleRemoveCustomPromise(milestone.id)}
                              className="text-sleek-accent hover:text-sleek-primary cursor-pointer transition font-bold"
                              title="Delete customized promise"
                            >
                              Remove promise
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Button to Add Promisses */}
            <div className="text-center pt-6">
              <button
                id="btn-add-promise"
                onClick={() => setShowAddPromiseModal(true)}
                className="bg-sleek-primary hover:bg-sleek-primary/95 active:scale-95 text-white py-3 px-8 rounded-full font-bold select-element tracking-wider transition cursor-pointer shadow-md inline-flex items-center gap-2"
              >
                <Plus size={16} /> Declare A New Love Promise 🌹
              </button>
            </div>

          </motion.div>
        )}

      </main>

      {/* ==================== MODAL 1: MEMORIES LIGHTBOX THEATER ==================== */}
      <AnimatePresence>
        {activeMemoryDetail && (
          <div className="fixed inset-0 bg-[#0F0A0A]/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-5xl rounded-3xl overflow-hidden shadow-lg border border-sleek-border flex flex-col md:flex-row relative z-50 max-h-[90vh] md:max-h-[85vh]"
            >
              
              {/* Close Button top corner */}
              <button
                onClick={() => setActiveMemoryDetail(null)}
                className="absolute top-4 right-4 z-50 bg-sleek-box hover:bg-sleek-secondary text-sleek-primary p-2 rounded-full shadow-sm cursor-pointer transition"
                title="Close overlay"
              >
                ✕
              </button>

              {/* Theater Left: Huge polaroid frame uploader */}
              <div className="w-full md:w-1/2 p-4 sm:p-6 bg-sleek-box/50 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-sleek-border">
                <div className="bg-white p-4 pb-10 rounded-xl shadow-md border border-sleek-border/70 w-full max-w-sm rotate-1 mx-auto relative select-none">
                  <div className="aspect-square bg-sleek-box rounded-lg border border-sleek-border overflow-hidden flex flex-col items-center justify-center relative">
                    {photoFor(activeMemoryDetail.id) ? (
                      <img
                        src={photoFor(activeMemoryDetail.id)}
                        alt={activeMemoryDetail.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="p-6 text-center text-sleek-muted flex flex-col items-center gap-2 relative z-10 justify-center">
                        <Camera size={36} className="text-sleek-accent animate-pulse" />
                        <span className="text-xs font-serif font-bold text-sleek-primary">No Photo Loaded Yet</span>
                        <p className="text-[10px] text-sleek-muted leading-normal px-2">
                          {activeMemoryDetail.visualDescription}
                        </p>
                        
                        <label className="text-[10px] bg-white hover:bg-sleek-box text-sleek-primary py-1.5 px-3 rounded-lg cursor-pointer transition border border-sleek-border mt-1 select-element">
                          Select Photo
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={(e) => handlePhotoUpload(activeMemoryDetail.id, e)} 
                            className="hidden" 
                          />
                        </label>
                      </div>
                    )}
                  </div>
                  
                  {/* Polaroid calligraphic script */}
                  <div className="absolute bottom-3 left-4 text-xs font-serif italic text-sleek-muted">
                    {activeMemoryDetail.date}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <label className="text-[11px] bg-white hover:bg-sleek-box text-sleek-primary font-semibold py-1.5 px-4 rounded-xl cursor-pointer transition border border-sleek-border">
                    Swap Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(activeMemoryDetail.id, e)}
                      className="hidden"
                    />
                  </label>
                  {uploadedPhotos[activeMemoryDetail.id] && (
                    <button
                      onClick={(e) => handleRemovePhoto(activeMemoryDetail.id, e)}
                      className="text-[11px] bg-red-50 hover:bg-red-100 text-red-700 font-semibold py-1.5 px-4 rounded-xl transition border border-red-100"
                    >
                      Revert to original
                    </button>
                  )}
                </div>
              </div>

              {/* Theater Right: Heartfelt ক্যাপশন details */}
              <div className="w-full md:w-1/2 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 text-[10px] font-mono text-sleek-muted font-bold uppercase tracking-widest">
                    <span>Scene Spot:</span>
                    <span className="bg-sleek-box text-sleek-primary px-2.5 py-0.5 rounded-full select-all">
                      {activeMemoryDetail.id.replace("scene-", "Moment #")}
                    </span>
                    <span className="capitalize">{activeMemoryDetail.category}</span>
                  </div>

                  <h3 className="font-serif font-bold text-2xl sm:text-3xl text-sleek-primary">
                    {activeMemoryDetail.title}
                  </h3>

                  {/* Capotion story */}
                  <div className="space-y-4">
                    <h5 className="text-[11px] font-mono tracking-widest font-bold uppercase text-sleek-muted">
                      Our Story:
                    </h5>
                    <p className="text-sm text-sleek-text leading-relaxed font-light select-text">
                      {activeMemoryDetail.caption}
                    </p>
                  </div>

                  {/* Pair quote block */}
                  <div className="bg-sleek-box border-l-4 border-sleek-primary p-4 rounded-r-xl shadow-xs">
                    <p className="font-serif italic text-sleek-primary text-sm leading-relaxed font-semibold">
                      "{activeMemoryDetail.quote}"
                    </p>
                    {activeMemoryDetail.quoteAuthor && (
                      <p className="text-right text-[10px] font-mono font-medium text-sleek-muted tracking-wider mt-2 uppercase">
                        — {activeMemoryDetail.quoteAuthor}
                      </p>
                    )}
                  </div>
                </div>

                {/* Left/Right Pagination Controls */}
                <div className="pt-8 border-t border-sleek-border flex items-center justify-between gap-4 mt-8">
                  <button
                    onClick={() => {
                      const currentIdx = MEMORIES_DATA.findIndex(m => m.id === activeMemoryDetail.id);
                      if (currentIdx > 0) {
                        setActiveMemoryDetail(MEMORIES_DATA[currentIdx - 1]);
                      } else {
                        setActiveMemoryDetail(MEMORIES_DATA[MEMORIES_DATA.length - 1]);
                      }
                    }}
                    className="p-2 border border-sleek-border hover:bg-sleek-box text-sleek-primary rounded-full transition flex items-center gap-1 text-xs cursor-pointer"
                  >
                    <ChevronLeft size={16} /> Prev Memory
                  </button>

                  <span className="text-xs font-mono font-semibold text-sleek-primary">
                    {MEMORIES_DATA.findIndex(m => m.id === activeMemoryDetail.id) + 1} of 20
                  </span>

                  <button
                    onClick={() => {
                      const currentIdx = MEMORIES_DATA.findIndex(m => m.id === activeMemoryDetail.id);
                      if (currentIdx + 1 < MEMORIES_DATA.length) {
                        setActiveMemoryDetail(MEMORIES_DATA[currentIdx + 1]);
                      } else {
                        setActiveMemoryDetail(MEMORIES_DATA[0]);
                      }
                    }}
                    className="p-2 border border-sleek-border hover:bg-sleek-box text-sleek-primary rounded-full transition flex items-center gap-1 text-xs cursor-pointer"
                  >
                    Next Memory <ChevronRight size={16} />
                  </button>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL 2: ADD FUTURE PROMISE MODAL ==================== */}
      <AnimatePresence>
        {showAddPromiseModal && (
          <div className="fixed inset-0 bg-[#0F0A0A]/40 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-2xl p-6 border border-sleek-border shadow-sm overflow-hidden relative z-50 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-sleek-border pb-3">
                <h3 className="font-serif font-bold text-lg text-sleek-primary">Declare A Beautiful Promise</h3>
                <button
                  type="button"
                  onClick={() => setShowAddPromiseModal(false)}
                  className="text-sleek-muted hover:text-sleek-primary cursor-pointer font-bold transition"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddPromise} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-[#9C8282] block">
                    Promise Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newPromiseTitle}
                    onChange={(e) => setNewPromiseTitle(e.target.value)}
                    placeholder="e.g. Cardamom tea every Sunday morning"
                    className="w-full p-3 border border-sleek-border rounded-xl text-sm focus:ring-1 focus:ring-sleek-accent focus:outline-hidden bg-white text-sleek-primary font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wide text-rose-700 block">
                    Promise Details (Write something sweet)
                  </label>
                  <textarea
                    value={newPromiseDesc}
                    onChange={(e) => setNewPromiseDesc(e.target.value)}
                    rows={3}
                    placeholder="e.g. Wherever we buy our future bookstand, I promise you will have the top three shelves purely for your favorite reads..."
                    className="w-full p-3 border border-sleek-border rounded-xl text-sm focus:ring-1 focus:ring-sleek-accent focus:outline-hidden resize-none bg-white text-sleek-primary font-medium"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowAddPromiseModal(false)}
                    className="flex-1 border border-sleek-border py-3 rounded-xl text-sleek-primary text-sm font-semibold transition cursor-pointer hover:bg-sleek-box"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-sleek-primary hover:bg-sleek-primary/95 text-white py-3 rounded-xl text-sm font-semibold transition cursor-pointer"
                  >
                    Register Promise ➔
                  </button>
                </div>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER SIGNATURES */}
      <footer className="mt-16 text-center select-text">
        <p className="font-serif italic text-sm text-sleek-primary font-semibold">"Our love is a quiet adventure, growing deeper with every sunrise."</p>
        <div className="mt-3 flex items-center justify-center gap-2.5 text-xs text-sleek-muted font-bold tracking-widest font-mono">
          <span>FOR MY ENTIRE GALAXY</span>
          <span>•</span>
          <span>HAPPY 2 YEARS TOGETHER 🌹</span>
        </div>
      </footer>

    </div>
  );
}
