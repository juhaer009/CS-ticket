import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/Banner/Banner";
import Navbar from "./components/Navbar/Navbar";
import Tickets from "./components/Tickets/Tickets";
import Footer from "./components/Footer/Footer";
import TaskStatus from "./components/TaskStatus/TaskStatus";
import {ToastContainer} from 'react-toastify';

const fetchTickets = async () => {
  const res = await fetch("/public/tickets.json");
  return res.json();
};
const ticketPromise = fetchTickets();
function App() {
  const [selectedTicket, setSelectedTicket] = useState([]);
  // console.log(selectedTicket);
  return (
    <>
      <Navbar></Navbar>
      <div className="bg-[#f5f5f5] p-6">
        <Banner selectedTicket={selectedTicket}></Banner>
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
            ></Tickets>
          </Suspense>
          <TaskStatus selectedTicket={selectedTicket}></TaskStatus>
        </div>
      </div>
      <Footer></Footer>
      <ToastContainer />
    </>
  );
}

export default App;
