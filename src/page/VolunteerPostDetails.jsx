import React from 'react';
import { FaCalendar, FaEnvelope, FaLocationArrow, FaUser } from 'react-icons/fa6';
import { useLoaderData } from 'react-router';
import Button from '../ui/Button';
import dateFormat from 'dateformat';

const VolunteerPostDetails = () => {

    const volunteerPost = useLoaderData()
    const isoDate = volunteerPost.deadline;
    const formattedDate = dateFormat(isoDate, "dd mmmm yyyy");
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="overflow-hidden shadow-xl border-0">
                {/* Hero Image */}
                <div className="relative h-80 overflow-hidden">
                    <img
                        src={volunteerPost.thumbnail}
                        alt={volunteerPost.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="mb-3 bg-green-500 hover:bg-green-600 text-white">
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
                        <p className="text-gray-700 leading-relaxed text-lg">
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
                                    <p className="text-gray-600">{volunteerPost.organizerName}</p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <FaEnvelope className="w-5 h-5 text-orange-600" />
                                </div>
                                <div>
                                    <h4 className="font-medium text-gray-900 mb-1">Contact Email</h4>
                                    <a
                                        href={`mailto:${volunteerPost.organizerEmail}`}
                                        className="text-blue-600 hover:text-blue-800 transition-colors break-all"
                                    >
                                        {volunteerPost.organizerEmail}
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center">
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        >
                            Be a Volunteer
                        </Button>
                        <p className="text-gray-500 mt-3 text-sm">
                            Join {volunteerPost.vmNumber - 3} others who have already signed up!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VolunteerPostDetails;