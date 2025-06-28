import React from 'react';
import { FaCalendar, FaEnvelope, FaLocationArrow, FaUser } from 'react-icons/fa6';
import { Link, useLoaderData } from 'react-router';
import Button from '../ui/Button';
import dateFormat from 'dateformat';
import { Helmet } from 'react-helmet';
import { FiAlertCircle } from 'react-icons/fi';

const VolunteerPostDetails = () => {

    const volunteerPost = useLoaderData()
    const isoDate = volunteerPost.deadline;
    const formattedDate = dateFormat(isoDate, "dd mmmm yyyy");
    return (
        <>
            <Helmet>
                <title>{volunteerPost.title} | KindForces</title>
            </Helmet>
            <div className="max-w-full sm:max-w-4xl mx-auto px-4 py-8">
                <div className="overflow-hidden sm:shadow-xl border-0">
                    {/* Hero Image */}
                    <div className="relative h-80 overflow-hidden">
                        <img
                            src={volunteerPost.thumbnail}
                            alt={volunteerPost.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="mb-3 bg-main hover:bg-two text-white inline-flex rounded-[50px] px-5 py-2">
                                {volunteerPost.category}
                            </div>
                            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                                {volunteerPost.title}
                            </h1>
                        </div>
                    </div>

                    <div className="p-8">
                        {/* Description */}
                        <div className="mb-8">
                            <h2 className="text-xl font-semibold text-gray-900 mb-4">About This Opportunity</h2>
                            <p className="text-gray-700 leading-relaxed text-[16px]">
                                {volunteerPost.description}
                            </p>
                        </div>

                        <hr className="my-8" />

                        {/* Details Grid */}
                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                            {/* Left Column */}
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaLocationArrow className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                                        <p className="text-gray-600">{volunteerPost.location}</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaUser className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Volunteers Needed</h3>
                                        <p className="text-gray-600">{volunteerPost.vmNumber} volunteers</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaCalendar className="w-5 h-5 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">Application Deadline</h3>
                                        <p className="text-gray-600">{formattedDate}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column - Organizer Info */}
                            <div className="bg-gray-50 rounded-xl p-6">
                                <h3 className="font-semibold text-gray-900 mb-4">Event Organizer</h3>

                                <div className="flex items-start space-x-4 mb-4">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaUser className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-1">Organizer Name</h4>
                                        <p className="text-gray-600">{volunteerPost.orgName}</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FaEnvelope className="w-5 h-5 text-orange-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium text-gray-900 mb-1">Contact Email</h4>
                                        <a
                                            href={`mailto:${volunteerPost.orgEmail}`}
                                            className="text-gray-600 hover:text-orange-500 hover:underline duration-500"
                                        >
                                            {volunteerPost.orgEmail}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Call to Action */}
                        <div className="text-center">
                            {
                                volunteerPost.vmNumber >0 ?
                                <Link to={`/volunteer-apply/${volunteerPost._id}`}>
                                <Button btnText={"Be a Volunteer"} btnType={"second"}>
                                </Button>
                            </Link> :
                            <div className='bg-orange-50 border-orange-600 text-orange-700 flex items-center justify-center py-3 rounded-lg gap-2'>
                                <FiAlertCircle size={25} />
                                <span className="inline-flex items-center gap-2 px-4 py-2 font-semibold text-[16]">
                                    Already volunteer hiring ended. Wait for next opportunity.
                                </span>
                            </div>
                            }
                            
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default VolunteerPostDetails;