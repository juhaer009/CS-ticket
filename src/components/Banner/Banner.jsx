import React from 'react';
import vectorLeft from '../../assets/vector1.png'
import vectorRight from '../../assets/vector2.png'

const Banner = ({selectedTicket, resolvedTicket}) => {
    return (
        <div className='max-w-[1500px] mx-auto flex flex-col md:flex-row justify-center gap-2 md:py-20 py-20 px-8'>
            <div className='w-[400px] md:w-[708px] h-[250px] rounded-2xl bg-linear-to-r from-[#632ee3] to-[#9f62f2] flex flex-col justify-center items-center text-white gap-3 relative'>
                <img src={vectorLeft} alt='Left shape' className='absolute left-0 transform top-0 h-full object-cover'/>
                <p className='text-2xl'>In Progress</p>
                <span className='text-6xl font-bold'>{selectedTicket.length}</span>
                <img src={vectorRight} alt='Right shape' className='absolute right-0 transform top-0 h-full object-cover'/>
            </div>
            <div className='w-[400px] md:w-[708px] h-[250px] rounded-2xl bg-linear-to-r from-[#54cf68] to-[#00827a] flex flex-col justify-center items-center text-white gap-3 relative'>
                <img src={vectorLeft} alt='Left shape' className='absolute left-0 transform top-0 h-full object-cover'/>
                <p className='text-2xl'>Resolved</p>
                <span className='text-6xl font-bold'>{resolvedTicket.length}</span>
                <img src={vectorRight} alt='Right shape' className='absolute right-0 transform top-0 h-full object-cover'/>
            </div>
        </div>
    );
};

export default Banner;