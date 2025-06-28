import React from 'react';
import Container from '../ui/Container';
import { AiOutlineSafety } from 'react-icons/ai';
import { BsLightningCharge } from 'react-icons/bs';
import { FiCheckCircle } from 'react-icons/fi';

const AboutSection = () => {
    return (
        <section className='py-20 bg-white'>
            <Container>
                <div className='flex flex-col lg:flex-row gap-10 lg:gap-5 items-center'>
                    <div className='w-full lg:w-1/2'>
                        <img className='w-full' src="/image/about.png" alt="" />
                    </div>
                    <div className="space-y-8 w-full lg:w-1/2">
                        <div>
                            <div className="inline-flex items-center bg-blue-100 text-main px-3 py-1 rounded-full text-sm font-medium mb-4">
                                <span className="w-2 h-2 bg-main rounded-full mr-2"></span>
                                About Platform
                            </div>
                            <h2 className="text-[30px] md:text-[42px] font-bold text-main mb-6 leading-tight">
                                We Are The Best Online
                                <br />
                                <span className="text-two">Volunteer Management</span> Platform
                            </h2>
                            <p className="text-gray-600 text-[16px] leading-relaxed">
                                Our platform connects passionate volunteers with meaningful opportunities to make a difference. We make it simple for organizations to post needs, manage volunteers, and track impact — all in one place. Whether you're looking to give your time or grow your cause, we’re here to help you thrive.
                            </p>
                        </div>

                        {/* Features */}
                        <div className="space-y-6">
                            <div className="flex items-start space-x-4 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center  group-hover:bg-main duration-500">
                                    <AiOutlineSafety className='text-two group-hover:text-white duration-500' size={25} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-main group-hover:text-two duration-500  mb-2">
                                        Trusted Partner
                                    </h3>
                                    <p className="text-gray-600 text-[16px]">
                                        We've partnered with over 500 nonprofit organizations to help streamline their volunteer efforts.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center  group-hover:bg-main duration-500">
                                    <BsLightningCharge className='text-two group-hover:text-white duration-500' size={25} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-main group-hover:text-two duration-500  mb-2">
                                        Fastpace Platform
                                    </h3>
                                    <p className="text-gray-600">
                                       With thousands of volunteers matched and hundreds of successful events managed, our system is tested and trusted.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 group">
                                <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center  group-hover:bg-main duration-500">
                                    <FiCheckCircle className='text-two group-hover:text-white duration-500' size={25} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-main group-hover:text-two duration-500  mb-2">
                                        Tested Reliability
                                    </h3>
                                    <p className="text-gray-600">
                                        Fastpace Platform
                                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </Container>

        </section>
    );
};

export default AboutSection;