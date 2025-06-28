import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import dateFormat from 'dateformat';
import { FiEdit } from 'react-icons/fi';
import Button from '../ui/Button';
import { RiDeleteBinLine } from 'react-icons/ri';
import Swal from 'sweetalert2';

const MyVolunteerPosts = ({ myPosts }) => {
    const [vmPosts, setVmPost] = useState([]);

    const currentDate = new Date();

      useEffect(() => {
        setVmPost(myPosts);
    }, [myPosts]);
    const handlePostDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#02175A",
            cancelButtonColor: "#FF5F15",
            background: "#02175A",
            color: "#fff",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            const otherPosts = myPosts.filter(post => post._id != id)
                            setVmPost(otherPosts)
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success",
                                timer: 3000,
                                background: "#02175A",
                                color: "#fff",
                            });
                        }
                    })
            }
        });
    }
    return (
        <table id='table' className="table border border-[#02175A10] shadow-cc  bg-white">
            <thead>
                <tr className='bg-[#02175A10] h-12 '>
                    <th>Title</th>
                    <th>Location</th>
                    <th>Volunteers Needed</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    vmPosts.length > 0 ?
                        vmPosts.map(post => (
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
                                        <Link to={`/volunteer-need-post/update-post/${post._id}`}>
                                            <button
                                                className='h-10 w-10 grid place-items-center border border-main bg-white cursor-pointer rounded-md hover:bg-main duration-700  group'>
                                                <FiEdit size={18} className='text-main group-hover:text-white duration-700' />
                                            </button>
                                        </Link>

                                        <button
                                            onClick={() => handlePostDelete(post._id)}
                                            className='h-10 w-10 grid place-items-center border bg-white border-two rounded-md hover:bg-two duration-700 cursor-pointer  group '>
                                            <RiDeleteBinLine size={18} className='text-two group-hover:text-white duration-700' />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) :
                        <tr className='!bg-white'>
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
            </tbody>

        </table>
    );
};

export default MyVolunteerPosts;