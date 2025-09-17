import React from 'react'
import './index.css'   // make sure this is imported if not already
import Background from './components/background'
import Foreground from './components/Foreground'


const App = () => {
  return (
    <div className='relative w-full h-screen bg-zinc-00'>
      <Background/>
      <Foreground/>
   
    </div>
  )
}

export default App
