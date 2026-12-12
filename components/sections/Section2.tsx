"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

interface StatCardItem {
  title: string;
  value: string;
  description: string;
  imgsrc: string;
}

interface StatCardProps {
  value: string;
  description: string;
  imgsrc: string;
}

const StatCard: React.FC<StatCardProps> = ({ value, description, imgsrc }) => {
  const { targetNumber, suffix } = useMemo(() => {
    const match = value.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) {
      return { targetNumber: 0, suffix: "" };
    }
    const numeric = parseFloat(match[1].replace(/,/g, ""));
    return {
      targetNumber: Number.isNaN(numeric) ? 0 : numeric,
      suffix: match[2] || "",
    };
  }, [value]);

  const [displayCount, setDisplayCount] = useState<number>(targetNumber);
  const frameRef = useRef<number | null>(null);

  const stopAnimation = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    stopAnimation();

    if (targetNumber <= 1) {
      setDisplayCount(targetNumber);
      return;
    }

    const startValue = 1;
    const duration = 450; // Fast count-up speed (ms)
    const startTime = performance.now();

    setDisplayCount(startValue);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out quad for fast start and crisp stop at targetNumber
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      const current = Math.round(
        startValue + (targetNumber - startValue) * easedProgress
      );

      setDisplayCount(current);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setDisplayCount(targetNumber);
        frameRef.current = null;
      }
    };

    frameRef.current = requestAnimationFrame(step);
  };

  const handleMouseLeave = () => {
    stopAnimation();
    setDisplayCount(targetNumber);
  };

  useEffect(() => {
    setDisplayCount(targetNumber);
    return () => stopAnimation();
  }, [targetNumber]);

  const resolvedSrc = imgsrc.startsWith("/") ? imgsrc : `/${imgsrc}`;

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group w-full h-full rounded-xl bg-[#e6f0ff] hover:bg-[#173c70] transition-colors duration-300 p-4 flex items-center gap-3.5 shadow-sm select-none"
    >
      {/* Icon Box */}
      <div className="w-14 h-14 shrink-0 rounded-xl bg-white flex items-center justify-center shadow-xs">
        <img
          src={resolvedSrc}
          alt={description}
          className="w-8 h-8 object-contain"
        />
      </div>

      {/* Animated Number & Label */}
      <div className="min-w-0 flex-1">
        <div className="text-xl sm:text-2xl font-extrabold text-[#173c70] group-hover:text-white transition-colors duration-300 tabular-nums leading-tight">
          {displayCount}
          {suffix}
        </div>
        <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#2c5aa0] group-hover:text-blue-100 transition-colors duration-300 truncate">
          {description}
        </p>
      </div>
    </div>
  );
};

const Section2 = () => {
  const cardData: StatCardItem[] = [
    {
      title: "Title 1",
      value: "12+",
      description: "Successful Years",
      imgsrc: "ic_successful_years.svg",
    },
    {
      title: "Title 2",
      value: "250+",
      description: "Happy Clients",
      imgsrc: "ic_happy_clients.svg",
    },
    {
      title: "Title 3",
      value: "96%",
      description: "Client Retention",
      imgsrc: "ic_customer_satisfaction.svg",
    },
    {
      title: "Title 4",
      value: "1500+",
      description: "Reports",
      imgsrc: "ic_reports.svg",
    },
    {
      title: "Title 5",
      value: "2500+",
      description: "Daily Logins",
      imgsrc: "ic_happy_clients.svg",
    },
    {
      title: "Title 6",
      value: "20000+",
      description: "Professionals Trained",
      imgsrc: "ic_training.svg",
    },
  ];

  return (
    <section className="mt-12 py-8 px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-10">
        <h1 className="text-center text-[#173c70] text-3xl sm:text-4xl font-bold">
          EduSparsh from Maitretech Solution!
        </h1>

        <div className="w-36 h-1 rounded-full bg-[#2c5aa0] mx-auto mt-3"></div>

        <h2 className="text-center text-[#173c70] text-xl sm:text-2xl font-bold mt-3">
          Is Most Preferred System In India?
        </h2>
      </div>

      {/* Cards Section */}
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
          {cardData.map((card, index) => (
            <StatCard
              key={index}
              value={card.value}
              description={card.description}
              imgsrc={card.imgsrc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section2;