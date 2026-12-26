import React, { useState } from 'react'

function App() {
  const[count, setCount] = useState(0);
   function increaseBtn(){
    setCount(count +1);
   }
   function DecreaseBtn(){
    setCount(count - 1);
   }
  return (
    <div>
        <button onClick={increaseBtn}>increase</button>
        {count}
        <button onClick={DecreaseBtn}>decrease</button>
    </div>
  )
}

export default App
