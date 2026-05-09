import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

function App() {
  const [heading, setHeading] = useState(0);
  const [qiblaDir, setQiblaDir] = useState(105);

  // Function to simulate getting the current angle (Sensor logic will go here later)
  const refreshAngle = () => {
    // For now, this just alerts the state, later it will trigger the sensor
    alert(`Your current phone heading is: ${Math.round(heading)}°`);
  };

  return (
    // "min-h-screen" and "p-4" ensures it fits the phone screen without cutting off
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-between p-6 overflow-hidden">
      {/* 1. Header - Clean & Simple */}
      <div className="text-center mt-4">
        <h1 className="text-3xl font-bold tracking-tighter text-emerald-400">
          QIBLA FINDER
        </h1>
        <p className="text-slate-400 text-xs uppercase tracking-widest">
          Dream Edition
        </p>
      </div>

      {/* 2. Responsive Compass Container */}
      <div className="relative w-full max-w-[320px] aspect-square flex items-center justify-center">
        {/* Background Glow */}
        <div className="absolute w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>

        {/* Outer Ring (Static) */}
        <div className="absolute w-full h-full border-2 border-slate-700/50 rounded-full flex items-center justify-center">
          <span className="absolute top-2 font-black text-indigo-400 text-xl">
            N
          </span>
          <span className="absolute bottom-2 font-black text-rose-400 text-xl">
            S
          </span>
          <span className="absolute right-2 font-black text-amber-400 text-xl">
            E
          </span>
          <span className="absolute left-2 font-black text-cyan-400 text-xl">
            W
          </span>
        </div>

        {/* 3. The Rotating Compass Face */}
        <motion.div
          animate={{ rotate: -heading }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="relative w-[80%] h-[80%] rounded-full border border-slate-800 bg-slate-900/40 shadow-2xl"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-4 bg-slate-600 -translate-y-24"></div>
          </div>
        </motion.div>

        {/* 4. The Qibla Needle with Makkah Icon */}
        <motion.div
          animate={{ rotate: qiblaDir - heading }}
          transition={{ type: "spring", stiffness: 60 }}
          className="absolute w-full h-full flex items-center justify-center pointer-events-none"
        >
          <div className="relative flex flex-col items-center">
            {/* Makkah Icon at the tip */}
            <span className="text-2xl mb-1 drop-shadow-md">🕋</span>
            <div className="w-1.5 h-24 bg-gradient-to-t from-transparent via-emerald-500 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.4)]"></div>
            <div className="w-4 h-4 bg-emerald-400 rotate-45 -mt-2"></div>
          </div>
        </motion.div>
      </div>

      {/* 5. Footer & Buttons Section */}
      <div className="w-full max-w-sm space-y-4 mb-4">
        {/* Info Card */}
        <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 flex justify-around items-center">
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
              Current
            </div>
            <div className="text-2xl font-mono font-bold text-white">
              {Math.round(heading)}°
            </div>
          </div>
          <div className="w-[1px] h-8 bg-slate-700"></div>
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
              Target
            </div>
            <div className="text-2xl font-mono font-bold text-emerald-400">
              {qiblaDir}°
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={refreshAngle}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <span>🧭</span> CHECK MY ANGLE
          </button>

          <button
            onClick={() => window.location.reload()}
            className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-sm font-medium text-slate-300"
          >
            🔄 Reset Sensors
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
