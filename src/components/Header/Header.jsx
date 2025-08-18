import React from 'react'
import Navbar from '../Navbar/Navbar';
import Logo from '../Logo/Logo';

const Header = () => {
    return (
        <header className='w-full py-4 lg:py-5 border border-grey-10 bg-grey-10 '>
            <div className='container flex items-center justify-between'>
                <Logo/>
                <Navbar/>
            </div>
        </header>
    )
}

export default Header;

