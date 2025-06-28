import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import dateFormat from 'dateformat';
import { FiEdit } from 'react-icons/fi';
import Button from '../ui/Button';
import { RiDeleteBinLine } from 'react-icons/ri';
import Swal from 'sweetalert2';

const MyVmApplications = ({ myApplications }) => {
    const [applications, setApplications] = useState([]);
    useEffect(() => {
        setApplications(myApplications)
    }, [myApplications])
    const handleApplicationDelete = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#02175A",
            cancelButtonColor: "#FF5F15",
            background: "#02175A",
            color: "#fff",
            confirmButtonText: "Yes, Cancle it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-applications/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            const otherApplications = myApplications.filter(post => post._id != id)
                            setApplications(otherApplications)
                            Swal.fire({
                                title: "Cancled!",
                                text: "Request has been cancled successfully",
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
        <table id='table' className="table border border-[#02175A10] shadow-cc">
            <thead>
                <tr className='bg-[#02175A10] h-12 '>
                    <th>Title</th>
                    <th>Organization</th>
                    <th>Applied Date</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    applications.length > 0 ?
                        applications.map(application => (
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
                                        <button
                                            onClick={() => handleApplicationDelete(application._id)}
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
                                    <h3 className="text-[30px] font-bold mb-3">You didn't requested on any post yet</h3>
                                    <Link to={"/add-volunteer-post"}>
                                        <Button btnText={"Let's Create a Post"} btnType={"primary"}></Button>
                                    </Link>
                                </div>
                            </td>
                        </tr>

                }
            </tbody>
        </table>
    );
};

export default MyVmApplications;