import React, { use, useState } from 'react';
import { useLoaderData } from 'react-router';
import Container from '../ui/Container';
import { AuthContext } from '../context/AuthContext';
import { FaStarOfLife } from 'react-icons/fa6';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { LuImagePlus, LuUserCog } from 'react-icons/lu';
import { PiKeyholeBold } from 'react-icons/pi';
import { MdMyLocation } from 'react-icons/md';
import "react-datepicker/dist/react-datepicker.css";
import { SlCalender } from 'react-icons/sl';
import { FiUserPlus } from 'react-icons/fi';
import { GoMail } from 'react-icons/go';
import dateFormat from 'dateformat';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const BeAVolunteer = () => {
    const vmApplyPost = useLoaderData()
    const { user } = use(AuthContext)

    const isoDate = vmApplyPost.deadline;
    const formattedDate = dateFormat(isoDate, "dd mmmm yyyy");

    const handleApplicationForm = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const vmPostData = Object.fromEntries(formData.entries());

        fetch("https://volunteer-management-server-beryl-chi.vercel.app/volunteer-applications", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(vmPostData)
        })
            .then(res => res.json())
            .then(data => {
                console.log("post data", data)
                Swal.fire({
                    title: "Request Successfully Added!",
                    icon: "success",
                    draggable: true,
                    background: "#102B2A",
                    timer: 3000,
                    color: "#fff",
                    buttonsStyling: false,
                    customClass: {
                        confirmButton: 'popup-btn',
                    }
                });
            }
            )

    }
    return (
        <>
            <Helmet>
                <title>Be A Volunteer | KindForces</title>
            </Helmet>
            <section className='bg-white py-20'>
                <Container>
                    <div className='flex items-center justify-center flex-col mb-18 gap-3'>
                        <h2 className='font-semibold text-[30px] md:text-[42px] text-center text-main'>Apply to Be<span className='text-two'> a Volunteer</span> </h2>
                        <p className='flex items-center gap-2 text-third text-[15px] font-normal text-center w-[65%]'>
                            Step forward and make a difference. Fill out the form to join our volunteer team and contribute to a cause that matters.
                        </p>
                    </div>
                    <form className="mt-6 bg-[#02175A10] p-5 md:p-10 rounded-2xl" onSubmit={handleApplicationForm}>
                        <input type="hidden" name="postID" value={vmApplyPost._id} />
                        <div>
                            <label className=" text-slate-700 flex items-center gap-2">
                                <LuImagePlus size={20} className='text-main' />
                                <span>Post Thumbnail</span>

                            </label>
                            <input type="text" name="thumbnail" placeholder="Enter Thumbnail URL" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.thumbnail} readOnly required />
                        </div>

                        <div className="mt-4">
                            <label className=" text-slate-700 flex items-center gap-2">
                                <IoDocumentTextOutline size={20} className='text-main' />
                                <span>Post Title</span>

                            </label>
                            <input type="text" name="title" placeholder="Enter Post title" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.title} readOnly required />
                        </div>
                        <div className="mt-4">
                            <label className=" text-slate-700 flex items-center gap-2">
                                <IoDocumentTextOutline size={20} className='text-main' />
                                <span>Description</span>

                            </label>
                            <textarea type="text" name="description" placeholder="Write Post Description" rows={5} className="w-full px-4 py-4 rounded-lg  text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.description} readOnly required></textarea>
                        </div>
                        <div className='flex flex-col md:flex-row md:gap-5'>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <PiKeyholeBold size={20} className='text-main' />
                                    <span>Category</span>

                                </label>
                                <input type="text" name="category" placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.category} readOnly required />
                            </div>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <MdMyLocation size={20}
                                        className='text-main' />
                                    <span>Location</span>

                                </label>
                                <input type="text" name="location" placeholder="Enter Location" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.location} readOnly required />
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row md:gap-5'>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <FiUserPlus size={20} className='text-main' />
                                    <span>No. of volunteers needed</span>

                                </label>
                                <input type="text" name="vmNumber" placeholder="How Many Volunteers You Need?" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required value={vmApplyPost.vmNumber} readOnly />
                            </div>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <SlCalender size={20}
                                        className='text-main' />
                                    <span>Deadline</span>

                                </label>
                                <input type="text" name="deadline" placeholder="How Many Volunteers You Need?" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required value={formattedDate} readOnly />
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row md:gap-5'>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <LuUserCog size={20} className='text-main' />
                                    <span>Organizer name</span>

                                </label>
                                <input type="text" name="orgName" placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.orgName} required readOnly />
                            </div>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <GoMail size={20}
                                        className='text-main' />
                                    <span>Organizer email</span>

                                </label>
                                <input type="email" name="orgEmail" placeholder="Enter Location" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={vmApplyPost.orgEmail} required readOnly />
                            </div>
                        </div>
                        <h3 className='text-lg text-main font-semibold pb-2 border-b my-4'>Volunteer Info</h3>
                        <div className='flex flex-col md:flex-row md:gap-5'>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <LuUserCog size={20} className='text-main' />
                                    <span>Volunteer name</span>

                                </label>
                                <input type="text" name="volunteerName" placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={user?.displayName} required readOnly />
                            </div>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <GoMail size={20}
                                        className='text-main' />
                                    <span>Volunteer email</span>

                                </label>
                                <input type="email" name="volunteerEmail" placeholder="Enter Location" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={user?.email} required readOnly />
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row md:gap-5'>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <GoMail size={20}
                                        className='text-main' />
                                    <span>Suggestion</span>

                                </label>
                                <input type="text" name="suggestion" placeholder="Enter suggestion" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                            </div>
                            <div className="mt-4 w-full md:w-1/2">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <LuUserCog size={20} className='text-main' />
                                    <span>Status</span>

                                </label>
                                <input type="text" name="Status" placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" defaultValue={"Requested"} required readOnly />
                            </div>
                        </div>
                        <button type="submit" className="w-full block bg-main hover:bg-two focus:bg-two text-white font-semibold rounded-lg duration-700 cursor-pointer
                      px-4 py-4 mt-10">Be A Volunteer</button>
                    </form>
                </Container>
            </section>
        </>
    );
};

export default BeAVolunteer;