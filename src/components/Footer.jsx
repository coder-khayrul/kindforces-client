import React from 'react';
import Container from '../ui/Container';

const Footer = () => {
    return (
        <footer className='bg-main text-white'>
            <Container>
                <div className="footer sm:footer-horizontal text-base-content py-20">
                    <aside>
                        <img src="./image/kindforces.png" alt="" />
                        <p className='text-white text-[17px]'>
                            KindForces Ltd.
                            <br />Driven by Compassion, United by Action
                        </p>
                    </aside>
                    <nav className='text-white text-[17px]'>
                        <h6 className="text-[24px] md:text-[25px] text-white font-semibold mb-4 md:mb-8">Our Services</h6>
                        <a className="link link-hover hover:text-second">Deposit Skim</a>
                        <a className="link link-hover hover:text-second">Online Shopping</a>
                        <a className="link link-hover hover:text-second">Master Card</a>
                        <a className="link link-hover hover:text-second">Receive Money</a>
                    </nav>
                    <nav className='text-white text-[17px]'>
                        <h6 className="text-[24px] md:text-[25px] text-white font-semibold mb-4 md:mb-8">Our Company</h6>
                        <a className="link link-hover hover:text-second">About us</a>
                        <a className="link link-hover hover:text-second">Contact</a>
                        <a className="link link-hover hover:text-second">Jobs</a>
                        <a className="link link-hover hover:text-second">Press kit</a>
                    </nav>
                    <nav className='text-white text-[17px]'>
                        <h6 className="text-[24px] md:text-[25px] text-white font-semibold mb-4 md:mb-8">Legal</h6>
                        <a className="link link-hover hover:text-second">Terms of use</a>
                        <a className="link link-hover hover:text-second">Privacy policy</a>
                        <a className="link link-hover hover:text-second">Cookie policy</a>
                    </nav>
                </div>
            </Container>
            <div className=' py-5 border-t border-t-[#edf1ff20]'>
                <p className='text-center text-white  text-[17px]'>Copyright 2025 @ <span className='text-two'>KindForces</span> All Reserved</p>
            </div>
        </footer>
    );
};

export default Footer;