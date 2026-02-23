"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const TOTAL_DURATION_MS = 2800; // Slightly longer to let the logo breathe

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"prompt" | "inject" | "success">("prompt")
  const [typedText, setTypedText] = useState("")
  const [hexData, setHexData] = useState("")
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  
  const commandStr = "> init sequence: MACAN_OS_CORE..."
  
  // Helper to generate random hex strings
  const generateHex = () => {
    const chars = "0123456789ABCDEF";
    let result = "";
    for (let i = 0; i < 12; i++) result += chars[Math.floor(Math.random() * chars.length)];
    return result.match(/.{1,2}/g)?.join(" ") || ""; 
  };

  // --- PHASE 1: TYPING THE COMMAND ---
  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex < commandStr.length) {
        setTypedText((prev) => prev + commandStr[currentIndex]);
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => {
          setPhase("inject");
        }, 200);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, []);

  // --- PHASE 2: DATA INJECTION & PROGRESS ---
  useEffect(() => {
    if (phase !== "inject") return;

    const startTime = Date.now();
    const injectDuration = TOTAL_DURATION_MS * 0.65;

    const hexInterval = setInterval(() => {
      setHexData(generateHex());
    }, 50);

    let animationFrame: number;
    const animateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / injectDuration) * 100, 100);
      setProgress(newProgress);

      if (newProgress < 100) {
        animationFrame = requestAnimationFrame(animateProgress);
      } else {
        clearInterval(hexInterval);
        setPhase("success");
      }
    };
    animationFrame = requestAnimationFrame(animateProgress);

    return () => {
      clearInterval(hexInterval);
      cancelAnimationFrame(animationFrame);
    };
  }, [phase]);

  // --- PHASE 3: SUCCESS & EXIT ---
  useEffect(() => {
    if (phase !== "success") return;

    setTimeout(() => {
      setIsVisible(false); 
      setTimeout(onComplete, 500); 
    }, 900);

  }, [phase, onComplete]);

  const cyanColor = "#00f3ff";
  const successColor = "#39ff14";
  const currentColor = phase === "success" ? successColor : cyanColor;

  return (
    <div className={`fixed inset-0 z-[9999] bg-[#050b14] flex items-center justify-center font-mono transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Corner Data */}
      <div className="absolute top-4 left-4 text-[10px] text-[#00f3ff]/40 tracking-widest">KERNEL: 5.19.0-46</div>
      <div className="absolute top-4 right-4 text-[10px] text-[#00f3ff]/40 tracking-widest">SECURE_BOOT: ENABLED</div>
      <div className="absolute bottom-4 left-4 text-[10px] text-[#00f3ff]/40 tracking-widest">LATENCY: 2ms</div>
      <div className="absolute bottom-4 right-4 text-[10px] text-[#00f3ff]/40 tracking-widest">MACAN_OS v1.0</div>

      {/* --- CENTRAL SYSTEM --- */}
      <div className="relative w-full max-w-md flex flex-col items-center">
        
        {/* 1. THE HOLOGRAPHIC LOGO (The new addition) */}
        <div className="relative mb-8 w-32 h-32 flex items-center justify-center">
          {(phase === "inject" || phase === "success") && (
            <div className={`relative w-full h-full transition-all duration-500 ${phase === 'success' ? 'scale-110' : 'animate-hologram-float'}`}>
                
                {/* The Image itself */}
                <div className="relative z-10 w-full h-full">
                   <Image 
                      src="/macan-logo.png"
                      alt="System Core"
                      fill
                      className="object-contain"
                      style={{
                          // This filter makes the image look like a glowing terminal asset
                          filter: phase === 'success' 
                            ? `grayscale(100%) brightness(1.5) drop-shadow(0 0 15px ${successColor}) sepia(100%) hue-rotate(80deg) saturate(400%)` // Greenish
                            : `grayscale(100%) brightness(1.5) drop-shadow(0 0 10px ${cyanColor}) sepia(100%) hue-rotate(130deg) saturate(200%) opacity(0.9)` // Cyanish
                      }}
                   />
                </div>

                {/* Scanline Effect overlay on the logo */}
                {phase === 'inject' && (
                   <div className="absolute inset-0 z-20 bg-gradient-to-b from-transparent via-[#00f3ff]/30 to-transparent w-full h-[20%] animate-scan-fast pointer-events-none" />
                )}
                
                {/* Circular Ring around logo */}
                <div 
                    className="absolute inset-[-10px] border border-dashed rounded-full opacity-40 animate-[spin_10s_linear_infinite]"
                    style={{ borderColor: currentColor }}
                />
            </div>
          )}
        </div>


        {/* 2. COMMAND TEXT */}
        <div className="h-8 mb-2 text-center">
           {phase === "prompt" && (
             <div className="text-lg text-[#00f3ff] tracking-wider">
               {typedText}<span className="animate-pulse">█</span>
             </div>
           )}
           {phase === "success" && (
             <div className="text-xl font-bold tracking-[0.2em] text-[#39ff14] animate-scale-in" style={{ textShadow: "0 0 20px rgba(57,255,20,0.6)" }}>
               ACCESS GRANTED
             </div>
           )}
        </div>


        {/* 3. THE INJECTION BRACKETS & HEX DATA */}
        {(phase === "inject" || phase === "success") && (
          <div className="w-full flex flex-col items-center">
            
            {/* Brackets */}
            <div 
                className="flex items-center justify-between w-full text-2xl transition-colors duration-300"
                style={{ color: currentColor }}
            >
                <span className="bracket-l opacity-60">[</span>
                
                {/* Hex Data Container */}
                <div className="flex-grow text-center mx-2 h-6 overflow-hidden flex items-center justify-center tracking-widest font-mono text-sm relative">
                   {phase === "inject" ? (
                       <span className="hex-glitch opacity-80">{hexData}</span>
                   ) : (
                       <span className="text-[#39ff14]">SYSTEM_READY</span>
                   )}
                </div>

                <span className="bracket-r opacity-60">]</span>
            </div>

            {/* 4. PROGRESS LINE */}
            <div className="w-full h-[2px] bg-[#0a192f] mt-4 relative overflow-hidden">
                <div 
                    className="h-full transition-all duration-75 ease-linear relative"
                    style={{ 
                        width: `${progress}%`, 
                        backgroundColor: currentColor,
                        boxShadow: `0 0 15px ${currentColor}`
                    }}
                />
            </div>
            <div className="mt-2 w-full flex justify-between text-[10px] font-mono text-[#00f3ff]/50">
                <span>LOADING_ASSETS</span>
                <span>{Math.floor(progress)}%</span>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        /* Logo Hologram Float */
        @keyframes hologram-float {
            0%, 100% { transform: translateY(0); opacity: 0.9; }
            50% { transform: translateY(-5px); opacity: 0.7; }
            10%, 90% { filter: blur(0px); }
            20%, 80% { filter: blur(1px); }
        }
        .animate-hologram-float {
            animation: hologram-float 2s ease-in-out infinite;
        }

        /* Fast Scanline for Logo */
        @keyframes scan-fast {
            0% { top: -20%; opacity: 0; }
            50% { opacity: 1; }
            100% { top: 120%; opacity: 0; }
        }
        .animate-scan-fast {
            animation: scan-fast 1.5s linear infinite;
        }

        /* Hex Glitch Shake */
        .hex-glitch {
            animation: glitch-shake 0.1s infinite;
        }
        @keyframes glitch-shake {
            0% { transform: translate(0,0); }
            25% { transform: translate(1px,0); }
            50% { transform: translate(0,0); }
            75% { transform: translate(-1px,0); }
        }

        .animate-scale-in {
            animation: scaleIn 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
            opacity: 0;
            transform: scale(0.9);
        }
        @keyframes scaleIn {
            to { opacity: 1; transform: scale(1); }
        }

        .bracket-l { animation: slideRight 0.3s ease-out forwards; }
        .bracket-r { animation: slideLeft 0.3s ease-out forwards; }
        
        @keyframes slideRight { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:translateX(0); } }
        @keyframes slideLeft { from { opacity:0; transform:translateX(-20px); } to { opacity:1; transform:translateX(0); } }
      `}</style>
    </div>
  )
}
