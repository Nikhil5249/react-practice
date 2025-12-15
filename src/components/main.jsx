import React, { useState } from 'react'

const main = () => {
  const[count,setCount]=useState(0);
  const[showText,setShowText]=useState(true);
  return (
    <div>
      <h2>Counter:{count} </h2>
      <button onClick={()=>setCount(prev=>prev+1)}>+</button>
      <button onClick={()=>setCount(prev=>prev-1)}>-</button>
      <hr/>
      <button onClick={()=>setShowText(prev=>!prev)}>Toggle</button>
      {showText &&<p>This text is controlled by state</p>}
    </div>
  )
}

export default main