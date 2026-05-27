import React from 'react'
import { IoMail } from 'react-icons/io5'
import { FaPhoneAlt, FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa'
import { AiFillInstagram } from 'react-icons/ai'

function Footer() {
  return (
    <div
      id='contact'
      className='w-full bg-black lg:px-20 px-5 py-10 flex flex-col justify-center items-center gap-12'
    >

      {/* TOP SECTION */}
      <div
        id='top'
        className='bg-[#046e8f] w-full lg:p-10 p-6 rounded-md flex flex-col lg:flex-row justify-between items-start -mt-[120px] gap-6'
      >

        <div className='lg:w-[70%] w-full flex flex-col gap-5'>
          <h1 className='text-3xl font-semibold text-white lg:w-[60%] w-full'>
            Crafting unforgettable journeys, one adventure at a time
          </h1>
          <hr className='lg:w-[10%] w-[20%] border-2 border-orange-600' />
        </div>

        <div className='lg:w-[30%] w-full flex flex-col gap-5'>
          <h1 className='text-white text-xl'>Subscribe our Newsletter</h1>
          <div className='flex lg:flex-row flex-col gap-3 w-full'>
            <input
              type='text'
              placeholder='Enter your email'
              className='bg-white p-3 rounded-md text-black w-full outline-none'
            />
            <button className='bg-orange-600 text-white p-3 rounded-md hover:bg-orange-700 transition'>
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* MIDDLE SECTION */}
      <div
        id='mid'
        className='text-white w-full flex lg:flex-row flex-col justify-between items-start gap-10'
      >

        {/* 1st Box */}
        <div className='lg:w-[40%] w-full'>
          <h1 className='text-3xl font-semibold'>Globesprint</h1>
          <p className='mt-5 text-gray-400'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae, ducimus!
          </p>

          <div className='flex flex-col gap-3 mt-5'>
            <div className='flex items-center gap-2'>
              <IoMail className='text-orange-600 text-xl' />
              <p>hello@globesprint.com</p>
            </div>

            <div className='flex items-center gap-2'>
              <FaPhoneAlt className='text-orange-600 text-xl' />
              <p>+91 7016981353</p>
            </div>

            <div className='flex gap-4 mt-4 text-xl'>
              <AiFillInstagram className='hover:text-orange-600 cursor-pointer' />
              <FaTwitter className='hover:text-orange-600 cursor-pointer' />
              <FaLinkedin className='hover:text-orange-600 cursor-pointer' />
              <FaFacebook className='hover:text-orange-600 cursor-pointer' />
            </div>
          </div>
        </div>

        {/* 2nd Box */}
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-medium'>Quick Links</h1>
          <ul className='flex flex-col gap-3 mt-5'>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Home</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>About</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Services</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Features</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Contact</li>
          </ul>
        </div>

        {/* 3rd Box */}
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-medium'>Services</h1>
          <ul className='flex flex-col gap-3 mt-5'>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Tour Packages</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Hotel Booking</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Flight Booking</li>
            <li className='text-gray-400 hover:text-orange-600 cursor-pointer'>Adventure Trips</li>
          </ul>
        </div>

        {/* 4th Box */}
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-medium'>Follow Us</h1>
          <ul className='flex flex-col gap-3 mt-5'>
            <li className='flex items-center gap-2 text-gray-400 hover:text-orange-600 cursor-pointer'>
              <FaFacebook className='text-orange-600' /> Facebook
            </li>
            <li className='flex items-center gap-2 text-gray-400 hover:text-orange-600 cursor-pointer'>
              <AiFillInstagram className='text-orange-600' /> Instagram
            </li>
            <li className='flex items-center gap-2 text-gray-400 hover:text-orange-600 cursor-pointer'>
              <FaLinkedin className='text-orange-600' /> LinkedIn
            </li>
            <li className='flex items-center gap-2 text-gray-400 hover:text-orange-600 cursor-pointer'>
              <FaTwitter className='text-orange-600' /> Twitter
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <hr className='border-t w-full border-gray-800 mt-5' />

      {/* LAST SECTION */}
      <div
        id='last'
        className='text-gray-500 text-center w-full pt-5'
      >
        © 2026 Globesprint. All Rights Reserved.
      </div>

    </div>
  )
}

export default Footer