import React from 'react';

const Button = ({children, btnText,btnType,}) => {
    return (
         <button className={`py-2 px-4 md:py-4 md:px-7 cursor-pointer  rounded-[8px] text-[14px] md:text-[17px] font-medium  border border-light-border   duration-700 ${btnType === "primary" ? "bg-main text-white hover:border-two  hover:bg-two border-light-border" : "bg-two text-white hover:border-two hover:text-two hover:bg-main"}`}>{children ? children : btnText}</button>
    );
};

export default Button;