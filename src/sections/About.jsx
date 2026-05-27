import React, { useEffect } from "react";
import aboutimg1 from "../assets/about1.webp";
import aboutimg2 from "../assets/about2.webp";
import { FaGlobeAmericas } from "react-icons/fa";
import { IoIosPricetag } from "react-icons/io";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <div
      id="about"
      className="flex lg:flex-row flex-col justify-between items-center 
      gap-16 lg:px-20 px-5 lg:py-24 py-16 bg-gray-100"
    >
      
      {/* LEFT IMAGE SECTION */}
      <div className="relative flex justify-center items-center w-full lg:w-1/2">
        
        <img
          data-aos="zoom-in"
          data-aos-delay="100"
          src={aboutimg1}
          className="rounded-md w-full lg:w-[500px]"
          alt=""
        />

        <img
          data-aos="zoom-in"
          data-aos-delay="200"
          src={aboutimg2}
          className="absolute bottom-[-40px] left-[-40px] 
          w-[200px] rounded-md border-4 border-white rotate-[-8deg]"
          alt=""
        />
      </div>

      {/* RIGHT CONTENT SECTION */}
      <div className="flex flex-col gap-6 w-full lg:w-1/2">

        <h4
          data-aos="fade-up"
          data-aos-delay="300"
          className="text-lg text-gray-600"
        >
          About us
        </h4>

        <h1
          data-aos="fade-up"
          data-aos-delay="400"
          className="lg:text-5xl text-3xl font-fakhwang font-semibold text-black leading-tight"
        >
          Embark on a hilarious journey with our travel experts
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-gray-700"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis modi
          magnam temporibus!
        </p>

        <p
          data-aos="fade-up"
          data-aos-delay="600"
          className="text-gray-500"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum corporis
          excepturi deleniti perspiciatis in.
        </p>

        <hr className="w-full border-t border-gray-300" />

        {/* ICON SECTION */}
        <div
          data-aos="fade-up"
          data-aos-delay="700"
          className="grid lg:grid-cols-2 grid-cols-1 gap-8"
        >
          
          {/* BOX 1 */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 flex justify-center items-center 
            bg-orange-600 hover:bg-black transition duration-300 
            cursor-pointer rounded-md">
              <FaGlobeAmericas className="text-2xl text-white" />
            </div>

            <div>
              <h3 className="text-black text-xl font-medium">
                Best Destination
              </h3>
              <p className="text-sm text-gray-500">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>

          {/* BOX 2 */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 flex justify-center items-center 
            bg-orange-600 hover:bg-black transition duration-300 
            cursor-pointer rounded-md">
              <IoIosPricetag className="text-2xl text-white" />
            </div>

            <div>
              <h3 className="text-black text-xl font-medium">
                Affordable Price
              </h3>
              <p className="text-sm text-gray-500">
                Lorem ipsum dolor sit amet.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;