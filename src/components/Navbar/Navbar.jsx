import React from 'react';
import plusIcon from '../../assets/ic-outline-plus.png'
const Navbar = () => {
    return (
        <div className='flex flex-col md:flex-row justify-between items-center bg-white max-w-[1200px] mx-auto p-6'>
            <div>
                <h1 className='font-bold text-2xl'>CS — Ticket System</h1>
            </div>
            <div className='flex flex-col md:flex-row items-center gap-6'>
                <p>Home</p>
                <p>FAQ</p>
                <p>ChangeLog</p>
                <p>Blog</p>
                <p>Download</p>
                <p>Contact</p>
                <button className='btn bg-linear-to-r from-[#632ee3] to-[#9f62f2] text-white'> 
                    <img src={plusIcon} alt="" /> New Ticket
                </button>
            </div>
        </div>
    );
};

export default Navbar;