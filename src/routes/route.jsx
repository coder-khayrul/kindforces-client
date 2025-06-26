import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../MainLayout/Root';
import Home from '../page/Home';
import Login from '../page/Login';
import Register from '../page/Register';
import AllVolunteerNeeds from '../page/AllVolunteerNeeds';
import ManagePosts from '../page/ManagePosts';
import AddVolunteerPost from '../page/AddVolunteerPost';
import VolunteerPostDetails from '../page/VolunteerPostDetails';
import BeAVolunteer from '../page/BeAVolunteer';
import Loader from '../page/Loader';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch("http://localhost:3000/volunteer-need-posts")
            },
            {
                path: "/login",
                Component: Login
            },
            {
                path: "/register",
                Component: Register
            },
            {
                path: "/all-volunteer-needs",
                Component: AllVolunteerNeeds,
                loader: () => fetch("http://localhost:3000/all-volunteer-need-posts")

            },
            {
                path: "/add-volunteer-post",
                Component: AddVolunteerPost
            },
            {
                path: "/volunteer-need-posts/:id",
                Component: VolunteerPostDetails,
                loader: ({ params }) => fetch(`http://localhost:3000/volunteer-need-posts/${params.id}`),
            },
            {
                path: "/volunteer-apply/:id",
                Component: BeAVolunteer,
                loader: ({ params }) => fetch(`http://localhost:3000/volunteer-need-posts/${params.id}`),
            },
            {
                path: "/manage-posts/:email",
                Component: ManagePosts,
                HydrateFallback: Loader,
                loader: ({params}) => fetch(`http://localhost:3000/volunteer-need-posts/my-posts/${params.email}`)
            }
        ],
    },

])