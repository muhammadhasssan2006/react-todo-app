import { useState } from 'react'

function App() {
  const [value, setvalue] = useState(0)

  let eventHandler = ()=>{
    console.log(value)
  }

  return (
    <>
    <input onChange={(e)=>{setvalue(e.target.value)}} type="text" placeholder='enter name' />
    <button onClick={eventHandler}>submit</button>
     
    </>
  )
}

export default App
