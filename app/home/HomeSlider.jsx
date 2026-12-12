"use client"; // Keep this if you are using Next.js App Router; safe to remove in Pages Router

import React, { useState } from "react";
import Link from "next/link";
import { ClipLoader } from "react-spinners";

export default function HomeSlider() {
  const [loader, setLoader] = useState(false);

  // Place your uploaded video inside your Next.js /public/videos/ directory
  const VIDEO_SRC = "/videos/school-management.mp4";

  const highlights = [
    "Automated Fee Reports",
    "Instant Certificates",
    "Attendance & Schedules",
    "Unified Admin & Student Portals",
  ];

  return (
    <section className="relative w-full overflow-hidden bg-slate-950">
      {loader ? (
        <div className="flex items-center justify-center w-full min-h-[540px] md:aspect-video">
          <ClipLoader size={50} color="#3b82f6" />
        </div>
      ) : (
        <div className="relative w-full min-h-[560px] sm:min-h-[620px] md:min-h-0 md:aspect-video flex items-center">
          {/* Full-Width, Zero-Crop Background Video */}
          <video
            className="absolute inset-0 w-full h-full object-fill md:object-contain z-0"
            src={VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />

          {/* Dark Gradient Overlay for Text Readability */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/20 z-10"
            aria-hidden="true"
          />

          {/* Foreground School Management Content */}
          <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 md:py-16 text-white">
            <div className="max-w-2xl space-y-5">
              {/* Top Pill Badge */}
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide uppercase bg-blue-600/25 text-blue-300 border border-blue-400/30 backdrop-blur-sm">
                Easy • Smart • Connected
              </span>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-tight">
                Streamline Your School With Ease
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed">
                All-in-one school management software built for administrators,
                teachers, students, and parents—simplify attendance, generate
                instant fee reports, and issue certificates in clicks.
              </p>

              {/* Call-to-Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/demo"
                  className="px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/30 transition-all duration-200"
                >
                  Book a Free Demo
                </Link>
                <Link
                  href="/features"
                  className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm sm:text-base border border-white/25 backdrop-blur-sm transition-all duration-200"
                >
                  Explore Features
                </Link>
              </div>

              {/* Feature Quick-Tags */}
              <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                {highlights.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}