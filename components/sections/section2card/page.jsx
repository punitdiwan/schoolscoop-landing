import React from "react";

const Card2 = ({ title, value, description, imgsrc }) => {
  return (
    <div
      className="
        group relative flex items-center gap-4
        min-h-[145px] p-4 rounded-xl overflow-hidden cursor-pointer

        bg-gradient-to-r from-[#edf4ff] to-[#eaf0ff]
        border border-[#dce7fa]

        transition-colors duration-300 ease-in-out

        hover:from-[#173c70] hover:to-[#2c5aa0]
        hover:border-[#2c5aa0]
      "
    >
      {/* Icon Box */}
      <div
        className="
          flex items-center justify-center shrink-0
          w-[85px] h-[105px] rounded-2xl bg-white
        "
      >
        <img
          src={imgsrc}
          alt={title}
          className="w-12 h-12 object-contain"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-col justify-center min-w-0">

        <h3
          className="
            text-[#173c70] text-2xl sm:text-3xl font-bold
            leading-tight transition-colors duration-300
            group-hover:text-white
          "
        >
          {value}
        </h3>

        <p
          className="
            text-[#53657f] text-sm sm:text-base mt-1
            leading-snug transition-colors duration-300
            group-hover:text-white
          "
        >
          {description}
        </p>

      </div>
    </div>
  );
};

export default Card2;