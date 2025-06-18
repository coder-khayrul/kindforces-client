import React from 'react';
import { FaGalacticRepublic } from 'react-icons/fa';
import Container from '../ui/Container';

const HowItWorks = () => {
    const steps = [
        {

            title: "Find Opportunities",
            description: "Browse volunteer opportunities that match your interests, skills, and availability.",
            step: "01"
        },
        {

            title: "Sign Up & Apply",
            description: "Create your profile and apply for volunteer positions that inspire you.",
            step: "02"
        },
        {

            title: "Make an Impact",
            description: "Join the volunteer activity and contribute to meaningful community change.",
            step: "03"
        },
        {

            title: "Track Progress",
            description: "Monitor your volunteer hours and see the collective impact you're making.",
            step: "04"
        }
    ];

    return (
        <section className="py-20 px-4 bg-white">
            <Container>
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            How It <span className="text-orange-500">Works</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Getting started with volunteering is simple. Follow these easy steps to begin making a difference.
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
                                    <FaGalacticRepublic />
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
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