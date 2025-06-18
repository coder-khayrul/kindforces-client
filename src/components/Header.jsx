import React from 'react';
import { NavLink } from 'react-router';
import Button from '../ui/Button';
import Container from '../ui/Container';
import { RiMenu3Fill } from 'react-icons/ri';

const Header = () => {
    const navLinks = (
        <>
            <li className='text-white text-[15px]'><NavLink to="/">Home</NavLink></li>
            <li className='text-white text-[15px]'><NavLink to="/add-post">All volunteer Need posts</NavLink></li>
        </>
    );


    return (
        <header>
            <Container>
                <div className="navbar bg-main px-5 py-2 rounded-lg  md:rounded-2xl mt-3">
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
                    <div className="navbar-end flex items-center gap-3">
                        <div className="drawer lg:hidden justify-end">
                            <input id="my-drawer" type="checkbox" className="drawer-toggle" />
                            <div className="drawer-content">
                                {/* Page content here */}
                                <label htmlFor="my-drawer" className=" drawer-button text-white cursor-pointer">
                                    <RiMenu3Fill size={30}/>
                                </label>
                            </div>
                            <div className="drawer-side bg-[#02175a40]">
                                <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                                <ul className="menu bg-main text-base-content min-h-full w-80 p-4">
                                    {navLinks}
                                </ul>
                            </div>
                        </div>
                        <NavLink to={"login"}>
                            <Button btnText={"Register"} btnType={"second"}></Button>
                        </NavLink>
                        <NavLink to={"login"}>
                            <Button btnText={"Login"} btnType={"primary"}></Button>
                        </NavLink>
                    </div>
                </div>
            </Container>
        </header>

    );
};

export default Header;