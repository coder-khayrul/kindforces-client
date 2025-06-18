import React from 'react';
import { Link } from 'react-router';
import Button from './Button';

const Slide = ({content}) => {
    return (
          <div className="px-4 py-12 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
            <div className="flex flex-col items-center justify-between w-full mb-10 lg:flex-row">
                <div className="mb-16 lg:mb-0 lg:max-w-lg lg:pr-5">
                    <div className="max-w-xl mb-8">
                        <div>
                            <p className="inline-block px-5 py-2 mb-4 text-[13px] font-semibold tracking-wider uppercase bg-bg text-main bg-[#02175A20] rounded-[50px]">Join the Mission</p>
                        </div>
                        <h2 className="font-sans font-bold tracking-tight text-gray-900 text-[25px] md:text-5xl  sm:leading-none md:leading-[3.5rem]  mb-6">
                            {content.preTitle}
                            <span className="inline-block text-two">{content.postTitle}</span>
                        </h2>
                        <p className="text-gray-700 text-base md:text-lg">{content.subtitle}.</p>
                    </div>
                    <div>
                        {
                            content.id !== 3 ?
                                <div className="flex items-center space-x-3">
                                    <Link to={"/register"}>
                                    <Button btnType={"primary"} btnText={"Join Now"}></Button>
                                    </Link>
                                    
                                </div>
                                : <div className="flex items-center space-x-3">
                                    <a href="/" className="w-32 transition duration-300 hover:shadow-lg">
                                        <img src={"https://kitwind.io/assets/kometa/app-store.png"} className="object-cover object-top w-full h-auto mx-auto" alt="" />
                                    </a>
                                    <a href="/" className="w-32 transition duration-300 hover:shadow-lg">
                                        <img src="https://kitwind.io/assets/kometa/google-play.png" className="object-cover object-top w-full h-auto mx-auto" alt="" />
                                    </a>
                                </div>

                        }
                    </div>
                </div>

                <div className="flex items-center justify-center lg:w-1/2">
                    <div className="">
                        <img className="object-cover drop-shadow-2xl drop-shadow-[#02175A50]" src={content.imgURL} alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Slide;