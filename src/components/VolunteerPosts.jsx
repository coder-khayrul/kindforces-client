import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { FiCalendar } from 'react-icons/fi';
import { FaStarOfLife } from 'react-icons/fa';
// React
import { motion } from "motion/react"



const VolunteerPosts = () => {
    return (
        <section>
            <Container>
                <div className='flex mb-17 justify-between items-center'>
                    <div className='w-full md:w-1/2'>
                        <div className='flex items-center gap-2 text-main text-sm mb-2 font-semibold'><FaStarOfLife size={20} className='text-two' /> Featured Calls for Help</div>
                        <h2 className='text-[45px] font-bold text-main mb-3'>Explore Urgent <span className='text-two'>Volunteer Needs</span></h2>
                        <p className='text-slate-700 text-[15px]'>Join hands with communities in need. Discover ongoing opportunities where your time, skills, and kindness can create a meaningful difference today.</p>
                    </div>
                    <div className='w-1/2 flex items-center justify-center'>
                        <motion.img
                            animate={{ y: [0, -20, 0, 20, 0] }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className='w-70' src="./image/join-us.png" alt="" />
                    </div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8'>
                    <div className='flex flex-col p-4 rounded-lg group border border-slate-300 hover:shadow-custom duration-700'>
                        <div className='relative overflow-hidden'>
                            <img className='aspect-4/3 w-full object-cover rounded-lg group-hover:scale-[1.3] duration-700' src="./image/post-1.jpg" alt="" />
                            <div className='bg-main text-white rounded-[50px] px-4 py-1 inline-flex text-sm mb-3 absolute top-4 left-4'>Environment</div>
                        </div>
                        <div className='pt-4 group '>
                            <h3 className='font-semibold text-[20px] group-hover:text-two duration-700 mb-3'>Community Garden Cleanup</h3>
                            <div className='flex items-center gap-2 font-semibold text-black mb-4'>
                                <FiCalendar size={25} className='text-two' />
                                <span>
                                    Deadline: Jun 20, 2024
                                </span>

                            </div>
                            <div></div>
                            <Button btnText={"View Details"} btnType={"primary"} ></Button>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default VolunteerPosts;