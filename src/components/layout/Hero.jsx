import React from 'react'
import hero from "/public/hero-bg.jpg"
import Container from '../Container'
import Flex from '../Flex'
import { TiArrowRight } from "react-icons/ti";
import { GoArrowRight } from "react-icons/go";
import { MdOutlineFileDownload } from "react-icons/md";
import jisan from "/public/jisan.jpg"
import { FaFacebookF, FaGithub, FaWhatsapp } from "react-icons/fa6";
import { motion } from "motion/react"

const Hero = () => {
  return (
    <div className='relative flex items-center overflow-hidden'>

      {/* Background */}
      <div className='absolute inset-0'>
        <img
          src={hero}
          className='w-full h-full object-cover opacity-40'
          alt="Hero background"
        />
        <div className='absolute inset-0 bg-gradient-to-b from-[#0f1418]/20 via-[#0f1418]/80 to-[#0f1418]' />
      </div>

      {/* Floating particles */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className='absolute w-1.5 h-1.5 rounded-full opacity-60'
            style={{
              backgroundColor: "#20B2A6",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className='relative pt-48 z-[90] w-full'>
        <Container>
          <Flex className="flex-col w-[90%] mx-auto lg:w-full lg:mx-none md:flex-row items-center">

            {/* Left content */}
            <div className='w-full md:w-1/2'>
              <div className='glass inline-block text-[#20b2a6] px-6 py-1.5 rounded-full mb-4'>
                Front-end web developer
              </div>

              <h1 className='text-[#f0f2f5] w-full md:w-[400px] leading-[48px] font-bold text-[50px]'>
                Crafting <span className='text-[#20b2a6] font-normal italic'>digital</span> experiences
                with <span className='text-[#20b2a6] font-normal italic'>precision.</span>
              </h1>

              <p className='w-full md:w-[400px] text-[#7a8491] pt-4'>
                Hi, I'm Rakibul Islam Jisan - a frontend web developer specializing in React, Next js. I build scalable, performant websites that users love.
              </p>

              <div className='flex flex-col sm:flex-row gap-3 mt-4.5'>
                <button className='flex justify-center items-center gap-x-1.5 px-4.5 rounded-[10px] py-3 border border-[#252e37]'>
                  Contact me <GoArrowRight/>
                </button>
                <button className='flex justify-center items-center gap-x-1.5 px-4.5 rounded-[10px] py-3 border border-[#252e37]'>
                  <MdOutlineFileDownload/>Download cv
                </button>
              </div>

              <div className='flex flex-wrap sm:flex-nowrap gap-x-7 mt-9'>
                <div className='w-[100px] h-[70px] text-center'>
                  <h2 className='font-bold text-[#20B2A6] text-[22px]'>2+</h2>
                  <p className='font-medium text-[#7A8491] text-[11px]'>Years Experience</p>
                </div>
                <div className='w-[100px] h-[70px] text-center'>
                  <h2 className='font-bold text-[#20B2A6] text-[22px]'>50+</h2>
                  <p className='font-medium text-[#7A8491] text-[11px]'>Project Delivered</p>
                </div>
                <div className='w-[100px] h-[70px] text-center'>
                  <h2 className='font-bold text-[#20B2A6] text-[22px]'>20+</h2>
                  <p className='font-medium text-[#7A8491] text-[11px]'>Happy Clients</p>
                </div>
              </div>
            </div>

            {/* Right content */}
            <div className='w-full md:w-1/2 flex flex-col gap-y-4 justify-center items-center'>
              <div className='w-[320px] h-[420px] flex justify-center items-center glass glow rounded-[10px]'>
                <div className='w-[94%] h-[94%] glow rounded-[10px] bg-[url("/public/jisan.jpg")] bg-cover bg-center bg-no-repeat'></div>
              </div>

              <Flex className={"gap-x-3.5"}>
                <div className='w-[45px] h-[45px] glass flex justify-center items-center rounded-[10px]'><FaFacebookF/></div>
                <div className='w-[45px] h-[45px] glass flex justify-center items-center rounded-[10px]'><FaGithub /></div>
                <div className='w-[45px] h-[45px] glass flex justify-center items-center rounded-[10px]'><FaWhatsapp /></div>
              </Flex>
            </div>

          </Flex>
        </Container>

        {/* Skills */}
        <h3 className="text-center mt-14 mb-6 text-[#20b2a6] font-semibold pt-2">
          The Skills I Know
        </h3>

        <div className="overflow-hidden w-[90%] md:w-[60%] mx-auto">
          <motion.div
            className="flex gap-x-8 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              ease: "linear",
              duration: 15,
              repeat: Infinity,
            }}
          >
            {[
              "HTML","CSS","JavaScript","Bootstrap","React","Tailwind","Next.js","GitHub","Redux","Firebase","Motion",
              "HTML","CSS","JavaScript","Bootstrap","React","Tailwind","Next.js","GitHub","Redux","Firebase","Motion",
            ].map((skill, i) => (
              <span
                key={i}
                className="font-bold text-[16px] text-[#7A8491]/70"
              >
                {skill}
              </span>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  )
}

export default Hero
