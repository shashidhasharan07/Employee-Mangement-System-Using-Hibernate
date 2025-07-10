import { useState } from 'react';

function App() {
 
  let [ count, setCount ] = useState(0)

  function increase() {
    setCount(count + 1)
  }

  function decrease() {
    setCount(count - 1)
  }
  return (
    <>
      <h1>My Counter App</h1>
      <button onClick = { () => increase() }>+</button>
      <h2>{count}</h2> 
       <button onClick = { () => decrease() }>-</button>
       
    </>
  )
}

export default App
