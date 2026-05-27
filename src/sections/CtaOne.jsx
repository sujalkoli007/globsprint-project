import React, { useEffect } from "react";
import cta1 from "../assets/cta1.webp";
import { FaPlay } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const CtaOne = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <div
      id="cta1"
      style={{ backgroundImage: `url(${cta1})` }}
      className="relative w-full lg:h-[500px] h-auto lg:px-22 px-5 lg:py-22 py-16
      flex justify-center items-center bg-cover bg-center"
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center gap-6 text-center">

        <h1
          data-aos="zoom-in"
          data-aos-delay="100"
          className="lg:text-5xl text-3xl font-fakhwang font-semibold 
          text-white lg:w-[60%] w-full capitalize"
        >
          Lorem ipsum dolor sit amet.
        </h1>

        <p
          data-aos="zoom-in"
          data-aos-delay="200"
          className="text-white lg:w-[50%] w-full text-lg"
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. 
          Ab quisquam illo dignissimos numquam vitae laboriosam quam 
          eaque animi porro sunt.
        </p>

        <div
          data-aos="zoom-in"
          data-aos-delay="300"
          className="bg-white lg:p-7 p-4 rounded-full cursor-pointer 
          hover:scale-110 transition-transform duration-300 shadow-lg"
        >
          <FaPlay className="text-orange-600 text-2xl" />
        </div>

      </div>
    </div>
  );
};

export default CtaOne;