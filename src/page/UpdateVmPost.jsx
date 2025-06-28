import React, { use, useState } from 'react';
import { FaStarOfLife } from 'react-icons/fa6';
import { IoDocumentTextOutline } from 'react-icons/io5';
import { LuImagePlus, LuUserCog } from 'react-icons/lu';
import { PiKeyholeBold } from 'react-icons/pi';
import { MdMyLocation } from 'react-icons/md';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { SlCalender } from 'react-icons/sl';
import { FiUserPlus } from 'react-icons/fi';
import { GoMail } from 'react-icons/go';
import Container from '../ui/Container';
import { AuthContext } from '../context/AuthContext';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const UpdateVmPost = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const { user } = use(AuthContext)
    const postData = useLoaderData()
    const handleUpdateForm = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const vmPostData = Object.fromEntries(formData.entries());
        vmPostData.deadline = selectedDate

        fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/${postData._id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(vmPostData)
        })
            .then(res => res.json())
            .then(data => {
                console.log("post data", data)
                Swal.fire({
                    title: "Post Update Successfully!",
                    icon: "success",
                    draggable: true,
                    background: "#02175A",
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
                <title>{postData.title} | KindForces</title>
            </Helmet>
            <section className='py-20 bg-white'>
                <Container>
                    <div className='flex items-start justify-center flex-col mb-18 gap-3'>
                        <h2 className='font-semibold text-[27px] md:text-[30px] text-center text-main'>Now you can update "<span className='text-two'>{postData.title}</span>" </h2>
                        <p className='flex items-center gap-2 text-third text-[15px] font-normal  w-[65%]'>
                            Edit information about this post in following form and submit now.
                        </p>
                    </div>
                    <div>
                        <form className="mt-6 bg-[#02175A10] p-5 md:p-10 rounded-2xl" onSubmit={handleUpdateForm} >
                            <div>
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <LuImagePlus size={20} className='text-main' />
                                    <span>Post Thumbnail</span>
                                    <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                </label>
                                <input type="text" name="thumbnail" placeholder="Enter Thumbnail URL" defaultValue={postData.thumbnail} className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                            </div>

                            <div className="mt-4">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <IoDocumentTextOutline size={20} className='text-main' />
                                    <span>Post Title</span>
                                    <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                </label>
                                <input type="text" name="title" placeholder="Enter Post title" defaultValue={postData.title} className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                            </div>
                            <div className="mt-4">
                                <label className=" text-slate-700 flex items-center gap-2">
                                    <IoDocumentTextOutline size={20} className='text-main' />
                                    <span>Description</span>
                                    <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                </label>
                                <textarea type="text" defaultValue={postData.description} name="description" placeholder="Write Post Description" rows={5} className="w-full px-4 py-4 rounded-lg  text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required></textarea>
                            </div>
                            <div className='flex flex-col md:flex-row md:gap-5'>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <PiKeyholeBold size={20} className='text-main' />
                                        <span>Category</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <input type="text" name="category"
                                        defaultValue={postData.category} placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                                </div>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <MdMyLocation size={20}
                                            className='text-main' />
                                        <span>Location</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <input type="text" name="location" defaultValue={postData.location} placeholder="Enter Location" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                                </div>
                            </div>
                            <div className='flex flex-col md:flex-row md:gap-5'>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <FiUserPlus size={20} className='text-main' />
                                        <span>No. of volunteers needed</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <input type="number" name="vmNumber" defaultValue={postData.vmNumber} placeholder="How Many Volunteers You Need?" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                                </div>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <SlCalender size={20}
                                            className='text-main' />
                                        <span>Deadline</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <div className='w-full flex'>
                                        <DatePicker
                                            className='w-full'
                                            selected={selectedDate}
                                            onChange={(date) => setSelectedDate(date)}
                                            isClearable
                                            placeholderText="I have been cleared!"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col md:flex-row md:gap-5'>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <LuUserCog size={20} className='text-main' />
                                        <span>Organizer name</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <input type="text" name="orgName" placeholder="Enter Post Category" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={user?.displayName} required readOnly />
                                </div>
                                <div className="mt-4 w-full md:w-1/2">
                                    <label className=" text-slate-700 flex items-center gap-2">
                                        <GoMail size={20}
                                            className='text-main' />
                                        <span>Organizer email</span>
                                        <FaStarOfLife size={10} className='text-red-400 -translate-y-1' />
                                    </label>
                                    <input type="email" name="orgEmail" placeholder="Enter Location" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white  placeholder:text-slate-600 focus:placeholder:text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" value={user?.email} required readOnly />
                                </div>
                            </div>
                            <button type="submit" className="w-full block bg-main hover:bg-two focus:bg-two text-white font-semibold rounded-lg duration-700 cursor-pointer
                                  px-4 py-4 mt-10">Update Post</button>
                        </form>
                    </div>
                </Container>

            </section>
        </>
    );
};

export default UpdateVmPost;