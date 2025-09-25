import { Suspense } from 'react'
import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import Tickets from './components/Tickets/Tickets'
import Footer from './components/Footer/Footer'
const fetchTickets = async ()=> {
  const res = await fetch ('/public/tickets.json')
  return res.json();
}
const ticketPromise = fetchTickets();
function App() {

  return (
    <>
      <Navbar></Navbar>
      <div className='bg-[#f5f5f5] p-6'>
          <Banner></Banner>
          <Suspense fallback={<div className="flex justify-center items-center">
          <span className="loading loading-spinner loading-xl"></span>
          </div>}>
            <Tickets ticketPromise={ticketPromise}></Tickets>
          </Suspense>   
      </div>
      <Footer></Footer>
      
    </>
  )
}

export default App
