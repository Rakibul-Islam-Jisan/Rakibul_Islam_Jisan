import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { FaCode ,FaUsers, FaLightbulb} from "react-icons/fa";
import { IoIosRocket } from "react-icons/io";

const About = () => {
  return (
    <div className='py-44 '>
      <Container>
        <Flex className={"flex-col lg:flex-row justify-between gap-y-16 lg:gap-y-0"}>
          
          {/* Left content */}
          <div className='w-[93%] lg:w-[47%]'>
            <h3 className='glass text-[#20b2a6] font-semibold w-[140px] flex justify-center items-center rounded-full h-[40px] text-[14px]'>ABOUT ME</h3>
            
            <h2 className='text-[#20b2a6] pt-10 font-bold w-full lg:w-[500px] text-[28px] sm:text-[32px] leading-[32px] sm:leading-[36px]'>
              Building the future, <span className='italic font-normal text-white'>one component at a time.</span>
            </h2>

            <p className='text-[#7a8491] pt-8 text-sm sm:text-base'>
              I'm passionate software engineer with over 2 years of experience crafting digital products that make a difference. My journey started with a curiosity for how things work on the web, and it has evolved into a deep expertise in modern frontend technologies.
            </p>

            <p className='text-[#7a8491] py-3 text-sm sm:text-base'>
              I specialize in React, Next.js and TypeScript, building everything from sleek landing pages to complex enterprise applications. My approach combines technical excellence with a keen eye for design and user experience.
            </p>

            <p className='text-[#7a8491] text-sm sm:text-base'>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>

          {/* Right content */}
          <div className='w-[93%] lg:w-[47%]'>
            <div className='w-full mt-10 lg:mt-20 mx-auto'>
              <div className='flex flex-col gap-y-6'>

                <Flex className={"flex-col sm:flex-row justify-between gap-y-6 sm:gap-y-0 gap-x-4"}>
                  <div className='w-full sm:w-[48%] h-[150px] group hover:scale-105 duration-500 ease-in-out glass p-4 rounded-[15px]'>
                    <div className='w-[45px] h-[45px] group-hover:scale-110 duration-500 ease-in-out flex justify-center items-center rounded-[10px] glass'>
                      <FaCode className="text-[#20b2a6]"/>
                    </div>
                    <h3 className='font-bold text-white pt-3'>Clean Code</h3>
                    <p className='text-[#7a8491] text-[13px]'>writing maintainable, scalable code that stands the test of time</p>
                  </div>
                  <div className='w-full sm:w-[48%] h-[150px] group hover:scale-105 duration-500 ease-in-out glass p-4 rounded-[15px]'>
                    <div className='w-[45px] h-[45px] group-hover:scale-110 duration-500 ease-in-out flex justify-center items-center rounded-[10px] glass'>
                      <IoIosRocket className="text-[#20b2a6]"/>
                    </div>
                    <h3 className='font-bold text-white pt-3'>Performance</h3>
                    <p className='text-[#7a8491] text-[13px]'>writing maintainable, scalable code that stands the test of time</p>
                  </div>
                </Flex>

                <Flex className={"flex-col sm:flex-row justify-between gap-y-6 sm:gap-y-0 gap-x-4"}>
                  <div className='w-full sm:w-[48%] h-[150px] group hover:scale-105 duration-500 ease-in-out glass p-4 rounded-[15px]'>
                    <div className='w-[45px] h-[45px] group-hover:scale-110 duration-500 ease-in-out flex justify-center items-center rounded-[10px] glass'>
                      <FaUsers className="text-[#20b2a6]"/>
                    </div>
                    <h3 className='font-bold text-white pt-3'>Teamwork</h3>
                    <p className='text-[#7a8491] text-[13px]'>writing maintainable, scalable code that stands the test of time</p>
                  </div>
                  <div className='w-full sm:w-[48%] h-[150px] group hover:scale-105 duration-500 ease-in-out glass p-4 rounded-[15px]'>
                    <div className='w-[45px] h-[45px] group-hover:scale-110 duration-500 ease-in-out flex justify-center items-center rounded-[10px] glass'>
                      <FaLightbulb className="text-[#20b2a6]" />
                    </div>
                    <h3 className='font-bold text-white pt-3'>Creativity</h3>
                    <p className='text-[#7a8491] text-[13px]'>writing maintainable, scalable code that stands the test of time</p>
                  </div>
                </Flex>

              </div>
            </div>
          </div>

        </Flex>
      </Container>
    </div>
  )
}

export default About
