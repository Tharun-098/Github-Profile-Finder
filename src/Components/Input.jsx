import React from 'react'

const Input = ({handleClick,name,setName}) => {
  return (
    <div className='input'>
      <input type="text" placeholder="Enter the name" value={name} onChange={(e)=>setName(e.target.value)}/>
      <button onClick={handleClick}>Search</button>
    </div>
  )
}

export default Input
