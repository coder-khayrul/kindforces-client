import React, { useEffect, useState } from 'react';
import Container from '../ui/Container';
import PostCard from '../components/PostCard';
import { IoSearchOutline } from 'react-icons/io5';
import { Helmet } from 'react-helmet';
import { CiCircleList, CiGrid41 } from 'react-icons/ci';
import PostTableView from '../components/PostTableView';

const AllVolunteerNeeds = () => {
    const [searchTerm, setSearchTerm] = useState("")
    const [posts, setPosts] = useState([]);
    const [isGrid, setIsGrid] = useState(true)
    useEffect(() => {
        fetch(`https://volunteer-management-server-beryl-chi.vercel.app/all-volunteer-need-posts?search=${searchTerm}`)
            .then(res => res.json())
            .then(data => setPosts(data))
    }, [searchTerm])

    const handleSearchInput = (e) => {
        e.preventDefault();
        setSearchTerm(e.target.value)
    }
    return (
        <>
            <Helmet>
                <title>All Volunteer Needs | KindForces</title>
            </Helmet>
            <section className='py-20 bg-second'>
                <Container>
                    <div className='flex items-center justify-center flex-col mb-12 gap-3'>
                        <h2 className='font-semibold text-[30px] md:text-[42px] text-center text-txt1'>Find Volunteer<span className='text-two'> Opportunities</span> </h2>
                        <p className='flex items-center gap-2 text-txt2 text-[15px] font-normal text-center w-[90%] md:w-[65%]'>
                            Explore all our current volunteer requests in one place. Use the search box below to find causes that match your interests, skills, help can make a real difference.
                        </p>
                    </div>
                    <div className='flex items-center flex-col sm:flex-row justify-between mb-18 border-b border-light-border pb-5 gap-5'>
                        <div className='flex items-center justify-start w-full sm:w-7/12'>
                            <form className='relative flex items-center w-full'>
                                <input
                                    className='h-[50px] w-full border border-light-border rounded-[50px] px-5 focus:outline-1 outline-light-border outline-offset-0 focus:outline-offset-4 duration-700 '
                                    onChange={handleSearchInput}
                                    type="search"
                                    name="postSearch"
                                    placeholder='Search volunteer opportunities by title'
                                    id="postSearch"
                                    required />
                                <div className=' text-txt2 grid place-items-center absolute right-[15px] top-[50%] translate-y-[-50%] duration-700 '>
                                    <IoSearchOutline size={25} />
                                </div>
                            </form>
                        </div>
                        <div className='flex items-center gap-4 '>
                            <span className='text-[15px] text-txt2 font-medium me-2'>Change Layout:</span>
                            <button
                                onClick={() => setIsGrid(true)}
                                className={`text-gray-500 hover:text-txt1 duration-500 cursor-pointer ${isGrid && "text-txt1"}`}>
                                <CiGrid41 size={30} />
                            </button>
                            <button 
                            onClick={() => setIsGrid(false)}
                            className={`text-gray-500 hover:text-txt1 duration-500 cursor-pointer ${isGrid || "text-txt1"}`}>
                                <CiCircleList size={30} />
                            </button>
                        </div>
                    </div>
                    <div>
                        <p className='mb-10 text-slate-500'>{searchTerm ? `Found ${posts.length} volunteer opportunities matching "${searchTerm}"` : `Showing all ${posts.length} volunteer opportunities`}  </p>

                        {
                            posts.length ? (
                                isGrid ?
                                <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6` }>
                                    
                                    {posts.map((postData) => (
                                        <PostCard key={postData._id} postData={postData}></PostCard>
                                    ))}
                                </div> :
                                <div>
                                    {
                                        <PostTableView posts={posts}></PostTableView>
                                    }
                                </div>
                            )
                                :
                                (
                                    <div className='flex flex-col items-center justify-center py-5'>
                                        <div>
                                            <img className='w-[300px]' src="./image/not-found.jpg" alt="" />
                                        </div>
                                        <h1 className='text-4xl font-extrabold'>No Result Found!</h1>
                                        <p className='text-slate-500 text-center w-[90%] md:w-[60%] mt-4'>We couldn't find any volunteer posts matching your search.
                                            Try using different keywords or check back later for new opportunities.</p>
                                    </div>
                                )
                        }

                    </div>

                </Container>
            </section>
        </>
    );
};

export default AllVolunteerNeeds;