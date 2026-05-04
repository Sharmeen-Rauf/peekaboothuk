"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Video, Sparkles, X, Download, RotateCcw, Zap } from "lucide-react";

const FILTERS = [
  { name: "Normal", class: "" },
  { name: "Vintage", class: "sepia contrast-[1.1] brightness-[0.9] saturate-[0.8]" },
  { name: "Glitch", class: "hue-rotate-[90deg] contrast-[1.5] brightness-[1.2]" },
  { name: "Noir", class: "grayscale brightness-[0.8] contrast-[1.2]" },
  { name: "Neon", class: "saturate-[2.5] brightness-[1.1] contrast-[1.1] hue-rotate-[280deg]" },
];

export default function LiveCameraPreview() {
  const [activeFilter, setActiveFilter] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isFlash, setIsFlash] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (err) {
        console.error("Camera access denied", err);
      }
    }
    startCamera();
    return () => {
      stream?.getTracks().forEach(t => t.stop());
    };
  }, []);

  const takePhoto = () => {
    setIsFlash(true);
    setTimeout(() => setIsFlash(false), 150);
    
    if (videoRef.current) {
      const canvas = document.createElement("canvas");
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.filter = getComputedStyle(videoRef.current).filter;
        ctx.drawImage(videoRef.current, 0, 0);
        setCapturedImage(canvas.toDataURL("image/png"));
      }
    }
  };

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-neon/10 border border-brand-neon/20 text-brand-neon text-[10px] font-black tracking-[0.4em] uppercase"
          >
            <Zap className="w-3 h-3 fill-brand-neon" /> Live Studio Experience
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            Real-Time <span className="text-brand-neon">Booth</span> Playground
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg font-light">
            Test our studio filters live from your browser. Capture moments and see how our AI enhances your event visuals.
          </p>
        </div>

        <div className="relative aspect-video max-w-4xl mx-auto rounded-[3rem] overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-[0_40px_100px_rgba(0,0,0,0.8)]">
          {/* Flash Effect */}
          <AnimatePresence>
            {isFlash && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white z-[60] pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Video Stream */}
          <video 
            ref={videoRef}
            autoPlay 
            playsInline 
            className={`w-full h-full object-cover transition-all duration-500 ${FILTERS[activeFilter].class}`}
          />

          {/* Captured Preview */}
          <AnimatePresence>
            {capturedImage && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 z-50 bg-black/90 p-8 flex flex-col items-center justify-center"
              >
                <div className="relative rounded-2xl overflow-hidden border border-white/20 max-h-full">
                  <img src={capturedImage} alt="Captured" className="w-full h-full object-contain" />
                  <button 
                    onClick={() => setCapturedImage(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-brand-neon transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-8 flex gap-4">
                  <button className="px-8 py-3 bg-brand-neon text-white rounded-full font-bold flex items-center gap-2">
                    <Download className="w-4 h-4" /> Save Moment
                  </button>
                  <button 
                    onClick={() => setCapturedImage(null)}
                    className="px-8 py-3 bg-white/10 text-white rounded-full font-bold flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Retake
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Camera UI Overlays */}
          <div className="absolute inset-0 pointer-events-none p-8 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-black uppercase text-white tracking-widest">Live Studio</span>
              </div>
              <div className="text-[10px] font-black text-white/40 tracking-[0.4em] uppercase">PK-BOOTH-01</div>
            </div>

            <div className="flex justify-center gap-3 pointer-events-auto overflow-x-auto pb-4 hide-scrollbar">
              {FILTERS.map((f, i) => (
                <button
                  key={f.name}
                  onClick={() => setActiveFilter(i)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeFilter === i ? "bg-brand-neon text-white shadow-[0_0_20px_rgba(247,54,168,0.5)]" : "bg-black/60 text-white/60 border border-white/5 hover:bg-white/10"
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Interaction Bar */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-12 z-40 bg-black/40 backdrop-blur-xl p-6 rounded-full border border-white/10">
            <button 
              onClick={() => setIsRecording(!isRecording)}
              className={`p-4 rounded-full transition-all ${isRecording ? "bg-red-500 animate-pulse" : "bg-white/10 text-white hover:bg-white/20"}`}
            >
              <Video className="w-6 h-6" />
            </button>
            <button 
              onClick={takePhoto}
              className="w-20 h-20 rounded-full bg-white flex items-center justify-center group hover:scale-110 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.4)]"
            >
              <div className="w-16 h-16 rounded-full border-4 border-black/10 group-hover:border-black/20 flex items-center justify-center">
                <Camera className="w-8 h-8 text-black" />
              </div>
            </button>
            <button className="p-4 rounded-full bg-white/10 text-white hover:bg-brand-neon transition-colors">
              <Sparkles className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
