import React from 'react';
import Button from '../ui/Button';

const NewsSection = () => {
    return (
        <div className="text-center py-20 animate-fade-in  bg-white">
            <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl px-5 py-10 max-w-4xl mx-auto">
                <h3 className="text-[30px] md:text-[42px] font-bold text-main mb-4">
                    Ready to Start Your <span className='text-two'>Volunteer Journey?</span> 
                </h3>
                <p className="text-gray-600 mb-6">
                    Join thousands of volunteers who are already making a difference in their communities.
                </p>
                <Button btnText={"Get Started Today"} btnType={"second"}></Button>
            </div>
        </div>
    );
};

export default NewsSection;