import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";

const Section2Three = () => {
  const dashboardTiles = [
    "Info Desk",
    "Dashboard",
    "Teacher Dashboard",
    "Calendar",
    "Time Table",
    "Circular",
    "Attendance",
    "Assignment",
    "Subject Wise Attendance",
    "Employee Attendance",
    "Student Attendance",
    "Fee",
    "Gallery",
    "Home Work",
  ];

  const classItems = [
    {
      subject: "Class: Gujarati",
      topic: "Exam Lecture Demo",
      badge: "Online",
      status: "Pending",
      date: "22/04/2020 02:00 PM - 02:30 PM",
    },
    {
      subject: "Class: Social Studies",
      topic: "Exam Lecture Demo",
      badge: "Online",
      status: "Complete",
      date: "22/04/2020 09:00 AM - 09:30 AM",
    },
    {
      subject: "Class: Science",
      topic: "Exam Lecture Demo",
      badge: "Online",
      status: "Pending",
      date: "22/04/2020 10:00 AM - 10:30 AM",
    },
    {
      subject: "Class: Social Studies",
      topic: "Exam Lecture Demo",
      badge: "Online",
      status: "Complete",
      date: "22/04/2020 01:00 PM - 01:30 PM",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#173566] text-white py-12 px-6 md:px-12">
      {/* Subtle Wave / Dotted Pattern Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(#7aa2e3 1.25px, transparent 1.25px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="pointer-events-none absolute -bottom-24 -left-16 w-[145%] h-64 rounded-[100%] border-t-2 border-dashed border-[#4d76b8]/40 -rotate-3" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Centered Headings */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-sm md:text-base font-medium text-white/95 tracking-wide">
            Our Product
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl md:text-[34px] font-bold text-[#f3a683] leading-tight">
            School App, Parent App &amp; Management App
          </h2>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy & Store Badges */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-[#f3a683] leading-[1.25]">
              The Ultimate School ERP With
              <br />
              Mobile App For Modern School
              <br />
              System
            </h3>

            <p className="text-xs sm:text-sm md:text-[14px] text-gray-200/95 leading-[1.7] max-w-xl">
              Comprehensive, Easy To Use Web Based School ERP System Helps You To
              Move Faster, Save Money, Integrate On-Premises Apps And Data Anytime
              Anywhere Explore the online school ERP with built-in School App
              features and start the new education administration journey with the
              new-edge technology! Along with School App, We offer Management App -
              bringing the entire school in the palm of your hand, making the
              whole school management experience effortless.
            </p>

            {/* Store Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#google-play"
                className="inline-flex items-center gap-3 bg-white text-[#111827] hover:bg-gray-100 transition-colors rounded-md px-4 py-2 shadow-md"
              >
                <FaGooglePlay className="w-6 h-6 text-[#34a853] shrink-0" />
                <div className="text-left leading-none">
                  <span className="block text-[9px] font-semibold uppercase tracking-wider text-gray-700">
                    GET IT ON
                  </span>
                  <span className="block text-base font-bold text-gray-900 mt-0.5">
                    Google Play
                  </span>
                </div>
              </a>

              <a
                href="#app-store"
                className="inline-flex items-center gap-3 bg-white text-[#111827] hover:bg-gray-100 transition-colors rounded-md px-4 py-2 shadow-md"
              >
                <FaApple className="w-7 h-7 text-black shrink-0" />
                <div className="text-left leading-none">
                  <span className="block text-[10px] font-medium text-gray-700">
                    Download on the
                  </span>
                  <span className="block text-base font-bold text-gray-900 mt-0.5">
                    App Store
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Two Tilted Phone Mockups */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-end pt-4 lg:pt-0">
            <div className="relative flex items-center justify-center sm:pr-6">
              {/* Back Phone: Dashboard Grid */}
              <div className="w-[195px] sm:w-[225px] bg-white text-gray-800 rounded-[28px] p-2 shadow-2xl border-[3px] border-gray-200 -rotate-6 translate-y-1 z-10">
                <div className="bg-[#f97316] text-white rounded-t-[20px] px-3 py-2 text-center">
                  <div className="w-8 h-1 bg-white/60 rounded-full mx-auto mb-1" />
                  <p className="text-[11px] font-semibold">Dashboard</p>
                </div>

                <div className="grid grid-cols-3 gap-1.5 p-2 bg-[#f8fafc] rounded-b-[20px]">
                  {dashboardTiles.map((label, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-gray-100 rounded-lg py-2 px-1 flex flex-col items-center justify-center text-center shadow-2xs"
                    >
                      <div className="w-5 h-5 rounded-md bg-orange-50 border border-orange-200/70 flex items-center justify-center text-[9px] font-bold text-[#ea580c] mb-1">
                        {label.charAt(0)}
                      </div>
                      <span className="text-[7.5px] leading-tight font-medium text-gray-700 line-clamp-2">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Front Phone: Online Learning Schedule */}
              <div className="w-[195px] sm:w-[225px] bg-white text-gray-800 rounded-[28px] p-2 shadow-2xl border-[3px] border-gray-200 rotate-6 -ml-8 sm:-ml-10 translate-y-4 z-20">
                <div className="bg-[#f97316] text-white rounded-t-[20px] px-3 py-2 text-center">
                  <div className="w-8 h-1 bg-white/60 rounded-full mx-auto mb-1" />
                  <p className="text-[11px] font-semibold">Online Learning</p>
                </div>

                <div className="bg-white rounded-b-[20px] p-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] font-semibold text-gray-600 px-1 py-0.5 border-b border-gray-100">
                    <span>&lt;</span>
                    <span>22 Apr 2020</span>
                    <span>&gt;</span>
                  </div>

                  {classItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="border border-gray-100 rounded-md p-1.5 bg-gray-50/70 space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[8px] font-bold text-gray-800 truncate">
                          {item.subject}
                        </span>
                        <span className="text-[6.5px] px-1.5 py-0.2 rounded bg-orange-100 text-orange-700 font-semibold shrink-0">
                          {item.badge}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[7px] text-gray-600">
                        <span>{item.topic}</span>
                        <span
                          className={
                            item.status === "Complete"
                              ? "text-emerald-600 font-semibold"
                              : "text-amber-600 font-semibold"
                          }
                        >
                          • {item.status}
                        </span>
                      </div>
                      <p className="text-[6.5px] text-gray-400">{item.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section2Three;