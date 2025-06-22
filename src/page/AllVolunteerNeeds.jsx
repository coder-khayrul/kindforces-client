import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Container from '../ui/Container';
import { useLoaderData } from 'react-router';
import PostCard from '../components/PostCard';
import { IoSearchOutline } from 'react-icons/io5';

const AllVolunteerNeeds = () => {

    const volunteerPosts = useLoaderData();
    return (
        <section className='py-20'>
            <Container>

                <div className='flex items-center justify-center flex-col mb-12 gap-3'>
                    <h2 className='font-semibold text-[30px] md:text-[42px] text-center text-main'>Find Volunteer<span className='text-two'> Opportunities</span> </h2>
                    <p className='flex items-center gap-2 text-third text-[15px] font-normal text-center w-[90%] md:w-[65%]'>
                        Explore all our current volunteer requests in one place. Use the search box below to find causes that match your interests, skills, help can make a real difference.
                    </p>
                </div>
                <div className='flex items-center justify-center mb-18'>
                    <form className='relative flex items-center w-[95%] md:w-[80%] xl:w-[700px]'>
                        <input
                        className='h-[50px] w-full outline-none border rounded-[50px] px-5'
                         type="search" 
                         name="postSearch" 
                         placeholder='Search volunteer opportunities by title'
                         id="postSearch" 
                         required />
                        <button type="submit" className='w-[45px] h-[45px] rounded-full bg-main hover:bg-two text-white grid place-items-center absolute right-[5px] top-[50%] translate-y-[-50%] duration-700 cursor-pointer'>
                            <IoSearchOutline size={25} />
                        </button>
                    </form>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {
                        volunteerPosts.map(postData => (
                            <PostCard postData={postData}></PostCard>
                        ))
                    }
                </div>
            </Container>
        </section>
    );
};

export default AllVolunteerNeeds;