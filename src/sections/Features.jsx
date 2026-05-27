import React, { useEffect } from "react";
import { features } from "../export";
import AOS from "aos";
import "aos/dist/aos.css";

function Features() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <div
      id="whyus"
      className="w-full lg:px-22 px-5 lg:pt-22 pt-20 pb-45 
      flex flex-col justify-between items-center gap-5"
    >
      <h1
        data-aos="zoom-in"
        data-aos-delay="100"
        className="lg:text-5xl text-3xl
        font-fakhwang font-semibold text-black text-center"
      >
        Why should you travel with us
      </h1>

      <p
        data-aos="zoom-in"
        data-aos-delay="200"
        className="text-gray-500 text-center lg:w-[60%] w-full"
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>

      <div
        data-aos="zoom-in"
        data-aos-delay="300"
        className="grid lg:grid-cols-3 grid-cols-1 gap-5 mt-10 w-full"
      >
        {features.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex flex-col justify-center items-center gap-5
              bg-white rounded-md lg:p-10 p-6 shadow-md text-center"
            >
              <Icon className="text-4xl text-orange-600" />
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-500 text-sm">{item.about}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Features;