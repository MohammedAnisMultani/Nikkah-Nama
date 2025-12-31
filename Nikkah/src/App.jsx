import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NikkahNama from './Pages/NikkahNama'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <NikkahNama/>
    </>
  )
}

export default App
