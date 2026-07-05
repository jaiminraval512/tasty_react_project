import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='bg-black overflow-x-hidden'>
      <Navbar />
      <Home />
    </div>
  )
}

export default App