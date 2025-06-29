import React from 'react';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWork';
import VolunteerPosts from '../components/VolunteerPosts';
import { useLoaderData } from 'react-router';
import { Helmet } from 'react-helmet';
import AboutSection from '../components/AboutSection';
import NewsSection from '../components/NewsSection';

const Home = () => {

    const vmPostsData = useLoaderData()
    return (
        <>
            <Helmet>
                <title>Home | KindForces</title>
            </Helmet>
            <Hero></Hero>
            <VolunteerPosts vmPostsData={vmPostsData}></VolunteerPosts>
            <AboutSection></AboutSection>
            <HowItWorks></HowItWorks>
            <NewsSection></NewsSection>
        </>
    );
};

export default Home;