import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import EventsPage from './pages/Events'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Home/>  
   <EventsPage/>
    </>
  )
}

export default App
