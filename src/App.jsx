import './App.css'
import Banner from './components/Banner/Banner'
import Navbar from './components/Navbar/Navbar'

function App() {

  return (
    <>
      <Navbar></Navbar>
      <div className='bg-[#f5f5f5]'>
          <Banner></Banner>
      </div>
      
    </>
  )
}

export default App
