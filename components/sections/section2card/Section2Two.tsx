import React from "react";
import {
  FaUserGraduate,
  FaMoneyCheckAlt,
  FaBookOpen,
  FaBus,
  FaFileAlt,
  FaUserCheck,
  FaCalendarAlt,
  FaUsersCog,
} from "react-icons/fa";

const Section2Two = () => {
  const cardData = [
    {
      title: "Student Management System",
      icon: FaUserGraduate,
    },
    {
      title: "Fees & Finance Management",
      icon: FaMoneyCheckAlt,
    },
    {
      title: "Student Diary Management System",
      icon: FaBookOpen,
    },
    {
      title: "Transport Management System",
      icon: FaBus,
    },
    {
      title: "Exam Management System",
      icon: FaFileAlt,
    },
    {
      title: "Student Promotion System",
      icon: FaUserCheck,
    },
    {
      title: "Time Table Management System",
      icon: FaCalendarAlt,
    },
    {
      title: "Administration & HR Management System",
      icon: FaUsersCog,
    },
  ];

  return (
    <>
      <div>
        <div className="p-6 md:p-12">
          <div>
            <h3 className="text-center text-[14px] font-bold md:text-2xl">
              We Provide
            </h3>
            <div className="w-[9rem] h-1 rounded-lg bg-[#ffb000] mx-auto mt-1"></div>
          </div>

          <div className="mt-3">
            <h2 className="text-center text-[#2c5aa0] text-[24px] font-bold md:text-4xl">
              Integrated School Management Software
            </h2>
          </div>

          <div>
            <p className="font-medium mt-3 text-[#3d3d3d] text-justify md:mx-10 leading-relaxed">
              EduSparsh software is a customized school management software that
              offers end-to-end solutions for every phase of school management
              like admissions,academic management ,staffs management ,
              attendance, it is a one-stop solutions platform that integrates
              various features like SMS, Online portal e-exam, mobile app, etc
              Let our high-end product empower your educational institute in
              delivering new ways of education by taking care of administrative
              tasks!
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 md:mx-10">
            {cardData.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={index}
                  className="group bg-[#e8f0fe] hover:bg-[#16325c] rounded-xl min-h-[230px] py-11 px-6 flex flex-col items-center justify-center text-center transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer"
                >
                  <div className="w-20 h-20 rounded-full bg-white group-hover:bg-[#234882] flex items-center justify-center mb-5 transition-colors duration-300 shadow-xs">
                    <IconComponent className="w-10 h-10 text-[#2c5aa0] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="text-[18px] md:text-[19px] font-bold text-[#1e3a8a] group-hover:text-white transition-colors duration-300 leading-snug">
                    {item.title}
                  </h4>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Section2Two;