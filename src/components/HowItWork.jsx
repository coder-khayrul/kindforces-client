import React from 'react';
import { FaGalacticRepublic, FaRegHeart, FaRegStar, FaUserPlus } from 'react-icons/fa';
import Container from '../ui/Container';
import { GoSearch } from 'react-icons/go';
import { FiUserPlus } from 'react-icons/fi';

const HowItWorks = () => {
    const steps = [
        {
            icon: <GoSearch size={27} />,
            title: "Find Opportunities",
            description: "Browse volunteer opportunities that match your interests, skills, and availability.",
            step: "01"
        },
        {
            icon: <FiUserPlus size={27} />,
            title: "Sign Up & Apply",
            description: "Create your profile and apply for volunteer positions that inspire you.",
            step: "02"
        },
        {
            icon: <FaRegHeart size={27} />,
            title: "Make an Impact",
            description: "Join the volunteer activity and contribute to meaningful community change.",
            step: "03"
        },
        {
            icon: <FaRegStar size={27} />,
            title: "Track Progress",
            description: "Monitor your volunteer hours and see the collective impact you're making.",
            step: "04"
        }
    ];

    return (
        <section className="py-20 px-4 bg-white">
            <Container>
                <div className="max-w-7xl mx-auto">
                    <div className='flex items-center justify-center flex-col mb-18 gap-3'>
                        <h2 className='font-semibold text-[30px] md:text-[42px] text-center text-main'>How Volunteering<span className='text-two'> Works Here</span> </h2>
                        <p className='flex items-center gap-2 text-third text-[15px] font-normal text-center w-[98%] lg:w-[65%]'>
                            Joining our mission is easy and impactful. Just explore current volunteer requests, sign up for an opportunity that matches your interests, and start making a difference.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {/* Connection lines for desktop */}
                        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-200 via-orange-300 to-orange-200 -translate-y-1/2"></div>

                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="relative text-center animate-fade-in group bg-white"
                                style={{ animationDelay: `${index * 200}ms` }}
                            >
                                {/* Step number */}
                                <div className="relative z-10 inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-full mb-6 font-bold text-xl group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    {step.step}
                                </div>

                                {/* Icon */}
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-full mb-6 group-hover:bg-orange-200 transition-colors duration-300">
                                    {step.icon}
                                </div>

                                <h3 className="text-xl font-bold text-main mb-4 group-hover:text-orange-600 transition-colors">
                                    {step.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default HowItWorks;