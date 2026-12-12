"use client";

import React from "react";
import Card2 from "./section2card/page";

const Section2 = () => {
  const cardData = [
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
    <section className="mt-12 py-8 px-4 sm:px-6 lg:px-10">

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
      <div className="max-w-[1250px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">

          {cardData.map((card, index) => (
            <Card2
              key={index}
              title={card.title}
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