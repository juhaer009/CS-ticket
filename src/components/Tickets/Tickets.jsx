import React, { use } from "react";
import Ticket from "../Ticket/Ticket";


const Tickets = ({ ticketPromise, selectedTicket, setSelectedTicket }) => {
  const tickets = use(ticketPromise);
//   console.log(tickets);
  return (
    <div className="flex items-center justify-center">
      <div>
        <h1 className="text-2xl font-bold mb-4">Customer Tickets</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {
                tickets.map(ticket => <Ticket key={ticket.id} selectedTicket={selectedTicket} setSelectedTicket={setSelectedTicket} ticket={ticket}></Ticket>)
            }
        </div>
      </div>
    </div>
  );
};

export default Tickets;
