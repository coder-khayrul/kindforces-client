import React from 'react';

import { FiCalendar } from 'react-icons/fi';
import Button from '../ui/Button';
import dateFormat from 'dateformat';
import { Link } from 'react-router';
const PostCard = ({ postData }) => {

    const isoDate = postData.deadline;
    const formattedDate = dateFormat(isoDate, "dd mmmm yyyy");
    return (
        <div className='flex flex-col p-4 rounded-lg group border border-light-border hover:shadow-custom duration-700 bg-light'>
            <div className='relative overflow-hidden'>
                <img className='aspect-4/3 w-full object-cover rounded-lg group-hover:scale-[1.3] duration-700' src={postData.thumbnail} alt="" />
                <div className='bg-main text-white rounded-[50px] px-4 py-1 inline-flex text-sm mb-3 absolute top-4 left-4'>{postData.category}</div>
            </div>
            <div className='pt-4 group '>
                <h3 className='font-semibold text-[20px] group-hover:text-two duration-700 mb-3'>{postData.title}</h3>
                <div className='flex items-center gap-2 font-semibold text-txt2  mb-4'>
                    <FiCalendar size={25} className='text-two' />
                    <span>
                        Deadline: <span className='font-normal italic'>{formattedDate}</span>
                    </span>

                </div>
                <div></div>
                <Link to={`/volunteer-need-posts/${postData._id}`}>
                    <Button btnText={"View Details"} btnType={"primary"}></Button>
                </Link>
            </div>
        </div>
    );
};

export default PostCard;