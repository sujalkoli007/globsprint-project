import React, { useEffect } from "react";
import { tourpackages } from "../export";
import { MdOutlineDateRange } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function Packeges() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <div
      id="packages"
      className="w-full bg-gray-200 flex flex-col justify-center
    items-center gap-10 lg:px-22 p-5 lg:py-22 py-20"
    >
      <div
        id="top"
        className="w-full flex lg:flex-row flex-col justify-between
      items-center lg:gap-20 gap-5"
      >
        <div>
          <h1
            data-aos="zoom-in"
            data-aos-delay="100"
            className="lg:text-5xl
          text-3xl font-fakhwang font-semibold text-black"
          >
            Exploour our most popular tour packeges
          </h1>
        </div>
        <div className='flex flex-col justify-between items-start gap-7'>
          <p data-aos="zoom-in"
            data-aos-delay="200" className="text-gray-500 w-full text-left">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Delectus
            nam maiores magni? Animi odit perferendis temporibus? Magnam sunt
            obcaecati architecto.
            <hr data-aos="zoom-in" data-aos-delay='300' className="w-[15%] border-2
            border-orange-600"/>
          </p>
        </div>
      </div>
      <div
  id="bottom"
  className="w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8"
>
  {tourpackages.map((item, index) => (
    <div
      key={index}
      data-aos="zoom-in"
      data-aos-delay={index * 100}
      className="bg-white rounded-lg shadow-lg overflow-hidden"
    >
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-[220px] object-cover"
      />

      <div className="p-5 flex flex-col gap-4">
        <h2 className="text-xl font-semibold">{item.name}</h2>

        <p className="text-gray-500 text-sm">{item.about}</p>

        <div className="flex justify-between text-sm text-gray-600">
          <span className="flex items-center gap-2">
            <MdOutlineDateRange /> {item.days}
          </span>

          <span className="flex items-center gap-2">
            <FaUser /> {item.pax} Pax
          </span>
        </div>

        <div className="flex justify-between items-center mt-2">
          <span className="text-orange-600 font-bold text-lg">
            {item.price}
          </span>

          <button className="bg-orange-600 text-white px-4 py-2 rounded-md hover:bg-orange-700 transition">
            {item.btn}
          </button>
        </div>
      </div>
    </div>
  ))}
</div>
    </div>
  );
}

export default Packeges;
