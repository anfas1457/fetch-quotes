
import React from 'react'
import { use } from 'react'
import { useState, useEffect } from 'react'

function App() {
  const[data,setData] = useState([])

  
  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
    .then(res => res.json())
    .then(data => setData(data.quotes))
  },[])
  
  return (
    <div>
      <h1>posts</h1>
      {data.map(item => <p key={item.id}>{item.quote}</p>)}
    </div>
  )
}

export default App