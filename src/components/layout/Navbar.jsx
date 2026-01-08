import React, { useState } from 'react'
import Container from '../Container'
import Flex from '../Flex'
import { HiMenuAlt3, HiX } from "react-icons/hi"

const Navbar = () => {
  const [open, setOpen] = useState(false)

  const navItemStyle =
    "px-3 py-2 rounded-[10px] hover:bg-[#1a2329] duration-300 hover:text-[#f0f2f5]"

  return (
    <div className="fixed w-[93%] mx-auto lg:mx-none lg:w-full top-0 left-0 right-0 z-[100] py-5">
      <Container>
        <Flex className="justify-between items-center">

          {/* Logo */}
          <h1 className="text-3xl text-[#f0f2f5]">
            Jisan<span className="text-[#20b2a6]">.</span>
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:block glass rounded-full px-5 py-2.5">
            <ul className="flex items-center gap-x-3 text-sm text-[#7a8491]">
              <li className={navItemStyle}>Home</li>
              <li className={navItemStyle}>Projects</li>
              <li className={navItemStyle}>Experience</li>
              <li className={navItemStyle}>Testimonial</li>
              <li className={navItemStyle}>Contact</li>
            </ul>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <button className="bg-[#20b2a6] px-4 py-3 rounded-[10px] hover:bg-[#20b2a6]/85 duration-300">
              Contact Me
            </button>
          </div>

          {/* Hamburger (Mobile) */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-3xl text-[#f0f2f5]"
          >
            {open ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </Flex>

        {/* Mobile Menu */}
        <div
          className={`md:hidden mt-4 glass rounded-2xl overflow-hidden transition-all duration-300 ${
            open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col text-sm text-[#7a8491] p-4 gap-y-2">
            <li className={navItemStyle}>Home</li>
            <li className={navItemStyle}>Projects</li>
            <li className={navItemStyle}>Experience</li>
            <li className={navItemStyle}>Testimonial</li>
            <li className={navItemStyle}>Contact</li>

            <button className="mt-3 bg-[#20b2a6] py-3 rounded-xl text-[#0f1418]">
              Contact Me
            </button>
          </ul>
        </div>

      </Container>
    </div>
  )
}

export default Navbar
