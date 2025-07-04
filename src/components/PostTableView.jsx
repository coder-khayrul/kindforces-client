import React from 'react';
import dateFormat from 'dateformat';
import { Link } from 'react-router';
const PostTableView = ({ posts }) => {

    return (
        <div className="overflow-x-auto bg-second">
            <table className="table">
                <thead>
                    <tr>
                        <th className='text-txt2'>Post Title</th>
                        <th className='text-txt2'>Category</th>
                        <th className='text-txt2'>Deadline</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {
                        posts.map((postData => (
                            <tr className='bg-second hover:bg-light duration-300'>
                                <td>
                                    <div className="flex items-center gap-3">
                                        <div className="avatar">
                                            <div className="mask mask-squircle h-12 w-12">
                                                <img
                                                    src={postData.thumbnail} />
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-bold">{postData.title}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>{postData.category}</td>
                                <td>{dateFormat(postData.deadline, "dd mmmm yyyy")}</td>
                                <td>
                                    <Link to={`/volunteer-need-posts/${postData._id}`}>
                                        <button className="bg-rev hover:bg-two text-white px-4 py-2 rounded-lg text-sm duration-700 cursor-pointer">View Details</button>
                                    </Link>

                                </td>
                            </tr>
                        )))
                    }

                </tbody>
            </table>
        </div>
    );
};

export default PostTableView;