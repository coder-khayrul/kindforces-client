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
import PrivateRoute from './PrivateRoute';
import ErrorPage from '../page/ErrorPage';
import UpdateVmPost from '../page/UpdateVmPost';

export const router = createBrowserRouter([
    {
        errorElement: <ErrorPage></ErrorPage>,
        HydrateFallback: Loader,
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
                HydrateFallback: Loader,
                loader: () => fetch("https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts")
            },
            {
                path: "/login",
                HydrateFallback: Loader,
                Component: Login
            },
            {
                path: "/register",
                HydrateFallback: Loader,
                Component: Register
            },
            {
                path: "/all-volunteer-needs",
                Component: AllVolunteerNeeds,
                HydrateFallback: Loader,
                loader: () => fetch("https://volunteer-management-server-beryl-chi.vercel.app/all-volunteer-need-posts")

            },
            {
                path: "/add-volunteer-post",
                HydrateFallback: Loader,
                element: <PrivateRoute><AddVolunteerPost></AddVolunteerPost></PrivateRoute>
            },
            {
                path: "/volunteer-need-posts/:id",
                element: <PrivateRoute><VolunteerPostDetails></VolunteerPostDetails></PrivateRoute>,
                HydrateFallback: Loader,
                loader: ({ params }) => fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/${params.id}`),
            },
            {
                path: "/volunteer-apply/:id",
                element: <PrivateRoute><BeAVolunteer></BeAVolunteer></PrivateRoute>,
                HydrateFallback: Loader,
                loader: ({ params }) => fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/${params.id}`),
            },
            {
                path: "/volunteer-need-post/update-post/:id",
                element: <PrivateRoute><UpdateVmPost></UpdateVmPost></PrivateRoute>,
                loader: ({params}) => fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/${params.id}`)
            },
            {
                path: "/manage-posts/:email",
                element: <PrivateRoute><ManagePosts></ManagePosts></PrivateRoute>,
                HydrateFallback: Loader,
                loader: async ({ params }) => {

                    const [myPostsRes, myApplicationsRes] = await Promise.all([
                        fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-need-posts/my-posts/${params.email}`),
                        fetch(`https://volunteer-management-server-beryl-chi.vercel.app/volunteer-applications/my-applications/${params.email}`),
                    ]);

                    const myPosts = await myPostsRes.json();
                    const myApplications = await myApplicationsRes.json();

                    return { myPosts, myApplications };
                }

            }
        ],
    },

])