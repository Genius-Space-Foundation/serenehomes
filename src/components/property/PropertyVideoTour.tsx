"use client";

import React, { useState, useRef } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
  Layers,
  Compass,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyCategory, PropertyImage } from "@/types";

interface TourClip {
  id: "exterior" | "interior";
  label: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  highlights: string[];
}

interface PropertyVideoTourProps {
  propertyTitle: string;
  propertyCategory: PropertyCategory;
  images: PropertyImage[];
}

export function PropertyVideoTour({
  propertyTitle,
  propertyCategory,
  images,
}: PropertyVideoTourProps) {
  const [activeTab, setActiveTab] = useState<"exterior" | "interior">("exterior");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const exteriorPoster = images[0]?.url || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80";
  const interiorPoster = images[1]?.url || images[0]?.url || "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80";

  const clips: Record<"exterior" | "interior", TourClip> = {
    exterior: {
      id: "exterior",
      label: "Building & Arrival",
      title: "Exterior Approach & Skyline Arrival",
      description:
        "A cinematic approach to the residence: building architecture, arrival lobby, private access, and the surrounding city outlook.",
      // High quality royalty-free architectural footage
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-modern-luxury-house-exterior-at-night-42999-large.mp4",
      posterUrl: exteriorPoster,
      duration: "0:45",
      highlights: ["Architectural Facade", "Private Arrival", "Skyline Outlook"],
    },
    interior: {
      id: "interior",
      label: "Residence Interior",
      title: "Living Spaces & Private Suites",
      description:
        "A room-by-room walkthrough through the living gallery, chef's kitchen, entertaining spaces, and private bedroom suites.",
      videoUrl:
        "https://assets.mixkit.co/videos/preview/mixkit-interior-of-a-luxurious-living-room-43000-large.mp4",
      posterUrl: interiorPoster,
      duration: "0:52",
      highlights: ["Open-Plan Living", "Chef's Kitchen", "Primary Suite"],
    },
  };

  const currentClip = clips[activeTab];

  const handleTabChange = (tab: "exterior" | "interior") => {
    setActiveTab(tab);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Autoplay policy or load fallback
        setIsPlaying(false);
      });
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2E8E5] shadow-card overflow-hidden">
      {/* Header with Title & Perspective Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-accent text-xs font-bold uppercase tracking-widest mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cinematic Walkthrough</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-primary tracking-tight">
            {propertyCategory === "APARTMENT" ? "Apartment Walkthrough" : "Property Walkthrough"}: Exterior &amp; Interior
          </h2>
        </div>

        {/* Perspective Switcher Tabs */}
        <div className="inline-flex p-1 rounded-pill bg-surface-muted border border-[#E2E8E5]">
          <button
            type="button"
            onClick={() => handleTabChange("exterior")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-bold transition-all",
              activeTab === "exterior"
                ? "bg-primary text-accent shadow-sm"
                : "text-brand-text-muted hover:text-primary"
            )}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Exterior &amp; Arrival</span>
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("interior")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-bold transition-all",
              activeTab === "interior"
                ? "bg-primary text-accent shadow-sm"
                : "text-brand-text-muted hover:text-primary"
            )}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Interior Tour</span>
          </button>
        </div>
      </div>

      {/* Video Viewport Container */}
      <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-primary shadow-elevated border border-primary-dark group">
        <video
          ref={videoRef}
          src={currentClip.videoUrl}
          poster={currentClip.posterUrl}
          loop
          playsInline
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="w-full h-full object-cover"
        />

        {/* Video Overlays (when not playing or on hover) */}
        <div
          onClick={togglePlay}
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 transition-opacity cursor-pointer flex flex-col justify-between p-6",
            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}
        >
          {/* Top badges */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-black/60 backdrop-blur-md text-white text-xs font-semibold border border-white/20">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>Guided Video Walkthrough</span>
            </div>

            <div className="text-xs font-bold text-white/90 bg-black/60 backdrop-blur-md px-3 py-1 rounded-pill border border-white/20">
              {currentClip.duration}
            </div>
          </div>

          {/* Center Large Play / Pause Button */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              aria-label={isPlaying ? "Pause tour" : "Play tour"}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/90 hover:bg-accent text-primary flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 active:scale-95 group/btn"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 sm:w-8 sm:h-8 fill-primary" />
              ) : (
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-primary ml-1" />
              )}
            </button>
          </div>

          {/* Bottom Title & Highlights */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-accent block">
                {currentClip.label} &bull; {propertyTitle}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {currentClip.title}
              </h3>
            </div>

            {/* Quick playback controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition border border-white/20"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFullscreen();
                }}
                aria-label="Fullscreen view"
                className="p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md transition border border-white/20"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Narrative Description & Motion Highlights */}
      <div className="mt-6 pt-6 border-t border-[#E2E8E5] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-brand-text-muted leading-relaxed max-w-xl">
          {currentClip.description}
        </p>

        {/* Highlight Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {currentClip.highlights.map((h, i) => (
            <span
              key={i}
              className="text-[11px] font-semibold text-primary bg-surface-muted px-3 py-1.5 rounded-pill border border-[#E2E8E5]"
            >
              &bull; {h}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
