import React, { use } from 'react';
import Container from '../ui/Container';
import { Link, Navigate, useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import dateFormat from 'dateformat';
import { FiEdit, FiUsers } from 'react-icons/fi';
import { MdPostAdd } from 'react-icons/md';
import Button from '../ui/Button';
import { RiDeleteBinLine } from 'react-icons/ri';
import { Helmet } from 'react-helmet';
import MyVolunteerPosts from '../components/MyVolunteerPosts';
import MyVmApplications from '../components/MyVmApplications';

const ManagePosts = () => {
    const { myPosts, myApplications } = useLoaderData()
    const { user } = use(AuthContext)
    const { email } = useParams()

    
    if (user && user.email !== email) {
        return <Navigate to={"/error"}></Navigate>
    }

    fetch("")

    return (
        <>
            <Helmet>
                <title>Manage Posts | KindForces</title>
            </Helmet>
            <section className='py-20 bg-second'>
                <Container>
                    <div className='flex flex-col gap-20'>
                        <div className="overflow-x-auto">
                            <div style={{ background: 'linear-gradient(135deg, #02175A 0%, #FF5F15 100%)' }} className='p-8  rounded-t-lg'>
                                <h2 className='flex items-center gap-3 text-white text-[30px] font-bold'> <FiUsers></FiUsers> My Volunteer Need Posts</h2>
                                <p className='text-orange-100 text-[15px] mt-2'>Posts where you are looking for volunteers to help with your projects</p>
                            </div>
                            <MyVolunteerPosts myPosts={myPosts}></MyVolunteerPosts>
                        </div>
                        <div className="overflow-x-auto">
                            <div style={{ background: 'linear-gradient(135deg, #02175A 0%, #FF5F15 100%)' }} className='p-8  rounded-t-lg'>
                                <h2 className='flex items-center gap-3 text-white text-[30px] font-bold'> <MdPostAdd></MdPostAdd> My Volunteer Request Posts</h2>
                                <p className='text-orange-100 text-[15px] mt-2'>Volunteer opportunities you have applied for or requested to join</p>
                            </div>
                            <MyVmApplications myApplications={myApplications}></MyVmApplications>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default ManagePosts;