import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWork';
import VolunteerPosts from '../components/VolunteerPosts';

const Home = () => {
    return (
       <>
        <Hero></Hero>
        <VolunteerPosts></VolunteerPosts>
        <HowItWorks></HowItWorks>
       </>
    );
};

export default Home;