import React, { use, useState } from 'react';
import Container from '../ui/Container';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import { GiHotMeal } from 'react-icons/gi';
import { IoMdAlert } from 'react-icons/io';
import { AuthContext } from '../context/AuthContext';
import { Helmet } from 'react-helmet';

const Login = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [error, setError] = useState("");
    const { loginWithEmailPass, signInWithGoogle, setUser } = use(AuthContext)
    const handleSignInForm = (e) => {
        setError("")
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());
        const email = userData.email
        const password = userData.password

        loginWithEmailPass(email, password)
            .then(result => {
                setUser(result.user)
                navigate(location?.state || "/")
            })
            .catch(error => setError(error.message))
    }

    const handleSignInWithGoogle = () => {
        setError("")
        signInWithGoogle()
            .then(result => {
                console.log(result.user)
                setUser(result.user)
                navigate(location?.state || "/")
            })
            .catch(error => setError(error.message))
    }

    return (
        <>
            <Helmet>
                <title>Login | KindForces</title>
            </Helmet>
            <section className='py-20 bg-main-dark'>
                <Container>
                    <div className="flex flex-col md:flex-row items-center bg-white rounded-2xl relative">
                        <div className=" w-full   px-6 lg:px-16 xl:px-12
        flex flex-col items-center justify-center">
                            <div className='flex items-center justify-center flex-col gap-3  pb-15  '>
                                <h1 className="text-[30px] md:text-[45px] font-bold leading-tight mb-3 text-center text-main">Glad to See You Again! <span className='text-two'>Login Now</span></h1>
                                <p className='text-[16px] font-normal text-gray-500   flex items-center gap-2'>
                                    <IoMdAlert className=' text-main' size={25} />
                                    Enter the information you entered whlie registering</p>
                            </div>
                            <div className="w-full lg:w-8/12 p-5 md:p-8 rounded-2xl bg-[#02175A10]">
                                <form className="mt-6" onSubmit={handleSignInForm}>
                                    <div>
                                        <label className="block text-third">Email Address</label>
                                        <input type="email" name="email" placeholder="Enter Email Address" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white placeholder-text-slate-900 focus:placeholder-text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                                    </div>

                                    <div className="mt-4">
                                        <label className="block text-third">Password</label>
                                        <input type="password" name="password" placeholder="Enter Password" minLength="6" className="w-full px-4 py-4 rounded-lg bg-main-dark text-slate-800 focus:text-white placeholder-text-slate-900 focus:placeholder-text-white mt-2 border border-main focus:bg-main focus:outline-none duration-700" required />
                                    </div>

                                    <div className="text-right mt-2">
                                        <a href="#" className="text-sm font-semibold text-slate-800 hover:text-two focus:text-third">Forgot Password?</a>
                                    </div>
                                    {
                                        error && <p className='text-sm text-warning bg-white border px-2 py-1 rounded-md border-slate-700'>{error}</p>
                                    }
                                    <button type="submit" className="w-full block bg-main hover:bg-two focus:bg-two text-white font-semibold rounded-lg duration-700 cursor-pointer
              px-4 py-4 mt-6">Log In</button>
                                </form>
                                <hr className="my-6 border-slate-400 w-full" />
                                <button onClick={handleSignInWithGoogle} type="button" className="w-full block bg-white hover:bg-main-dark focus:bg-main-dark text-main-dark font-semibold rounded-lg px-4 py-4 hover:text-main   cursor-pointer duration-700">
                                    <div className="flex items-center justify-center ">
                                        <FcGoogle size={25} />
                                        <span className="ml-4">
                                            Log in
                                            with
                                            Google</span>
                                    </div>
                                </button>
                                <p className="mt-8 text-slate-700">Need an account? <Link to={"/register"} className="text-two hover:underline font-semibold">Create an
                                    account</Link></p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

export default Login;