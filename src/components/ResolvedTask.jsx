import React from 'react';
import ResolvedCard from './ResolvedCard';

const ResolvedTask = ({resolvedTicket}) => {
    return (
        <div>
            <h1 className='text-gray-500 font-bold text-2xl mb-3.5'>Resolved Task</h1>
            {
                resolvedTicket.map(ticket => <ResolvedCard key={ticket.id} ticket={ticket}></ResolvedCard>)
            }
        </div>
    );
};

export default ResolvedTask;