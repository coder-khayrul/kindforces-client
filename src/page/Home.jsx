import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWork';
import VolunteerPosts from '../components/VolunteerPosts';
import { useLoaderData } from 'react-router';

const Home = () => {

    const vmPostsData = useLoaderData()
    console.log(vmPostsData)
    return (
       <>
        <Hero></Hero>
        <VolunteerPosts vmPostsData={vmPostsData}></VolunteerPosts>
        <HowItWorks></HowItWorks>
       </>
    );
};

export default Home;