import React from 'react';
import { Link } from 'react-router';
import dateFormat from 'dateformat';
import { FiEdit } from 'react-icons/fi';
import Button from '../ui/Button';
import { RiDeleteBinLine } from 'react-icons/ri';

const MyVmApplications = ({ myApplications }) => {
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
            </tbody>
        </table>
    );
};

export default MyVmApplications;