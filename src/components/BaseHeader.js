import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import Fade from 'react-reveal/Fade';
import Reveal from 'react-reveal/Reveal';


const BaseHeader = () => {
    // Sticky Menu Area


    return (
        <div className=' h-20  w-full bg-white shadow-2xl  relative top-12 z-[90] '>
            {/* <div  className=' h-20  w-full bg-white shadow-2xl relative'> */}
            <div className=' pt-4  text-black max-w-[80%] m-auto  flex justify-between align-baseline items-center'>
                <div className=' cursor-pointer'>
                    <Link to='/'>
                        <img  src='../../media/logo/logo.png.webp' alt='logo' />
                    </Link>
                </div>
                <div>
                    <nav>
                        <nav className='  flex items-center gap-7 child:font-Barlow-Regular font-semibold text-[16px] text-[#264247] '>
                            <NavLink exact='true' to='/'>
                                <h3 className='hover:text-[#014b85]'>ABOUT US</h3>
                            </NavLink>
                            <NavLink exact='true' to='/blog'>
                                <h3 className='hover:text-[#014b85]'>BLOG</h3>
                            </NavLink>
                            <li className="relative group list-none">
                                <NavLink exact='true' className="text-black mb-[69px] hover:text-[#264247]" to='/pages'>
                                    <h3>PAGES</h3>
                                </NavLink>
                                {/* <a  className="text-black hover:text-[#264247]">PAGES</a> */}
                                <ul className=" pt-[1.5rem] z-[99] absolute  w-[8rem]   hidden space-y-4  group-hover:block child:list-none text-center  mb-4 bg-white
                                [&>*:first-child]:w-[8rem] [&>*:first-child]:pt-8 [&>*:first-child]:border-[#014b85] [&>*:first-child]:border-t-[5px] [&>*:last-child]:pb-8">
                                    <Reveal effect="fadeInUp" effectOut="fadeOutLeft">

                                        <li><NavLink exact='true' to='/rooms'>
                                            <h3 className='hover:text-[#014b85]'>Rooms</h3>
                                        </NavLink></li>
                                        <li><NavLink exact='true' to='/foods'>
                                            <h3 className='hover:text-[#014b85]'>Foods</h3>
                                        </NavLink></li>
                                    </Reveal>

                                </ul>
                            </li>
                            <NavLink exact='true' to='/contact'>
                                <h3 className='hover:text-[#014b85]'>CONTACT US</h3>
                            </NavLink>
                        </nav>
                    </nav>
                </div>

            </div>
        </div>

    );
};

export default BaseHeader;