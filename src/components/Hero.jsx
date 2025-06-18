import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Container from '../ui/Container';
import Slide from '../ui/Slide';
import { Autoplay, Pagination } from 'swiper/modules';

const Hero = () => {
    
    const sliderContent = [
        {
            id: 1,
            preTitle: "Empower Communities,",  
            postTitle: " with Your Time",
            subtitle: "Make a lasting impact by volunteering for causes that matter. Find opportunities near you and become the reason someone smiles today.Your small step can create big change.",
            imgURL: "./image/banner-1.png"
        },
        {
            id: 2,
            preTitle: "Discover Volunteer,", 
            postTitle: " Needs Around You",
            subtitle: "Browse real-time volunteer opportunities in education, healthcare,animal welfare, and more. Apply directly and make a difference today.",
            imgURL: "./image/banner-2.png"
        },
        {
            id: 3,
            preTitle: "Inspire Change ", 
            postTitle: "Through Volunteering",
            subtitle: "Connect with organizers, join social initiatives, and track your contributions. Volunteering has never been this organized—or this rewarding.",
            imgURL: "./image/banner-3.png"
        },
    ];
    return (
         <div className='min-h-screen flex items-center bg-white'>
            <Container>
                <div className='bg-[#02175A10] rounded-2xl mt-8 py-10 mb-20'>
                    <Swiper
                    spaceBetween={50}
                    slidesPerView={1}
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                      }}
                      loop={true}
                >
                    {
                        sliderContent.map(content => (
                            <SwiperSlide>
                                <Slide content={content}></Slide>
                            </SwiperSlide>
                        ))
                    }

                </Swiper>
                </div>
                
            </Container>
        </div>
    );
};

export default Hero;