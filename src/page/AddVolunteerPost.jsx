import React, { use, useState } from 'react';
import Container from '../ui/Container';
import AddVmForm from '../components/AddVmForm';
// React
import { motion } from "motion/react"
import { FaStarOfLife } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';
import { AuthContext } from '../context/AuthContext';

const AddVolunteerPost = () => {
    // const {user} = use(AuthContext)
    const [selectedDate, setSelectedDate] = useState(new Date());

    // fetch("", {
    //     headers:{
    //         Authorization: `Bearer ${user.accessToken}`
    //     }
    // })
    // .then()


    const handleVmPostForm = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const vmPostData = Object.fromEntries(formData.entries());
        vmPostData.deadline = selectedDate
        fetch("https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts", {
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
                    title: "Post Successfully Added!",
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
                <title>Add Volunteer Post | KindForces</title>
            </Helmet>
            <section className='py-20 bg-second'>
                <Container>
                    <div className='flex mb-17 justify-between items-center relative'>
                        <div className='w-full md:w-1/2'>
                            <div className='flex items-center gap-2 text-txt1 text-sm mb-2 font-semibold'><FaStarOfLife size={20} className='text-rev' /> Let the Right Volunteers Find You</div>
                            <h2 className='text-[35px] md:text-[40px] lg:text-[45px] font-bold text-txt1 mb-3'> <span className='text-two'>Need Helping Hands?</span> Share Volunteer Opportunity</h2>
                            <p className='text-txt2 text-[15px]'>Share your volunteer opportunity by filling out the form below. Include clear details about your needs so passionate volunteers can connect with your cause and make an impact.</p>
                        </div>
                        <div className=' absolute bottom-0 right-0 md:relative md:flex w-1/2 items-center justify-center'>
                            <motion.img
                                animate={{ y: [0, -20, 0, 20, 0] }}
                                transition={{
                                    duration: 12,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className='w-70' src="./image/form.png" alt="" />
                        </div>
                    </div>
                    <div className='w-11/12 mx-auto'>
                        <AddVmForm handleVmPostForm={handleVmPostForm} selectedDate={selectedDate} setSelectedDate={setSelectedDate}></AddVmForm>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default AddVolunteerPost;