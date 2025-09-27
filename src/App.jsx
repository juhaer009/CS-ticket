import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import Tickets from "./components/Tickets/Tickets";
import Footer from "./components/Footer/Footer";
import TaskStatus from "./components/TaskStatus/TaskStatus";
import {ToastContainer} from 'react-toastify';
import ResolvedTask from "./components/ResolvedTask";

const fetchTickets = async () => {
  const res = await fetch("/public/tickets.json");
  return res.json();
};
const ticketPromise = fetchTickets();

function App() {
  const [selectedTicket, setSelectedTicket] = useState([]);
  const[resolvedTicket, setResolvedTicket] = useState([]);
  const [ticket, setTicket] = useState([])
  // console.log(selectedTicket);
  const resolvedTask = (t)=> {
    const newResolvedTicket = [...resolvedTicket, t];
    setResolvedTicket(newResolvedTicket)
    const deleteInProgress = selectedTicket.filter(tick => tick.id != t.id)
    const tick = ticket.filter(ti => ti.id != t.id)
    setSelectedTicket(deleteInProgress)
    setTicket(tick)
    // console.log(newResolvedTicket)
    // console.log(ticket)
  }
  return (
    <>
      <Navbar></Navbar>
      <div className="bg-[#f5f5f5] p-6">
        <Banner selectedTicket={selectedTicket} resolvedTicket={resolvedTicket}></Banner>
        <div className="flex flex-col md:flex-row justify-center gap-7">
          <Suspense
            fallback={
              <div className="flex justify-center items-center">
                <span className="loading loading-spinner loading-xl"></span>
              </div>
            }
          >
            <Tickets
              selectedTicket={selectedTicket}
              setSelectedTicket={setSelectedTicket}
              ticketPromise={ticketPromise}
              ticket={ticket}
              setTicket={setTicket}
            ></Tickets>
          </Suspense>
          <div>
            <TaskStatus resolvedTask={resolvedTask} selectedTicket={selectedTicket}></TaskStatus>
            <ResolvedTask resolvedTicket={resolvedTicket}></ResolvedTask>
          </div>
          
        </div>
      </div>
      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
