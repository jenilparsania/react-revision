import { useState } from 'react'
import './App.css'
import UseStateComp from './useStateComp'
import Collapsible from './Collapse'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UseStateComp/>
      <Collapsible/>
    </>
  )
}

export default App
