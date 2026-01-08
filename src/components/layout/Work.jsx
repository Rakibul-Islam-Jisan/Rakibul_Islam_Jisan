import React from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { FaArrowUpFromBracket } from "react-icons/fa6";
import {FaGithub } from "react-icons/fa";

const Work = () => {
    return (
        <div className='pt-3.5 pb-12'>
            <Container>
                <div className='flex flex-col justify-center items-center'>
                    <h3 className='glass  text-[#20b2a6] font-semibold w-[140px] flex justify-center items-center rounded-full h-[40px] uppercase text-[13px] text '>Featured Works</h3>
                    <h1 className='text-[#20b2a6] text-[30px] font-bold'>Projects that <span className='text-white font-normal italic'>make an impact.</span></h1>
                    <p className='text-[16px] w-[690px] pt-2.5 text-[#7a8491] text-center'>A selection of my recent work, from complex web applications to innovative tools that solve real-world problems.</p>
                </div>
                <div className='w-[75%] mt-16 mx-auto'>
                    <div className='flex flex-col gap-y-10'>
                        <Flex className={"justify-between"}>
                            <div className='w-[48%] h-[400px] rounded-[15px] glass'>
                                <div className='w-full h-[65%] relative bg-[url("/public/orebi.jpg")]  bg-no-repeat bg-cover bg-center flex  justify-center group items-center'>
                                        
                                        <Flex className={"gap-x-4.5"}>
                                            <div className='w-[60px] h-[60px]  rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaArrowUpFromBracket className='text-[#20b2a6]'/>
                                            </div>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaGithub className='text-[#20b2a6]' />
                                            </div>
                                        </Flex>
                                    
                                </div>
                                <div className=' w-full  h-[35%] p-4'>
                                    <h2 className='text-[18px] font-bold text-[#20b2a6]'>Orebi - Ecommerce</h2>
                                    <p className='text-[13px] pb-3 text-[#7a8491]'>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean  dis parturient montes,</p>
                                    <Flex className={"gap-x-3"}>
                                        <div className='glass px-4 py-1.5 text-[#20b2a6] text-[13px] rounded-[10px]'>React</div>
                                        <div className='glass px-4 py-1.5 text-[#20b2a6] text-[13px] rounded-[10px]'>Tailwind</div>
                                        <div className='glass px-4 py-1.5 text-[#20b2a6] text-[13px] rounded-[10px]'>Firebase</div>
                                        <div className='glass px-4 py-1.5 text-[#20b2a6] text-[13px] rounded-[10px]'>Redux</div>
                                    </Flex>
                                </div>
                            </div>
                            <div className='w-[48%] h-[400px] rounded-[15px] glass'>
                                <div className='w-full h-[70%] flex justify-center group items-center'>
                                    
                                        <Flex className={"gap-x-4.5"}>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaArrowUpFromBracket className='text-[#20b2a6]'/>
                                            </div>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaGithub className='text-[#20b2a6]' />
                                            </div>
                                        </Flex>
                                    
                                </div>
                                <div className='w-[30%] p-4'>ff</div>
                            </div>
                        </Flex>
                        <Flex className={"justify-between"}>
                            <div className='w-[48%] h-[400px] rounded-[15px] glass'>
                               <div className='w-full h-[70%] flex justify-center group items-center'>
                                    
                                        <Flex className={"gap-x-4.5"}>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaArrowUpFromBracket className='text-[#20b2a6]'/>
                                            </div>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaGithub className='text-[#20b2a6]' />
                                            </div>
                                        </Flex>
                                    
                                </div>
                                <div className='w-[30%] p-4'>ff</div>
                            </div>
                            <div className='w-[48%] h-[400px] rounded-[15px] glass'>
                               <div className='w-full h-[70%] flex justify-center group items-center'>
                                    
                                        <Flex className={"gap-x-4.5"}>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaArrowUpFromBracket className='text-[#20b2a6]'/>
                                            </div>
                                            <div className='w-[60px] h-[60px] rounded-full scale-0 group-hover:scale-100 duration-500 ease-in-out glass flex justify-center items-center'>
                                                <FaGithub className='text-[#20b2a6]' />
                                            </div>
                                        </Flex>
                                    
                                </div>
                                <div className='w-[30%] p-4'>ff</div>
                            </div>
                        </Flex>
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default Work
