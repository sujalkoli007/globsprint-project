import React, { useEffect } from 'react'
import serviceimg1 from '../assets/service1.webp'
import serviceimg2 from '../assets/service2.webp'
import serviceimg3 from '../assets/service3.webp'
import serviceimg4 from '../assets/service4.webp'
import serviceimg5 from '../assets/service5.webp'
import serviceimg6 from '../assets/service6.webp'
import AOS from "aos";
import "aos/dist/aos.css";
import { FaPlay } from 'react-icons/fa'

function Services() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,
    });
  }, []);

  return (
    <div
      id='services'
      className='w-full bg-gray-200 lg:px-22 px-5 lg:py-22 py-20 
      flex flex-col items-center gap-5'
    >

      {/* Heading Section */}
      <div className='flex flex-col items-center text-center gap-4'>
        <h1
          data-aos="zoom-in"
          data-aos-delay="100"
          className='lg:text-5xl text-3xl font-fakhwang font-semibold'
        >
          Discover your dream destination
        </h1>

        <p
          data-aos="zoom-in"
          data-aos-delay="200"
          className='text-gray-500 lg:w-[60%] w-full text-center'
        >
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis, culpa.
        </p>

        <hr
          data-aos="zoom-in"
          data-aos-delay="300"
          className='lg:w-[7%] w-[20%] border-2 border-orange-600'
        />
      </div>

      {/* ---------- FIRST ROW ---------- */}
      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className='w-full flex flex-col lg:flex-row justify-center items-center gap-5 mt-5'
      >

        {/* LEFT SIDE (2 CARDS) */}
        <div className='lg:w-[50%] w-full flex lg:flex-row flex-col gap-5'>

          {/* CARD 1 */}
          <div
            style={{ backgroundImage: `url(${serviceimg1})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div
            style={{ backgroundImage: `url(${serviceimg2})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE (BIG CARD) */}
        <div className='lg:w-[50%] w-full'>
          <div
            style={{ backgroundImage: `url(${serviceimg3})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ---------- SECOND ROW ---------- */}
      <div
        data-aos="zoom-in"
        data-aos-delay="400"
        className='w-full flex flex-col lg:flex-row-reverse justify-center items-center gap-5 mt-5'
      >

        {/* LEFT SIDE (2 CARDS) */}
        <div className='lg:w-[50%] w-full flex lg:flex-row flex-col gap-5'>

          {/* CARD 4 */}
          <div
            style={{ backgroundImage: `url(${serviceimg4})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>

          {/* CARD 5 */}
          <div
            style={{ backgroundImage: `url(${serviceimg5})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE (BIG CARD) */}
        <div className='lg:w-[50%] w-full'>
          <div
            style={{ backgroundImage: `url(${serviceimg6})` }}
            className='relative bg-cover bg-center w-full h-[350px] rounded-md p-8 flex items-end'
          >
            <div className='absolute inset-0 rounded-md bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>

            <div className='relative z-10 w-full'>
              <div className='flex justify-between items-start'>
                <div>
                  <h1 className='text-white text-3xl font-semibold leading-tight'>
                    Padar Island
                  </h1>
                  <p className='text-white text-xl opacity-90'>
                    Indonesia
                  </p>
                </div>

                <div className='bg-white rounded-full w-12 h-12 flex justify-center items-center cursor-pointer hover:bg-gray-200 transition-colors shadow-lg'>
                  <FaPlay className='text-black text-sm' />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Services