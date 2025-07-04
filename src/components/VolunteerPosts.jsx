import React from 'react';
import Container from '../ui/Container';
import { FaStarOfLife } from 'react-icons/fa';
import PostCard from './PostCard';
// React
import { motion } from "motion/react"
import Button from '../ui/Button';
import { Link } from 'react-router';


const VolunteerPosts = ({ vmPostsData }) => {

    return (
        <section className='pb-20 bg-white'>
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
                            className='w-60' src="./image/join-us.png" alt="" />
                    </div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                    {
                        vmPostsData.map(postData => (
                            <PostCard key={postData._id} postData={postData}></PostCard>
                        ))
                    }

                </div>
                <div className='flex items-center justify-center mt-15'>
                    <Link to={"/all-volunteer-needs"}>
                        <Button btnText={'Show All'} btnType={'second'} />
                    </Link>
                </div>
            </Container>
        </section>
    );
};

export default VolunteerPosts;