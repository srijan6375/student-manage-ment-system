import React, { useState, useEffect } from 'react';
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  X,
  Sparkles,
  Play,
  Pause,
  Shuffle
} from 'lucide-react';

export const MONUMENTS_DATA = [
  {
    id: 'taj-mahal',
    number: '01 / 07',
    name: 'Taj Mahal',
    country: 'Agra, India',
    flag: '🇮🇳',
    era: '1632–1653 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'The Jewel of Muslim Art and World Heritage',
    fact: 'Crafted from translucent white Makrana marble that softly shifts colors throughout the day: blush pink at sunrise, milky white at noon, and golden bronze beneath the moon.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#f43f5e'
  },
  {
    id: 'great-wall',
    number: '02 / 07',
    name: 'Great Wall of China',
    country: 'Northern China',
    flag: '🇨🇳',
    era: '7th Century BCE – 1644 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'Over 21,196 Kilometers of Human Fortitude',
    fact: 'Ancient builders used a sticky rice mortar mixture to bond the granite bricks, which created an impenetrable calcium-rich seal that has endured wind and weather for centuries.',
    image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#10b981'
  },
  {
    id: 'petra',
    number: '03 / 07',
    name: 'Petra',
    country: "Ma'an, Jordan",
    flag: '🇯🇴',
    era: 'c. 312 BCE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'The Rose-Red City Half as Old as Time',
    fact: 'Masterminded by the Nabataeans, who carved the 40-meter Treasury (Al-Khazneh) directly into sheer red sandstone and engineered gravity-fed terracotta conduits to survive the desert.',
    image: 'https://images.unsplash.com/photo-1605647268776-351beaa13c58?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1500120194857-62b493650979?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#f59e0b'
  },
  {
    id: 'colosseum',
    number: '04 / 07',
    name: 'Colosseum',
    country: 'Rome, Italy',
    flag: '🇮🇹',
    era: '72–80 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'Flavian Amphitheater of the Roman Empire',
    fact: 'This colossal elliptical structure held up to 50,000 spectators and possessed complex subterranean elevators and trapdoors (the hypogeum) that could also be flooded to stage mock naval battles.',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#eab308'
  },
  {
    id: 'machu-picchu',
    number: '05 / 07',
    name: 'Machu Picchu',
    country: 'Cusco Region, Peru',
    flag: '🇵🇪',
    era: 'c. 1450 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'Sacred Sanctuary in the Andean Clouds',
    fact: 'Built 2,430 meters above sea level without mortar, the Inca stones were carved so snugly that not even a knife blade fits between them. When earthquakes strike, the stones dance and settle back securely.',
    image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#14b8a6'
  },
  {
    id: 'christ-redeemer',
    number: '06 / 07',
    name: 'Christ the Redeemer',
    country: 'Rio de Janeiro, Brazil',
    flag: '🇧🇷',
    era: '1922–1931 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'Art Deco Beacon Overlooking Guanabara Bay',
    fact: 'Perched atop Corcovado mountain at 710 meters, the statue is covered in 6 million triangular soapstone tiles. Workers wrote personal prayers and messages on the tile backs before placing them.',
    image: 'https://images.unsplash.com/photo-1516834611397-8d633eaec5d0?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1593995863951-57c27e518295?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#38bdf8'
  },
  {
    id: 'chichen-itza',
    number: '07 / 07',
    name: 'Chichén Itzá',
    country: 'Yucatán, Mexico',
    flag: '🇲🇽',
    era: 'c. 600–1200 CE',
    wonderType: 'New 7 Wonders of the World',
    tagline: 'The Great Maya Pyramid of Kukulcán',
    fact: 'On the spring and autumn equinoxes, the afternoon sun casts seven triangular shadows down the north balustrade, mimicking a giant feathered serpent slithering into the earth.',
    image: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=2000&q=90',
    fallbackImage: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=2000&q=90',
    accentColor: '#818cf8'
  }
];

