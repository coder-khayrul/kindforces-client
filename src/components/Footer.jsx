import React from 'react';
import Container from '../ui/Container';
import { FaFacebookF, FaInstagram, FaMailchimp, FaRegEnvelope, FaTwitter } from 'react-icons/fa';
import { FaLocationDot, FaPhone } from 'react-icons/fa6';

const Footer = () => {

    return (
        <footer className="bg-main text-white  px-4">

            <Container className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
                    {/* Brand */}
                    <div className="lg:col-span-1">

                        <div className='mb-6'>
                            <img src="./image/kindforces.png" alt="" />
                            <p className='text-white text-[17px]'>
                                KindForces Ltd.
                                <br />Driven by Compassion, United by Action
                            </p>
                        </div>
                        <div className="flex space-x-4">
                            <div className="p-2 bg-white h-12 w-12 grid place-items-center rounded-full hover:bg-two transition-colors text-main hover:text-white cursor-pointer duration-700">
                                <FaFacebookF size={20}/>
                            </div>
                            <div className="p-2 bg-white h-12 w-12 grid place-items-center rounded-full hover:bg-two transition-colors text-main hover:text-white cursor-pointer duration-700">
                                <FaTwitter size={20}/>
                            </div>
                            <div className="p-2 bg-white h-12 w-12 grid place-items-center rounded-full hover:bg-two transition-colors text-main hover:text-white cursor-pointer duration-700">
                                <FaInstagram size={20}/>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-[20px] font-semibold mb-4 text-two">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Find Opportunities</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Post a Need</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">How It Works</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Success Stories</a></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-[20px] font-semibold mb-4 text-two">Support</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Safety Guidelines</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-[20px] font-semibold mb-4 text-two">Get in Touch</h4>
                        <div className="space-y-3">
                            <div className="flex items-center text-gray-400">
                                <FaRegEnvelope className="h-5 w-5 mr-3 text-two" />
                                <span>hello@volunteerhub.org</span>
                            </div>
                            <div className="flex items-center text-gray-400">
                                <FaPhone className="h-5 w-5 mr-3 text-two" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center text-gray-400">
                                <FaLocationDot className="h-5 w-5 mr-3 text-two" />
                                <span>123 Community St, City, State 12345</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className=' py-5 border-t border-t-[#edf1ff20]'>
                    <p className='text-center text-white  text-[17px]'>Copyright 2025 @ <span className='text-two'>KindForces</span> All Reserved</p>
                </div>
            </Container>
        </footer>
    );
};

export default Footer;