import React, { useEffect, useState } from 'react';
import { IoMoonOutline } from 'react-icons/io5';
import { MdOutlineLightMode } from 'react-icons/md';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(() =>
        localStorage.getItem("theme") || "light"
    );

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);
    const toggleTheme = () => {
        setTheme(prev => (prev === "light" ? "dark" : "light"));
    };
    return (
        <label className="swap swap-rotate">
            {/* this hidden checkbox controls the state */}
            <input
                onClick={toggleTheme} type="checkbox" className="theme-controller" value="synthwave" />
            <MdOutlineLightMode className="swap-off  fill-current text-white" size={32} />
            <IoMoonOutline className="swap-on  fill-current text-white" size={32}/>
        </label>
    );
};

export default ThemeToggle;