export default function MonumentsLoadingScreen({ onFinish, isStandaloneModal = false, onClose }) {
  // Start with a RANDOM monument index on every load!
  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * MONUMENTS_DATA.length));
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [imgSrc, setImgSrc] = useState(null);

  const current = MONUMENTS_DATA[currentIndex];

  // Reset custom image source when monument index changes
  useEffect(() => {
    setImgSrc(current.image);
  }, [currentIndex, current]);

  // Handle fallback if an image fails to load
  const handleImageError = () => {
    if (current.fallbackImage && imgSrc !== current.fallbackImage) {
      setImgSrc(current.fallbackImage);
    }
  };

  // Immediate smooth exit
  const handleComplete = () => {
    if (isFadingOut) return;
    setIsFadingOut(true);
    setTimeout(() => {
      if (onFinish) onFinish();
      if (onClose) onClose();
    }, 600);
  };

  // 1-Second Timer for App Initial Loading Screen
  useEffect(() => {
    if (isStandaloneModal) return;

    // Smooth 1.0 second progress bar
    const startTime = Date.now();
    const duration = 1000; // 1 second

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(interval);
        handleComplete();
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isStandaloneModal]);

  // Auto-tour for standalone modal mode (cycles every 4 seconds)
  useEffect(() => {
    if (!isStandaloneModal || !isAutoPlaying) return;

    const cycle = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % MONUMENTS_DATA.length);
    }, 4000);

    return () => clearInterval(cycle);
  }, [isStandaloneModal, isAutoPlaying]);

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setIsAutoPlaying(false);
    setCurrentIndex(prev => (prev === 0 ? MONUMENTS_DATA.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setIsAutoPlaying(false);
    setCurrentIndex(prev => (prev + 1) % MONUMENTS_DATA.length);
  };

  const handleRandom = (e) => {
    if (e) e.stopPropagation();
    setIsAutoPlaying(false);
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * MONUMENTS_DATA.length);
    } while (nextIdx === currentIndex && MONUMENTS_DATA.length > 1);
    setCurrentIndex(nextIdx);
  };

  return (
    <div
      className={`fixed inset-0 w-screen h-screen z-[99999] bg-[#050811] overflow-hidden cursor-pointer select-none transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isFadingOut
          ? 'opacity-0 scale-[1.035] pointer-events-none'
          : 'opacity-100 scale-100 animate-[monumentFadeIn_0.4s_ease-out_forwards]'
      }`}
      onClick={!isStandaloneModal ? handleComplete : undefined}
      style={{
        '--monument-accent': current.accentColor
      }}
    >
      {/* 1. Full-Screen Wallpaper Photo Cover */}
      <img
        src={imgSrc || current.image}
        alt={current.name}
        className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.88] contrast-[1.04] animate-[wallpaperSubtleZoom_18s_ease-in-out_infinite_alternate] transition-opacity duration-[600ms] ease-in-out"
        onError={handleImageError}
        key={current.id}
      />

      {/* 2. Soft Bottom-Left & Top Vignette Gradients for Crystal Legibility */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_top,rgba(5,8,17,0.94)_0%,rgba(5,8,17,0.65)_28%,rgba(5,8,17,0.15)_55%,transparent_80%),linear-gradient(to_right,rgba(5,8,17,0.88)_0%,rgba(5,8,17,0.45)_40%,transparent_75%),linear-gradient(to_bottom,rgba(5,8,17,0.65)_0%,transparent_22%)]" />

      {/* 3. Top Header Bar (Skip / Close / Mode indicator) */}
      <div
        className="absolute top-4 left-5 right-5 min-[901px]:top-6 min-[901px]:left-9 min-[901px]:right-9 flex items-center justify-between z-10 pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="inline-flex items-center gap-2 bg-[rgba(11,15,25,0.65)] backdrop-blur-[12px] border border-white/15 py-1.5 px-3.5 rounded-full text-[11.5px] font-bold text-[#f1f5f9] tracking-[0.6px] uppercase">
          <Compass size={15} className="text-[var(--monument-accent,#6366f1)] animate-[compassSpin_8s_linear_infinite]" />
          <span>ASTER INSTITUTE · 7 WORLD MONUMENTS</span>
        </div>

        <div className="flex items-center gap-3">
          {isStandaloneModal ? (
            <button
              type="button"
              className="w-10 h-10 rounded-full bg-[rgba(11,15,25,0.65)] backdrop-blur-[12px] border border-white/20 text-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-white/25 hover:rotate-90"
              onClick={onClose}
              title="Close World Monuments Showcase (Esc)"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          ) : (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 bg-white/[0.16] backdrop-blur-[12px] border border-white/[0.28] py-[7px] px-4 rounded-full text-[12.5px] font-bold text-white cursor-pointer transition-all duration-200 hover:bg-white/[0.32] hover:border-white hover:translate-x-0.5"
              onClick={handleComplete}
              title="Enter Aster Portal immediately"
            >
              <span>Skip</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* 4. Bottom-Left Corner Data Presentation */}
      <div
        className="absolute bottom-6 left-5 right-5 max-w-full min-[901px]:bottom-10 min-[901px]:left-11 min-[901px]:right-auto min-[901px]:max-w-[660px] z-10 text-white pointer-events-auto animate-[cornerSlideUp_0.6s_cubic-bezier(0.2,0.8,0.2,1)_forwards]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Flag, Country & Era Pill */}
        <div className="inline-flex items-center gap-[7px] bg-black/55 backdrop-blur-[10px] border border-white/[0.18] py-1 px-3 rounded-full text-xs font-semibold text-[#e2e8f0] mb-3 shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
          <span className="text-[15px]">{current.flag}</span>
          <span>{current.country}</span>
          <span className="opacity-45">·</span>
          <span className="text-[#fcd34d]">{current.era}</span>
          <span className="opacity-45">·</span>
          <span className="text-[#93c5fd] text-[11px] font-medium">{current.wonderType}</span>
        </div>

        {/* Monument Name (Grand Typography) */}
        <h1 className="text-[34px] min-[901px]:text-[46px] font-black [font-family:var(--font-heading,sans-serif)] leading-[1.1] tracking-[-0.8px] text-white [text-shadow:0_4px_20px_rgba(0,0,0,0.85),0_2px_6px_rgba(0,0,0,0.6)] mb-2">
          {current.name}
        </h1>

        {/* Tagline */}
        <div className="text-[14px] min-[901px]:text-[16px] font-semibold text-[#e0e7ff] leading-[1.35] [text-shadow:0_2px_10px_rgba(0,0,0,0.8)] mb-2">
          {current.tagline}
        </div>

        {/* Architectural / Educational Fact */}
        <p className="text-[12.5px] min-[901px]:text-[13.5px] text-[#cbd5e1] leading-normal [text-shadow:0_2px_8px_rgba(0,0,0,0.85)] max-w-[580px] bg-black/35 backdrop-blur-[6px] border-l-[3px] border-l-[var(--monument-accent,#6366f1)] py-2 px-3.5 rounded-r-lg mt-2.5">
          "{current.fact}"
        </p>

        {/* 1-Second Smooth Progress Line (App Startup Mode) */}
        {!isStandaloneModal && (
          <div className="mt-[22px] w-full max-w-[300px] min-[901px]:w-[320px] min-[901px]:max-w-none">
            <div className="w-full h-1 bg-white/20 rounded-[4px] overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
              <div
                className="h-full bg-[linear-gradient(90deg,#6366f1,#ec4899,#10b981)] rounded-[4px] transition-[width] duration-[50ms] ease-linear shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5 text-[11.5px] font-semibold text-[#cbd5e1] [text-shadow:0_1px_4px_rgba(0,0,0,0.8)]">
              <span>{progress >= 100 ? 'Entering Aster Portal...' : `Loading Experience · ${progress}%`}</span>
              <span className="opacity-65 font-normal text-[10.5px]">Click anywhere to enter</span>
            </div>
          </div>
        )}
      </div>

      {/* 5. Standalone Modal Interactive Controls (Bottom-Right) */}
      {isStandaloneModal && (
        <div
          className="absolute top-[76px] right-5 min-[901px]:top-auto min-[901px]:bottom-10 min-[901px]:right-11 flex flex-col items-end gap-3.5 z-10 pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="inline-flex items-center bg-[rgba(11,15,25,0.7)] backdrop-blur-[14px] border border-white/[0.18] rounded-full p-1 gap-1 shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
            <button
              type="button"
              className="w-9 h-9 rounded-full border-none bg-transparent text-white flex items-center justify-center cursor-pointer transition-all duration-[180ms] hover:bg-white/[0.22] hover:scale-[1.08]"
              onClick={handlePrev}
              title="Previous Monument"
            >
              <ArrowLeft size={16} />
            </button>

            <button
              type="button"
              className="w-9 h-9 rounded-full border-none bg-transparent text-white flex items-center justify-center cursor-pointer transition-all duration-[180ms] hover:bg-white/[0.22] hover:scale-[1.08]"
              onClick={handleRandom}
              title="Random Wonder 🎲"
            >
              <Shuffle size={15} />
            </button>

            <button
              type="button"
              className="w-9 h-9 rounded-full border-none bg-transparent text-white flex items-center justify-center cursor-pointer transition-all duration-[180ms] hover:bg-white/[0.22] hover:scale-[1.08]"
              onClick={() => setIsAutoPlaying(prev => !prev)}
              title={isAutoPlaying ? "Pause Auto Flow" : "Play Auto Flow"}
            >
              {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>

            <button
              type="button"
              className="w-9 h-9 rounded-full border-none bg-transparent text-white flex items-center justify-center cursor-pointer transition-all duration-[180ms] hover:bg-white/[0.22] hover:scale-[1.08]"
              onClick={handleNext}
              title="Next Monument"
            >
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {MONUMENTS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`w-7 h-7 rounded-full border text-[11px] font-bold flex items-center justify-center cursor-pointer transition-all duration-200 hover:border-white hover:-translate-y-0.5 hover:text-white ${
                  idx === currentIndex
                    ? 'bg-[var(--monument-accent,#6366f1)] border-white text-white shadow-[0_0_12px_var(--monument-accent,#6366f1)] scale-[1.15]'
                    : 'border-white/25 bg-black/60 text-[#cbd5e1]'
                }`}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(idx);
                }}
                title={`${item.flag} ${item.name}`}
              >
                <span>{idx + 1}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}