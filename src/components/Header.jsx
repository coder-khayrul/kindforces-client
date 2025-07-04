import React, { use, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { RiMenu3Fill } from 'react-icons/ri';
import { AuthContext } from '../context/AuthContext';
import { IoIosArrowDropdown } from 'react-icons/io';
import ThemeToggle from './ThemeToggle';

const Header = () => {
    const { user, userSignOut } = use(AuthContext)
    const [isVisible, setIsVisible] = useState(false)
    const [isCardVisible, setIsCardVisible] = useState(false)
    const navigate = useNavigate()
    const handleSignOut = () => {
        userSignOut()
            .then(() => console.log("Sign Out Successfully"))
            .catch((err) => console.warn(err))
        navigate("/")
    }

    const navLinks = (
        <>
            <li className='text-white text-[15px]'><NavLink to="/">Home</NavLink></li>
            <li className='text-white text-[15px]'><NavLink to={"/all-volunteer-needs"}>All volunteer Need posts</NavLink></li>
        </>
    );

    return (
        <header className='bg-second py-3'>
            <Container>
                <div className="navbar bg-main px-5 py-2 rounded-lg  md:rounded-2xl justify-between">
                    <div className="navbar-start">
                        <div className=" text-xl">
                            <img className='w-8/12 md:w-full' src="./image/kindforces.png" alt="" />
                        </div>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 text-white">
                            {navLinks}
                        </ul>
                    </div>
                    <div className="navbar-end flex items-center  gap-3">
                        <div className="drawer w-fit lg:hidden justify-end">
                            <input id="my-drawer" type="checkbox" className="drawer-toggle" />
                            <div className="drawer-content">
                                {/* Page content here */}
                                <label htmlFor="my-drawer" className=" drawer-button text-white cursor-pointer">
                                    <RiMenu3Fill size={30} />
                                </label>
                            </div>
                            <div className="drawer-side bg-[#02175a40]">
                                <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                                <ul className="menu bg-main text-base-content min-h-full w-80 p-4">
                                    {navLinks}
                                </ul>
                            </div>
                        </div>
                        <ThemeToggle/>
                        {
                            user ?
                                <>
                                    <div onMouseEnter={() => setIsVisible(true)}
                                        onMouseLeave={() => setIsVisible(false)}
                                        onClick={() => {
                                            setIsCardVisible(prevSate => !prevSate)
                                            setIsVisible(false)
                                        }}
                                        className='py-2 bg-main-dark rounded-[50px] flex  items-center  gap-3 group  relative'>
                                        <img className='w-10 h-10 rounded-full object-cover border-2 border-white' src={user.photoURL} alt="" />
                                        <div>
                                            <IoIosArrowDropdown size={40} className='text-slate-200 group-hover:text-two duration-700' />
                                        </div>
                                        <ul className={`absolute bottom-0 p-5 rounded-md right-0 z-[99] translate-y-[100%] bg-second  w-60 shadow-md shadow-[#d4d4d436] ${isVisible ? "block" : "hidden"}`}>
                                            <li className='mb-3'>
                                                <h4 className='text-[20px]  font-medium text-txt capitalize'>{user.displayName}</h4>
                                            </li>
                                            <li>
                                                <button onClick={handleSignOut} className='px-6 py-3 rounded-xl bg-two hover:bg-main-light text-white text-[16px] cursor-pointer hover:bg-main duration-700'>Log Out</button>
                                            </li>
                                        </ul>
                                        <ul className={`absolute bottom-0 py-5 rounded-md right-0 z-[99] translate-y-[100%] bg-second  w-60 shadow-md shadow-[#d4d4d436] ${isCardVisible ? "block" : "hidden"}`}>
                                            <li className='py-3 px-2 border-y border-y-light-border hover:bg-main duration-700 hover:text-white text-center'>
                                                <Link to={"/add-volunteer-post"}>
                                                    Add Volunteer need Post</Link>
                                            </li>
                                            <li className='py-3 px-2 border-b border-b-light-border hover:bg-main duration-700 hover:text-white text-center'>
                                                <Link to={`manage-posts/${user && user.email}`}>
                                                    Manage My Posts</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </>
                                :
                                <>
                                    <Link to={"/login"}>
                                        <Button btnText="Login" btnType="second"></Button>
                                    </Link>
                                    <Link to={"/register"}>
                                        <Button btnText="Register" btnType="primary"></Button>
                                    </Link>
                                </>
                        }
                    </div>
                </div>
            </Container>
        </header>

    );
};

export default Header;