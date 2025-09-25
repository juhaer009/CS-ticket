import React from "react";

const TaskCard = ({ticket}) => {
  return (
    <div className="bg-white w-80 p-5 rounded-xl mb-3">
      <h1 className="font-bold text-xl mb-2">{ticket.title}</h1>
      <button className="btn btn-success text-white text-xl font-bold w-full">
        Complete
      </button>
    </div>
  );
};

export default TaskCard;
