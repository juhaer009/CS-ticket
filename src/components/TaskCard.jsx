import React from "react";
import { toast } from "react-toastify";

const TaskCard = ({ticket, resolvedTask}) => {
  const handleResolvedTask = () => {
    // console.log('task resolved')
    toast(`${ticket.title} resolved`)
    resolvedTask(ticket)
  }
  return (
    <div className="bg-white w-80 p-5 rounded-xl mb-3">
      <h1 className="font-bold text-xl mb-2">{ticket.title}</h1>
      <button onClick={handleResolvedTask} className="btn btn-success text-white text-xl font-bold w-full">
        Complete
      </button>
    </div>
  );
};

export default TaskCard;
