import React, { useState } from 'react'
import { RiCloseLine, RiMenuLine } from '@remixicon/react';
import { navItems } from '../../contant/data';

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const handleClick = () =>{
        setIsOpen(!isOpen)
    }

    return (<>

        {/*  MENU MOBILE */}
        <nav className={`navbar ${isOpen ? "active" : ""}`}>
            <button className='absolute top-10 right-10 ring ring-grey-30' onClick={handleClick}>
                <RiCloseLine size={30} />
            </button>

            <ul className='text-center space-y-3.5'>
                {navItems.map((item) => (
                    <li key={item.id}>
                        <a href={item.href} className="text-lg hover:text-white transition-colors">{item.label}</a>
                    </li>
                ))}
            </ul>

            <button className='primary-btn mt-10'> contact us </button>
        </nav>

        {/* MENU BTN */}
        <button className='lg:hidden' onClick={handleClick}>
            <RiMenuLine size={30} />
        </button>

        {/* LG MENU */}
        <ul className='max-lg:hidden flex items-center gap-10'>
            {navItems.map((item) => (
                <li key={item.id}>
                    <a href={item.href} className='hover:text-white transition-colors text-lg' >{item.label}</a>
                </li>
            ))}
        </ul>
        <button className='max-lg:hidden primary-btn'> contact us </button>

    </>
    )
}

export default Navbar;