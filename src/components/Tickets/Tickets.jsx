import React, { use, useEffect } from "react";
import Ticket from "../Ticket/Ticket";


const Tickets = ({ ticketPromise, selectedTicket, setSelectedTicket, ticket, setTicket}) => {
  const ticketsData = use(ticketPromise);
  useEffect(()=> {
    setTicket(ticketsData)
  },[])
  // console.log(resolvedTicket);
  // const updateTicket = tickets.filter(tick => tick.title != resolvedTicket.title)
  // console.log(updateTicket)
  // console.log(ticket)
  return (
    <div className="flex items-center justify-center">
      <div>
        <h1 className="text-2xl font-bold mb-4">Customer Tickets</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {
                ticket.map(ticket => <Ticket key={ticket.id} selectedTicket={selectedTicket} setSelectedTicket={setSelectedTicket} ticket={ticket}></Ticket>)
            }
        </div>
      </div>
    </div>
  );
};

export default Tickets;
