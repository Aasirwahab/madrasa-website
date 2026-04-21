"use client";

import { useState, useEffect } from "react";
import { useTransparentCalligraphy } from "@/lib/useTransparentCalligraphy";
import "../app/preloader.css";

/**
 * QuranPreloader — Full-screen Qur'an cover preloader with book-opening animation.
 *
 * Phase 1: Green velvet cover with gold calligraphy, breathing pulse, loading arc.
 * Phase 2: Cover flips open like a real book from the left spine.
 * Phase 3: Website content reveals underneath.
 *
 * Colors: Background #0E2E23 | Gold #D9D369
 */

/* ═══ Velvet SVG Filter ═══ */
function VelvetFilter() {
  return (
    <svg className="velvet-filter-svg">
      <defs>
        <filter id="velvet">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.2"
            numOctaves="6"
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix type="saturate" values="0" in="n" result="m" />
          <feBlend in="SourceGraphic" in2="m" mode="soft-light" />
        </filter>
      </defs>
    </svg>
  );
}

/* ═══ Gold Spine ═══ */
function GoldSpine({ isOpen }: { isOpen: boolean }) {
  return (
    <div className={`gold-spine ${isOpen ? "is-open" : ""}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`spine-line spine-line-${i}`}
        />
      ))}
    </div>
  );
}

/* ═══ Corner Ornaments ═══ */
function CornerOrnaments() {
  const corners = [
    "corner-top-left",
    "corner-top-right",
    "corner-bottom-right",
    "corner-bottom-left",
  ];

  return (
    <>
      {corners.map((className, i) => (
        <svg
          key={i}
          width="22"
          height="22"
          viewBox="0 0 22 22"
          className={`corner-ornament ${className}`}
        >
          <path
            d="M2 2L2 10Q2 5 7 4L10 2Z"
            fill="none"
            stroke="#D9D369"
            strokeWidth="1.2"
          />
          <circle cx="3.5" cy="3.5" r="1" fill="#D9D369" opacity="0.5" />
        </svg>
      ))}
    </>
  );
}

/* ═══ Loading Arc ═══ */
function LoadingArc() {
  const arcCirc = 2 * Math.PI * 245;
  return (
    <svg viewBox="0 0 500 500" className="loading-arc-svg">
      <circle
        cx="250"
        cy="250"
        r="245"
        className="loading-arc-circle"
        strokeDasharray={`${arcCirc * 0.25} ${arcCirc * 0.75}`}
      />
    </svg>
  );
}

/* ═══ Progress Bar ═══ */
function ProgressBar({ progress, width }: { progress: number; width: number }) {
  return (
    <>
      <style>{`
        .progress-bar-container-dynamic { width: ${width}px; }
        .progress-bar-fill-dynamic { width: ${Math.min(progress, 100)}%; }
      `}</style>
      <div className="progress-bar-container progress-bar-container-dynamic">
        <div className="progress-bar-fill progress-bar-fill-dynamic" />
      </div>
    </>
  );
}

/* ═══ Website Content (shown after preloader) ═══ */
function WebsiteContent() {
  return (
    <div className="website-content">
      <h1 className="website-title">
        بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
      </h1>
      <p className="website-text">
        Website content loaded successfully
      </p>
    </div>
  );
}

/* ═══ Main Component ═══ */
export default function QuranPreloader() {
  const [progress, setProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [emblSize, setEmblSize] = useState(380);
  const transparentImg = useTransparentCalligraphy();

  // Responsive emblem sizing
  useEffect(() => {
    const updateSize = () => {
      const vm = Math.min(window.innerWidth, window.innerHeight);
      setEmblSize(Math.min(Math.max(vm * 0.6, 260), 480));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Loading progress — starts only after image is processed
  useEffect(() => {
    if (isOpen || !transparentImg) return;
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => setIsOpen(true), 500);
          return 100;
        }
        return p + Math.random() * 3.5 + 1;
      });
    }, 80);
    return () => clearInterval(iv);
  }, [isOpen, transparentImg]);

  // Hide cover after flip animation completes
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => setHidden(true), 1900);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  // After preloader is done, show website
  if (hidden) {
    return <WebsiteContent />;
  }

  return (
    <>
      <VelvetFilter />

      <div className="preloader-container">
        <GoldSpine isOpen={isOpen} />

        {/* ═══ COVER — flips from left hinge ═══ */}
        <div className={`cover ${isOpen ? "is-open" : ""}`}>
          {/* ── FRONT FACE ── */}
          <div className="cover-front">
            {/* Deep emerald velvet base */}
            <div className="cover-velvet-base" />

            {/* Velvet diagonal sheen */}
            <div className="cover-velvet-sheen" />

            {/* Vignette darkening at edges */}
            <div className="cover-vignette" />

            {/* Stitched border */}
            <div className="cover-stitched-border" />

            {/* ── CENTER EMBLEM ── */}
            <div className={`emblem-container ${transparentImg ? "visible" : "hidden"}`}>
              <style>{`
                .emblem-wrapper-dynamic { width: ${emblSize}px; height: ${emblSize}px; }
              `}</style>
              <div
                className={`emblem-wrapper emblem-wrapper-dynamic ${!isOpen ? "breathing" : ""}`}
              >
                {/* Calligraphy image (black background removed) */}
                {transparentImg && (
                  <img
                    src={transparentImg}
                    alt="القرآن الكريم"
                    className="emblem-image"
                    draggable={false}
                  />
                )}

                <LoadingArc />
              </div>

              {!isOpen && (
                <ProgressBar
                  progress={progress}
                  width={emblSize * 0.18}
                />
              )}
            </div>

            <CornerOrnaments />
          </div>

          {/* ── BACK FACE (visible during flip) ── */}
          <div className="cover-back">
            <div className="cover-back-inner-border" />
          </div>
        </div>
      </div>
    </>
  );
}
