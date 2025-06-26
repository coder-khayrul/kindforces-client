import React, { use, useEffect, useState } from 'react';
import Container from '../ui/Container';
import { Navigate, useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import dateFormat from 'dateformat';
import { FaUser } from 'react-icons/fa6';

const ManagePosts = () => {
    const myPosts = useLoaderData()
    const { user } = use(AuthContext)
    const { email } = useParams()

    const currentDate = new Date();
    console.log(currentDate)
    if (user && user.email !== email) {
        return <Navigate to={"/error"}></Navigate>
    }
    return (
        <section className='py-20'>
            <Container>
                <div>
                    <div className="overflow-x-auto">
                        <div className='py-5 bg-[#2055DE] rounded-t-lg  px-5'>
                            <h2 className='flex items-center gap-3 text-white text-[30px] font-bold'> <FaUser></FaUser> My Volunteer Need Posts</h2>
                            <p className='text-white'>Posts where you are looking for volunteers to help with your projects</p>
                        </div>
                        <table className="table">
                            <tr className='bg-[#02175A10]'>
                                <th>Title</th>
                                <th>Location</th>
                                <th>Volunteers Needed</th>
                                <th>Deadline</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                            {
                                myPosts.map(post => (
                                    <tr>
                                        <th>{post.title}</th>
                                        <th>{post.location}</th>
                                        <th>{post.vmNumber}</th>
                                        <th>{dateFormat(post.deadline, "dd mmmm yyyy")}</th>
                                        <th>
                                            {currentDate < new Date(post.deadline) ?
                                                <span className='bg-main text-white rounded-[50px] px-3 py-1 text-[13px] '>Active</span>
                                                :
                                                <span className='bg-red-500 text-white rounded-[50px] px-3 py-1 text-[13px] '>Expired</span>
                                            }

                                        </th>
                                        <th>Delete / UPdate</th>
                                    </tr>
                                ))
                            }
                        </table>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default ManagePosts;