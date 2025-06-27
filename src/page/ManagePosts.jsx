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

const ManagePosts = () => {
    const { myPosts, myApplications } = useLoaderData()
    const { user } = use(AuthContext)
    const { email } = useParams()

    const currentDate = new Date();
    console.log(currentDate)
    if (user && user.email !== email) {
        return <Navigate to={"/error"}></Navigate>
    }
    return (
        <>
            <Helmet>
                <title>Manage Posts | KindForces</title>
            </Helmet>
            <section className='py-20'>
                <Container>
                    <div className='flex flex-col gap-20'>
                        <div className="overflow-x-auto">
                            <div style={{ background: 'linear-gradient(135deg, #02175A 0%, #FF5F15 100%)' }} className='p-8  rounded-t-lg'>
                                <h2 className='flex items-center gap-3 text-white text-[30px] font-bold'> <FiUsers></FiUsers> My Volunteer Need Posts</h2>
                                <p className='text-orange-100 text-[15px] mt-2'>Posts where you are looking for volunteers to help with your projects</p>
                            </div>
                            <table id='table' className="table border border-[#02175A10] shadow-cc">
                                <tr className='bg-[#02175A10] h-12 '>
                                    <th>Title</th>
                                    <th>Location</th>
                                    <th>Volunteers Needed</th>
                                    <th>Deadline</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                                {
                                    myPosts.length > 0 ?
                                        myPosts.map(post => (
                                            <tr key={post._id} className='h-14 hover:!bg-[#02175A50] duration-400'>
                                                <th>{post.title}</th>
                                                <td>{post.location}</td>
                                                <td>{post.vmNumber} People</td>
                                                <td>{dateFormat(post.deadline, "dd mmmm yyyy")}</td>
                                                <td>
                                                    {currentDate < new Date(post.deadline) ?
                                                        <span className='bg-main text-white rounded-[50px] px-3 py-1 text-[13px] '>Active</span>
                                                        :
                                                        <span className='bg-red-500 text-white rounded-[50px] px-3 py-1 text-[13px] '>Expired</span>
                                                    }

                                                </td>
                                                <td>
                                                    <div className='flex gap-2 items-center'>
                                                        <button className='h-10 w-10 grid place-items-center border border-main bg-white cursor-pointer rounded-md hover:bg-main duration-700  group'>
                                                            <FiEdit size={18} className='text-main group-hover:text-white duration-700' />
                                                        </button>
                                                        <button className='h-10 w-10 grid place-items-center border bg-white border-two rounded-md hover:bg-two duration-700 cursor-pointer  group '>
                                                            <RiDeleteBinLine size={18} className='text-two group-hover:text-white duration-700' />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) :
                                        <tr>
                                            <td colSpan="6" className="text-center py-10">
                                                <div className="flex flex-col items-center justify-center">
                                                    <img className="w-[150px]" src="/image/not-found.jpg" alt="Not Found" />
                                                    <h3 className="text-[30px] font-bold mb-3">You didn't post yet</h3>
                                                    <Link to={"/all-volunteer-needs"}>
                                                        <Button btnText={"Let's Make Request"} btnType={"primary"}></Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                }
                            </table>
                        </div>
                        <div className="overflow-x-auto">
                            <div style={{ background: 'linear-gradient(135deg, #02175A 0%, #FF5F15 100%)' }} className='p-8  rounded-t-lg'>
                                <h2 className='flex items-center gap-3 text-white text-[30px] font-bold'> <MdPostAdd></MdPostAdd> My Volunteer Request Posts</h2>
                                <p className='text-orange-100 text-[15px] mt-2'>Volunteer opportunities you have applied for or requested to join</p>
                            </div>
                            <table id='table' className="table border border-[#02175A10] shadow-cc">
                                <tr className='bg-[#02175A10] h-12 '>
                                    <th>Title</th>
                                    <th>Organization</th>
                                    <th>Applied Date</th>
                                    <th>Deadline</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                                {
                                    myApplications.length > 0 ?
                                        myApplications.map(application => (
                                            <tr key={application._id} className='h-14 hover:!bg-[#02175A50] duration-400'>
                                                <th>{application.title}</th>
                                                <td>{application.orgName}</td>
                                                <td>{dateFormat(application.submitDate, "dd mmmm yyyy")}</td>
                                                <td>{dateFormat(application.deadline, "dd mmmm yyyy")}</td>
                                                <td>
                                                    <span className='bg-main text-white rounded-[50px] px-3 py-1 text-[13px] '> {application.Status}</span>
                                                </td>
                                                <td>
                                                    <div className='flex gap-2 items-center'>
                                                        <button className='h-10 w-10 grid place-items-center border border-main bg-white cursor-pointer rounded-md hover:bg-main duration-700  group'>
                                                            <FiEdit size={18} className='text-main group-hover:text-white duration-700' />
                                                        </button>
                                                        <button className='h-10 w-10 grid place-items-center border bg-white border-two rounded-md hover:bg-two duration-700 cursor-pointer  group '>
                                                            <RiDeleteBinLine size={18} className='text-two group-hover:text-white duration-700' />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        )) :
                                        <tr>
                                            <td colSpan="6" className="text-center py-10">
                                                <div className="flex flex-col items-center justify-center">
                                                    <img className="w-[150px]" src="/image/not-found.jpg" alt="Not Found" />
                                                    <h3 className="text-[30px] font-bold mb-3">You didn't requested on any post yet</h3>
                                                    <Link to={"/add-volunteer-post"}>
                                                        <Button btnText={"Let's Create a Post"} btnType={"primary"}></Button>
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>

                                }
                            </table>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default ManagePosts;