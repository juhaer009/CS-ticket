import React from 'react';

const ResolvedCard = ({ticket}) => {
    return (
        <div className='bg-[#e0e7ff] p-5 rounded-xl mb-2.5'>
            <h1 className='text-xl font-bold'>{ticket.title}</h1>
        </div>
    );
};

export default ResolvedCard;