import React from "react";
import calendar from "../../assets/calendar.png";
import greenDot from '../../assets/green-dot.png'
import yellowDot from '../../assets/yellow-dot.png'
import { toast } from "react-toastify";

const Ticket = ({ticket, selectedTicket, setSelectedTicket}) => {
    // console.log(ticket)
    const handleSelected = () => {
        toast(`${title} Selected`)
        const newSelected = [...selectedTicket, ticket];
        setSelectedTicket(newSelected)
    }
    const {id, title, description, customer, priority, status, createdAt} = ticket;
  return (
    <div className="bg-white max-w-[500px] shadow-xl p-4" onClick={handleSelected}>
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className={`font-semibold ${status == "Open" ? "text-green-800 bg-green-200" : 
        "text-yellow-700 bg-yellow-100"}
        rounded-2xl p-1.5`}>
          {status == 'Open' ? <img className="inline" src={greenDot} alt="" /> : 
          <img className="inline" src={yellowDot} alt="" />} 
          {status}
        </span>
      </div>
      <p>
        {description}
      </p>

      <div className="flex justify-between">
        <div className="flex items-center gap-3">
          <span>#{id}</span>
          <span className={`${priority == 'High Priority' ? "text-red-700" 
                                : priority == 'Medium Priority' ? "text-yellow-700" 
                                : "text-green-700"}`}>
            {priority}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <p>{customer}</p>
          <span className="flex">
            {" "}
            <img src={calendar} alt="" /> {createdAt}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
