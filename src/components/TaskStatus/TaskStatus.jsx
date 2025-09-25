import React from 'react';
import TaskCard from '../TaskCard';

const TaskStatus = ({selectedTicket}) => {
    return (
        <div>
            <h1 className='text-gray-500 font-bold text-2xl mb-3.5'>Task Status</h1>
            {
                selectedTicket.map(ticket => <TaskCard key={ticket.id} ticket={ticket}></TaskCard>)
            }
        </div>
    );
};

export default TaskStatus;